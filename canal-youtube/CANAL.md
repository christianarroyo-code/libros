# La biblia del canal (paso 1: se explica una sola vez)

> Este archivo es lo que Claude lee **antes de cada vídeo**. Si algo del canal cambia, se cambia aquí y en ningún otro sitio.
> Diciembre de 2026. Complementa `marca-y-redes/ESTRATEGIA.md` (TikTok/Reels) y `ESTRATEGIA-LIBRO.md`.

## 1. De qué va

**Claude explicado para autónomos y pymes que no son técnicos.** Cada vídeo resuelve una tarea real de un negocio (presupuestos, correos, reseñas, informes, contenido, atención al cliente…) con Claude, paso a paso y con método.

- **Promesa:** «Te enseño a usar la IA como un equipo de trabajo, no como un buscador.»
- **Lo que NO es:** noticias de IA, «50 herramientas que debes conocer», hype, «hazte rico con IA».
- **Ventaja injusta:** detrás hay un libro de 340 páginas (*Dominar Claude*), así que cada vídeo forma parte de un método y no es un truco suelto.

## 2. A quién le habla

| | |
|---|---|
| **Persona principal** | Autónomo o dueño de una pyme en España, 30–55 años, no técnico. Ha probado ChatGPT o Claude, le dio respuestas genéricas y lo dejó. |
| **Su dolor** | No tiene tiempo, va siempre tarde con los correos, el contenido y la administración. Cree que «la IA no es para su sector». |
| **Lo que quiere** | Recuperar 5–10 horas a la semana sin aprender a programar ni pagar a una consultora. |
| **Cómo habla** | Español de España, de tú, sin anglicismos innecesarios. Explica «prompt» y «Skill» la primera vez que aparecen. |
| **Personas secundarias** | Profesionales de marketing y ventas, y gerentes que quieren implantar IA en su equipo. Son los que compran formación. |

## 3. Cómo me gustan los vídeos

### Formatos

| Formato | Duración | Frecuencia | Papel |
|---|---|---|---|
| **Vídeo largo** (horizontal 1920×1080) | 5–9 min | 2 a la semana (martes y viernes) | Búsquedas, autoridad, horas de visualización para monetizar |
| **Short** (vertical 1080×1920) | 30–55 s | 1 al día | Alcance y suscriptores. Cada vídeo largo da 3 Shorts |

### Estilo visual: «pixel con método»

Estética de videojuego retro (pixel art, cuadros de diálogo de RPG, misiones y objetos que se consiguen) con **los colores de tu marca**. Inspirado en el formato de los canales pixel, pero con elementos propios: no se copia ningún personaje, escenario ni frase de otra cuenta.

| Elemento | Valor |
|---|---|
| Paleta | Tinta `#1D1A17` (fondos), papel `#F2EEE6` (cajas), terracota `#D9532B` (acento), amarillo `#FFC24B` (resaltes y casillas), azul del libro `#1230E6` (noche y libro) |
| Tipografías | Pixelify Sans (texto) y Silkscreen (etiquetas). Las dos tienen licencia libre (OFL) |
| Mascota | **Azu**, un azulejo de Castellón con ojos. Aparece en escenas, avatar y miniaturas |
| Narrador | Cuadro de diálogo «CHRIS» con el monograma «Ca». Si me pasas una foto tuya, hago tu retrato en pixel |
| Escenarios | El despacho de noche (ventana con ciudad y estantería con libros de colores de marca) y la azotea al atardecer |
| Recursos de juego | Casillas del método que se rellenan (C L A R O), «registro de misión» con el prompt, cofre con recompensa (el capítulo gratis) y «próxima misión» (el siguiente vídeo) |
| Movimiento | A saltos de 8 px, «pop» de objetos y cortinilla de bloques entre escenas. Nada de animaciones suaves ni sombras difuminadas |
| Texto | El cuadro de diálogo escribe cada frase palabra a palabra al ritmo de la voz (hace de subtítulos) |

Alternativa guardada: el estilo «editorial» (fondo papel y serifa), en `motor/editorial.html` y `marca/editorial/`.

### Voz

- **Tu voz clonada** (de una nota de voz tuya de 30–60 s). Tono de consultor cercano: tranquilo, seguro, con alguna broma seca. Nada de voz de anuncio.
- Ritmo de unas 150 palabras por minuto. Frases cortas.
- **Transparencia:** al subir, marcar «Contenido alterado o sintético» en YouTube Studio. Es tu voz y tu contenido, pero generada por IA. La política de YouTube lo pide para voces realistas generadas, y además genera confianza.

