# Capítulo 1. Qué es Claude y por qué cambia tu forma de trabajar

> **En este capítulo aprenderás:** qué es realmente Claude, cómo "piensa" un modelo de lenguaje, qué lo diferencia de otros asistentes, y el cambio de mentalidad que separa a quien lo usa como buscador de quien lo usa como equipo.

🎬 **Vídeo 1.1** — "Claude en 5 minutos: lo que nadie te explica al empezar" · *en la zona de lectores*

---

## 1.1 Un compañero de trabajo, no un buscador

La mayoría de personas que prueban Claude por primera vez lo usan como un Google más educado: escriben una pregunta corta, leen la respuesta y cierran la pestaña. Es como contratar a un consultor brillante y pedirle solo la hora.

Claude es un **modelo de lenguaje grande** (LLM, *Large Language Model*) desarrollado por Anthropic, una empresa de investigación en IA fundada en 2021 con un enfoque explícito en la seguridad. Pero esa definición técnica no te dice lo importante. Lo importante es esto:

> **Claude es mejor cuanto mejor le explicas el trabajo.** Igual que una persona muy capaz que acaba de entrar en tu empresa.

Si a un nuevo empleado le dices "hazme un post", te hará un post genérico. Si le dices para quién es, qué quieres conseguir, qué tono usa tu marca, qué no te gusta y le enseñas tres posts que funcionaron, te hará algo que parece tuyo. Con Claude pasa exactamente lo mismo. Todo este libro es, en el fondo, el desarrollo de esa idea.

## 1.2 Cómo funciona por dentro (lo justo para usarlo mejor)

No necesitas saber matemáticas para dominar Claude, pero sí entender cuatro ideas que explican el 90 % de sus comportamientos.

### Idea 1: predice texto, pero a una escala que produce razonamiento

Un modelo de lenguaje se entrena con enormes cantidades de texto para predecir qué viene después. Dicho así suena simple, pero para predecir bien la siguiente línea de una demostración matemática, de un contrato o de un programa, el modelo ha tenido que aprender estructuras de razonamiento. Después, un entrenamiento adicional (con retroalimentación humana y con principios escritos, lo que Anthropic llama *Constitutional AI*) lo convierte en un asistente útil, honesto y que evita causar daño.

**Consecuencia práctica:** Claude responde según el *contexto* que le das. Cambia el contexto y cambia la respuesta.

### Idea 2: la ventana de contexto es su memoria de trabajo

Todo lo que Claude "ve" en una conversación —tus mensajes, sus respuestas, los archivos que subes, las instrucciones del Project— cabe en lo que se llama **ventana de contexto**. Se mide en *tokens* (fragmentos de palabra; con los modelos actuales, una palabra en español son unos 2 tokens de media).

Las ventanas de contexto de Claude son muy grandes: en los modelos actuales, **1 millón de tokens**, del orden de 1.500 páginas en español. Caben libros enteros, bases de código o decenas de documentos. 📅 El tamaño disponible puede variar según el plan y la superficie; la cifra vigente está en la documentación oficial.

**Consecuencias prácticas:**

- Claude no recuerda conversaciones anteriores salvo que uses funciones de memoria o Projects (capítulo 6).
- En conversaciones muy largas, la calidad puede degradarse: es mejor empezar un chat nuevo con un buen resumen que arrastrar 200 mensajes.
- Lo que no está en el contexto, no existe para Claude. Si no le das el dato, lo supondrá.

### Idea 3: no "sabe" que no sabe (salvo que se lo pidas)

Claude puede equivocarse con seguridad aparente, sobre todo con datos muy concretos: cifras, fechas, citas, referencias bibliográficas, nombres de funciones de software poco conocidas. A esto se le llama **alucinación**. Los modelos actuales alucinan bastante menos que los de hace dos años, y Claude está entrenado para reconocer la incertidumbre, pero el riesgo no es cero.

**Consecuencia práctica:** para datos que importan, dale tú las fuentes, activa la búsqueda web o pídele que distinga entre lo que sabe con seguridad y lo que supone.

### Idea 4: tiene fecha de corte

Cada modelo se entrena con datos hasta una fecha (*knowledge cutoff*). Lo que haya pasado después no lo sabe, salvo que use búsqueda web o tú se lo proporciones.

