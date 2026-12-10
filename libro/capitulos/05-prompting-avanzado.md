# Capítulo 5. Técnicas avanzadas de prompting

> **En este capítulo aprenderás:** a estructurar prompts largos con etiquetas, usar ejemplos de forma profesional, encadenar tareas, hacer que Claude se autoevalúe, controlar el formato y escribir prompts de sistema.

🎬 **Vídeo 5.1** — "Prompts de nivel profesional: etiquetas, cadenas y autoevaluación" · *en la zona de lectores*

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
- **Formatos de datos** (JSON es un formato de texto para datos que leen los programas; ver glosario): "Responde solo con JSON válido, sin texto adicional, con este esquema: …".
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

🧰 **Recurso:** Plantillas de instrucciones de Project (Anexo C: genérica, voz de marca, tutor y consejero de negocio).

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

## 5.9 Prompting con imágenes: cómo sacarles partido

Claude "ve" imágenes con gran detalle, pero sigue necesitando contexto sobre qué buscar.

**Capturas de pantalla de webs o apps**
> Esta es la página de inicio de mi tienda (captura). Analízala como experto en conversión: qué ve el usuario en los primeros 3 segundos, qué le confunde, qué le falta para comprar. Propón 5 cambios priorizados.

**Gráficos de informes**
> Este gráfico es del informe de ventas que me ha pasado mi socio. Explícame qué muestra, si la escala o el formato pueden inducir a error, y qué preguntas le haría.

**Documentos fotografiados**
> Transcribe este ticket/albarán a una tabla (producto, cantidad, precio unitario, total) y comprueba que la suma es correcta.

**Diseños y bocetos**
> Este es un boceto a mano de la app que quiero. Conviértelo en un prototipo interactivo (Artifact) respetando la disposición.

**Comparación de imágenes**
> Estas son dos versiones del anuncio. ¿Cuál comunica mejor el beneficio principal en un vistazo y por qué? ¿Qué tomarías de cada una?

💡 **Trucos:**

- Si la imagen tiene mucho texto pequeño, súbela en la máxima resolución disponible o recórtala por zonas.
- Indica qué parte es importante: "fíjate en la tabla de la esquina inferior derecha".
- Para extraer datos de imágenes, pide siempre que señale lo que no se lee con claridad en lugar de adivinarlo.

⚠️ Claude no identifica a personas por su cara. Y no subas imágenes con datos personales de terceros sin necesidad.

## 5.10 Ejemplo completo: una cadena de 6 pasos de principio a fin

Veamos una cadena real para crear un **webinar de captación** para una asesoría fiscal que trabaja con autónomos.

**Paso 1 — Descubrimiento.**
> Soy asesora fiscal para autónomos (diseñadores, programadores, fotógrafos). Quiero un webinar gratuito de 45 minutos que capte clientes para mi servicio de gestión trimestral (60 €/mes). Hazme 6 preguntas para entender bien a mi público antes de proponer nada.

*Claude pregunta por el nivel de conocimiento de los autónomos, sus mayores miedos, objeciones al precio, qué hace diferente a la asesoría, etc. Respondes.*

**Paso 2 — Ángulos.**
> Con mis respuestas, propón 5 títulos y enfoques distintos para el webinar. Para cada uno: promesa, por qué atraería a mi público y riesgo.

*Eliges: "Los 7 gastos que puedes deducir y casi nadie deduce (y los 3 que Hacienda revisa siempre)".*

**Paso 3 — Estructura.**
> Desarrolla la estructura minuto a minuto del enfoque 2. Incluye el momento de transición hacia la oferta sin que parezca una venta agresiva.

**Paso 4 — Contenido por bloques.**
> Escribe el guion del bloque 2 (los 7 gastos) con un ejemplo numérico para cada uno.

*Aquí verificas cada dato fiscal: ⚠️ la normativa cambia y es tu responsabilidad profesional.*

**Paso 5 — Revisión crítica.**
> Revisa el guion completo como si fueras un autónomo escéptico que ha visto 20 webinars de este tipo. ¿En qué momentos desconectarías? ¿Dónde huele a venta? ¿Qué te haría confiar?

