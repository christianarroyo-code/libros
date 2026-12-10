# Capítulo 15. Formación, investigación y escritura

> **En este capítulo:** casos para aprender cualquier cosa más rápido, enseñar mejor, investigar con rigor y escribir textos largos (incluido un libro) con Claude como editor.

🎬 **Vídeo 15.1** — "Aprende cualquier tema en una semana con Claude como tutor" · *en la zona de lectores*

---

## Bloque A — Aprender

### Caso 15.1 — Tutor personal
Project "Aprendo [tema]" con instrucciones:

```text
Eres mi tutor de [tema]. Mi nivel: [x]. Mi objetivo: [x] en [plazo].
- Explica con ejemplos de mi mundo: [tu profesión/intereses].
- Después de cada concepto, hazme una pregunta para comprobar que lo entendí.
- Si fallo, no me des la respuesta: dame una pista.
- Cada sesión empieza con un repaso de 3 preguntas de la anterior.
```

### Caso 15.2 — Plan de estudio
*"Diseña un plan de 6 semanas para pasar de [nivel] a [objetivo] dedicando 5 h/semana. Incluye recursos (verifica en la web que existen), prácticas y un proyecto final."*

### Caso 15.3 — La técnica Feynman inversa
*"Te voy a explicar [concepto] como si tú fueras un niño de 12 años. Encuentra los huecos y errores en mi explicación."*

### Caso 15.4 — Idiomas
Conversación por voz con corrección: *"Habla conmigo en inglés sobre [tema]. Al final de cada respuesta mía, corrige como máximo 2 errores importantes con explicación breve."*

### Caso 15.5 — Preparar oposiciones, certificaciones y exámenes
Project "Oposición [x]" con el temario oficial y tus apuntes:
```text
Eres mi preparador. Temario: documentos del proyecto (es la única
fuente válida; si algo no está en ellos, dilo).
- Cada día, 10 preguntas tipo test del tema que te indique, con
  4 opciones, solución razonada y referencia al apartado del temario.
- Lleva un registro de mis fallos y repite esos conceptos al cabo
  de 3 y 7 días (repaso espaciado).
- Para los temas de desarrollo, dame un esquema y corrige mis
  redacciones con los criterios de un tribunal exigente.
```

⚠️ Verifica que el temario y la normativa que subes son los vigentes para tu convocatoria: el modelo no conoce cambios posteriores a su fecha de corte.

### Caso 15.6 — Aprender de un libro o un curso
*"Estoy leyendo [libro]. Después de cada capítulo te contaré lo que he entendido. Hazme 3 preguntas para comprobarlo, relaciónalo con mi trabajo como [x] y propón un ejercicio para aplicarlo esta semana."*

## Bloque B — Enseñar

### Caso 15.7 — Diseñar una clase o curso
*"Diseña una sesión de 90 minutos sobre [tema] para [alumnos]. Objetivos de aprendizaje medibles, actividad inicial que enganche, bloques con tiempos, dinámica práctica, evaluación rápida. Materiales necesarios."*

### Caso 15.8 — Material interactivo con Artifacts
Cuestionarios con corrección automática, simuladores, tarjetas de memoria, juegos de repaso: pide un Artifact y compártelo con tus alumnos.

### Caso 15.9 — Evaluación y feedback
Rúbrica clara → Claude propone feedback para cada trabajo según la rúbrica → **tú revisas y decides la nota**.

⚠️ Revisa la política de tu centro sobre IA y protección de datos de alumnos.

## Bloque C — Investigar

### Caso 15.10 — Investigación con fuentes
Usa el modo Research o la búsqueda web:

```text
Investiga [pregunta]. Necesito: estado actual del conocimiento,
posiciones en debate, datos clave con fuente enlazada, y qué
no se sabe todavía. Prioriza fuentes primarias y recientes.
Señala cuándo una afirmación tiene una sola fuente.
```

⚠️ **Verifica siempre las citas** que vayas a usar: abre el enlace y comprueba que dice lo que Claude afirma.

### Caso 15.11 — Leer papers y documentos densos
*"Resume este artículo: pregunta de investigación, método, resultados principales con cifras, limitaciones que reconocen los autores y limitaciones que no reconocen. Después explícame el método como si no fuera experto."*

### Caso 15.12 — Síntesis de entrevistas o encuestas
Sube las transcripciones: temas recurrentes, frecuencia, citas literales representativas, contradicciones, insights inesperados.

## Bloque D — Escribir textos largos (un libro, por ejemplo)

Este libro es un caso práctico en sí mismo. El método:

1. **Concepto:** lector ideal, promesa del libro, qué lo diferencia.
2. **Índice detallado** iterado hasta que te convenza.
3. **Project del libro:** índice, guía de estilo, capítulos terminados como referencia.
4. **Capítulo a capítulo:** esquema del capítulo → borrador por secciones → **tu voz y tus experiencias** → revisión.
5. **Revisión editorial con Claude:** ritmo, repeticiones, coherencia entre capítulos, claridad.
6. **Verificación de datos.**
7. **Maquetación** (Claude Code: Markdown → PDF/EPUB).

💡 **Lo que hace valioso un libro escrito con IA:** tu experiencia, tus casos, tu opinión y tu responsabilidad sobre cada afirmación. Claude acelera; tú aportas lo que no se puede generar.

