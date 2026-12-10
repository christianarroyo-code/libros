# Capítulo 8. MCP y conectores: Claude conectado a tus herramientas

> **En este capítulo aprenderás:** qué es el Model Context Protocol, cómo conectar Claude a Gmail, Calendar, Drive, Notion, tu CRM y cientos de herramientas más, y los casos de uso que cambian tu día a día.

🎬 **Vídeo 8.1** — "Conecta Claude a tu correo, calendario y documentos" · [QR]
🎬 **Vídeo 8.2** — "Conectores avanzados: CRM, analítica y tu web" · [QR]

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

En la app: Configuración → Conectores (o desde el menú de herramientas del chat). Buscas el servicio, autorizas con tu cuenta y listo. ⚠️ **VERIFICAR** la ruta exacta de menús y el directorio de conectores disponibles.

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

Además de conectores, existen formas de que Claude actúe directamente sobre interfaces: una **extensión de navegador** que navega, rellena formularios y hace tareas en webs, y capacidades de **uso del ordenador** (*computer use*). Son potentes para tareas en webs sin conector. ⚠️ **VERIFICAR** disponibilidad y planes. Usa estas funciones con supervisión, especialmente en webs donde haya pagos o datos sensibles.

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

## 8.8 Resumen
- MCP es el estándar abierto que conecta Claude con tus herramientas.
- Empieza con correo, calendario, documentos y tu herramienta principal.
- Conectores + Skills = sistemas que trabajan por ti.
- Permisos mínimos, confirmación en acciones de escritura y cuidado con el contenido de terceros.