**Paso 6 — Derivados.**
> A partir del guion final, crea: la página de registro, 3 emails de recordatorio, 1 email posterior con la grabación y la oferta, y 5 posts para promocionarlo.

En una tarde tienes un webinar completo, coherente y con tu conocimiento experto como base. Cada paso tuvo la atención completa del modelo y tu validación.

## 5.11 Plantillas de etiquetas reutilizables

Algunas estructuras que funcionan especialmente bien:

### Análisis de documento
```xml
<documento>[...]</documento>
<objetivo>Qué necesito decidir o entender</objetivo>
<instrucciones>
1. Extrae en <citas> los fragmentos relevantes, literales.
2. Analiza basándote solo en las citas.
3. Señala lo que el documento NO dice y debería decir.
</instrucciones>
```

### Generación con estilo de referencia
```xml
<referencias_de_estilo>
[2–3 textos tuyos]
</referencias_de_estilo>
<qué_imitar>Ritmo, longitud de frases, humor, tratamiento de tú</qué_imitar>
<qué_no_imitar>Los temas: el nuevo texto trata de otra cosa</qué_no_imitar>
<encargo>[...]</encargo>
```

### Comparación
```xml
<opcion_a>[...]</opcion_a>
<opcion_b>[...]</opcion_b>
<criterios>Coste, riesgo, tiempo de implantación, impacto en clientes</criterios>
<tarea>Compara por criterio en tabla y recomienda según mi prioridad: [x]</tarea>
```

### Respuesta a un cliente
```xml
<mensaje_cliente>[...]</mensaje_cliente>
<historial>[pedidos, incidencias previas]</historial>
<politica>[lo que podemos y no podemos ofrecer]</politica>
<tarea>Respuesta empática, resolutiva, máximo 120 palabras</tarea>
```

## 5.12 Pensamiento guiado

Además del razonamiento automático del modelo, puedes guiar *cómo* piensa Claude:

> Antes de responder, en un bloque <razonamiento>:
> 1. Identifica qué me preocupa realmente detrás de la pregunta.
> 2. Lista los factores relevantes y los que faltan.
> 3. Considera al menos dos enfoques opuestos.
> 4. Elige y justifica.
> Después, en <respuesta>, dame solo la conclusión y los pasos.

Útil cuando quieres revisar el razonamiento o cuando la respuesta final debe ser corta pero bien fundamentada. Con los modelos actuales, que ya razonan por su cuenta, instrucciones de alto nivel ("piensa a fondo en los riesgos antes de responder") suelen funcionar mejor que guiones paso a paso muy rígidos.

## 5.13 Prompts largos: cómo mantenerlos legibles

Cuando un prompt de sistema o una Skill crece, se vuelve difícil de mantener. Reglas:

1. **Secciones con títulos** (Markdown o etiquetas).
2. **Lo más importante, arriba.** Rol y objetivo primero.
3. **Sin repeticiones.** Si una regla aparece dos veces con matices distintos, Claude puede confundirse.
4. **Ejemplos aparte**, en su propia sección.
5. **Revisión periódica:** elimina reglas que ya no hacen falta. Cada regla innecesaria es ruido.
6. **Pide a Claude que lo revise:** "Revisa este prompt de sistema: contradicciones, ambigüedades, reglas redundantes, y propón una versión más corta que conserve todo lo importante."

## 5.14 Errores avanzados

- **Sobreingeniería:** prompts de tres páginas para tareas sencillas. Empieza simple y añade solo lo que resuelva un fallo observado.
- **Ejemplos demasiado parecidos:** el resultado se vuelve monótono.
- **Pedir JSON y texto a la vez sin separarlos:** usa etiquetas para cada parte o pide solo una.
- **Cadenas sin validación:** si no revisas entre pasos, un error del paso 2 se propaga hasta el 6.
- **Autocrítica sin criterios:** "mejóralo" produce cambios aleatorios. Define qué es mejor.

## 5.15 Resumen
- Etiquetas para separar instrucciones y material; documentos arriba, pregunta al final.
- Ejemplos variados y representativos.
- Encadena tareas complejas y valida entre pasos.
- Pide autocrítica con criterios explícitos.
- Un buen prompt de sistema convierte a Claude en un especialista permanente.
