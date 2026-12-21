# Fase 0: auditoría

Fecha: 21/12/2026. Todo lo que aparece aquí se ha comprobado con una llamada real en esta sesión, salvo lo que está marcado como **hipótesis**.

> Este repositorio es **público**. En este documento no hay métricas privadas, datos de clientes, correos ni credenciales. Las cifras de tráfico se comentaron en el chat y no se guardan aquí.

---

## 1. Capacidades del entorno

### 1.1 Dónde se ejecuta Claude

| Capacidad | Estado | Qué permite |
|---|---|---|
| Claude Code en la nube (este contenedor) | Operativo | Python, Node.js, FFmpeg, Playwright/Chromium y git. El contenedor es efímero: lo que no se sube a git se pierde. |
| Tareas programadas de Claude Code (*scheduled tasks*) | Disponible, sin configurar | Lanzan una sesión nueva con un cron. El mínimo es horario. Usan la suscripción de Claude, no la API. |
| Subagentes (`.claude/agents/*.md`) | Disponible | Un rol por archivo, cada uno con sus herramientas limitadas. |
| Skills (`.claude/skills/`) | Disponible | Ya hay instaladas skills de SEO, vídeo (ffmpeg, hyperframes, openmontage, shorts), voz (clonar-voz), humanizer y Higgsfield. |
| Red de salida | **Restringida** | Hay una lista de dominios permitidos. **chrisarroyo.com está bloqueado**: no se puede rastrear la web ni llamar a la API REST de WordPress desde aquí. |
| GitHub | Operativo (solo el repo `libros`, que es **público**) | Sirve para Actions (cron gratuito), secretos cifrados y versionado. |

### 1.2 Conectores (MCP) probados en esta sesión

| Conector | Resultado de la prueba | Uso previsto |
|---|---|---|
| **WordPress.com (Jetpack)** | Funciona. chrisarroyo.com aparece como sitio Jetpack con las herramientas MCP disponibles. Se han listado entradas, plugins, categorías, el tema y estadísticas de Jetpack. | Publisher, Editorial y SEO (lectura de contenido) |
| ↳ llamadas *en vivo* al sitio | **Fallan con un 403.** El listado de plugins llega de la copia de Jetpack Sync (20/12/2026) y los ajustes SEO no se pueden leer. | Hay que investigarlo (Webmaster) |
| **Metricool** | Funciona. Hay 1 marca con LinkedIn y TikTok conectados. | Replicante Social y difusión del blog |
| **Semrush** | Funciona. La cuenta tiene un saldo limitado de unidades API. | SEO y Comercial (con un presupuesto de unidades) |
| **Google Drive** | Funciona en lectura. No aparece ningún documento llamado «Replicante» ni ningún «planning/calendario editorial». | Documentación y copias |
| **Supermetrics (GA4 y GSC)** | **La prueba gratuita caducó el 01/12/2026.** GA4 está conectado pero no devuelve datos. GSC no está conectado. | Lo descarto: GA4 y GSC se leerán con las **API oficiales gratuitas de Google** |
| Gmail y Google Calendar | Disponibles (sin probar el envío) | Resumen diario por correo y borradores comerciales |
| Higgsfield | Disponible (consume créditos de pago) | Imágenes y vídeo con IA |
| Figma | Disponible | Plantillas y guía visual |
| Kit y MailerLite | Disponibles | No aparecen en tu lista de herramientas. No los uso. |
| Ahrefs, Canva, HubSpot, Similarweb, Notion, Slack, Asana… | **No conectan**: la red de la sesión los bloquea | No hacen falta |

### 1.3 Herramientas de tu lista y cómo se integran

| Herramienta | Vía de integración | Estado |
|---|---|---|
| WordPress / Elementor / WooCommerce / ACF | Conector Jetpack + plugin propio «Conexión de contenidos» (contraseña de aplicación) | Parcial: Jetpack lee, las llamadas en vivo dan 403 |
| Rank Math SEO (**no Yoast**, que es lo que hay instalado) | Campos meta a través del plugin «Conexión de contenidos» | Hay que probar la escritura |
| Google Analytics 4 | Data API v1 con una cuenta de servicio (gratis) | Pendiente de credenciales |
| Google Search Console | Search Console API con una cuenta de servicio (gratis) | Pendiente de credenciales |
| Google Tag Manager / Looker Studio | Solo lectura o fuera del sistema | No es prioritario |
| Google Business Profile | API con aprobación previa de Google, o revisión manual | Pendiente |
| Metricool | Conector MCP (funciona en todos los planes). La API REST solo está en Advanced. | Conectado |
| ActiveCampaign / Zapier | No hay conector. Se puede añadir más adelante con webhooks. | No es necesario en las fases 0-5 |
| Figma / Photoshop | Conector Figma. Photoshop es local. | Opcional |

---

## 2. Revisión inicial de chrisarroyo.com

Como la red bloquea la web, no he podido rastrear el HTML, robots.txt, el sitemap ni PageSpeed. Lo que sigue sale de Jetpack/WordPress.com y de Semrush.

### 2.1 Instalación

