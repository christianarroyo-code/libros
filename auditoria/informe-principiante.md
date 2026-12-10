# Informe de lectura: perfil principiante (Marta, tienda de decoración, Zaragoza)

Me he leído el libro entero, incluidos los anexos. Lo compré para ahorrar tiempo en mi tienda (emails, fichas de producto, redes, atención al cliente). Os cuento lo que me ha pasado con él, sin adornos.

## 1. Dónde me pierdo

**Lo primero que vi fueron los restos de borrador.** Antes de llegar a ningún concepto me encontré "[Nombre del autor]" en la portada (línea 5), 45 avisos "⚠️ VERIFICAR… antes de publicar" (por ejemplo cap. 1.2: "VERIFICAR el tamaño vigente… antes de publicar"; cap. 2.4: "No incluyas cifras en el libro impreso"), 17 recuadros "✍️ TU EXPERIENCIA — *Cuenta aquí…*" y 26 "[QR]" sin código. Por 49 € me dio la sensación de haber comprado un borrador. Y además el título del libro aparece dos veces seguidas (líneas 1 y 43).

**Hay palabras que se usan antes de explicarlas, o que no se explican nunca:**
- Cap. 1.3: "trabajo agéntico" y "Model Context Protocol (MCP)" salen en el capítulo 1 y no se explican hasta el 8.
- Cap. 1.5: "pídele que use la herramienta de análisis o ejecución de código". No sé qué es ni dónde se activa, y esa frase se repite en más de 15 casos (4.7, 12.10, 13.8, 17.4.1…).
- Cap. 3.1: "Claude Code | Agente que trabaja con archivos, terminal y código". La terminal no se explica hasta el 9.11, seis capítulos más tarde.
- Cap. 5.1–5.2: "etiquetas XML" y un ejemplo en JSON (`{"categoria": "logística"…}`) sin decir qué es JSON. En 5.6 aparece un bloque "```markdown" sin explicar qué es Markdown.
- Cap. 7.3: "cabecera (*frontmatter*) en formato YAML", `scripts/calcular_precio.py`, y en 7.7 `~/.claude/skills/`, "endpoint", "repositorio (Git)". Ahí el capítulo pasa de "procedimiento de empresa" a jerga de programador en una sola página.
- Cap. 8.2: "OAuth", "SDK". Cap. 12: KPI, CTA, lead magnet, preview text, H2/H3, meta description, GEO/AEO, A/B. Cap. 13.19: "ABC o RFM".
- **El glosario (Anexo D) no incluye** terminal, JSON, XML, Markdown, CSV, CRM, KPI, CTA, SEO, lead, script, Git/commit, repositorio ni, aunque parezca mentira, la palabra "prompt".

**Saltos de dificultad.** Hasta el capítulo 6 lo sigo bien. El 7 se me cae a mitad. El 9 me promete en la entrada "aunque no seas programador", pero en 9.3 dice "Inicia Claude Code en ella" sin decir cómo, en 9.1 la instalación es "⚠️ VERIFICAR el comando de instalación vigente… (con npm)" y luego llegan hooks, subagentes y *git worktrees*. El 11 (API, Python, `pip install`) me resulta ilegible.

## 2. Qué me engancha y qué me sobra

**Me engancha:**
- Cap. 4 (CLARO), lo mejor del libro. El ejemplo de la vela "Higuera de Agosto" (4.7) podría ser de mi tienda.
- Cap. 6, sobre todo la plantilla de preferencias (6.2), el caso 6.1 (Project de marca) y la plantilla de relevo (6.11).
- Cap. 3.12 ("Tu primera hora"), aunque le faltan pantallas.
- Cap. 2.6 (la tienda de café con las ventas caídas), porque me veo reflejada.
- Cap. 12 y 13, con prompts que puedo copiar tal cual.
- Cap. 16 y 18.9 (errores reales).

