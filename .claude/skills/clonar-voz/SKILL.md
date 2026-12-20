---
name: "clonar-voz"
description: "Clonar la voz de Christian GRATIS en local (Chatterbox Multilingual, MIT, sin servicios de pago) y usarla en sus vídeos: generar locuciones o voz en off desde un guion con su voz y montarlas sobre un vídeo. Usar cuando pida clonar su voz, una locución o voz en off con su voz, poner su voz a un vídeo o doblar un clip."
---

# Clonar voz (local y gratis)

Clona la voz de Christian **en esta máquina**, con un modelo abierto: no hace falta Higgsfield, ElevenLabs ni ningún servicio de pago. Basta una muestra de voz suya de 10 s a 1 min, sin entrenar nada: el modelo copia la voz de la muestra cada vez que genera.

- Modelo: **Chatterbox Multilingual** (Resemble AI), licencia **MIT**: se puede usar en vídeos comerciales. Habla español y otros 22 idiomas.
- Coste: 0 €. Sin GPU tarda más: medido en CPU (4 núcleos), unos 75 s para 10 s de audio contando la carga del modelo. Un guion de 1 min tarda unos 5–6 min.

Solo se clona **la voz de Christian**, o la de alguien que haya dado permiso de forma explícita. Nada de voces de famosos ni de terceros sin consentimiento.

## Dónde están los scripts

`instalar.sh` y `clonar_voz.py` están en la misma carpeta que este SKILL.md (el plugin `clonar-voz`). Localizarla así:
```bash
SK=$(dirname "$(find ~/.claude /root/.claude -path '*clonar-voz/clonar_voz.py' 2>/dev/null | head -1)")
```
(Si el proyecto es `libros`, también hay copia en `.claude/skills/clonar-voz/`.)

## ⚠️ Privacidad

La muestra de voz y los audios generados con ella **nunca se suben a git** (con ellos cualquiera podría clonar su voz; el repo `libros` es público y otros pueden serlo). Guardarlos en `~/voz/` (fuera del proyecto). Si hay que dejarlos dentro de un repo, añadir antes la carpeta a `.gitignore` y comprobar `git status` antes de cada commit.

## 1. Preparación (una vez por máquina o sesión)

1. **Instalar** (unos 6 GB; tarda unos minutos):
   ```bash
   bash "$SK/instalar.sh"            # crea ~/voz-local/.venv
   ```
   Necesita acceso a `pypi.org` y a Hugging Face, porque la primera ejecución descarga los pesos del modelo (unos 3 GB). En Claude Code en la nube, usar el entorno **`libros`** (válido para cualquier repo), que ya tiene permitidos `huggingface.co`, `us.aws.cdn.hf.co`, `cas-server.xethub.hf.co`, `cas-bridge.xethub.hf.co` y `cdn-lfs.hf.co`. Si sale `429 Too Many Requests` (límite de Hugging Face por IP compartida), esperar un minuto y repetir: lo ya descargado se conserva.

2. **Muestra de voz** en `~/voz/muestra-voz.wav` (`mkdir -p ~/voz`). Si no está (cada sesión en la nube empieza vacía), pedírsela a Christian:
   - 20 s a 1 min hablando seguido; la calidad importa más que la duración.
   - En un sitio silencioso, sin música, eco ni otras voces.
   - Con su tono de los vídeos, porque el clon copia el tono de la muestra.

   Prepararla así:
   ```bash
   ffmpeg -y -i ENTRADA -vn -ac 1 -ar 24000 -t 60 \
     -af "highpass=f=70,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5" ~/voz/muestra-voz.wav
   ```
   Si la muestra viene de un vídeo, sirve el mismo comando con el `.mp4`.

## 2. Generar una locución con su voz

Escribir el guion **como se habla**: frases cortas, con puntuación para marcar las pausas y los números escritos con letra cuando importe cómo se dicen ("2026" → "dos mil veintiséis"). Una línea en blanco hace una pausa más larga.

```bash
PY=~/voz-local/.venv/bin/python
S="$SK/clonar_voz.py"

# Frase suelta
$PY $S --muestra ~/voz/muestra-voz.wav --texto "Hola, soy Christian." --salida ~/voz/hola.mp3

# Guion completo (lo trocea por frases y lo une)
$PY $S --muestra ~/voz/muestra-voz.wav --guion guion.txt --salida ~/voz/locucion.mp3
```

Ajustes:
| Opción | Efecto |
|---|---|
| `--expresividad 0.3` | más neutro y tranquilo (audiolibro) |
| `--expresividad 0.7` | más energía y emoción (Shorts y Reels) |
| `--ritmo 0.3` | más pausado; ayuda si habla demasiado rápido o si la muestra es muy expresiva |
| `--semilla 42` | resultado repetible |
| `--idioma en` | otro idioma con su misma voz |

Por defecto se usan expresividad 0.5 y ritmo 0.5. Si suena raro, probar primero `--ritmo 0.3`, luego otra semilla y, si sigue igual, una muestra más limpia.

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

## Reglas

- Gratis y local por defecto. Higgsfield solo si Christian lo pide expresamente.
- Ningún audio con su voz en git (el repo es público).
- Avisar de que, según la plataforma (YouTube, TikTok, Instagram), puede ser obligatorio marcar el contenido como generado o alterado con IA.

## Alternativa de pago: Higgsfield (solo si lo pide)

Conector `mcp__Higgsfield__*`. Hay que llamar a `select_workspace` al empezar y enseñar el coste antes de generar.
- `generate_audio` con `model: "seed_audio"` y `medias: [{ value: <media_id de la muestra>, role: "audio_references" }]`, poniendo en el prompt «Habla con la voz de @Audio 1…». Cuesta unos 1,1 créditos por frase corta y no requiere crear un clon.
- Clon permanente: `create_voice_from_confirmed_audio`. Necesita créditos que el plan gratuito no tiene.
- `voice_change`: cambia la voz de un vídeo manteniendo la sincronía con los labios.
- Muestra ya subida (20-12-2026): `audio_media_id = ff92325d-000f-4b59-b7e6-58e936e12c51`.
