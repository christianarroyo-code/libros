# Estado del proyecto

Actualizado: 22/12/2026 · Fases 0 y 1 completadas; fase 2 iniciada.

Leyenda: **D** diseñado · **I** implementado · **C** conectado · **P** probado · **O** operativo

| Componente | Estado | Nota |
|---|---|---|
| Sistema existente | **O** | Tareas programadas de Claude repartidas de lunes a viernes + panel «SEO y blog» + API propia de la web. Ver `documentacion/04-sistema-existente.md`. |
| Auditoría fase 0 | ✅ | `documentacion/00-auditoria-fase0.md`. La web se consulta ya vía la API propia desde el entorno «libros». |
| Arquitectura fase 1 | ✅ | `documentacion/01-arquitectura.md` + `02-costes.md` |
| Memoria SQLite (esquema + inicialización) | **I + P** | 5 pruebas superadas (idempotencia, duplicados, integridad, separación de proyectos) |
| Definiciones de los 12 agentes | D | `.claude/agents/` |
| Registro de agentes y autonomía | D | `config/` |
| Conector WordPress/Jetpack | C (lectura) | Las llamadas en vivo al sitio devuelven un 403 |
| Plugin «Conexión de contenidos» | **C + P** | Secreto de red en el entorno «libros» (usuario `claude`); `/status` responde 200. Sin contraseña en ningún archivo ni prompt. |
| Metricool MCP | C (¿suscripción?) | Responde, pero la estrategia de Replicante dice que se canceló |
| Replicante | D | Biblia en `proyectos/replicante/README.md`; arranque el 18/01/2027 |
| Semrush MCP | C | Unidades API limitadas |
| GA4 / GSC | O (vía web) | Endpoints `/ga` y `/stats` de tu plugin (Rank Math). Supermetrics caducó y no hace falta. |
| Webmaster + Supervisor | **P** (probada 22/12) | Tarea diaria «Vigilancia diaria» (07:43, Haiku, solo lectura): páginas clave, API, entradas programadas no publicadas, panel y análisis al día, artículos del plan sin programar. Resultado en `seo/vigilancia`, visible en la pestaña «Informes» del panel, y notificación con «ATENCIÓN:» si algo falla. Prueba real: todo bien, unos 0,02 $ por ejecución. |
| Analytics | **O** (vía panel) | La actualización de los lunes ya descarga GA4, Search Console y Semrush a la base de datos del calendario. No hace falta script aparte. |
| Notificaciones (Telegram/Gmail) | D | Falta el token del bot |
| Panel de control | D | Fase 6 |
| Tareas del blog en el entorno «libros» | Panel y análisis **P**; alerta y contenidos **C** | Las 4 recreadas sin contraseña; las antiguas desactivadas, no borradas. El análisis se probó el 21/12. La alerta y los contenidos no se han lanzado de prueba porque publican: primera ejecución real el jueves 24/12. Conectores Semrush y Figma comprobados en las cuatro. |
| Tareas nuevas de agentes de AI-AGENCY | — | Ninguna creada todavía. |

## Siguiente paso
En cuanto respondas a las decisiones 1, 2 y 4 de `documentacion/03-decisiones-pendientes.md`:
1. Mover el proyecto a un repositorio privado.
2. `scripts/checks_web.py` + workflow de GitHub Actions + alerta en Telegram (Webmaster).
3. ~~Analytics~~ ya cubierto por la actualización de los lunes. ~~Supervisor~~ ya cubierto por la vigilancia diaria.
