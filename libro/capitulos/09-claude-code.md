# Capítulo 9. Claude Code: el agente que trabaja en tu ordenador

> **En este capítulo aprenderás:** qué es Claude Code, cómo instalarlo y usarlo (aunque no seas programador), los archivos CLAUDE.md, comandos, subagentes, hooks, plugins y los flujos de trabajo de los usuarios avanzados.

🎬 **Vídeo 9.1** — "Claude Code para no programadores: tu primera hora" · *en la zona de lectores*
🎬 **Vídeo 9.2** — "Claude Code avanzado: CLAUDE.md, subagentes y hooks" · *en la zona de lectores*
🎬 **Vídeo 9.3** — "Construyo una web completa con Claude Code de cero a publicada" · *en la zona de lectores*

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

## 9.11 Guía de supervivencia en la terminal (para no programadores)

Si nunca has usado una terminal, estos son los únicos conceptos que necesitas para empezar con Claude Code:

| Concepto | Qué es | Ejemplo |
|---|---|---|
| Terminal | Ventana donde escribes órdenes en texto | "Terminal" en Mac, "PowerShell" o "Terminal" en Windows |
| Carpeta actual | Dónde "estás" | `pwd` la muestra |
| Cambiar de carpeta | Moverte a otra | `cd Documentos/mi-web` |
| Listar archivos | Ver qué hay | `ls` (Mac/Linux) o `dir` (Windows) |
| Iniciar Claude Code | Arrancarlo en la carpeta actual | `claude` |

Eso es todo. A partir de ahí hablas con Claude en español y él ejecuta los comandos que hagan falta (pidiéndote permiso).

💡 **Truco:** si no sabes cómo hacer algo en la terminal, pregúntaselo a Claude Code: "¿Cómo abro esta carpeta en el explorador de archivos?" o "Instala lo que necesites para convertir Markdown a PDF".

Si prefieres no usar la terminal, usa la versión de escritorio o web de Claude Code, que ofrece la misma potencia con interfaz visual.

## 9.12 Ejemplo completo: de carpeta vacía a web publicada

**Objetivo:** web para "Estudio Ana Ruiz — Fotografía de familia".

**1. Contexto inicial (en modo plan):**
> Quiero crear la web de mi estudio de fotografía de familia en Valladolid. Secciones: inicio con foto grande y frase, servicios (sesión embarazo, recién nacido, familia; con precios desde), galería, sobre mí, testimonios, contacto con formulario y WhatsApp. Estilo: cálido, luminoso, tipografía elegante, mucho espacio. Debe verse perfecta en móvil y cargar rápido. Tengo las fotos en la carpeta /fotos. Propón el plan, la tecnología más simple posible y cómo publicarla gratis o casi gratis.

**2. Claude propone:** web estática en HTML y CSS (sin complicaciones), optimizar las fotos a WebP, formulario mediante un servicio externo sencillo, publicación en un hosting estático gratuito. Tú ajustas: "El formulario prefiero que abra un email".

**3. Ejecución:** apruebas el plan. Claude crea los archivos, optimiza las 40 fotos (de 8 MB a 200 KB cada una), escribe los textos de muestra y te pide los datos reales que faltan.

**4. Verificación visual:**
> Abre la web en un navegador automatizado, haz capturas en móvil y en escritorio, y revisa: contraste, tamaños de letra, que nada se salga de la pantalla, que todos los enlaces funcionen.

Claude detecta que en móvil el menú tapa el título y lo corrige.

**5. SEO básico:**
> Añade títulos y descripciones para cada página, textos alternativos a las fotos, datos estructurados de negocio local y un sitemap.

**6. Publicación:** Claude te guía paso a paso (o lo hace él si le das acceso) para publicarla y conectar tu dominio.

**7. Mantenimiento:** crea un `CLAUDE.md` con la estructura y las reglas para que dentro de seis meses, cuando quieras añadir "sesiones de Navidad", baste con pedirlo.

Tiempo realista: una tarde. Coste: el dominio.

## 9.13 Ejemplo completo: automatizar el trabajo administrativo

**Situación:** Marcos, fontanero autónomo, recibe cada mes unas 80 facturas de proveedores en PDF por email y las tiene que pasar a una hoja para su gestoría.

**Sesión de Claude Code:**
> En la carpeta /facturas-marzo hay 83 PDF. Crea un Excel para la gestoría con: fecha, proveedor, NIF, concepto resumido, base, tipo de IVA, cuota de IVA, total. Hoja 2: totales por proveedor. Hoja 3: facturas con problemas (datos ilegibles, totales que no cuadran, duplicadas). Después crea un script que yo pueda reutilizar cada mes con solo cambiar la carpeta, y explícame cómo ejecutarlo.

**Resultado:** el Excel del mes, una lista de 4 facturas a revisar a mano (una duplicada, dos escaneadas torcidas, una con error de suma del proveedor) y un script reutilizable. El trabajo de una mañana, en 15 minutos, más 10 minutos de revisión.

