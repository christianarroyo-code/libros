# Capítulo 3. Dónde vive Claude: todas las superficies

> **En este capítulo aprenderás:** las distintas formas de usar Claude (web, escritorio, móvil, Projects, Artifacts, Claude Code, extensiones, API) y cuál conviene en cada situación.

🎬 **Vídeo 3.1** — "Tour completo por Claude: todo lo que hay detrás de cada botón" · [QR]

---

## 3.1 El mapa

| Superficie | Para qué | Perfil |
|---|---|---|
| **claude.ai (web)** | Chat, Projects, Artifacts, conectores | Todos |
| **App de escritorio** (Mac/Windows) | Lo mismo que la web + integración con tu ordenador y conectores locales | Uso diario intensivo |
| **App móvil** (iOS/Android) | Consultas rápidas, voz, fotos, dictado | En movimiento |
| **Claude Code** | Agente que trabaja con archivos, terminal y código | Técnicos y "power users" |
| **Extensiones** (navegador, Office, Slack…) | Claude dentro de las herramientas que ya usas | Equipos |
| **API / Claude Platform** | Integrar Claude en tus productos y automatizaciones | Desarrolladores |

⚠️ **VERIFICAR** el catálogo exacto de integraciones y extensiones disponibles en el momento de publicar.

## 3.2 El chat, a fondo

Funciones que mucha gente no usa:

- **Adjuntar archivos:** PDF, Word, Excel, CSV, imágenes, capturas de pantalla. Claude lee texto, tablas, gráficos y fotos.
- **Búsqueda web:** para información actual con fuentes citadas.
- **Investigación (*Research*):** modo en el que Claude hace muchas búsquedas encadenadas y te entrega un informe con fuentes. Ideal para estudios de mercado o estado del arte.
- **Ejecución de código / análisis:** Claude escribe y ejecuta código para analizar datos, hacer cálculos exactos, crear gráficos o generar archivos (Excel, Word, PowerPoint, PDF).
- **Estilos:** ajustar el tono de respuesta (conciso, explicativo, formal) o crear tu propio estilo a partir de textos tuyos.
- **Voz:** dictar y conversar por voz, especialmente útil en móvil.
- **Editar mensajes y reintentar:** si una respuesta no te convence, edita *tu* mensaje en lugar de añadir "no, así no". Mantienes el contexto limpio.

💡 **Truco del contexto limpio:** cada corrección ("no, más corto", "no, sin emojis") queda en el historial y ensucia el contexto. Es mejor editar el mensaje original con las instrucciones completas y regenerar.

## 3.3 Projects

Un **Project** es un espacio de trabajo con:

- **Instrucciones personalizadas** que se aplican a todos los chats del proyecto.
- **Conocimiento**: documentos que Claude tiene siempre disponibles (manual de marca, catálogo, guías de estilo, datos).
- **Historial** de chats agrupado.

Ejemplos de Projects que todo profesional debería tener:

- "Mi marca": voz, público, productos, ejemplos de contenido que funcionó.
- "Cliente X": brief, reuniones, entregables.
- "Mi libro/curso": estructura, capítulos, notas.

Lo vemos a fondo en el capítulo 6.

## 3.4 Artifacts

Cuando Claude genera algo "con entidad propia" —un documento, un fragmento de código, una web, un diagrama, una pequeña aplicación interactiva— lo muestra en un panel aparte: un **Artifact**.

Usos potentes:

- **Mini-aplicaciones**: calculadoras de presupuesto, simuladores, cuestionarios, juegos educativos. Sin programar.
- **Páginas web y landing pages** de prueba.
- **Diagramas y esquemas** (flujos, mapas mentales).
- **Documentos** que vas iterando.
- **Compartir**: puedes publicar un Artifact y enviar el enlace.

🧪 **Caso práctico 3.1 — Tu primera app sin código**

Pide a Claude: *"Crea una calculadora interactiva para que mis clientes estimen el precio de [tu servicio]. Variables: [lista]. Precio base: [x]. Diseño limpio, colores [x]. Que muestre un desglose y un botón 'Pedir presupuesto' que enlace a [tu web]."* Itera sobre el diseño en dos o tres mensajes. Publícala y compártela.

