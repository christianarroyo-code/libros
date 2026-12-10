# Capítulo 5. Técnicas avanzadas de prompting

> **En este capítulo aprenderás:** a estructurar prompts largos con etiquetas, usar ejemplos de forma profesional, encadenar tareas, hacer que Claude se autoevalúe, controlar el formato y escribir prompts de sistema.

🎬 **Vídeo 5.1** — "Prompts de nivel profesional: etiquetas, cadenas y autoevaluación" · [QR]

---

## 5.1 Estructura con etiquetas XML

Cuando un prompt tiene varias partes (instrucciones, documentos, ejemplos, datos), Claude trabaja mejor si las separas con etiquetas tipo XML. No es programación: son simples marcadores con nombres que tú inventas.

```xml
<contexto>
Soy responsable de RR. HH. en una empresa de 80 personas.
</contexto>

<documento>
[pega aquí la política de teletrabajo actual]
</documento>

<encuesta>
[pega aquí los resultados de la encuesta a empleados]
</encuesta>

<tarea>
Propón una nueva política de teletrabajo que responda a las tres
quejas más repetidas de la encuesta sin aumentar costes.
</tarea>

<formato>
1. Resumen de las quejas (tabla)
2. Cambios propuestos (lista con justificación)
3. Nueva política redactada completa
</formato>
```

**Por qué funciona:** Claude distingue sin ambigüedad qué es instrucción y qué es material. Además puedes referirte a las partes: "según la `<encuesta>`…".

💡 **Truco:** con documentos largos, pon **los documentos arriba y la pregunta al final**. Claude responde mejor así.

💡 **Truco de las citas:** para análisis de documentos largos, pide: *"Primero extrae entre etiquetas `<citas>` los fragmentos literales relevantes; después responde basándote solo en ellas."* Reduce mucho las alucinaciones.

## 5.2 Ejemplos (*few-shot*) como un profesional

```xml
<ejemplos>
<ejemplo>
<entrada>El envío llegó tarde y la caja estaba rota.</entrada>
<salida>{"categoria": "logística", "sentimiento": "negativo", "urgencia": "media"}</salida>
</ejemplo>
<ejemplo>
<entrada>¿Tenéis la talla M en azul?</entrada>
<salida>{"categoria": "consulta producto", "sentimiento": "neutro", "urgencia": "baja"}</salida>
</ejemplo>
<ejemplo>
<entrada>Me habéis cobrado dos veces, quiero mi dinero YA.</entrada>
<salida>{"categoria": "facturación", "sentimiento": "negativo", "urgencia": "alta"}</salida>
</ejemplo>
</ejemplos>
```

Reglas de oro:
- **3–5 ejemplos** suelen bastar.
- **Variados:** que cubran casos distintos, incluidos casos límite.
- **Representativos** del caso real, no "de juguete".
- Si quieres que imite el *estilo* pero no el *contenido*, dilo.

## 5.3 Cadenas de prompts (*prompt chaining*)

Una tarea grande en una sola petición = resultado mediocre. La misma tarea en pasos encadenados = resultado excelente.

**Ejemplo: escribir un artículo de 3.000 palabras.**

1. *Investigación:* "Busca y resume las 10 ideas clave sobre X con fuentes."
2. *Ángulo:* "Propón 5 enfoques diferenciadores para un artículo dirigido a Y."
3. *Esquema:* "Con el enfoque 3, crea el esquema detallado."
4. *Redacción:* "Escribe la sección 1 siguiendo el esquema." (y así cada sección)
5. *Revisión:* "Revisa el artículo completo como editor exigente. Lista problemas."
6. *Corrección:* "Aplica las correcciones."

Tú validas entre pasos. Cada paso tiene toda la atención del modelo.

## 5.4 Autoevaluación y autocrítica

Claude es muy bueno revisando, incluso su propio trabajo, si se lo pides explícitamente.

> Antes de darme la versión final:
> 1. Escribe un primer borrador.
> 2. Critícalo como lo haría [un experto exigente] según estos criterios: [criterios].
> 3. Escribe la versión final mejorada.
> Muéstrame solo la versión final y una lista de 3 mejoras que aplicaste.

