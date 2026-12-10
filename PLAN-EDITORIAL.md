# Plan editorial: ¿puede funcionar? Mi opinión honesta

## Veredicto corto

**Sí puede funcionar**, y la combinación libro + vídeos + audiolibro + recursos es buena idea. Pero tiene un riesgo enorme que hay que diseñar desde el principio: **Claude cambia cada pocos meses**. Un libro "cerrado" sobre una herramienta de IA envejece rápido. La solución no es renunciar, sino venderlo como **libro vivo**.

## Lo que está bien de tu idea

1. **Libro de verdad, no ebook de 30 páginas.** Diferencia clara frente a la mayoría de productos de IA que se venden en internet. Justifica precio más alto.
2. **Casos prácticos y trucos.** Es lo que la gente paga; la teoría está gratis en la documentación oficial.
3. **Skills y herramientas extra.** Es el mejor diferenciador: el comprador no solo aprende, se lleva cosas que funcionan desde el día uno.
4. **Vídeos enlazados.** Hay cosas (Claude Code, configurar conectores, Skills) que se entienden 10 veces mejor viéndolas.

## Lo que cambiaría o mejoraría

| Tema | Riesgo | Propuesta |
|---|---|---|
| Caducidad | Nombres de modelos, precios y menús cambian | Separar **principios** (no caducan) de **detalles de interfaz** (caducan). Los detalles van en una web de actualizaciones enlazada por QR. Ediciones versionadas: 2027.1, 2027.2… |
| Audiolibro | Un libro con código, tablas y prompts largos se escucha mal | No leer el libro tal cual: hacer una **versión adaptada para audio** (ver `multimedia/audiolibro/`). Los prompts largos se remiten al PDF descargable. |
| Vídeos | Grabar 100 vídeos antes de lanzar retrasa todo | Lanzar con ~20 vídeos clave (los que tienen demostración visual). Añadir más después: sirve como argumento de "actualizaciones incluidas". |
| Marca | Usar "Claude" en el título puede dar problemas si parece oficial | Título descriptivo + aviso "obra independiente, no afiliada a Anthropic". Nada de logos de Anthropic en portada. |
| Precisión | Inventar funciones o precios destruye la credibilidad | Cada dato marcado con ⚠️ **VERIFICAR** en el manuscrito debe comprobarse en la documentación oficial justo antes de publicar. |
| Público | "Para todos" acaba siendo para nadie | Lector principal: profesional no técnico que quiere sacar partido real (marketing, negocio, freelance, educación) + partes avanzadas para técnicos (Claude Code, API). Itinerarios de lectura según perfil. |
| Generado con IA | Un libro sobre Claude escrito por Claude: el lector lo nota si no hay voz propia | **Imprescindible** que añadas tus propias experiencias, capturas reales, resultados de tus casos y tu tono. Te dejo marcadores `✍️ TU EXPERIENCIA` donde encajan anécdotas personales. Esto es lo que hace que valga dinero. |

## Producto recomendado (escalera de precios)

| Pack | Contenido | Precio orientativo |
|---|---|---|
| Básico | Libro PDF + EPUB | 19–29 € |
| Completo | Libro + audiolibro + vídeos + kit de Skills y plantillas | 49–79 € |
| Pro | Completo + actualizaciones 12 meses + comunidad/sesión en directo mensual | 99–149 € o suscripción |

Lanzamiento sugerido: preventa con descuento a tu lista de correo con el capítulo 1 gratis como lead magnet.

## Hoja de ruta

1. ✅ Estructura, índice y manuscrito base: 19 capítulos + 5 anexos (~19.500 palabras, ~150 páginas A5 maquetadas), kit de 8 Skills, plantillas, plan de vídeos, guía de audiolibro y script de maquetación (`./maquetar.sh`).
1b. ✅ **Ampliación a ~49.000 palabras** (rango de libro de no ficción estándar): 22 capítulos + introducción + 10 anexos (A–J), más de 150 prompts, más de 100 casos prácticos, ejemplos de antes y después, preguntas frecuentes por capítulo, reto de 30 días, autoevaluación y proyecto integrador.
2. ⬜ Tu revisión: añadir experiencias personales (marcadores ✍️) y capturas de pantalla.
3. ⬜ Verificar todos los datos marcados ⚠️ contra la documentación oficial vigente.
4. ⬜ Grabar los vídeos prioritarios (lista en `multimedia/videos/plan-de-videos.md`).
5. ⬜ Maquetación (recomendado: Markdown → Pandoc/Typst → PDF y EPUB).
6. ⬜ Audiolibro adaptado (voz propia o voz sintética con licencia comercial).
7. ⬜ Página de venta, preventa, lanzamiento.
8. ⬜ Ciclo de actualización trimestral.
