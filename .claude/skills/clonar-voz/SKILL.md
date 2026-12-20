---
name: "clonar-voz"
description: "Clonar la voz de Christian con Higgsfield y usarla en sus vídeos: crear el clon a partir de una grabación, generar locuciones desde un guion (texto → voz) y sustituir la voz de un vídeo por la suya (voice change). Usar cuando pida clonar su voz, poner su voz a un vídeo, generar una locución o voz en off con su voz, o doblar un clip."
---

# Clonar voz (Higgsfield)

Un solo conector (Higgsfield) para tres cosas:

1. **Crear el clon** de la voz de Christian (una vez).
2. **Texto → voz**: convertir un guion en una locución con su voz.
3. **Cambiar la voz de un vídeo**: sustituir la voz de un clip por la suya manteniendo los tiempos.

Solo se clona **la voz de Christian** (o la de alguien que haya dado su permiso de forma explícita). Si pide clonar la voz de otra persona famosa o de un tercero sin su consentimiento, no hacerlo.

## Conexión

Las herramientas vienen del conector Higgsfield (`mcp__Higgsfield__*`; búscalas con ToolSearch "higgsfield voice"). Si no aparecen, dile a Christian que lo añada en claude.ai: Ajustes → Conectores → Añadir conector personalizado → nombre Higgsfield → URL `https://mcp.higgsfield.ai/mcp` → iniciar sesión.

**Paso obligatorio al empezar:** `select_workspace` una vez por sesión (sin eso las generaciones fallan en silencio), y `get_memory` una vez antes de crear nada.

## 0. ¿Ya existe el clon?

Antes de nada, `list_voices` y buscar una voz con `voice_type: "element"` y nombre tipo "Christian". Si existe y su estado es `completed` / `is_audio_eligible: true`, saltar al paso 2 o 3 y reutilizar su `voice_id`. **No volver a clonar** si ya está: cada clon gasta créditos.

Guardar el `voice_id` en la sección «Voz clonada» de abajo cuando se cree, para no buscarlo cada vez.

## 1. Crear el clon (una sola vez)

### Grabación de referencia: lo que pedirle a Christian

- **Duración:** 30 s a 2 min de habla continua (mínimo ~10 s, máximo 3 min). Un minuto suele bastar.
- **Sitio silencioso**, sin música ni eco; móvil a un palmo de la boca o micro.
- **Solo su voz**, sin otras personas.
- **Su tono de los vídeos**: que lea en voz alta un fragmento del libro o hable como cuando graba, con naturalidad y algo de energía. El clon copia el tono de la muestra.
- Formato: mp3, wav o m4a. Si viene de un vídeo, extraer el audio con FFmpeg (ver abajo).

### Opción A (recomendada): widget

Llamar a `create_voice` con `name: "Christian"`:
- `initial_tab: "record"` para grabar en el momento,
- `initial_tab: "upload"` si ya tiene el archivo (aunque lo haya adjuntado en el chat, el widget no puede leer adjuntos: tiene que volver a elegirlo en la pestaña Subir).

El widget graba o sube el audio, lo confirma y crea la voz él solo. **No** llamar después a `create_voice_from_confirmed_audio`.

### Opción B: archivo que ya está en el repo o en el contenedor

1. Preparar el audio (si hace falta) con FFmpeg:
   ```bash
   # Extraer la voz de un vídeo, mono, 44,1 kHz, recortada a 90 s
   ffmpeg -i entrada.mp4 -vn -ac 1 -ar 44100 -t 90 -af "highpass=f=80,loudnorm" muestra-voz.wav
   ```
2. `media_upload` → URL PUT prefirmada + `media_id`.
3. `curl -X PUT --upload-file muestra-voz.wav "<url>"` (con las cabeceras que indique `media_upload`).
4. `media_confirm({ media_id, type: "audio" })`.
5. `create_voice_from_confirmed_audio({ audio_media_id, name: "Christian", description: "Voz de Christian para vídeos" })`.

### Después de crearlo

El clonado es asíncrono: suele devolver `status: "processing"`. Esperar y volver a mirar con `list_voices` hasta que salga `completed` e `is_audio_eligible: true`. Si sale `voice_clone_failed`/`failed`, la muestra seguramente tenía ruido o era demasiado corta: pedir otra grabación.

Si la respuesta trae `recovery_tool` (p. ej. falta de créditos), llamarlo directamente.

