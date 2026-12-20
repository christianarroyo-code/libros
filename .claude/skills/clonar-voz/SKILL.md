---
name: "clonar-voz"
description: "Clonar la voz de Christian y usarla en sus vídeos. Por defecto con Higgsfield seed_audio (la que él prefiere de oído: timbre y acento de España); alternativa gratis en local con Chatterbox o F5: generar locuciones o voz en off desde un guion con su voz y montarlas sobre un vídeo. Usar cuando pida clonar su voz, una locución o voz en off con su voz, poner su voz a un vídeo o doblar un clip."
---

# Clonar voz

## Decisión de Christian (20-12-2026): Higgsfield primero

Tras comparar de oído, **la única que se parece a él y con acento de España es Higgsfield `seed_audio`**. Las gratuitas (Chatterbox, F5, Piper + Seed-VC) suenan a otra persona o con acento latino. Flujo por defecto:

1. `select_workspace` y `balance`.
2. Muestra ya subida: `audio_media_id = 3f6f898c-2ae3-4e6b-baf9-b0fc6e98624e` (61 s, su nota de voz, cuenta Higgsfield replicanteia). No volver a subirla; si el conector está en otra cuenta, súbela de nuevo allí.
3. Por cada guion, `estimate_audio_cost` con:
   ```json
   {"model": "seed_audio", "format": "wav", "sample_rate": 48000, "speech_rate": -12,
    "medias": [{"value": "3f6f898c-2ae3-4e6b-baf9-b0fc6e98624e", "role": "audio_references"}],
    "prompt": "Habla con la voz de @Audio 1, en español de España, tono natural y cercano, ritmo tranquilo y claro, con una pausa natural entre frases: <GUION>"}
   ```
   **Ritmo (elegido por Christian de oído, 20-12-2026): un 12 % más lento que el de serie de Higgsfield** (equivale a `atempo=0.88`). Comprobar al descargar: caracteres del guion / segundos de voz ≈ 15,6. Si sale más rápido (más de 16,5), corregir con `atempo` hasta ese valor; si sale mucho más lento (menos de 14), avisar.
   Coste medido: ~0,9 créditos por cada 100 caracteres de guion (un Short de 30 s ≈ 3–4,5 créditos).
4. Enseñar coste y saldo, esperar el «adelante», y generar con `generate_audio({"params": {"ref": "<quote_ref>"}})`.
5. `jobs_wait`, descargar `result_url`, revisar con Whisper (`~/voz/transcribir.py`) que dice todas las palabras, recortar silencios largos y alinear subtítulos (`canal-youtube/motor/alinear.py` en el repo de Replicante).
6. **Higgsfield entrega estéreo: pasar a mono lo primero.** Con estéreo, `adelay=200` solo retrasa el canal izquierdo y en el vídeo se oyen dos voces con eco (pasó en el Short 001). Cadena que funciona:
   ```bash
   ffmpeg -i voz-hf.wav -af "pan=mono|c0=0.5*c0+0.5*c1,silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.5:stop_threshold=-45dB:stop_silence=0.5,adelay=200:all=1,apad=pad_dur=0.6,loudnorm=I=-16:TP=-1.5" -ar 48000 voz.wav
   ```
   Si el cierre llega antes de que se vea el resultado, meter 0,5–0,7 s de silencio en el hueco real tras la frase anterior (buscarlo midiendo la energía, nunca a ojo).

---

# Alternativa gratis (local)

Clona la voz de Christian **en esta máquina**, con un modelo abierto: no hace falta Higgsfield, ElevenLabs ni ningún servicio de pago. Basta una muestra de voz suya de 10 s a 1 min, sin entrenar nada: el modelo copia la voz de la muestra cada vez que genera.

- Modelo: **Chatterbox Multilingual** (Resemble AI), licencia **MIT**: se puede usar en vídeos comerciales. Habla español y otros 22 idiomas.
- Coste: 0 €. Sin GPU tarda más: medido en CPU (4 núcleos), unos 75 s para 10 s de audio contando la carga del modelo. Un guion de 1 min tarda unos 5–6 min.