**Me sobra o me aburre:**
- Cap. 11 (API) y cap. 14 (desarrollo de software): unas 900 líneas que no puedo usar.
- Cap. 20 (implantación en empresas de 12+ personas): no es mi caso.
- Cap. 1.6 (historia de versiones de modelos) y 2.7 (el triángulo).
- Cap. 10.5–10.7 y 10.14 (SDK, multiagente).
- Cap. 21.6 y 21.9 me sentaron mal: el libro me cuenta que se escribió con Claude y me enseña la plantilla de página de venta "para vender un libro como este", con el capítulo 1 como gancho a cambio del email. Me sentí parte del embudo de ventas, no lectora.

## 3. Casos prácticos

**Los haría mañana:** 4.7 (fichas de producto), 6.1 (Project de marca), 12.1 (cliente ideal a partir de mis reseñas), 12.3 (un mes de posts), 12.4 (quitar el "tono IA"), 12.14 (manual de voz), 12.16 (carrusel), 12.17 (calendario con fechas clave), 12.20 (comentarios), 13.18 (seguimientos), 13.20 (cobros), 16.6 (entender la factura de la luz), 17.5.3 (escaparate con foto) y prompts 125–130 del Anexo A.

**No sé cómo ejecutarlos:**
- **17.5.1, fichas de producto a escala.** Es justo lo que más tiempo me ahorraría, y la única indicación es "Con la API o Claude Code". No hay ningún camino sin programar.
- 9.1 y 9.13 (procesar facturas a Excel): me encantaría, pero no sé instalar Claude Code.
- 9.2: "Sigue el vídeo 9.3", y no hay vídeo.
- 7.10, paso 4: "Instala la Skill". En 7.7 y en el Anexo B la ruta es "Configuración → Skills/Capacidades → … ⚠️ VERIFICAR".
- 8.3, conectar mi tienda: "Configuración → Conectores… ⚠️ VERIFICAR". No se nombra ninguna plataforma de tienda online concreta.
- 10.8 (Zapier/Make): "los nombres de los módulos varían". Y en 10.13 me entero de que además necesito pagar la API aparte.
- 10.9, tareas programadas: "⚠️ VERIFICAR disponibilidad y nombre de la función".

## 4. Qué falta: capturas, pasos y ejemplos

- **El libro no tiene ni una sola imagen**, cero capturas. Para alguien como yo es lo más grave. Las necesito en: 3.12 (activar la verificación en dos pasos, preferencias, crear un Project), 3.4 (dónde aparece un Artifact y cómo se publica), 3.2 (dónde está el botón de búsqueda web y el de "análisis"), 6.2 (dónde se pegan las preferencias), 7.7 (subir un ZIP), 8.3 (conectar Gmail) y 9.11 (cómo se ve una terminal).
- Faltan ejemplos de resultado. Solo el 12.13 enseña el antes y el después. En el 4.2, por ejemplo, me gustaría ver el email de la academia que sale de verdad.
- Falta un caso de comercio online completo, al estilo de 6.7 (la clínica). El 17.5 tiene cuatro casos de dos líneas.

## 5. ¿Vale 49 €?

Ahora mismo no. El contenido útil para mí (caps. 3, 4, 6, 12, 13, 16 y el Anexo A) vale unos 20–25 €. El resto o no me sirve o no lo puedo ejecutar, y los marcadores de borrador me quitan confianza. Lo recomendaría si: (a) quitan todos los VERIFICAR, TU EXPERIENCIA y [QR]; (b) añaden capturas en los primeros pasos; (c) incluyen un itinerario y un caso completo de tienda online sin código; y (d) existen de verdad el kit, los vídeos y la web que se prometen.

## 6. Repeticiones molestas

