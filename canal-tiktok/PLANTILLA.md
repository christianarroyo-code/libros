# Plantilla de Shorts (Remotion)

El diseño vive en `canal-youtube/remotion/src/plantilla/`. Cada vídeo es solo datos y voz.

## Un vídeo nuevo

1. Crea `canal-youtube/remotion/src/videos/NNN-slug/` con:
   - `video.json`: título (dos líneas; la segunda va resaltada), palabras clave de los subtítulos, listas y escenas.
   - `linea-de-tiempo.json`: la genera `motor/tiempos.py` a partir del guion y la voz.
2. Añade una línea en `src/videos/index.ts`.
3. `npm run dev` para verlo en Remotion Studio.

Los momentos de cada animación se marcan con una **palabra de la voz** (`"palabra": "cinco"`): la animación arranca cuando suena.

## Tipos de escena disponibles

| Tipo | Dónde va | Para qué |
|---|---|---|
| `correo-a-chat` | Tarjeta | Truco: un resultado genérico con sello y el encargo pobre que lo provocó |
| `paso` | Tarjeta | Skill/método: lista de pasos que se completa |
| `antes-despues` | Tarjeta | Truco: antes y después |
| `insignias` | Pantalla completa | Presentar un método (una letra por paso) |
| `cierre` | Pantalla completa | Botón «Guárdalo» que se pulsa y se rellena, tarjeta con la web y botón de seguir (web y seguir son opcionales) |

Por crear (tarea 3): Novedad, Duelo y Error/caso real.

El ejemplo completo es `src/videos/001-respuestas-genericas/video.json`.