💡 **Truco:** Si vas a hablar de algo reciente, empieza con "Busca en la web…" o pega tú la información. Te ahorrarás respuestas desactualizadas.

## 1.3 Qué hace especial a Claude

Sin entrar en comparativas que caducan en semanas, hay rasgos que han sido consistentes en Claude a lo largo de sus generaciones:

1. **Escritura natural y matizada.** Es especialmente fuerte en redacción larga, tono y estilo. Por eso es una herramienta favorita de escritores, marketers y comunicadores.
2. **Seguir instrucciones complejas.** Responde muy bien a instrucciones largas y estructuradas, con muchas restricciones a la vez.
3. **Programación y trabajo agéntico** (trabajar como un agente: encadenar pasos y usar herramientas por su cuenta). Claude es una referencia en tareas de programación y en trabajar de forma autónoma durante largos periodos (capítulos 9 y 10).
4. **Documentos largos.** Analizar contratos, informes o libros completos de una sola vez.
5. **Carácter.** Anthropic ha cuidado deliberadamente su personalidad: curioso, directo, honesto cuando no está de acuerdo contigo. Esto es útil: un asistente que siempre te da la razón no te sirve.
6. **Ecosistema abierto.** Anthropic creó el **Model Context Protocol (MCP)**, el estándar abierto para conectar IAs con herramientas (hoy gestionado por una fundación independiente), y el formato de **Skills**. Ambos los veremos a fondo.

## 1.4 El cambio de mentalidad: de pregunta a delegación

Este es el concepto más importante del libro. Hay cuatro niveles de uso de Claude:

| Nivel | Cómo lo usas | Ejemplo | Valor |
|---|---|---|---|
| 1. Buscador | Preguntas sueltas | "¿Qué es el ROI?" | Bajo |
| 2. Asistente | Tareas concretas | "Reescribe este email más formal" | Medio |
| 3. Colaborador | Trabajo iterativo con contexto | "Aquí está mi plan de negocio, mi público y mis números. Vamos a construir juntos la estrategia de lanzamiento" | Alto |
| 4. Equipo | Sistemas que trabajan solos | Skills, conectores y agentes que preparan cada lunes tu informe de ventas, redactan borradores de respuesta y te avisan de lo urgente | Muy alto |

La mayoría de usuarios se queda en los niveles 1 y 2. Este libro te lleva al 3 en la Parte II y al 4 en la Parte III.

🧪 **Caso práctico 1.1 — Tu primera delegación de verdad**

Elige una tarea que hagas cada semana y que te lleve más de 30 minutos (un informe, un email recurrente, preparar una reunión). Antes de abrir Claude, escribe en un papel:

1. ¿Para quién es el resultado?
2. ¿Qué tiene que conseguir?
3. ¿Qué información necesita alguien para hacerlo bien?
4. ¿Cómo sé que está bien hecho?

Ahora abre Claude y pégale esas cuatro respuestas, más el material necesario, y pídele la tarea. Compara el resultado con lo que obtendrías con una frase. Esta diferencia es el corazón de este libro.

## 1.5 Lo que Claude no es

- **No es una fuente de verdad.** Es un razonador muy capaz que puede equivocarse. Tú sigues siendo responsable de lo que publicas o decides.
- **No es una persona.** Puede parecer empático (y su tono suele serlo), pero no te conoce más allá de lo que le cuentas.
- **No sustituye a un profesional** en decisiones médicas, legales o financieras de importancia. Sí es excelente para prepararte, entender opciones y hacer mejores preguntas a ese profesional.
- **No es infalible con números.** Para cálculos importantes, pídele que use la herramienta de análisis o ejecución de código, que calcula de verdad en lugar de "estimar".

## 1.6 Una breve historia: cómo hemos llegado hasta aquí

Entender la evolución de Claude te ayuda a anticipar hacia dónde va, y a no sorprenderte cuando una función que hoy te parece "avanzada" se vuelva básica en seis meses.