- "Empieza un chat nuevo con un resumen" sale en 1.2, 2.4, 3.2, 4.4, 6.5, 6.11, 18.1, 18.2 y el Anexo G.
- "Pide que te pregunte antes de empezar" aparece en 4.3 (punto 9), 4.5, 4.10, 5.10, Anexo A n.º 1 y el día 3 del Anexo F.
- "Haz la tarea con Claude y conviértela en Skill" se repite en 4.6, 7.6, 7.10, 15.13 y 21.4.
- El briefing matinal está en 1.9, 8.4, 8.7, 10.4 (receta 1), 10.9, 16.2, 19.10 y el Anexo I.
- Hay tres planes de 30 días que se solapan (19.3, Anexo F y Anexo I) y errores de numeración (cap. 14: 14.2 → 14.4 → 14.3; dos "21.10").

## 7. Nota global: **5,5 / 10**

Un 8 en los capítulos 4–6 y un 3 en "usabilidad para principiantes" de la Parte III. Prometéis "No necesitas conocimientos técnicos" (Introducción) y el libro no lo cumple a partir del capítulo 7.

## Las 10 mejoras más importantes (por prioridad)

1. **Eliminar todos los marcadores de borrador.** Hay 45 "⚠️ VERIFICAR", 17 "✍️ TU EXPERIENCIA", 26 "[QR]", "[Nombre del autor]" (l. 5) y los enlaces "[tuweb.com/…]" (Anexo J). Propuesta: sustituirlos por datos verificados y con fecha ("a diciembre de 2026, el menú es…") o borrarlos. Rellenar las anécdotas o quitar los recuadros.
2. **Añadir capturas de pantalla numeradas** en 3.12, 3.2, 3.4, 6.2, 6.4, 7.7/Anexo B, 8.3 y 9.11. Bastan 15–20 capturas con flechas para cubrir el 80 % de mis bloqueos.
3. **Crear un itinerario "Pequeño negocio sin conocimientos técnicos"** en la tabla de "Cómo usar este libro" (l. 23–29): caps. 1, 3, 4, 6, 12, 13, 16, 17.5, 18 y los Anexos A y F, con la indicación expresa "sáltate 9, 11 y 14". Marcar también los capítulos y secciones técnicos con un icono (🔧) en el índice y en cada título.
4. **Ampliar el glosario (Anexo D)** con prompt, terminal, JSON, XML, Markdown, CSV, CRM, SEO, KPI, CTA, lead, script, Git/commit, repositorio y OAuth. Y la primera vez que aparezca cada término, una aclaración entre paréntesis (por ejemplo en 1.3 con MCP y en 5.2 con JSON).
5. **Explicar en el cap. 3.2 qué es la "herramienta de análisis" y cómo se activa** (con captura). Es una dependencia de más de 15 casos posteriores.
6. **Ofrecer una vía sin código para 17.5.1** (fichas a escala): por ejemplo, "sube el CSV al chat con la herramienta de análisis y pide un Excel de vuelta en lotes de 30", con el prompt completo y un ejemplo de resultado.
7. **Desarrollar un caso completo de e-commerce** del nivel de 6.7 o del Anexo I: Project de atención al cliente con políticas de envío y devolución, fichas de producto, reseñas, campañas estacionales y conector de la tienda, nombrando las plataformas habituales en España.
8. **Reescribir el inicio del cap. 9 para no programadores.** Mover 9.11 (terminal) antes de 9.3, dar la instalación paso a paso o la versión de escritorio con capturas, y sacar 9.6–9.8 y 9.16 a un apartado "Avanzado". Lo mismo en 7.3: primero la Skill creada desde el chat (7.6) y después la anatomía técnica.
9. **Mostrar resultados reales.** Al menos en 4.2, 4.7, 6.1, 12.3 y 13.18, el texto que devolvió Claude, como hace 12.13. Es lo que convence a un principiante.
10. **Recortar repeticiones y unificar planes.** Dejar un solo plan de 30 días (fusionar 19.3 y el Anexo F, con remisión al Anexo I) y una sola explicación del relevo (6.11) y del briefing (8.4), con referencias cruzadas. Corregir la numeración del cap. 14 y la doble 21.10. Rebajar el tono de embudo de 21.9 o sacarlo del libro.
