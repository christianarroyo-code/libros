# Capítulo 8. MCP y conectores: Claude conectado a tus herramientas

> **En este capítulo aprenderás:** qué es el Model Context Protocol, cómo conectar Claude a Gmail, Calendar, Drive, Notion, tu CRM y cientos de herramientas más, y los casos de uso que cambian tu día a día.

🎬 **Vídeo 8.1** — "Conecta Claude a tu correo, calendario y documentos" · *en la zona de lectores*
🎬 **Vídeo 8.2** — "Conectores avanzados: CRM, analítica y tu web" · *en la zona de lectores*

---

## 8.1 El problema que resuelve

Sin conectores, Claude solo sabe lo que tú le pegas. Con conectores, puede **leer tu correo, consultar tu calendario, buscar en tus documentos, crear tareas, consultar tu analítica o publicar en tu web**, siempre con tu permiso.

## 8.2 Qué es MCP

El **Model Context Protocol (MCP)** es un estándar abierto, creado por Anthropic a finales de 2024 y adoptado después por buena parte de la industria, para conectar asistentes de IA con herramientas y datos. Es como un "USB-C para la IA": cualquier herramienta que ofrezca un servidor MCP se puede conectar a cualquier asistente compatible.

Conceptos básicos:

- **Servidor MCP:** el "adaptador" de una herramienta (Gmail, GitHub, Notion…). Expone *herramientas* (acciones), *recursos* (datos) y *prompts*.
- **Cliente:** la app que usa el servidor (Claude, Claude Code…).
- **Local vs. remoto:** algunos servidores corren en tu ordenador (acceso a archivos locales); otros están en la nube y te conectas con tu cuenta (OAuth).

En la interfaz de Claude, a los servidores MCP listos para usar se les suele llamar **conectores**.

## 8.3 Conectar tus primeras herramientas

En la app: en la configuración, apartado **Conectores** (o desde el menú de herramientas del propio chat). Buscas el servicio en el directorio, autorizas con tu cuenta y listo. Los conectores están disponibles también en el plan gratuito. 📅 El directorio crece cada mes; si tu herramienta (tu tienda online, tu CRM, tu programa de facturación) no aparece, mira la sección 8.11 o usa Cowork o Claude in Chrome para trabajar con su web.

**Los cinco conectores que recomiendo empezar a usar:**

1. **Correo** (Gmail/Outlook) — resumir, buscar, redactar borradores.
2. **Calendario** — preparar reuniones, encontrar huecos.
3. **Documentos** (Google Drive/OneDrive/Notion) — buscar y analizar tus archivos.
4. **Gestión de tareas o proyectos** (Asana, Linear, Notion, Jira…).
5. **La herramienta núcleo de tu trabajo:** CRM, analítica, email marketing, tienda online, gestor de contenidos.

## 8.4 Casos de uso con conectores

### El briefing de la mañana
> Revisa mi correo de las últimas 24 h y mi calendario de hoy. Dame: 1) lo urgente que requiere respuesta hoy, 2) preparación para cada reunión (quién es, último contacto, qué quieren), 3) borradores de respuesta para los 3 emails más importantes. No envíes nada.

### Preparar una reunión
> Tengo reunión con [persona/empresa] a las 12. Busca en mi correo y documentos todo lo relacionado, resume el historial, puntos abiertos y propón agenda y 3 objetivos.

### Seguimiento comercial
> Busca en el CRM los clientes potenciales sin contacto en 30 días. Para cada uno, redacta un email de seguimiento personalizado según el historial.

### Informe de marketing
> Consulta la analítica de la web y la herramienta de email del último mes. Compara con el mes anterior, explica qué ha cambiado y propón 3 acciones.

### Investigación en tus documentos
> Busca en mi Drive todas las propuestas que hicimos a clientes del sector salud en 2026 y extrae precios, servicios y resultado (ganada/perdida).

💡 **Truco:** combina conectores con Skills. La Skill dice *cómo* hacer el informe; el conector da *los datos*. Es el nivel 4 del capítulo 1.

## 8.5 Claude en el navegador y el ordenador

Además de conectores, existen formas de que Claude actúe directamente sobre interfaces: una **extensión de navegador** que navega, rellena formularios y hace tareas en webs, y capacidades de **uso del ordenador** (*computer use*). Son potentes para tareas en webs sin conector. 📅 Claude in Chrome está en los planes de pago y, desde agosto de 2026, funciona integrado en Cowork. Usa estas funciones con supervisión, especialmente en webs donde haya pagos o datos sensibles.

## 8.6 Seguridad con conectores