## 9.14 Gestión del contexto en sesiones largas

Claude Code trabaja en sesiones que pueden durar horas. Para mantener la calidad:

- **Una tarea por sesión** cuando sea posible. Al cambiar de tema, `/clear`.
- **Compactación:** cuando el contexto se llena, Claude Code resume automáticamente la conversación. Puedes forzarlo con `/compact` indicando qué conservar: `/compact conserva las decisiones de diseño y la lista de pendientes`.
- **Notas en archivos:** para trabajos de varios días, pide a Claude que mantenga un archivo `PROGRESO.md` con lo hecho y lo pendiente. Al día siguiente: "Lee PROGRESO.md y continúa".
- **Subagentes para explorar:** "Usa un subagente para investigar cómo está organizada la carpeta /legacy y tráeme solo un resumen". Así la exploración no llena tu conversación principal.

## 9.15 Configuración recomendada para empezar

1. **CLAUDE.md personal** (`~/.claude/CLAUDE.md`) con tus preferencias generales: idioma, estilo, que pregunte antes de borrar.
2. **CLAUDE.md por proyecto** con `/init`.
3. **Permisos:** permite sin preguntar los comandos de solo lectura que usas a menudo; mantén la confirmación para borrar, publicar o instalar.
4. **Un hook de notificación** para que te avise cuando termine una tarea larga.
5. **Git en cada proyecto**, aunque no seas programador: es tu botón de deshacer ilimitado. Pide: "Inicializa git y haz un commit después de cada cambio importante".

## 9.16 Técnicas avanzadas

### Varias sesiones en paralelo
Con *git worktrees* (copias de trabajo independientes del mismo repositorio) puedes tener varias sesiones de Claude Code trabajando a la vez en tareas distintas sin pisarse. Pide: *"Crea un worktree para la tarea X y trabaja ahí"*. También puedes lanzar sesiones en la nube que trabajan en segundo plano y te avisan al terminar. ⚠️ **VERIFICAR** disponibilidad por plan.

### Comandos y Skills de proyecto
En `.claude/` del repositorio puedes guardar comandos y Skills del proyecto. Ejemplos:

- `/publicar`: ejecuta tests, genera la versión, actualiza el registro de cambios y prepara la publicación.
- `/informe-semanal`: resume los commits de la semana para el equipo no técnico.
- `/nuevo-articulo`: crea la estructura de un artículo del blog con el formato del sitio.

### Hooks útiles (ejemplos conceptuales)
- **Después de editar un archivo:** ejecutar el formateador.
- **Antes de ejecutar un comando:** bloquear comandos peligrosos (borrados masivos, despliegues a producción).
- **Al terminar:** notificación al móvil o al ordenador.
- **Al empezar la sesión:** cargar información de contexto (estado del proyecto, tareas abiertas).

Los hooks se configuran en los archivos de ajustes de Claude Code; puedes pedirle a Claude que te los configure: *"Configura un hook que ejecute el formateador después de cada edición de archivos Python"*.

### Plugins y marketplaces
Si encuentras una combinación de Skills, comandos, subagentes y hooks que funciona, empaquétala como plugin para tu equipo. Y explora los marketplaces de plugins para no reinventar la rueda (revisando siempre lo que instalas).

### Estilos de salida
Puedes ajustar cómo explica Claude Code lo que hace: más conciso para usuarios expertos o más didáctico si estás aprendiendo (por ejemplo, que explique cada decisión o que te deje escribir partes del código a ti). ⚠️ **VERIFICAR** opciones vigentes.

## 9.17 Preguntas frecuentes

**¿Puede romper mi ordenador?**
Claude Code pide permiso antes de acciones potencialmente peligrosas y trabaja en la carpeta donde lo inicias. Aun así, no le des permisos amplios en carpetas importantes sin copia de seguridad, y lee lo que vas a aprobar.

**¿Necesito saber qué hace el código que escribe?**
Para una web personal o un script de uso propio, no es imprescindible si verificas que el resultado funciona. Para algo que manejará datos de clientes o dinero, sí necesitas a alguien que entienda y revise el código.

**¿Cuánto cuesta?**
Se incluye en ciertos planes de suscripción (con límites de uso) o se paga por consumo con una cuenta de API. ⚠️ **VERIFICAR** condiciones vigentes.

**¿Funciona en Windows?**
Sí. ⚠️ **VERIFICAR** requisitos de instalación vigentes para cada sistema operativo.

## 9.18 Resumen
- Claude Code es Claude con capacidad de actuar sobre archivos y comandos.
- CLAUDE.md = memoria del proyecto. Añade reglas cuando veas errores repetidos.
- Modo plan para tareas grandes. Verificación siempre.
- Subagentes, hooks, Skills y plugins convierten Claude Code en un entorno a tu medida.