### Prompt de editor exigente
```text
Actúa como editor de no ficción. Revisa este capítulo y señala:
párrafos que no aportan, ideas repetidas de capítulos anteriores,
transiciones bruscas, afirmaciones sin respaldo, partes donde el lector
se aburrirá, y frases que suenan genéricas. No reescribas: señala y
sugiere. Sé directo.
```

## Bloque E — Más casos de formación

### Caso 15.13 — Curso online completo
Cadena de trabajo para crear un curso:

1. **Promesa y alumno:** *"Quiero crear un curso sobre [tema]. Ayúdame a definir alumno ideal, transformación prometida (de dónde a dónde) y por qué pagaría."*
2. **Temario:** módulos y lecciones con objetivo de aprendizaje cada una.
3. **Guiones** de cada lección (formato de dos columnas: texto | pantalla).
4. **Materiales:** ejercicios, plantillas, cuestionarios.
5. **Página de venta y emails** de lanzamiento (capítulo 12).
6. **Revisión pedagógica:** *"Revisa el temario como diseñador instruccional: progresión, carga cognitiva, práctica suficiente, evaluación."*

### Caso 15.14 — Adaptar materiales a la diversidad
```text
Adapta esta actividad para: 1) un alumno con dislexia (texto, formato
y tipografía), 2) un alumno con altas capacidades (reto adicional),
3) un alumno que está aprendiendo español (vocabulario y apoyos visuales).
Mantén el mismo objetivo de aprendizaje.
```

### Caso 15.15 — Formación interna en empresas
Convierte el conocimiento de la empresa en formación: *"A partir de este procedimiento interno, crea un módulo de formación de 30 minutos con explicación, 3 casos prácticos realistas, un cuestionario de 10 preguntas con explicación de cada respuesta y una guía rápida de una página."*

## Bloque F — Investigación rigurosa

*Este bloque amplía el C con un método más exigente, para trabajos académicos o informes que otros van a citar.*

### El protocolo de las tres verificaciones
Para cualquier investigación que vayas a publicar o usar en decisiones:

1. **Existencia:** ¿la fuente existe? (abre el enlace, busca el título exacto).
2. **Fidelidad:** ¿dice lo que Claude dice que dice? (lee el fragmento).
3. **Calidad:** ¿es una fuente fiable para esta afirmación? (primaria vs. secundaria, fecha, autor, posibles intereses).

Claude con búsqueda web cita fuentes, lo que facilita mucho este trabajo, pero la responsabilidad de verificar sigue siendo tuya.

### Caso 15.16 — Revisión de literatura
```text
Necesito una revisión de la literatura sobre [tema] de los últimos
[n] años. Busca estudios relevantes, agrúpalos por enfoque o
conclusión, señala consensos y controversias, tamaño y calidad de
las muestras cuando esté disponible, y huecos de investigación.
Tabla final: autor, año, método, muestra, conclusión, enlace.
```

### Caso 15.17 — Diseño de una investigación propia
Encuestas sin sesgos, guiones de entrevista, criterios de muestreo, plan de análisis. Pide: *"Revisa mi cuestionario: preguntas sesgadas, dobles, ambiguas o que inducen la respuesta. Reescríbelas."*

## Bloque G — Escritura larga: técnicas de autor

*Complementa el bloque D: allí está el proceso; aquí, técnicas para mantener la voz y el ritmo.*

### Mantener la coherencia en un texto largo
- **Biblia del proyecto** en el Project: tesis central, lector ideal, glosario de términos que usas, decisiones de estilo ("decimos 'prompt', no 'instrucción'"), lista de anécdotas ya usadas (para no repetirlas).
- **Resumen de cada capítulo terminado** (5 líneas) en un documento acumulado: así Claude sabe qué se ha dicho sin leer todo el libro cada vez.
- **Revisión de coherencia** al final: *"Lee estos resúmenes de capítulo y señala contradicciones, repeticiones y conceptos que se usan antes de explicarse."*

### Ficción y escritura creativa
Claude es un buen compañero creativo si lo usas como tal:

- Lluvia de ideas de tramas, giros y conflictos.
- Fichas de personajes con contradicciones internas.
- "Escribe esta escena desde el punto de vista de otro personaje" para descubrir matices.
- Críticas de ritmo y diálogo.
La voz, las decisiones y lo que quieres decir son tuyos. Los textos más interesantes salen cuando Claude te desafía, no cuando escribe por ti.

### El método del "borrador sucio"
Si te bloqueas: dicta o escribe sin parar lo que quieres decir, desordenado, durante 10 minutos. Pásaselo a Claude: *"Esto es mi borrador sucio. Ordénalo manteniendo mis palabras y mis ideas todo lo posible. No añadas ideas nuevas; marca con [?] lo que no se entienda."* Así el texto sigue siendo tuyo.

## Resumen

- Para aprender, usa a Claude como tutor que pregunta y corrige, no como atajo que te da la respuesta.
- Para enseñar, prepara materiales y evaluaciones con criterios claros y revisa siempre el contenido.
- Para investigar, exige fuentes, compruébalas y distingue lo verificado de lo probable.
- Para escribir textos largos, trabaja por partes con un documento de referencia y conserva tu voz.