## 3.5 Claude Code y la línea "agéntica"

Claude Code empezó como herramienta de terminal para programadores y hoy existe también en escritorio, web e integraciones de editor. Es Claude con manos: lee y escribe archivos, ejecuta comandos, navega por proyectos y trabaja de forma autónoma durante largos periodos. Aunque nació para programar, se usa para mucho más: organizar archivos, procesar documentos, crear webs completas, automatizar tareas. Lo verás en el capítulo 9.

## 3.6 Qué superficie usar

- **¿Pregunta o tarea puntual?** → chat (web, escritorio o móvil).
- **¿Trabajo recurrente con el mismo contexto?** → Project.
- **¿Necesitas un entregable visual o interactivo?** → Artifact.
- **¿Hay archivos, carpetas o código de por medio?** → Claude Code.
- **¿Quieres que pase automáticamente sin ti?** → agentes, tareas programadas o API (capítulos 10 y 11).

## 3.7 La app móvil: más que un chat de bolsillo

La app móvil suele infrautilizarse. Usos con mucho retorno:

- **Modo voz para pensar en voz alta.** Mientras caminas: "Ayúdame a ordenar las ideas para la presentación del jueves. Hazme preguntas". Al llegar, pide un resumen estructurado.
- **Cámara como entrada.** Una pizarra después de una reunión, el ticket de un proveedor, una etiqueta de un producto de la competencia, un escaparate que te inspira, un error en la pantalla del ordenador de un cliente.
- **Dictado de notas largas.** Hablar es tres veces más rápido que escribir. Dicta el borrador de un email o de un artículo y pide que lo ordene.
- **Continuidad.** Los chats y Projects se sincronizan: empiezas en el móvil, sigues en el ordenador.

💡 **Truco:** crea un Project "Bandeja de ideas" y úsalo solo desde el móvil para capturar ideas por voz. Una vez a la semana, desde el ordenador, pide que las clasifique.

## 3.8 La app de escritorio: tu centro de trabajo

Ventajas sobre la web:

- **Atajo de teclado global** para abrir Claude desde cualquier aplicación sin cambiar de ventana. ⚠️ **VERIFICAR** el atajo vigente.
- **Conectores locales:** acceso a archivos y aplicaciones de tu ordenador mediante servidores MCP locales o extensiones de escritorio.
- **Claude Code integrado** en algunas versiones, para trabajar con carpetas sin usar la terminal.
- **Dictado y capturas de pantalla** rápidas.

Si usas Claude más de una hora al día, instala la app de escritorio.

## 3.9 Claude dentro de otras herramientas

Claude también está presente en herramientas que probablemente ya usas: extensiones para el navegador, integraciones con hojas de cálculo y documentos de oficina, con Slack, con editores de código y con plataformas de terceros que usan Claude por dentro. ⚠️ **VERIFICAR** el catálogo vigente.

La lógica para decidir:

- Si la tarea **vive dentro de una herramienta** (una hoja de cálculo, un hilo de Slack, una página web), usar Claude ahí evita copiar y pegar.
- Si la tarea **cruza varias herramientas** (correo + calendario + documentos), mejor la app de Claude con conectores.

## 3.10 Artifacts: ejemplos que puedes pedir hoy

Para que te hagas una idea del alcance, todos estos se pueden pedir en un solo mensaje y luego refinar:

| Artifact | Prompt de partida |
|---|---|
| Calculadora de presupuesto | "Calculadora para que mis clientes estimen el coste de una reforma de baño según metros, calidad y extras" |
| Cuestionario de diagnóstico | "Test de 10 preguntas que diga al usuario qué plan de mi gimnasio le conviene" |
| Panel de datos | "Con este CSV de ventas, un panel con filtros por mes y producto y 4 gráficos" |
| Simulador financiero | "Simulador de hipoteca con amortización anticipada y gráfico" |
| Juego educativo | "Juego de preguntas sobre la tabla periódica para 2º de ESO con puntuación" |
| Diagrama | "Diagrama de flujo del proceso de alta de un cliente en mi empresa" |
| Mini-CRM personal | "Una app para apuntar contactos, última interacción y próximo paso, que guarde los datos" |
| Presentación | "Presentación de 8 diapositivas para presentar mi proyecto a inversores" |