Variante **"abogado del diablo":**
> Aquí está mi plan. Encuentra los 5 puntos más débiles y explica cómo podría fallar cada uno. No seas amable.

Variante **"rúbrica":** define tú los criterios de calidad (1–10) y pide que puntúe y mejore hasta que todo esté por encima de 8.

## 5.5 Controlar el formato de salida

- **Plantilla literal:** dale la estructura exacta con huecos.
- **Formatos de datos:** "Responde solo con JSON válido, sin texto adicional, con este esquema: …".
- **Longitud:** mejor en palabras o párrafos que en "corto/largo".
- **Estilo de escritura:** el estilo del prompt contagia la respuesta. Si escribes tu prompt en prosa, tendrás más prosa; si lo llenas de viñetas, tendrás viñetas.
- **Prefijar el inicio:** "Empieza tu respuesta directamente con el titular, sin introducción."

## 5.6 Prompts de sistema

El **prompt de sistema** (o instrucciones del Project, o instrucciones personalizadas) es el "manual de empleado" que Claude lee antes de cada conversación. Estructura recomendada:

```markdown
# Rol y propósito
Eres el asistente de contenidos de [marca]. Ayudas a [quién] a [qué].

# Contexto
- Público: ...
- Productos: ...
- Voz de marca: ...

# Cómo trabajar
- Antes de escribir piezas largas, propón un esquema.
- Si falta información crítica, pregunta (máximo 3 preguntas).
- Cita la fuente cuando uses datos de los documentos del proyecto.

# Estilo
- Tuteo, frases cortas, ejemplos concretos.
- Evitar: clichés de marketing ("en el mundo actual", "llevar al siguiente nivel").

# Formato por defecto
- Posts: gancho + desarrollo + CTA.
- Emails: asunto + cuerpo de máximo 150 palabras.
```

🧰 **Recurso:** Plantillas de instrucciones para 10 tipos de Project (Anexo C).

## 5.7 Técnicas especiales

### Perspectivas múltiples
> Analiza esta decisión desde la perspectiva de: el cliente, el director financiero, el equipo que lo implementa y un competidor. Después sintetiza.

### Pre-mortem
> Imagina que estamos en diciembre y este lanzamiento ha fracasado. Escribe el informe que explica por qué. Después, lista medidas preventivas.

### El experto que discrepa
> Dame tu opinión sincera. Si crees que mi enfoque es un error, dímelo y explica por qué.

### Calibración de confianza
> Para cada afirmación, indica tu nivel de confianza (alta/media/baja) y qué tendría que verificar.

### Desbloquear creatividad
> Dame 20 ideas. Las 5 primeras serán obvias: descártalas mentalmente y esfuérzate en que las 15 siguientes sean sorprendentes.

### El modo socrático (para aprender)
> No me des la respuesta. Guíame con preguntas para que llegue yo.

## 5.8 Trabajar con documentos e imágenes

- **PDF largos:** Claude entiende texto, tablas y gráficos. Pide un "mapa" del documento primero, luego profundiza.
- **Excel/CSV:** usa la herramienta de análisis para cálculos exactos. Pide gráficos.
- **Capturas y fotos:** pizarras de reuniones, tickets, interfaces de webs (para pedir mejoras de diseño), gráficos de otros informes, apuntes a mano.
- **Varios documentos:** etiquétalos (`<contrato_2025>`, `<contrato_2026>`) y pide comparación.

🧪 **Caso práctico 5.1 — Análisis comparativo de propuestas**

Sube tres presupuestos de proveedores (o tres ofertas de trabajo, o tres seguros). Prompt:

> Tienes tres propuestas en los documentos adjuntos. 1) Extrae en una tabla todas las condiciones comparables. 2) Señala diferencias ocultas o letra pequeña. 3) Indica qué preguntaría a cada proveedor antes de decidir. 4) Recomendación razonada según mi prioridad, que es [x].

## 5.9 Resumen
- Etiquetas para separar instrucciones y material; documentos arriba, pregunta al final.
- Ejemplos variados y representativos.
- Encadena tareas complejas y valida entre pasos.
- Pide autocrítica con criterios explícitos.
- Un buen prompt de sistema convierte a Claude en un especialista permanente.
