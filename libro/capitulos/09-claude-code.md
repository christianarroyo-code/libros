# Capítulo 9. Claude Code: el agente que trabaja en tu ordenador

> **En este capítulo aprenderás:** qué es Claude Code, cómo instalarlo y usarlo (aunque no seas programador), los archivos CLAUDE.md, comandos, subagentes, hooks, plugins y los flujos de trabajo de los usuarios avanzados.

🎬 **Vídeo 9.1** — "Claude Code para no programadores: tu primera hora" · [QR]
🎬 **Vídeo 9.2** — "Claude Code avanzado: CLAUDE.md, subagentes y hooks" · [QR]
🎬 **Vídeo 9.3** — "Construyo una web completa con Claude Code de cero a publicada" · [QR]

---

## 9.1 Qué es

**Claude Code** es Claude convertido en agente: en lugar de solo conversar, **actúa**. Lee y escribe archivos, ejecuta comandos, busca en tu proyecto, instala herramientas, prueba lo que hace y corrige sus errores, en un ciclo continuo hasta terminar la tarea.

Disponible como:
- **Terminal (CLI):** la versión original y más completa.
- **App de escritorio y web:** con interfaz visual; la versión web trabaja en entornos en la nube conectados a tus repositorios.
- **Extensiones de editor:** VS Code, JetBrains.
- **Integraciones:** GitHub, Slack, etc.

⚠️ **VERIFICAR** el comando de instalación vigente en la documentación oficial (históricamente se instalaba con un script de instalación o con npm). Requiere un plan de pago o una cuenta de API.

## 9.2 No solo para programadores

Usos de Claude Code sin escribir una línea de código:
- **Crear webs, landing pages y herramientas internas** completas.
- **Organizar archivos:** "Renombra estas 400 fotos por fecha y clasifícalas por evento".
- **Procesar documentos en masa:** "Lee los 60 PDF de facturas de esta carpeta y crea un Excel con proveedor, fecha, base, IVA y total".
- **Análisis de datos:** "Analiza estos CSV de ventas y genera un informe con gráficos".
- **Escribir y maquetar un libro** (¡como este!) en Markdown y convertirlo a PDF/EPUB.
- **Automatizaciones:** scripts que se ejecutan cada día.

## 9.3 Primera sesión

1. Abre una carpeta de proyecto (o crea una vacía).
2. Inicia Claude Code en ella.
3. Pide algo concreto: *"Crea una landing page para mi taller de cerámica con secciones de cursos, precios, testimonios y formulario de contacto. Diseño cálido y artesanal."*
4. Claude te enseñará un plan, pedirá permiso para crear archivos y ejecutar comandos, y lo hará.
5. Revisa, pide cambios, itera.

### Modos de permisos
Claude Code pide permiso antes de acciones potencialmente peligrosas. Puedes ajustar el nivel: preguntar siempre, aceptar ediciones automáticamente, o modos más autónomos. También existe un **modo plan**, en el que Claude investiga y propone un plan sin tocar nada hasta que lo apruebes.

💡 **Truco:** para tareas grandes, empieza siempre en modo plan. Corrige el plan antes de ejecutar: es mucho más barato corregir un plan que deshacer cambios.

## 9.4 CLAUDE.md: la memoria del proyecto

`CLAUDE.md` es un archivo en la raíz de tu proyecto que Claude Code lee automáticamente al empezar. Es el lugar para:
- Qué es el proyecto y su estructura.
- Comandos importantes (cómo arrancar, probar, publicar).
- Convenciones (estilo, nombres, idioma).
- Lo que **nunca** debe hacer.

```markdown
# Proyecto: Web del Taller de Cerámica Arcilla

## Qué es
Web estática (HTML + CSS) publicada en [hosting].

## Estructura
- /index.html — página principal
- /cursos/ — una página por curso
- /assets/ — imágenes optimizadas (WebP, máx. 200 KB)

## Reglas
- Textos en español de España, tono cálido, tuteo.
- Toda imagen con texto alternativo descriptivo.
- Antes de terminar, comprobar que todos los enlaces funcionan.
- No modificar /legal/ sin preguntar.
```

Hay varios niveles: personal (`~/.claude/CLAUDE.md`, se aplica a todos tus proyectos), de proyecto (compartido con el equipo) y por subcarpeta.

💡 **Truco:** cuando Claude cometa un error recurrente, añade la regla a `CLAUDE.md`. Con el tiempo se convierte en el manual perfecto del proyecto. El comando `/init` genera un primer borrador analizando el proyecto.