- **WordPress autoalojado** conectado con Jetpack. Sitio creado en 2017, en español.
- Tema propio **«chrisarroyo»**.
- Plugins activos (según Jetpack Sync): Elementor 4.3.5, **Rank Math SEO**, WooCommerce 11.3.2 + Stripe, ACF 6.8.10, WP Fastest Cache, Code Snippets, Duplicate Page, WordPress Importer, Jetpack 16.3.1 y dos plugins propios:
  - **CA Reservas**: reserva de llamadas y videollamadas con el shortcode `[ca_reservas]`.
  - **Chris Arroyo · Conexión de contenidos**: permite que Claude cree y programe entradas con portada, imágenes, taxonomías y SEO de Rank Math, usando un usuario con rol **Autor**. **Es la base del agente Publisher y ya existe.**
- Plugins inactivos: «CA Portfolio» y «Artículos octubre-noviembre 2026» (este último es de un solo uso). Conviene borrar el segundo. Borrarlo es una acción de nivel 3 y necesita tu aprobación.

### 2.2 Blog y calendario editorial

- **El calendario editorial ya existe dentro de WordPress**, como entradas programadas. Hay 23 publicadas desde el 15/09/2026 y 13 programadas hasta el 28/01/2027, más una suelta para el 15/06/2027.
- Ritmo real: **2 artículos por semana** (en general martes y jueves, o martes y miércoles) a las 09:00.
- Categorías: Inteligencia artificial (12), SEO (5), Comercio electrónico (5), Diseño web (4), Normativa web (3), WordPress (3). Hay 4 categorías vacías: Consejos, Elementor, WooCommerce y Sin categoría.
- Respeto este calendario: **no creo otro**. El agente Editorial lo leerá desde WordPress (entradas `future`) y desde la tabla `calendario_editorial`.

### 2.3 Primeras observaciones SEO (pendientes de confirmar con GSC)

1. **Visibilidad orgánica muy baja.** Semrush (base de datos España) estima unas 10 palabras clave posicionadas. Es una estimación de terceros que habrá que contrastar con GSC.
2. **La temática del blog se aleja de lo que vendes.** La mitad del contenido trata de IA general y casi nada es local (Castellón o Comunidad Valenciana), aunque la descripción del sitio es «Diseñador web freelance en Castellón». Faltan páginas de servicio con intención local.
3. **Riesgo de canibalización** (hipótesis, hay que verificarla con datos de consultas):
   - Búsqueda con IA: `seo-para-chatgpt`, `modo-ia-google-citas`, `resumenes-ia-google-clics`, `llms-txt`, `seo-con-ia`, `tendencias-seo`.
   - IA en la empresa: `chatgpt-para-empresas`, `claude-para-empresas`, `inteligencia-artificial-pymes`, `agentes-de-ia`.
   - Precios: `presupuesto-pagina-web`, `precio-tienda-online`, `precio-seo-mensual` (aquí la intención es distinta y probablemente no compiten).
4. La entrada 1370 (`cita-previa-online`) tiene la fecha de modificación igual a su fecha futura de publicación. Es una anomalía menor de datos y conviene revisarla.
5. El 403 en las llamadas en vivo de WordPress.com hacia el sitio apunta (**hipótesis**) a un cortafuegos o WAF del hosting que bloquea XML-RPC o la IP de Jetpack. Afecta a la gestión remota y a las copias de Jetpack.

### 2.4 Lo que no se ha podido revisar (bloqueado)

HTML, metaetiquetas, H1/H2, robots.txt, sitemap, datos estructurados, Core Web Vitals, formularios, SSL y cabeceras de seguridad. **Para desbloquearlo** hay que permitir `chrisarroyo.com` en la red de la sesión. La comprobación diaria del Webmaster se hará desde GitHub Actions, que no tiene esa restricción.

---

## 3. Documentación localizada

| Busqué | Resultado |
|---|---|
| Planning editorial del blog | **Encontrado** en el artefacto de Claude «SEO y blog · chrisarroyo.com» (`seo/mapa` + `posts`, martes y jueves hasta el 31/12/2027). Es la fuente de verdad. Ver [04-sistema-existente.md](04-sistema-existente.md). |
| Documentación de Replicante | **Encontrada** en Claude: Doc «Estrategia TikTok: Replicante» (17/12/2026) y Sheet «Calendario TikTok: Replicante» (24 vídeos, 18/01-18/02/2027). Resumen en `proyectos/replicante/README.md`. La carpeta «Spoilers» de Drive es el contenido antiguo de cine. |
| GA4 y Search Console | **No hace falta Supermetrics:** tu plugin «Conexión de contenidos» expone `/ga` y `/stats` usando la conexión de Google de Rank Math (propiedad GA4 nueva desde el 04/12/2026). |
| Automatizaciones existentes | 6 tareas programadas de Claude ya hacen de Editorial, SEO, Analytics y Comercial. Inventario y problemas en [04-sistema-existente.md](04-sistema-existente.md). |
| Listado de las 51 webs de clientes | No está en ningún sistema accesible. |
| Este repositorio | Contiene un libro sobre Claude, skills de vídeo y voz, y plantillas de marca. Se pueden reutilizar en Studio y Editorial. |

## 4. Accesos que faltan

Están agrupados por prioridad en [03-decisiones-pendientes.md](03-decisiones-pendientes.md).