### Estructura de cada vídeo largo

| Tiempo | Bloque | Regla |
|---|---|---|
| 0:00–0:20 | **Gancho** | El problema o el resultado final en la primera frase. Nada de «hola, bienvenidos». |
| 0:20–0:45 | **Promesa** | Qué va a saber hacer al terminar, en una frase. |
| 0:45–final −1:00 | **Método en 3–5 pasos** | Cada paso: qué hacer, ejemplo real en pantalla (chat simulado) y el error típico. |
| último minuto | **Resultado + siguiente paso** | Antes/después. Llamada a la acción: «el capítulo X del libro lo explica a fondo; el capítulo 1 es gratis en la descripción». |

### Reglas de oro

1. **Una idea por vídeo.** Si salen dos, son dos vídeos.
2. **Ejemplos de negocios reales y españoles:** gestoría, clínica dental, academia, restaurante, tienda online, fontanero.
3. **Datos que cambian, con fecha** («en diciembre de 2026…»). Nunca inventar precios, límites ni funciones: si no está verificado, no se dice.
4. **Sin el logo de Claude ni de Anthropic** en miniaturas ni animaciones. El nombre sí se puede usar para describir. En la descripción va: «Canal independiente, no afiliado a Anthropic».
5. **Valor completo en el vídeo.** El libro amplía, no es un muro de pago.

## 4. Identidad del canal

| Campo | Valor |
|---|---|
| **Nombre** | Chris Arroyo · IA con método |
| **Identificador** | `@chrisarroyo` (alternativas si está cogido: `@chrisarroyo.ia`, `@iaconmetodo`) |
| **Avatar** | `marca/avatar.png` (800×800, Azu en pixel) |
| **Banner** | `marca/banner.png` (2560×1440, con la zona segura de 1546×423 centrada) |
| **Marca de agua** | `marca/marca-agua.png` (150×150), en «Personalización → Marca» |
| **Miniaturas** | Plantilla `marca/marca-pixel.html?pieza=miniatura` (1280×720) |

**Descripción del canal** (pegar en «Personalización → Información básica»):

> Te enseño a usar Claude, la IA de Anthropic, como un equipo de trabajo para tu negocio, no como un buscador.
>
> Vídeos prácticos para autónomos y pymes: presupuestos, correos, reseñas, informes, contenido y atención al cliente, paso a paso y sin programar.
>
> 📘 Soy el autor de «Dominar Claude», la guía práctica de Claude en español.
> 🎁 Capítulo 1 gratis: [enlace]
>
> Nuevos vídeos los martes y viernes, y un Short cada día.
>
> Canal independiente, no afiliado a Anthropic.

**Enlaces del perfil:** capítulo gratis (captación de email), libro, TikTok, LinkedIn y web.

**Listas de reproducción iniciales:**
1. Empieza aquí: Claude desde cero
2. Prompts que funcionan
3. Skills y automatizaciones
4. Claude Code sin ser programador
5. IA en tu sector (gestorías, clínicas, comercios…)
6. Shorts: un truco al día

## 5. Embudo (por qué existe el canal)

```
Short (alcance) → vídeo largo (confianza) → capítulo 1 gratis (email) → libro 24 € → pack 59 € → formación pymes
```

- La **descripción de cada vídeo** lleva siempre el capítulo gratis en la primera línea visible y el capítulo del libro relacionado.
- **Comentario fijado** en cada vídeo con la pregunta del día («¿En qué tarea de tu negocio pierdes más tiempo?»). Las respuestas son las ideas de los siguientes vídeos.

## 6. Monetización y riesgos

- **Programa de Partners:** 1.000 suscriptores + 4.000 h en 12 meses, o 10 M de vistas de Shorts en 90 días. Comprueba las cifras vigentes en YouTube Studio antes de planificar con ellas.
- **Riesgo de «contenido repetitivo o producido en masa»:** YouTube no monetiza canales que parecen hechos en serie con plantillas. Cómo lo evitamos: cada guion parte de tu experiencia y de tu libro, con ejemplos distintos y opinión propia. **Tú revisas cada guion antes de producirlo**, aunque sean 2 minutos.
- **El dinero de verdad no son los anuncios:** es el libro y la formación. Un canal de 5.000 suscriptores bien segmentado vende más formación que uno de 100.000 de curiosidades.
