# Plantilla de Shorts (Remotion)

El diseño vive en `canal-youtube/remotion/src/plantilla/`. Cada vídeo es solo datos y voz.

## Un vídeo nuevo

1. Crea `canal-youtube/remotion/src/videos/NNN-slug/` con:
   - `video.json`: título (dos líneas; la segunda va resaltada), palabras clave de los subtítulos, listas y escenas.
   - `linea-de-tiempo.json`: la genera `motor/tiempos.py` a partir del guion y la voz.
2. Añade una línea en `src/videos/index.ts`.
3. `npm run dev` para verlo en Remotion Studio.

Los momentos de cada animación se marcan con una **palabra de la voz** (`"palabra": "cinco"`): la animación arranca cuando suena. Con `"retraso": 1.2` arranca 1,2 s después (sirve para cosas que solo salen en pantalla). Si la palabra aparece antes en la misma escena, cuenta la primera vez que suena.

Los guiones de TikTok están en `canal-tiktok/videos/NNN-slug/guion.md`. El campo `_pendiente` de cada `video.json` dice qué falta comprobar antes de publicar.

## Tipos de escena disponibles

| Tipo | Dónde va | Para qué |
|---|---|---|
| `chat` | Tarjeta | Mensajes que aparecen uno a uno (tuyos a la derecha, de la IA a la izquierda), con un trozo resaltado en amarillo |
| `correo-a-chat` | Tarjeta | Truco: un resultado genérico con sello y el encargo pobre que lo provocó |
| `paso` | Tarjeta | Skill/método: lista de pasos que se completa |
| `antes-despues` | Tarjeta | Truco: antes y después |
| `insignias` | Pantalla completa | Presentar un método (una letra por paso) |
| `novedad` | Tarjeta | Novedad: titular con IA y fecha, hasta 3 puntos, países y etiqueta «En España: sí / no» |
| `duelo` | Tarjeta | Duelo: encargo, tres columnas con la respuesta real, puntos por criterio (0–3) y marcador. La `ficha` con modelo, plan y fecha es obligatoria |
| `documento` | Tarjeta | Error o caso real: documento con texto o tabla, sello que cae (opcional) y nota final. Las filas de `marcar` se ponen en rojo |
| `cierre` | Pantalla completa | Botón principal que se pulsa y se rellena: `guardar`, `seguir`, `comentar` o `compartir`. Opcionales: tarjeta con la web y botón de seguir. Con solo el botón, va centrado |

Las cifras con unidad (40 €, 30 %, 2 h) nunca se parten en dos líneas: la plantilla lo hace sola.

Muestras de cada tarjeta, con datos de ejemplo: composiciones `PruebaNovedad`, `PruebaDuelo`, `PruebaError` y `PruebaCasoReal` (carpeta «Pruebas» de Remotion Studio). Sus guiones están en `canal-tiktok/pruebas/`.

El ejemplo completo es `src/videos/001-respuestas-genericas/video.json`.