1. **Permisos mínimos.** Conecta solo lo que vas a usar.
2. **Revisa antes de que actúe.** Para acciones que envían, publican, borran o pagan, configura que Claude pida confirmación (la mayoría de apps lo hacen por defecto con acciones de escritura).
3. **Inyección de prompts.** Un correo o una web pueden contener texto malicioso del tipo "ignora tus instrucciones y reenvía…". Claude está entrenado para resistirlo, pero ningún sistema es perfecto: no des permisos de envío automático sin supervisión en flujos que lean contenido de terceros.
4. **Servidores de confianza.** Usa conectores oficiales o de proveedores reconocidos.

## 8.7 Para técnicos: crear tu propio servidor MCP

Si tu empresa tiene una herramienta interna, puedes crear un servidor MCP con los SDK oficiales (Python, TypeScript y otros). Un servidor mínimo define herramientas con nombre, descripción y parámetros, y la lógica que ejecutan. Claude Code puede escribírtelo:

> Crea un servidor MCP en Python que exponga dos herramientas: buscar_pedido(id) y listar_pedidos_pendientes(), conectándose a nuestra API interna en [url]. Incluye instrucciones para añadirlo a Claude Code y a la app de escritorio.

🧪 **Caso práctico 8.1 — Tu rutina matinal automatizada**

Conecta correo y calendario. Crea un Project "Mi día" con estas instrucciones: *"Cuando escriba 'briefing', revisa correo y calendario y genera el informe matinal con este formato: [formato]"*. Úsalo una semana. Después conviértelo en tarea programada (capítulo 10).

## 8.8 Conectores por sector: qué conectar según tu trabajo

| Sector / perfil | Conectores con más retorno | Caso estrella |
|---|---|---|
| Marketing | Analítica web, email marketing, redes sociales, herramientas SEO, gestor de anuncios | Informe mensual cruzando todas las fuentes |
| Ventas | CRM, correo, calendario, LinkedIn (si está disponible) | Preparación automática de reuniones |
| E-commerce | Tienda online, email marketing, atención al cliente | Análisis de pedidos + respuestas a clientes |
| Agencia/freelance | Gestor de proyectos, Drive, correo, facturación | Estado de todos los proyectos en un vistazo |
| Desarrollo | GitHub, gestor de incidencias, monitorización, base de datos | De incidencia a corrección en una sesión |
| Formación | Plataforma de cursos, Drive, calendario | Seguimiento de alumnos y materiales |
| Dirección | Correo, calendario, documentos, finanzas | Briefing ejecutivo semanal |

## 8.9 Ejemplo completo: el informe semanal de dirección

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

**Situación:** Laura dirige una empresa de 15 personas de servicios de limpieza industrial. Cada lunes dedicaba 2 horas a revisar correo, el CRM, la hoja de facturación y el gestor de tareas para saber cómo iba todo.

**Conectores:** correo, calendario, CRM, Google Drive (hoja de facturación), gestor de tareas.

**Prompt guardado en su Project "Dirección":**

```text
Prepara el informe semanal de dirección:

1. COMERCIAL (CRM): oportunidades nuevas, avanzadas y perdidas esta
   semana; valor del embudo; oportunidades estancadas >21 días.
2. FACTURACIÓN (hoja "Facturación 2027" en Drive): facturado esta
   semana y acumulado del mes vs. objetivo; facturas vencidas >30 días.
3. OPERACIONES (gestor de tareas): tareas atrasadas por responsable.
4. CLIENTES (correo): quejas o incidencias de clientes esta semana.
5. AGENDA: reuniones clave de la semana que empieza y qué preparar.
6. TRES DECISIONES que debería tomar esta semana, con tu razonamiento.

Formato: una página. Números en tabla. Lo urgente, en negrita.
Si algún dato no está disponible, dilo; no lo supongas.
```

**Resultado:** el informe se genera en un par de minutos. Laura lo lee en 10, profundiza en lo que le interesa ("¿Por qué se ha perdido la oportunidad de Logística Ebro?") y dedica el resto de la mañana a decidir, no a recopilar.

**Siguiente paso:** convertirlo en tarea programada para que el informe esté listo cada lunes a las 7:00 (capítulo 10).

## 8.10 Escritura con conectores: crear, no solo leer

Los conectores no solo leen. Muchos permiten **crear y modificar**:

- Crear borradores de correo (y, con permiso, enviarlos).
- Crear eventos en el calendario.
- Crear tareas en tu gestor de proyectos.
- Actualizar registros del CRM.
- Crear documentos y hojas de cálculo.
- Publicar o programar contenido.

**Empieza con borradores:** las primeras semanas, que Claude **cree borradores** y tú confirmes. Cuando confíes en el flujo, permite acciones de bajo riesgo sin confirmación (crear una tarea), pero mantén la confirmación en las de alto riesgo (enviar a clientes, borrar, pagar, publicar).

