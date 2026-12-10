# Guía de producción del audiolibro

## Principio: adaptar, no leer
Un libro práctico con tablas, prompts y código no se puede leer tal cual. El audiolibro debe ser una **versión adaptada** que:
- Explique conceptos, historias y razonamientos (lo que funciona en audio).
- Resuma las tablas en frases ("hay tres niveles de modelos: el pequeño, para…").
- **No lea prompts largos ni código:** "El prompt completo está en el PDF que acompaña a este audiolibro, en la página X. La idea es…".
- Incluya un **PDF complementario** con todos los prompts, tablas y plantillas (obligatorio en plataformas como Audible si haces referencia a material visual).

## Reglas de adaptación (aplicar a cada capítulo)
| En el libro | En el audio |
|---|---|
| Tabla | 1–3 frases con lo esencial |
| Prompt largo | Explicar la estructura + remitir al PDF |
| Código | No se lee; explicar qué hace |
| Listas de 10 puntos | Leer, con transiciones naturales |
| Iconos 💡 ⚠️ | "Un truco:", "Ojo con esto:" |
| 🎬 Vídeo | "En el vídeo de este capítulo, que encontrarás en…" |
| Casos prácticos | Leer el planteamiento; invitar a pausar y hacerlo |

💡 Claude puede hacer la adaptación: usa el prompt de abajo capítulo a capítulo y revisa.

### Prompt de adaptación
```text
Adapta este capítulo para audiolibro en español. Reglas:
- Lenguaje oral natural, frases de longitud media, sin símbolos.
- Tablas → resumen hablado. Código y prompts largos → explicar su
  estructura y remitir al "PDF complementario, capítulo N".
- Mantén todos los conceptos y casos; puedes eliminar repeticiones.
- Marca pausas largas con [PAUSA].
- Longitud objetivo: 70–80 % del texto original.
<capitulo>[pega el capítulo]</capitulo>
```

## Opciones de voz
| Opción | Pros | Contras |
|---|---|---|
| **Tu propia voz** | Máxima conexión y autoridad; coherente con los vídeos | Tiempo: ~3–4 h de grabación y edición por hora final |
| Locutor profesional | Calidad alta | Coste por hora terminada |
| **Voz sintética** (ElevenLabs u otros con licencia comercial) | Rápido, barato, fácil de actualizar cada edición | Algunas plataformas restringen o etiquetan audiolibros con voz IA; revisar condiciones |
| **Tu voz clonada** con licencia | Tu voz + facilidad de actualizar | Revisar condiciones de la plataforma de venta |

**Recomendación:** tu voz para introducción y cierres de capítulo (conexión personal) y, si el tiempo apremia, voz clonada propia para el cuerpo, declarándolo. Así podrás actualizar capítulos cada edición sin regrabar todo.

## Especificaciones técnicas habituales (⚠️ VERIFICAR con la plataforma)
- MP3 de 192 kbps o superior, 44,1 kHz, mono o estéreo constante.
- Un archivo por capítulo, con créditos de apertura y cierre.
- Nivel de sonoro (RMS) entre -23 y -18 dB, picos por debajo de -3 dB, ruido de fondo bajo -60 dB.
- Silencio al inicio (0,5–1 s) y al final (1–5 s) de cada archivo.

## Estimación
- Por cada 10.000 palabras del libro → ~7.500 adaptadas → **≈ 50 min de audio**. Manuscrito actual (~49.000 palabras, de las que unas 40.000 son narrables; anexos de prompts y autoevaluación van solo en el PDF complementario): **≈ 3,5–4 h de audio**.

## Distribución
- **Tu web** (incluido en el pack completo): descarga MP3 + PDF complementario, o reproductor en área de miembros.
- Plataformas externas (Audible/ACX, Google Play Libros, Spotify, Kobo…) como canal adicional; revisa sus requisitos sobre voces sintéticas.