## 9.5 Comandos y atajos esenciales

⚠️ **VERIFICAR** la lista vigente con `/help`.

| Comando | Para qué |
|---|---|
| `/init` | Crear CLAUDE.md analizando el proyecto |
| `/clear` | Empezar de cero (contexto limpio) |
| `/compact` | Resumir la conversación para liberar contexto |
| `/model` | Cambiar de modelo |
| `/permissions` | Gestionar permisos |
| `/mcp` | Gestionar servidores MCP |
| `/agents` | Gestionar subagentes |
| `/hooks` | Configurar hooks |
| `/review` | Revisar cambios de código |
| `Esc` | Interrumpir a Claude |
| `Esc` `Esc` | Volver a un punto anterior de la conversación |
| `#` o pedirlo | Añadir algo a la memoria |
| `@archivo` | Referenciar un archivo concreto |

### Comandos personalizados
Puedes crear tus propios comandos (o Skills invocables con `/nombre`) para tareas que repites: `/publicar`, `/informe-semanal`, `/revisar-seo`.

## 9.6 Subagentes

Los **subagentes** son asistentes especializados que Claude Code puede lanzar para tareas concretas, cada uno con su propio contexto, instrucciones y herramientas. Ventajas: no ensucian la conversación principal y pueden trabajar en paralelo.

Ejemplos: un subagente "revisor de código", otro "investigador" que explora el proyecto y solo devuelve conclusiones, otro "redactor de tests".

## 9.7 Hooks

Los **hooks** son comandos que se ejecutan automáticamente en momentos concretos: antes o después de que Claude use una herramienta, al terminar, al empezar una sesión. Ejemplos:
- Formatear el código automáticamente tras cada edición.
- Bloquear la edición de ciertos archivos.
- Enviarte una notificación cuando Claude termina.
- Ejecutar los tests antes de dar por terminada una tarea.

La diferencia con `CLAUDE.md`: las instrucciones de `CLAUDE.md` son "consejos" que Claude sigue; los hooks son **reglas que se cumplen siempre** porque las ejecuta el sistema.

## 9.8 Plugins

Los **plugins** empaquetan comandos, Skills, subagentes, hooks y servidores MCP en un solo paquete instalable. Sirven para compartir configuraciones completas con tu equipo o la comunidad, a través de *marketplaces* de plugins.

## 9.9 Flujos de trabajo de expertos

### Explorar → Planificar → Ejecutar → Verificar
1. "Lee el proyecto y explícame cómo funciona X. No cambies nada."
2. "Propón un plan para añadir Y." (modo plan)
3. "Adelante con el plan."
4. "Ejecuta los tests / abre la web y comprueba que funciona."

### Desarrollo guiado por pruebas
"Escribe primero los tests de la funcionalidad, comprueba que fallan, luego implementa hasta que pasen." Claude es excelente con un objetivo verificable.

### Verificación visual
Para webs: pídele que haga capturas de pantalla (con un navegador automatizado) y compare con el diseño esperado.

### Trabajo en paralelo
Varias sesiones de Claude Code en ramas distintas (*git worktrees*) o en la nube, cada una con una tarea.

### Git como red de seguridad
Pide a Claude que haga *commits* frecuentes. Si algo sale mal, siempre puedes volver.

## 9.10 Errores comunes

- **Tareas vagas en proyectos grandes.** Sé específico: qué archivo, qué comportamiento, cómo saber que está bien.
- **No revisar.** Revisa los cambios, sobre todo en código que va a producción.
- **Contexto saturado.** Usa `/clear` entre tareas distintas.
- **Permisos demasiado amplios** en proyectos sensibles.

🧪 **Caso práctico 9.1 — Procesar facturas**

Crea una carpeta con 10 facturas PDF. En Claude Code: *"Lee todas las facturas de esta carpeta y crea facturas.xlsx con columnas: archivo, proveedor, NIF, fecha, base imponible, IVA, total. Añade una hoja de resumen por proveedor y un gráfico. Señala cualquier factura donde base + IVA no cuadre con el total."*

🧪 **Caso práctico 9.2 — Tu web en una tarde**

Sigue el vídeo 9.3: desde una carpeta vacía hasta una web publicada.

## 9.11 Resumen
- Claude Code es Claude con capacidad de actuar sobre archivos y comandos.
- CLAUDE.md = memoria del proyecto. Añade reglas cuando veas errores repetidos.
- Modo plan para tareas grandes. Verificación siempre.
- Subagentes, hooks, Skills y plugins convierten Claude Code en un entorno a tu medida.
