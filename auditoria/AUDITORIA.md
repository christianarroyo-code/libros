# Auditoría de lectores de prueba: resultado y correcciones

Seis lectores de prueba **simulados** revisaron el manuscrito, cada uno con un perfil: principiante, marketing, técnico, edición, dirección y legal, y verificación de datos. Sus informes están en esta carpeta. Para validar el libro con personas reales, usa `kit-lectores-reales.md`.

## Puntuaciones iniciales

| Lector | Nota | Lo más grave que encontró |
|---|---|---|
| Principiante | 5,5 | Jerga sin explicar, capítulos técnicos sin aviso, falta una ruta para negocios sin conocimientos técnicos |
| Marketing | 5 | Casos de SEO y anuncios sin datos reales, promesas de horas ahorradas, tono de embudo de ventas |
| Técnico | 5,5 | Código de la API y de Claude Code desactualizado, sin capítulo de seguridad y permisos |
| Edición | 6,5 | Marcadores ✍️ dentro del texto, duplicados, numeración rota, capítulos sin resumen |
| Dirección y legal | 6,5 | Privacidad con planes individuales, RR. HH. y Reglamento de IA, casos ficticios con apariencia real, faltan coste y riesgos |
| Verificación de datos | — | Modelos, planes, límites, comandos y fechas legales que habían cambiado |

## Qué se ha corregido

**Datos y actualidad**
- Modelos, identificadores, contexto, planes (incluido Ultra), esfuerzo de razonamiento en lugar de «pensamiento extendido», Cowork, Claude in Chrome, instalación y comandos actuales de Claude Code. Todos los datos que caducan llevan 📅.
- Calendario del Reglamento Europeo de IA tras el Ómnibus Digital (capítulo 18.6).

**Técnico**
- Código de la API reescrito y probado: primera llamada, bucle de herramientas, salidas estructuradas con `messages.parse` y el script de clasificación de reseñas (11.13).
- Nueva sección 9.9 «Seguridad y permisos» en Claude Code y ejemplo funcional del Agent SDK (10.5).
- Capítulos técnicos marcados con 🔧 y aviso para quien no programa.

**Principiantes**
- Glosario ampliado con 17 términos (prompt, terminal, JSON, CSV, CRM, OAuth, pseudonimizar…).
- Itinerario para pequeños negocios sin conocimientos técnicos.
- Ruta sin código para fichas de producto y caso completo de tienda online (17.5).

**Marketing**
- 12.5 (SEO) parte de Search Console y herramientas propias; 12.7 (anuncios) cuenta caracteres y explica cómo testear; 12.10 (análisis) con criterios estadísticos.
- Promesas de horas ahorradas sustituidas por «mídelo tú» y la sección 20.8.
- Página de venta (21.9) sin urgencias falsas y con el derecho de desistimiento.

**Edición**
- Marcadores ✍️ retirados del texto y llevados a `PENDIENTES-AUTOR.md`.
- Numeración corregida (capítulos 3, 9, 10, 12, 14, 21, 22), duplicados fusionados (3.4/3.10, 6.5/6.11, 9.10/9.17) y referencias cruzadas entre los bloques del capítulo 15.
- Resumen en todos los capítulos.

**Dirección y legal**
- Privacidad reescrita (capítulos 6 y 18): sin datos de terceros en planes individuales, pseudonimizar no es anonimizar.
- RR. HH. (17.7): alto riesgo, RGPD art. 22, representantes de los trabajadores.
- Casos ficticios marcados como tales y nombres de negocios cambiados por otros inventados.
- Nuevo Anexo K: coste total con escenarios, matriz de riesgos, diligencia debida del proveedor, RACI y plan de incidentes.
- Créditos: declaración de uso de IA, aviso de casos ficticios y de que no es asesoramiento profesional.

**Kit y marca**
- Las 8 Skills incluyen ejemplo y requisitos; `propuesta-comercial` trae un script de totales probado; `investigacion-cliente` limitada a información profesional; ZIP regenerados.
- Formulario de la página de enlaces con información de privacidad y casilla de consentimiento comercial separada; borrador de la web actualizado con el nuevo subtítulo.

## Qué queda (solo puede hacerlo el autor)

Ver `PENDIENTES-AUTOR.md`: experiencia propia en 17 puntos, capturas, vídeos, páginas de lectores, revisión legal y fiscal, decisión de título, comprobación final de fechas y testimonios reales.

## Siguiente paso recomendado

Pasa el libro a 5–8 lectores reales con `kit-lectores-reales.md` cuando hayas completado tu experiencia propia y las capturas. Los lectores simulados detectan fallos de contenido; solo los reales dicen si el libro se entiende y si lo comprarían.
