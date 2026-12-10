# Anexo I. Proyecto final integrador: un negocio completo con Claude

Este proyecto reúne todo el libro en un solo caso guiado. Puedes seguirlo con el negocio ficticio que proponemos o, mejor aún, con el tuyo.

## El caso

**"Raíz Cerámica"** es un taller de cerámica en Granada. Su dueña, Lucía, da clases presenciales (iniciación, torno, esmaltes), vende piezas en una tienda online pequeña y quiere lanzar un curso online. Trabaja sola con una ayudante a media jornada. Su problema: dedica la mitad de su tiempo a correos, redes, administración y presupuestos, y no le queda tiempo para crear ni para el curso.

**Objetivo del proyecto:** en cuatro semanas, liberar 10 horas semanales y tener el curso online listo para preventa.

## Fase 1 — Base (capítulos 4–6)

**1.1 Preferencias.** Lucía configura su perfil: ceramista y profesora en Granada, español de España, tono cercano, le interesan soluciones sencillas y baratas, que le diga si una idea no es buena.

**1.2 Manual de voz** (caso 12.14). Sube 8 publicaciones suyas que funcionaron y 3 textos de competidores que no le gustan. Resultado: personalidad "cálida pero no cursi, artesana pero no antigua, cercana pero profesional"; palabras que usa ("barro", "manos", "tiempo") y que evita ("experiencia única", "mágico").

**1.3 Projects.**

- "Raíz — Marca y comunicación": manual de voz, catálogo de clases y precios, 10 mejores posts, FAQ.
- "Raíz — Curso online": idea, alumno ideal, notas.
- "Raíz — Administración": tarifas, proveedores, condiciones.

**Comprobación:** pide en el Project de marca "un post anunciando las plazas de septiembre del curso de torno" y verifica que suena a Lucía sin retoques importantes.

## Fase 2 — Skills (capítulo 7)

Lucía identifica sus tareas más repetitivas (auditoría del capítulo 19.2):

| Tarea | Horas/semana | Decisión |
|---|---|---|
| Responder consultas de clases por email e Instagram | 4 | Skill + Project |
| Presupuestos para talleres de empresa y despedidas | 2 | Skill con script de precios |
| Publicaciones en redes | 3 | Skill de reciclaje + calendario |
| Descripciones de piezas de la tienda | 1,5 | Skill |
| Administración y facturas | 2 | Claude Code |

**Skills creadas:**

1. `respuesta-consultas-raiz`: detecta qué quiere la persona (iniciación, torno, regalo, grupo), responde con fechas y plazas del documento del Project, y termina siempre con un siguiente paso claro.
2. `presupuesto-taller-grupo`: pregunta número de personas, duración, fecha y si incluyen cocción y envío de piezas; calcula con un script; genera el presupuesto con la plantilla.
3. `ficha-pieza`: a partir de una foto y cuatro datos (medidas, tipo de barro, esmalte, uso), escribe la descripción con la voz de la marca.
4. `reciclaje-contenido` del kit, adaptada a su voz.

**Comprobación:** cada Skill se prueba en un chat nuevo con 3 casos reales.

## Fase 3 — Conectores y automatización (capítulos 8 y 10)

- **Conectores:** correo, calendario, Drive y la tienda online (si tiene conector disponible).
- **Briefing diario** (tarea programada a las 8:00): consultas nuevas con borradores de respuesta usando la Skill, clases del día con lista de asistentes, pedidos de la tienda pendientes de envío.
- **Automatización de consultas web** (plataforma no-code, receta 2 del capítulo 10): formulario de la web → clasificación → borrador de respuesta → aviso si es un grupo grande (mayor valor).

**Regla:** todo en modo borrador durante el primer mes.

## Fase 4 — Claude Code (capítulo 9)

- **Facturas de proveedores:** script mensual que procesa los PDF y genera el Excel para la gestoría (sección 9.14).
- **Web:** nueva página de cursos con calendario de plazas y la calculadora de presupuestos para grupos (un Artifact convertido en página real).
- **CLAUDE.md** de la web con estructura, estilo y reglas.

## Fase 5 — El curso online (capítulos 15 y 21)

1. **Validación:** encuesta a 300 suscriptores y alumnos (Claude la redacta) + 8 llamadas. Descubre que el público quiere "cerámica sin torno en casa", no un curso de torno.
2. **Diseño:** curso "Cerámica en tu cocina: 6 semanas, 6 piezas", con lista de materiales asequible.
3. **Producción:** guiones de cada lección con la Skill guion-video, fichas descargables, cuestionarios en Artifacts, comunidad.
4. **Lanzamiento:** página de venta (estructura del capítulo 21.9), secuencia de emails (caso 12.6), plan de 3 semanas (capítulo 21.3, paso 6).
5. **Preventa** con 30 plazas a precio de lanzamiento para validar antes de grabar todo.

## Fase 6 — Seguridad y sistema (capítulos 18 y 19)

- Revisión con la tabla del capítulo 18.11.
- Nada de datos de alumnos fuera de las herramientas aprobadas.
- Documento "Mi sistema con Claude" con Projects, Skills, conectores y automatizaciones.
- Revisión mensual en el calendario.

## Resultado (ilustrativo)

| Indicador | Antes | Después de 4 semanas |
|---|---|---|
| Horas semanales en tareas repetitivas | 12,5 | 3–4 (revisión) |
| Tiempo de respuesta a consultas | 1–2 días | Mismo día |
| Publicaciones semanales | 1–2 irregulares | 4 planificadas |
| Curso online | Idea | Validado, en preventa |

Lo que **no** cambió: Lucía sigue dando las clases, creando las piezas, hablando con sus alumnos y decidiendo hacia dónde va su negocio. Eso es lo que hace única a Raíz Cerámica; Claude ha despejado el camino para que tenga tiempo de hacerlo.

## Tu turno

Copia esta estructura con tu negocio o tu trabajo:

| Fase | Mi versión | Fecha objetivo |
|---|---|---|
| 1. Base: preferencias, voz, Projects | | |
| 2. Skills de mis 3–5 tareas más repetitivas | | |
| 3. Conectores y primera automatización | | |
| 4. Claude Code para archivos y web | | |
| 5. Mi proyecto nuevo (producto, servicio, mejora) | | |
| 6. Seguridad y documentación del sistema | | |