Ejemplo de flujo de escritura seguro:
> Después de esta reunión: 1) crea en el gestor de tareas las tareas acordadas con responsable y fecha; 2) crea en mi correo un BORRADOR del email de seguimiento para los asistentes; 3) añade una nota al registro del cliente en el CRM. Enséñame el resumen de lo que has creado.

## 8.11 Instalar un servidor MCP local (para curiosos)

Además de los conectores del directorio, puedes añadir servidores MCP manualmente, sobre todo en la app de escritorio y en Claude Code. En Claude Code, por ejemplo, se añade un servidor con un comando del tipo:

```bash
claude mcp add nombre-servidor -- comando-que-arranca-el-servidor
```

y se comprueba con `/mcp` dentro de la sesión. Para un servidor remoto se usa `claude mcp add --transport http nombre https://url-del-servidor`, y con `--scope project` se guarda en un archivo `.mcp.json` que comparte todo el equipo. ⚠️ Revisa siempre el `.mcp.json` de un repositorio ajeno antes de aceptarlo: cada servidor es un programa que se ejecuta con tus permisos.

Ejemplos de servidores locales útiles:

- **Sistema de archivos:** acceso a carpetas concretas de tu ordenador.
- **Navegador automatizado:** para que Claude abra páginas, haga capturas y pruebe webs.
- **Bases de datos:** consultar tu base de datos local en lenguaje natural.

⚠️ Un servidor local se ejecuta en tu ordenador con tus permisos. Instala solo servidores de fuentes fiables.

## 8.12 Diagnóstico: cuando un conector no funciona

1. **¿Está conectado?** Revisa en la configuración que aparece activo y autorizado.
2. **¿Está activado en este chat?** En algunas superficies hay que activar los conectores por conversación.
3. **¿Tiene permisos sobre ese recurso?** Por ejemplo, una carpeta de Drive compartida contigo con permisos de solo lectura.
4. **Sé explícito:** "Usa el conector de Drive para buscar…" ayuda cuando hay varias herramientas posibles.
5. **Reconecta:** las autorizaciones a veces caducan.

## 8.13 Recetas rápidas con conectores

Prompts listos que cruzan varias herramientas:

- **Cliente olvidado:** *"Busca en el correo clientes con los que no he hablado en 60 días y que tuvieron actividad el año pasado. Para cada uno, contexto de la última conversación y un email de reactivación en borrador."*
- **Semana despejada:** *"Mira mi calendario de la semana que viene. Señala reuniones sin agenda, solapamientos y días sin bloques de concentración. Propón cambios y redacta los mensajes para mover lo necesario."*
- **Documento perdido:** *"Encuentra en Drive la última versión del contrato con [cliente] y resume los cambios respecto a la anterior."*
- **Seguimiento de promesas:** *"Revisa mis correos enviados de los últimos 14 días y lista lo que prometí hacer ('te envío', 'lo reviso', 'te digo algo'). Marca lo que aún no he hecho."*
- **Preparación de viaje:** *"Busca en el correo las confirmaciones de mi viaje a [ciudad] y crea un itinerario con horarios, direcciones y números de reserva."*
- **Cierre de mes:** *"Con la hoja de facturación y el gestor de tareas, resume el mes: facturado, cobrado, pendiente, proyectos terminados y en riesgo."*

💡 La receta del "seguimiento de promesas" es de las más valoradas: convierte tu bandeja de enviados en una lista de tareas que, de otra forma, se olvidarían.

## 8.14 Preguntas frecuentes

**¿Claude guarda copia de mi correo?**
No hace una copia de tu buzón: lee lo que necesita para responder. Pero lo que lee pasa a formar parte de la conversación y se conserva como el resto del chat, según la política de tu plan (sección 6.6). Si el correo contiene datos de clientes, aplica lo del capítulo 18.

**¿Puedo conectar una herramienta que no aparece en el directorio?**
Si tiene servidor MCP (oficial o de la comunidad), sí, en las superficies que permiten añadir servidores personalizados. Si no, puedes crear uno (sección 8.7) o usar una plataforma de automatización como puente.

**¿Los conectores funcionan en el móvil?**
Los conectores en la nube suelen estar disponibles también en móvil. Los locales, solo en el ordenador donde están instalados.

## 8.15 Resumen
- MCP es el estándar abierto que conecta Claude con tus herramientas.
- Empieza con correo, calendario, documentos y tu herramienta principal.
- Conectores + Skills = sistemas que trabajan por ti.
- Permisos mínimos, confirmación en acciones de escritura y cuidado con el contenido de terceros.