Algunos Artifacts pueden incluso **usar a Claude por dentro** (por ejemplo, un generador de ideas que llama a la IA cuando el usuario pulsa un botón) o **guardar datos** entre visitas. ⚠️ **VERIFICAR** qué capacidades están disponibles y en qué planes.

### Cómo iterar un Artifact como un profesional
1. **Primera versión funcional**: pide lo mínimo que funcione.
2. **Diseño**: "Hazlo más limpio, con más espacio en blanco, tipografía más grande, colores de mi marca (#2B4C7E y #F2A541)".
3. **Usabilidad**: "Pruébalo como lo haría un usuario de 60 años en móvil. ¿Qué le confundiría? Arréglalo".
4. **Detalles**: textos de ayuda, validaciones, mensajes de error amables.
5. **Compartir**: publícalo y envía el enlace, o pide el código para incrustarlo en tu web.

## 3.11 Combinaciones ganadoras

Las superficies no son excluyentes. Algunas combinaciones de usuarios avanzados:

- **Móvil (captura por voz) → Project (organiza) → Artifact (entregable)**: de idea suelta a documento compartible.
- **Chat (diseña) → Claude Code (construye)**: defines una web o herramienta conversando y luego Claude Code la construye en archivos reales.
- **Project (contexto) + conectores (datos) + Skill (procedimiento)**: el informe semanal que se hace casi solo.

## 3.12 Tu primera hora con Claude: configuración paso a paso

Si empiezas hoy, esta es la mejor forma de invertir los primeros 60 minutos:

**Minutos 0–10 — Cuenta y apps.**

- Crea tu cuenta (o revisa la que tienes) y activa la verificación en dos pasos.
- Instala la app de escritorio y la app móvil, e inicia sesión en ambas.
- Revisa la configuración de privacidad y decide conscientemente sobre el uso de tus datos (capítulo 18).

**Minutos 10–20 — Preferencias.**

- Escribe tus preferencias de perfil con la plantilla del Anexo C.1.
- Elige el idioma y, si quieres, un estilo de respuesta.
- Decide si activas la memoria.

**Minutos 20–35 — Tu primer Project.**

- Elige tu área de trabajo principal.
- Escribe instrucciones breves (Anexo C.2).
- Sube 2–3 documentos esenciales y limpios.

**Minutos 35–50 — Primera tarea real.**

- Dentro del Project, pide una tarea que tengas pendiente hoy usando el método CLARO (capítulo 4).
- Itera hasta que el resultado sea bueno.
- Pide: "Escribe el prompt que me habría dado este resultado a la primera" y guárdalo.

**Minutos 50–60 — Exploración.**

- Activa la búsqueda web y haz una pregunta sobre algo reciente de tu sector.
- Sube una foto o captura y pide un análisis.
- Pide un pequeño Artifact relacionado con tu trabajo.

Al acabar tienes Claude configurado para ti, un espacio de trabajo con contexto y tu primer prompt guardado. Es más de lo que la mayoría de usuarios consigue en meses.

## 3.13 Preguntas frecuentes

**¿Lo que hago en la web aparece en el móvil?**
Sí, los chats y Projects se sincronizan con tu cuenta.

**¿Claude Code consume el mismo límite que el chat?**
En los planes de suscripción, el uso suele compartirse entre superficies. ⚠️ **VERIFICAR** cómo se contabiliza en tu plan.

**¿Puedo compartir un Project con mi equipo?**
En los planes de equipo y empresa, sí, con distintos niveles de permiso.

✍️ **TU EXPERIENCIA** — *Describe tu configuración diaria: qué superficies usas, en qué momento del día, para qué.*