Solo se clona **la voz de Christian**, o la de alguien que haya dado permiso de forma explícita. Nada de voces de famosos ni de terceros sin consentimiento.

## ⚠️ Privacidad: el repo `libros` es PÚBLICO

La muestra de voz y los audios generados con ella **nunca se suben a git**: con ellos cualquiera podría clonar su voz. `multimedia/voz/` está en `.gitignore`. Antes de cada commit, comprobar con `git status` que no aparece ningún audio de voz.

## 1. Preparación (una vez por máquina o sesión)

1. **Instalar** (unos 6 GB; tarda unos minutos):
   ```bash
   bash .claude/skills/clonar-voz/instalar.sh            # crea ~/voz-local/.venv
   ```
   Necesita acceso a `pypi.org` y a Hugging Face, porque la primera ejecución descarga los pesos del modelo (unos 3 GB). En Claude Code en la nube, el entorno **`libros`** ya tiene permitidos `huggingface.co`, `us.aws.cdn.hf.co`, `cas-server.xethub.hf.co`, `cas-bridge.xethub.hf.co` y `cdn-lfs.hf.co`. Si sale `429 Too Many Requests` (límite de Hugging Face por IP compartida), esperar un minuto y repetir: lo ya descargado se conserva.

2. **Muestra de voz** en `multimedia/voz/muestra-voz.wav` (fuera de git). Si no está, pedírsela a Christian:
   - 20 s a 1 min hablando seguido; la calidad importa más que la duración.
   - En un sitio silencioso, sin música, eco ni otras voces.
   - Con su tono de los vídeos, porque el clon copia el tono de la muestra.

   Prepararla **sin filtros de ruido** (`afftdn` y similares cambian el timbre: medido, el parecido baja de 0,93 a 0,86). Solo convertir a mono 24 kHz y quedarse con los ~12 s de habla más continua:
   ```bash
   ffmpeg -y -i ENTRADA -vn -ac 1 -ar 24000 ~/voz/ref-cruda.wav
   # elegir el tramo de 12 s con menos silencios (silencedetect) y recortarlo:
   ffmpeg -y -ss INICIO -t 12 -i ~/voz/ref-cruda.wav ~/voz/muestra-voz.wav
   ```
   Chatterbox solo usa los primeros 10 s para el timbre: dar más no mejora (medido: 20 s da 0,919 frente a 0,925).
   Si la muestra viene de un vídeo, sirve el mismo comando con el `.mp4`.

## 2. Generar una locución con su voz

Escribir el guion **como se habla**: frases cortas, con puntuación para marcar las pausas y los números escritos con letra cuando importe cómo se dicen ("2026" → "dos mil veintiséis"). Una línea en blanco hace una pausa más larga.

```bash
PY=~/voz-local/.venv/bin/python
S=.claude/skills/clonar-voz/clonar_voz.py

# Frase suelta
$PY $S --muestra multimedia/voz/muestra-voz.wav --texto "Hola, soy Christian." --salida multimedia/voz/hola.mp3

# Guion completo (lo trocea por frases y lo une)
$PY $S --muestra multimedia/voz/muestra-voz.wav --guion guion.txt --salida multimedia/voz/locucion.mp3
```

Ajustes:
| Opción | Efecto |
|---|---|
| `--expresividad 0.3` | más neutro y tranquilo (audiolibro) |
| `--expresividad 0.7` | más energía y emoción (Shorts y Reels) |
| `--ritmo 0.3` | más pausado; ayuda si habla demasiado rápido o si la muestra es muy expresiva |
| `--semilla 42` | resultado repetible |
| `--idioma en` | otro idioma con su misma voz |
| `--verificar 4` | **recomendado.** Control de calidad: Whisper transcribe cada frase y, si falta o cambia alguna palabra, la repite (hasta 4 veces) y se queda con la mejor. Requiere `faster-whisper` (lo instala `instalar.sh`) |

Para clonar su voz, usar `--expresividad 0.3` (medido: se parece más). Ritmo 0.5. Si suena raro, probar primero `--ritmo 0.3`, luego otra semilla y, si sigue igual, una muestra más limpia.

