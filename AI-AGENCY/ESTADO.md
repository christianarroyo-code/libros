# Estado del proyecto

Actualizado: 21/12/2026 · Fases 0 y 1 completadas; fase 2 iniciada.

Leyenda: **D** diseñado · **I** implementado · **C** conectado · **P** probado · **O** operativo

| Componente | Estado | Nota |
|---|---|---|
| Sistema existente | **O** | 6 tareas programadas de Claude + panel «SEO y blog» + API propia de la web. Ver `documentacion/04-sistema-existente.md`. 4 fallaron el 16/12 por límite de uso. |
| Auditoría fase 0 | ✅ | `documentacion/00-auditoria-fase0.md`. La web solo se ha revisado vía Jetpack, porque la red bloquea chrisarroyo.com. |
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
| Webmaster, Analytics, Supervisor (scripts) | D | Siguiente paso (fase 3) |
| Notificaciones (Telegram/Gmail) | D | Falta el token del bot |
| Panel de control | D | Fase 6 |
| Tareas del blog en el entorno «libros» | Panel y análisis **P**; alerta y contenidos **C** | Las 4 recreadas sin contraseña; las antiguas desactivadas, no borradas. El análisis se probó el 21/12. La alerta y los contenidos no se han lanzado de prueba porque publican: primera ejecución real el jueves 24/12. Conectores Semrush y Figma comprobados en las cuatro. |
| Tareas nuevas de agentes de AI-AGENCY | — | Ninguna creada todavía. |

## Siguiente paso
En cuanto respondas a las decisiones 1, 2 y 4 de `documentacion/03-decisiones-pendientes.md`:
1. Mover el proyecto a un repositorio privado.
2. `scripts/checks_web.py` + workflow de GitHub Actions + alerta en Telegram (Webmaster).
3. `scripts/descargar_metricas.py` (Analytics).
4. `scripts/supervisor.py` + watchdog.