| Año | Hito | Por qué importa |
|---|---|---|
| 2023 | Primeras versiones públicas de Claude (Claude 1 y Claude 2) | Claude destaca desde el principio por leer documentos largos |
| 2024 | Familia Claude 3 (Haiku, Sonnet, Opus) y después Claude 3.5 Sonnet | Nace el esquema de tres tamaños; Claude se sitúa entre los mejores modelos |
| 2024 | Artifacts y Projects | Claude deja de ser solo chat: crea cosas y trabaja con contexto persistente |
| 2024 | Uso del ordenador (*computer use*) y Model Context Protocol (MCP) | Claude empieza a actuar sobre herramientas |
| 2025 | Claude 3.7 Sonnet con razonamiento y primera versión de Claude Code | Llega el razonamiento visible y el agente de programación |
| 2025 | Claude 4 y sus sucesores (4.1, 4.5) | Salto en programación y trabajo autónomo de larga duración |
| 2025 | Skills | El conocimiento empaquetado y reutilizable |
| 2025 | MCP pasa a la Agentic AI Foundation (Linux Foundation) | El estándar deja de depender de una sola empresa |
| 2026 | Claude Opus 4.6 y 4.7; después la generación Claude 5: Fable 5 y Sonnet 5 (junio), Opus 5 (julio), Opus 5.5 y Sonnet 5.5 (septiembre), Haiku 5.5 (octubre) y Fable 5.2 (noviembre) | Modelos más capaces y más baratos; contexto de 1M en toda la familia |
| 2026 | Claude Cowork y Claude in Chrome integrado en Cowork | El agente llega a quien no programa: trabaja con tus archivos y tu navegador |

📅 Fechas aproximadas por meses; el historial completo está en anthropic.com/news.

La tendencia es clarísima: **de responder a actuar**. En 2023 Claude contestaba preguntas. En 2027 ejecuta proyectos de horas, conectado a tus herramientas, siguiendo tus procedimientos. Todo este libro está construido sobre esa tendencia.

## 1.7 Tokens, explicados con un ejemplo

Los tokens aparecen en límites de uso, precios de la API y tamaño de contexto, así que merece la pena verlos de cerca.

La frase *"Claude es un asistente extraordinariamente útil"* se divide internamente en fragmentos parecidos a estos: `Cla` `ude` ` es` ` un` ` asist` `ente` ` extra` `ordin` `ariamente` ` útil`. Palabras comunes ocupan un token; palabras largas o raras, varios. El español consume algo más de tokens que el inglés para decir lo mismo, y los modelos actuales dividen el texto en algo más de fragmentos que los de 2024.

Referencias prácticas (aproximadas, modelos de 2026):

| Contenido | Tokens aproximados |
|---|---|
| Un correo de 150 palabras | ~300 |
| Una página de libro | ~600–700 |
| Un PDF de 50 páginas | ~35.000 |
| Una novela de 300 páginas | ~200.000 |
| Una imagen | Depende de la resolución; del orden de cientos a pocos miles |

**Por qué te importa:**

- **Límites de uso:** subir el mismo PDF de 100 páginas en diez chats distintos gasta diez veces su tamaño. Súbelo una vez a un Project.
- **Calidad:** meter 40 documentos "por si acaso" diluye la atención del modelo. Mejor lo relevante.
- **Coste en la API:** pagas cada token de entrada en cada llamada (salvo caché, capítulo 11).

## 1.8 Mitos frecuentes (y la realidad)

**"Si le digo que es un experto mundial, responde mejor."**
Ayuda algo, pero mucho menos que darle contexto real. "Eres el mejor copywriter del mundo" aporta poco; "escribe para dueños de clínicas dentales de 45–60 años que desconfían del marketing digital" aporta muchísimo.

**"Hay que ser educado o responde peor" / "Hay que amenazarlo para que se esfuerce".**
Ninguna de las dos cosas es un truco fiable. La cortesía no hace daño y suele acompañar a prompts más claros. Las amenazas, los sobornos ("te daré propina") y las mayúsculas gritadas no mejoran a los modelos actuales y pueden hacer que sobrerreaccionen.

**"Aprende de lo que le corrijo."**
No en tiempo real. Dentro de una conversación tiene en cuenta tus correcciones; en la siguiente conversación, no, salvo que uses memoria, Projects o Skills. Si algo es importante, guárdalo en esas capas.

