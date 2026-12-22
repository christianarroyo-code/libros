# Lo que ya funciona hoy (inventario a 21/12/2026)

Antes de construir nada nuevo: **ya tienes media agencia montada** con tareas programadas de Claude, un panel en un artefacto de Claude y un plugin propio en la web. Esta arquitectura **se apoya en eso y no lo duplica**.

> Este archivo está en un repositorio público: no incluye cifras privadas, contraseñas ni enlaces a artefactos privados. Los nombres de las piezas sirven para localizarlas en tu cuenta.

## 1. Piezas existentes

### En la web (chrisarroyo.com, Webempresa)
| Pieza | Qué hace | Estado |
|---|---|---|
| Plugin «Chris Arroyo · Conexión de contenidos» | API REST propia `/wp-json/chris/v1`: `GET /status` (entradas y palabra clave de Rank Math), `GET /stats?days=N` (Search Console vía Rank Math), `GET /ga?days=N` (GA4 vía la conexión de Google de Rank Math), `POST /post` (crea o actualiza por slug, con imágenes, SEO y 409 si la palabra clave ya existe) | **Operativo** (lo usan tus tareas; no probado desde esta sesión por el bloqueo de red) |
| Rank Math + conexión de Google | Fuente de GSC y GA4 sin pasar por Supermetrics | Operativo |
| Code Snippets (snippet #9) | Mapa de redirecciones de URLs 404 con enlaces buenos | Operativo |
| Cortafuegos de Webempresa | Devuelve 508 con peticiones simultáneas y una página HTML («One moment, please…») cuando sospecha | Hay que respetarlo: llamadas de una en una, 2-3 s entre ellas, reintentos con espera |

**Consecuencia para la arquitectura:** el agente Analytics **no necesita una cuenta de servicio de Google** para chrisarroyo.com: el endpoint `/ga` y `/stats` ya da GA4 y GSC. La cuenta de servicio solo hará falta para clientes.

### Artefactos de Claude (panel y memoria actual del blog)
| Artefacto | Papel | Base de datos |
|---|---|---|
| «SEO y blog · chrisarroyo.com» (calendario + panel, fijado) | **Fuente de verdad del plan del blog**: pestañas Resumen, Posicionamiento, Semrush, Analítica, Estrategia, Blog, Ebooks, Documentos. Botón «Actualizar datos» que lanza la tarea del panel | `posts` (un documento por fecha, hasta 31/12/2027), `seo/mapa`, `seo/gsc`, `seo/semrush`, `seo/ga_7/28/90`, `seo/estado`, `informes/<fecha>` |
| Panel SEO (Dashboard) | Copia en CSV del mapa y de GSC | `datasets/mapa`, `datasets/gsc_paginas`, `datasets/gsc_busquedas` |
| Planes y estudios | «Plan de mejora de chrisarroyo.com», «Plan de mejoras a partir del blog», «Mejoras landing /diseno-web-castellon/», «Estudio: webs de negocios de Castellón (2026)», «Plan de contenidos LinkedIn», «Ebooks de pago» | — |
| «Estrategia TikTok: Replicante» (Doc) y «Calendario TikTok: Replicante» (Sheet) | Biblia y calendario de Replicante | Ver `proyectos/replicante/README.md` |

### Proyecto de Claude «WEB PERSONAL»
Archivos de trabajo: `claude/blog-pipeline/` (README, `render.py`, `covers.py`, `publish.py`, `fix.py`: generador de portadas A/B/C e imágenes de marca, publicador), `claude/seo/disavow-chrisarroyo.txt`, `claude/seo/medicion-ia-mensual.md`, guías.

### Tareas programadas de Claude (Europe/Madrid)
| Tarea | Cuándo | Equivale al agente | Última ejecución |
|---|---|---|---|
| Contenidos mensuales del blog | Viernes 12:13 (trabaja solo días 1-14) | **Editorial + Visual + Publisher** (escribe, genera imágenes con `covers.py`, programa con `POST /post`) | ✅ 16/12 |
| Alerta semanal de novedades para el blog | Jueves 09:33 | **SEO (tendencias) + Editorial** (huecos «actualidad IA» y «actualidad Claude») | ❌ 16/12 · límite de uso |
| Actualizar panel SEO cada miércoles | Miércoles 10:07 + botón | **Analytics** (GSC, GA4, Semrush, backlinks buenos, competidores) | ✅ 20/12 |
| Análisis semanal SEO y Analytics | Miércoles 10:41 | **Analytics (informe) + SEO (mejoras)** → `informes/<fecha>` | ❌ límite de uso |
| Revisar correos de la web | Miércoles 08:53 | **Comercial** (entrada de leads) | ❌ límite de uso |
| Ebooks y kits de pago | Miércoles 11:23 (tercer miércoles) | Producto digital (fuera de los 12 agentes) | ❌ límite de uso |
| Medición mensual de visibilidad en IAs | Mensual | **SEO (GEO)** | Desactivada (necesita tu ordenador) |
| Recordatorios Replicante | 15/01/2027 | Replicante | Pendiente |
| Otras tareas personales y de otros proyectos | — | Fuera de alcance | — |

## 2. Problemas detectados

1. 🔴 **Contraseñas en texto plano dentro de los prompts.** Varias tareas programadas llevan escrita la contraseña de aplicación del usuario `claude` de WordPress (y otra tarea, una clave de Supabase). Cualquiera que vea el prompt, el historial o un registro la tiene. **Acción:** revocar esa contraseña de aplicación en WordPress, crear una nueva y guardarla como **secreto de red** del entorno de Claude (el proxy la inyecta en las peticiones a chrisarroyo.com) en lugar de escribirla en el prompt. Nunca se copia a este repositorio.
2. 🔴 **Cuota agotada los miércoles.** Siete tareas se disparan el miércoles entre las 08:08 y las 12:13, todas con Opus. El 16/12 cuatro fallaron por `USAGE_LIMIT_REACHED`. **Acción:** repartirlas en la semana (ver §3), pasar a Sonnet/Haiku lo que no redacta y sacar a scripts lo determinista (descarga de GSC/GA4/Semrush no necesita un modelo).
3. 🟠 **Todo automático sin aprobación.** «Contenidos mensuales» y «Alerta semanal» escriben y **programan** entradas sin revisión («TODO AUTOMÁTICO»). Choca con tu regla de que el Publisher trabaje en borrador con aprobación humana. Tú lo decidiste así antes; hay que confirmar cuál manda ahora (decisión 11).
4. 🟠 **Sin supervisor.** Nadie avisa de que una tarea falló por cuota: te enteras mirando. El agente Supervisor (script + healthchecks) cubre esto.
5. 🟡 **Doble fuente del mapa** (`seo/mapa` y CSV del panel): las tareas la sincronizan a mano. Funciona, pero es frágil.

## 3. Cómo encaja con la arquitectura de 12 agentes

- **No se crea un calendario nuevo.** El plan del blog vive en `seo/mapa` + `posts` del artefacto «SEO y blog». La SQLite de AI-AGENCY guarda ejecuciones, incidencias, aprobaciones, costes y métricas históricas, y **lee** el plan del artefacto; no lo sustituye.
- **El panel existente es la base del panel de la fase 6**: se le añaden pestañas de Agentes, Aprobaciones, Incidencias y Costes en vez de hacer otro.
- **Las tareas existentes se convierten en los agentes**, no se duplican.

**Reparto aplicado el 21/12/2026** (solo cambia el día; horas, modelo y prompts siguen igual):

| Día | Hora | Tarea | Antes |
|---|---|---|---|
| Lunes | 10:07 | Actualizar panel SEO (renombrada «cada lunes») | Miércoles |
| Martes | 10:41 | Análisis semanal SEO y Analytics (usa los datos frescos del lunes) | Miércoles |
| Miércoles | 08:53 | Revisar correos de la web | Sin cambio |
| Miércoles | 11:23 | Ebooks y kits (su prompt cuenta el «tercer miércoles») | Sin cambio |
| Jueves | 09:33 | Alerta semanal de novedades | Miércoles |
| Viernes | 12:13 | Contenidos mensuales (trabaja los días 1-14) | Miércoles |

Modelo: el panel y el análisis pasan a **Sonnet** (21/12/2026); contenidos, alerta y ebooks siguen en Opus. Pendiente: cuando estén probados, los scripts diarios de Webmaster (07:00), Analytics (07:30) y el resumen del Director (09:00).

- **Secretos (21/12/2026):** la contraseña de aplicación nueva del usuario `claude` está guardada como secreto de red del entorno «libros» y funciona (`/status` responde 200 como `claude`). **Pero las tareas programadas no corren en ese entorno** (corren en el entorno de Cowork), así que ese secreto no les llega: siguen dependiendo de la contraseña escrita en su prompt hasta que la descarga de datos pase a scripts con secreto de GitHub.
- **Migración al entorno «libros» (21/12/2026):** las tareas «Análisis semanal» (martes 10:41) y «Actualizar panel SEO» (lunes 10:07) se han recreado en el entorno «libros», con Sonnet y **sin contraseña en el texto**. El análisis se probó con una ejecución real: entró en la web y guardó `informes/2026-12-21`. Las antiguas están **desactivadas**, no borradas. El botón «Actualizar datos» del panel lanza ya la tarea nueva. Semrush añadido a mano por Christian a las dos (comprobado). «Alerta semanal» (jueves 09:33) y «Contenidos mensuales» (viernes 12:13) también se han recreado en «libros» (Opus, sin contraseña): leen el generador desde el artefacto «blog-pipeline» (README, render.py, covers.py, publish.py, fix.py; revisados, sin secretos) y preparan el entorno en cada ejecución (fuentes por npm, playwright por pip, Chromium en /opt/pw-browsers). Prueba hecha aquí: `covers.py` genera bien una portada B y `/status` responde 200 con el secreto. Las antiguas están **desactivadas**. Las nuevas **no se han lanzado de prueba** (publicarían en la web): la primera ejecución real será la alerta del jueves 24/12. Conectores Semrush y Figma añadidos por Christian a las dos (comprobado). Siguen siendo «TODO AUTOMÁTICO» hasta que se resuelva la decisión 11.
- **Objetivo:** la contraseña de aplicación pasa a secreto de red del entorno (Claude) y a secreto de GitHub (scripts). Ningún prompt la contendrá.

## Vigilancia diaria (22/12/2026)
Tarea «Vigilancia diaria de la web y las tareas del blog (entorno libros)», todos los días a las 07:43, Haiku, solo lectura. Hace de Webmaster (páginas clave, API, entradas programadas que WordPress no publicó) y de Supervisor (panel de los lunes y análisis de los martes al día, artículos del plan con fecha pasada o próximos sin programar, desajustes entre plan y web). Escribe solo `seo/vigilancia` en la base de datos del calendario; el panel lo muestra arriba de la pestaña «Informes». Si hay un problema, la notificación empieza por «ATENCIÓN:». Probada el 22/12: todo bien.

Observación sin confirmar: con curl, varias páginas de servicio tardaron 3–8 s en la primera visita (caché MISS en el servidor; la caché varía por User-Agent). Con un navegador real puede ser distinto; conviene medirlo con PageSpeed antes de tocar nada.
