# Capítulo 1. Qué es Claude y por qué cambia tu forma de trabajar

> **En este capítulo aprenderás:** qué es realmente Claude, cómo "piensa" un modelo de lenguaje, qué lo diferencia de otros asistentes, y el cambio de mentalidad que separa a quien lo usa como buscador de quien lo usa como equipo.

🎬 **Vídeo 1.1** — "Claude en 5 minutos: lo que nadie te explica al empezar" · [QR]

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

Todo lo que Claude "ve" en una conversación —tus mensajes, sus respuestas, los archivos que subes, las instrucciones del Project— cabe en lo que se llama **ventana de contexto**. Se mide en *tokens* (fragmentos de palabra; en español, una palabra son aproximadamente 1,3–1,5 tokens).

Las ventanas de contexto de Claude son muy grandes: caben libros enteros, bases de código o decenas de documentos. ⚠️ **VERIFICAR** el tamaño vigente según modelo y plan en la documentación oficial antes de publicar.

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
3. **Programación y trabajo agéntico.** Claude es una referencia en tareas de programación y en trabajar de forma autónoma durante largos periodos (capítulos 9 y 10).
4. **Documentos largos.** Analizar contratos, informes o libros completos de una sola vez.
5. **Carácter.** Anthropic ha cuidado deliberadamente su personalidad: curioso, directo, honesto cuando no está de acuerdo contigo. Esto es útil: un asistente que siempre te da la razón no te sirve.
6. **Ecosistema abierto.** Anthropic creó el **Model Context Protocol (MCP)**, el estándar abierto para conectar IAs con herramientas, y el formato de **Skills**. Ambos los veremos a fondo.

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

✍️ **TU EXPERIENCIA** — *Cuenta aquí el momento en que pasaste de usar Claude como buscador a usarlo como colaborador. ¿Qué tarea fue? ¿Cuánto tiempo te ahorró?*

## 1.5 Lo que Claude no es

- **No es una fuente de verdad.** Es un razonador muy capaz que puede equivocarse. Tú sigues siendo responsable de lo que publicas o decides.
- **No es una persona.** Puede parecer empático (y su tono suele serlo), pero no te conoce más allá de lo que le cuentas.
- **No sustituye a un profesional** en decisiones médicas, legales o financieras de importancia. Sí es excelente para prepararte, entender opciones y hacer mejores preguntas a ese profesional.
- **No es infalible con números.** Para cálculos importantes, pídele que use la herramienta de análisis o ejecución de código, que calcula de verdad en lugar de "estimar".

## 1.6 Resumen del capítulo

- Claude es un modelo de lenguaje: su respuesta depende del contexto que le das.
- La ventana de contexto es su memoria de trabajo; lo que no está ahí, no existe.
- Puede alucinar datos concretos: dale fuentes o pídele búsqueda web.
- El salto de valor está en pasar de preguntar a delegar con contexto.

### ✅ Checklist del capítulo
- [ ] He hecho el caso práctico 1.1 con una tarea real.
- [ ] Sé qué es la ventana de contexto y por qué conviene empezar chats nuevos.
- [ ] Sé cuándo pedirle a Claude que busque en la web.
