# El sistema: un canal que se hace casi solo, en 4 pasos

El método de los vídeos de referencia, adaptado a lo que de verdad se puede automatizar hoy y a tus herramientas.

```
PASO 1  Explicas el canal UNA vez            → CANAL.md  (hecho)
PASO 2  Cada mañana: qué está funcionando     → ideas/AAAA-MM-DD.md
PASO 3  Claude hace el vídeo                  → videos/NNN-slug/  (guion, voz, animación, montaje, miniatura)
PASO 4  Se sube y se programa a las 18:00     → YouTube (con título, descripción, miniatura y capítulos)
Tú: revisas el guion (2 min) y das el visto bueno al vídeo final (5 min).
```

## Paso 1 · La biblia del canal

`CANAL.md`: de qué va, a quién le habla, cómo te gustan los vídeos, identidad y reglas. Claude lo lee antes de cada tarea, así que no hay que volver a explicárselo.

## Paso 2 · Investigación diaria (automática)

Una **tarea programada de Claude Code** se lanza cada mañana a las 7:40, en una sesión nueva sobre este repositorio, y hace esto:

1. Lee `CANAL.md`, `calendario.md` y las ideas de los últimos 14 días, para no repetir temas.
2. Busca qué está funcionando en el nicho:
   - Con la **YouTube Data API** (clave gratuita de Google Cloud): vídeos de los últimos 14 días de 10–15 canales de referencia y búsquedas como «Claude IA», «IA para pymes», «ChatGPT negocio» o «automatizar con IA». Calcula los *outliers*, es decir, los vídeos con más de 3 veces la media de visitas de su canal.
   - Sin clave: búsqueda web de novedades de Claude con fecha y de las preguntas frecuentes de autónomos.
   - Los comentarios de tus vídeos (la pregunta fijada).
3. Elige **la idea del día**: el tema que más funciona, pasado por tu ángulo (pymes, método, capítulo del libro).
4. Escribe `ideas/AAAA-MM-DD.md` con 3 títulos candidatos, el gancho, el esquema y los datos que hay que verificar.

> ⚠️ Pendiente de ti: una **clave de la YouTube Data API v3** (5 minutos, gratis). Claude te la pedirá con un formulario seguro: no la pegues en el chat.

## Paso 3 · Producción del vídeo (automática)

| Pieza | Cómo | Coste |
|---|---|---|
| **Guion** | Claude, con la estructura y las reglas de `CANAL.md`. Datos verificados y con fecha. | 0 € |
| **Voz** | Tu voz clonada. Opción gratis: un clonador local en tu ordenador (por ejemplo Voice Studio, el de @carlosai_). Pegas el guion, exportas el WAV y lo subes. Opción automática: Higgsfield con tu voz clonada, unos 6 créditos por minuto de audio (requiere plan de pago). | 0 € o unos 30 créditos por vídeo |
| **Animación** | HTML animado en código con el estilo pixel del canal y renderizado a MP4 (1080p). Escenas: titulares, chats simulados de Claude, listas, antes/después. | 0 € |
| **Subtítulos** | Se generan desde el guion y se sincronizan con la voz. | 0 € |
| **Música** | Pista de fondo libre de derechos, muy baja (−28 dB). | 0 € |
| **Miniatura** | Plantilla pixel `marca/marca-pixel.html` (1280×720): titular de 2–3 palabras, Azu y un sello. | 0 € |
| **Shorts** | 3 cortes verticales del vídeo largo con el mismo sistema. | 0 € |
| **Metadatos** | Título (menos de 60 caracteres), descripción con el capítulo gratis arriba, capítulos con marcas de tiempo, 10 etiquetas y comentario fijado. | 0 € |

Todo queda en `videos/NNN-slug/`: `guion.md`, `voz.wav`, `video.mp4`, `miniatura.png`, `metadatos.md` y `shorts/`.

## Paso 4 · Subida y programación

Tres opciones, de la más fácil a la más automática:

1. **Tú subes en YouTube Studio** (2 minutos): arrastras `video.mp4` y `miniatura.png`, copias `metadatos.md`, marcas «contenido sintético» y lo programas a las 18:00.
2. **Metricool** (ya lo tienes conectado con TikTok y LinkedIn): conecta también YouTube y Claude programará el vídeo largo, los Shorts y, a la vez, los mismos Shorts en TikTok. Es lo más cómodo.
3. **YouTube API directa**: requiere crear un proyecto OAuth en Google Cloud y pasar la auditoría de YouTube. Sin auditoría, los vídeos subidos por API se quedan en privado, así que solo merece la pena más adelante.

**Hora de publicación:** 18:00 (hora de Madrid) entre semana para los vídeos largos, y 13:30 para los Shorts. Se ajustará con las estadísticas de «Cuándo está conectada tu audiencia» a partir del primer mes.

## Lo que haces tú (de verdad)

| Cuándo | Qué | Tiempo |
|---|---|---|
| Una vez | Crear el canal y personalizarlo (`PUESTA-EN-MARCHA.md`) | 20 min |
| Una vez | Clonar tu voz | 5 min |
| Cada vídeo largo | Leer el guion y decir «ok» o pedir cambios | 2–5 min |
| Cada vídeo largo | Pasar el guion por tu voz y subir el audio (si usas la opción gratis) | 3 min |
| Cada vídeo | Visto bueno final antes de programar | 5 min |
| Cada semana | Responder comentarios (los de los primeros días son oro) | 15 min |