### Pronunciación: escribir como se dice

El modelo lee las marcas y las siglas a la inglesa o se las come. Usar un texto **solo para la voz** (los subtítulos siguen con la grafía normal). Estas formas están comprobadas con Whisper:

| En el guion | Para la voz |
|---|---|
| ChatGPT | Chat yi pi ti |
| Claude | Claud |
| Gemini | Yémini |
| Skill | Squil |
| IA | í-a |
| chrisarroyo.com | Chris Arroyo punto com |
| output | áutput |
| L, R (letras sueltas al empezar la frase) | Ele, Erre |

Con `--guion`, poner **una línea en blanco entre frases**: cada frase se genera por separado (mejor calidad y control) y el silencio que deja el modelo al final de cada trozo se recorta solo.

Al terminar, escuchar el resultado y entregarlo con SendUserFile. Si no le gusta alguna frase, regenerar solo esa (`--texto`) y sustituirla.

## 3. Montarla sobre un vídeo

Usar la skill `ffmpeg`:
```bash
# Sustituir el audio del vídeo por la locución
ffmpeg -i video.mp4 -i locucion.mp3 -map 0:v -map 1:a -c:v copy -shortest final.mp4

# Mantener la música baja de fondo y la voz encima
ffmpeg -i video.mp4 -i locucion.mp3 -filter_complex \
  "[0:a]volume=0.15[bg];[bg][1:a]amix=inputs=2:duration=longest[a]" \
  -map 0:v -map "[a]" -c:v copy final.mp4
```
Para vídeos completos con guion, escenas y subtítulos, combinar con las skills `openmontage`, `hyperframes` o `shorts`.

**Cambiar la voz de un vídeo ya grabado** (manteniendo lo que dice): transcribir el audio, pasar el texto por el paso 2 y montarlo encima. La sincronía exacta con los labios no se conserva: para eso hace falta Higgsfield `voice_change` (de pago, ver abajo).

## Calidad medida (diciembre de 2026)

Parecido con su voz real (modelo de voz de Chatterbox; 1 = idéntica, 0,97 = él mismo en otro tramo, 0,74 = otra persona):
- Chatterbox con muestra sin filtrar y expresividad 0.3: **0,93**.
- Con Seed-VC v1 encima (conversión de voz, GPL-3, PyPI `seed-vc`): 0,931, sin mejora.
- Higgsfield `seed_audio` (de pago): 0,954, y **Christian la prefiere de oído**.
- Seed-VC v2 (timbre): 0,894. Con `convert_style` (acento y estilo): 0,905, y además estropea palabras. **Descartado.** (El paquete de PyPI 0.4.3 tiene rutas rotas para v2; hace falta un lanzador que registre `modules` como alias de `seed_vc.modules`.)

Conclusión: en CPU, lo mejor gratis es Chatterbox con muestra sin filtrar (0,93). La palanca que queda es **una grabación mejor**: 1–3 min, micro cerca, habitación sin eco, tono de los vídeos.

## Reglas

- Gratis y local por defecto. Higgsfield solo si Christian lo pide expresamente.
- Ningún audio con su voz en git (el repo es público).
- Avisar de que, según la plataforma (YouTube, TikTok, Instagram), puede ser obligatorio marcar el contenido como generado o alterado con IA.

## Alternativa de pago: Higgsfield (solo si lo pide)

Conector `mcp__Higgsfield__*`. Hay que llamar a `select_workspace` al empezar y enseñar el coste antes de generar.
- `generate_audio` con `model: "seed_audio"` y `medias: [{ value: <media_id de la muestra>, role: "audio_references" }]`, poniendo en el prompt «Habla con la voz de @Audio 1…». Cuesta unos 1,1 créditos por frase corta y no requiere crear un clon.
- Clon permanente: `create_voice_from_confirmed_audio`. Necesita créditos que el plan gratuito no tiene.
- `voice_change`: cambia la voz de un vídeo manteniendo la sincronía con los labios.
- Muestra ya subida (20-12-2026): `audio_media_id = 3f6f898c-2ae3-4e6b-baf9-b0fc6e98624e`.