## 2. Texto → voz (locución con su voz)

1. Tener el guion final. Escribirlo **como se habla**: frases cortas, puntuación para las pausas, números escritos con letra si importan cómo se dicen ("2026" → "dos mil veintiséis").
2. Estimar el coste con `estimate_audio_cost` y enseñar a Christian: modelo, coste en créditos y saldo (`balance`). Esperar su "adelante".
3. Generar:
   ```json
   generate_audio({
     "params": {
       "model": "seed_audio",
       "prompt": "<guion>",
       "voice_type": "element",
       "voice_id": "<voice_id del clon>"
     },
     "context": "Locución con la voz clonada para un vídeo"
   })
   ```
   - Ajustes opcionales de `seed_audio`: `speech_rate` (velocidad), `pitch_rate`, `loudness_rate`, `format`, `sample_rate`. Consultar `models_explore({ action: "get", model: "seed_audio" })` antes de usarlos.
   - Si suena poco natural, probar `model: "text2speech_v2"` con `variant: "elevenlabs"` (o `minimax`), mismo `voice_type` + `voice_id`.
   - Varios bloques de guion independientes (p. ej. una locución por Short): `generate_audio_batch` y luego `jobs_wait`.
4. Esperar con `jobs_wait` (timeout ≤ 15 s, repetir), descargar el resultado (`rawUrl`) a `multimedia/` y entregarlo con SendUserFile.

Guiones largos (> ~1 min): partirlos por párrafos, generar por trozos y unirlos con FFmpeg:
```bash
printf "file '%s'\n" parte-*.mp3 > lista.txt
ffmpeg -f concat -safe 0 -i lista.txt -c copy locucion.mp3
```

## 3. Poner su voz a un vídeo (voice change)

Para un vídeo donde ya habla alguien (él mismo con mal audio, un avatar de IA, una generación de Higgsfield…) y se quiere su voz con los mismos tiempos:

1. Subir el vídeo (`media_upload` → PUT → `media_confirm`) o usar el `job_id` de un vídeo generado.
2. Estimar coste y pedir confirmación.
3. ```json
   voice_change({
     "params": {
       "video_id": "<media_id o job_id>",
       "voice_id": "<voice_id del clon>",
       "voice_type": "element"
     }
   })
   ```
4. `jobs_wait`, descargar a `multimedia/videos/` y entregar.

## 4. Montar la locución sobre un vídeo

Si la locución (paso 2) va encima de un vídeo sin voz, usar la skill `ffmpeg`:
```bash
# Sustituir el audio del vídeo por la locución
ffmpeg -i video.mp4 -i locucion.mp3 -map 0:v -map 1:a -c:v copy -shortest final.mp4

# Mantener la música de fondo baja y poner la voz encima
ffmpeg -i video.mp4 -i locucion.mp3 -filter_complex \
  "[0:a]volume=0.15[bg];[bg][1:a]amix=inputs=2:duration=longest[a]" \
  -map 0:v -map "[a]" -c:v copy final.mp4
```
Para vídeos completos con guion, escenas y subtítulos, combinar con las skills `openmontage`, `hyperframes` o `shorts`.

## Reglas

- **Coste antes de generar, siempre.** Enseñar modelo, créditos estimados y saldo; esperar un "adelante" explícito.
- No reenviar una generación si hay un timeout: reutilizar el `job_id` y mirar su estado.
- Si un modelo falla con un "Something went wrong" genérico, sospechar del plan de Higgsfield antes que del texto.
- Guardar los audios finales en `multimedia/audiolibro/` (si son del libro) o `multimedia/videos/` (si son para vídeos), con nombres descriptivos.
- Avisar de que, según la plataforma (YouTube, TikTok, Instagram), puede ser obligatorio marcar el contenido como generado o alterado con IA.

## Voz clonada

- Nombre: _(pendiente)_
- voice_id: _(pendiente: rellenar al crear el clon)_
- Fecha de creación: _(pendiente)_
- Muestra ya subida a Higgsfield (20-12-2026, 61 s, limpia): `audio_media_id = ff92325d-000f-4b59-b7e6-58e936e12c51`. Para crear el clon basta con `create_voice_from_confirmed_audio({ audio_media_id, name: "Christian" })`; no hace falta volver a subirla.
- Primer intento (20-12-2026): rechazado por falta de créditos (plan gratuito, 5,5 créditos).