**"Copia textos de internet."**
Genera texto nuevo a partir de patrones aprendidos. Aun así, puede reproducir frases muy comunes o ideas muy extendidas: por eso tu aportación original es lo que diferencia tu contenido.

**"Lo que le cuento lo sabe todo el mundo."**
Tus conversaciones no se comparten con otros usuarios. Lo que sí debes revisar es la configuración de privacidad de tu plan y si permites que se usen para mejorar los modelos (capítulo 18).

**"Para usar IA bien hay que saber programar."**
Falso. La habilidad principal es explicar bien un trabajo. Las personas que mejor usan Claude suelen ser buenos comunicadores, no necesariamente técnicos.

## 1.9 Un día de trabajo con Claude (nivel 3 y 4)

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

Para que veas a dónde lleva este libro, así es un día típico de una consultora de marketing que ha aplicado todo lo que vas a aprender:

- **7:45** — Mientras desayuna, abre en el móvil el briefing que su agente ha preparado: tres emails urgentes con borradores de respuesta ya escritos, dos reuniones del día con un resumen de cada cliente y una alerta: un competidor de su cliente principal ha bajado precios.
- **9:00** — En su Project "Cliente Ortiz" pide: "Prepárame la reunión de las 11 con la novedad del competidor". Claude cruza la información con el plan trimestral del cliente y propone tres respuestas posibles.
- **10:00** — Escribe una propuesta comercial. Su Skill "propuesta-comercial" se activa sola: estructura, precios desde su tarifa y tono de la agencia. Ella revisa y ajusta en 15 minutos lo que antes le llevaba dos horas.
- **11:00** — Reunión. La graba (con permiso) y al terminar sube la transcripción: acta, tareas y email de seguimiento en un minuto.
- **13:00** — Pide a Claude Code que actualice la landing page de una campaña con los nuevos precios y que compruebe que todo funciona en móvil.
- **16:00** — Trabajo de fondo, el que no delega: estrategia y relación con clientes. Usa Claude como sparring: "¿Qué estoy pasando por alto en este plan?".
- **18:00** — Su agente de reciclaje de contenido ha convertido el webinar de ayer en un artículo, cinco posts y una newsletter. Los revisa, añade dos anécdotas propias y los programa.

Lo importante: **ella sigue decidiendo, revisando y aportando criterio**. Lo que ha delegado es lo repetitivo, lo que tiene un procedimiento claro.

## 1.10 Preguntas frecuentes

**¿Claude es mejor que otras IA?**
Depende de la tarea y del momento: los modelos se superan unos a otros cada pocos meses. Claude destaca de forma consistente en escritura, seguimiento de instrucciones, programación y trabajo agéntico. Lo que aprendes en este libro (dar contexto, estructurar, verificar, construir sistemas) sirve para cualquier asistente.

**¿Necesito pagar?**
Para probar, no. Para uso profesional diario, sí: los planes de pago dan acceso a los modelos más capaces, a más uso y a funciones como Claude Code o ciertos conectores.

**¿En qué idioma le hablo?**
En el tuyo. Claude trabaja muy bien en español. Indica la variante (España, México, Argentina…) en tus preferencias para evitar expresiones que no encajan con tu público.

**¿Puede ver mi pantalla o mis archivos sin que lo sepa?**
No. Solo accede a lo que tú le das: archivos que subes, conectores que autorizas, carpetas donde ejecutas Claude Code o Cowork y, si se lo permites, tu navegador o tu escritorio. Eso sí: lo que entra en una conversación se conserva según la política de tu plan (capítulo 6.6), así que decide bien qué le das.

## 1.11 Resumen del capítulo

- Claude es un modelo de lenguaje: su respuesta depende del contexto que le das.
- La ventana de contexto es su memoria de trabajo; lo que no está ahí, no existe.
- Puede alucinar datos concretos: dale fuentes o pídele búsqueda web.
- El salto de valor está en pasar de preguntar a delegar con contexto.

### ✅ Checklist del capítulo
- [ ] He hecho el caso práctico 1.1 con una tarea real.
- [ ] Sé qué es la ventana de contexto y por qué conviene empezar chats nuevos.
- [ ] Sé cuándo pedirle a Claude que busque en la web.
