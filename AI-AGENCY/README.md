# AI-AGENCY

Ecosistema de agentes de IA que funciona como una agencia de marketing digital automatizada para **chrisarroyo.com**, el proyecto **REPLICANTE** y, más adelante, las webs de clientes.

## Cómo está montado
- **Scripts sin IA** (GitHub Actions, gratis): monitorización web, descarga de GA4/GSC, anomalías, supervisión y notificaciones.
- **Agentes IA** (tareas programadas de Claude Code + subagentes + conectores MCP): SEO, contenidos, imágenes, Replicante, comercial y dirección.
- **Memoria compartida** SQLite con datos separados por proyecto.
- **Aprobación humana** para todo lo que se publica, se envía o se gasta.

## Documentación
| Documento | Contenido |
|---|---|
| [ESTADO.md](ESTADO.md) | Estado real de cada componente |
| [documentacion/00-auditoria-fase0.md](documentacion/00-auditoria-fase0.md) | Capacidades, revisión de la web, integraciones |
| [documentacion/01-arquitectura.md](documentacion/01-arquitectura.md) | Arquitectura, agentes, diagrama, flujos, calendario, orden |
| [documentacion/02-costes.md](documentacion/02-costes.md) | Escenarios A, B y C |
| [documentacion/03-decisiones-pendientes.md](documentacion/03-decisiones-pendientes.md) | Lo que necesito de Christian |
| [config/](config/) | Registro de agentes y niveles de autonomía |
| [.claude/agents/](.claude/agents/) | Definición de los 12 agentes |
| [memoria/schema.sql](memoria/schema.sql) | Esquema de la memoria |

## Puesta en marcha (lo que existe hoy)
```bash
cd AI-AGENCY
python3 scripts/init_db.py          # crea memoria/agencia.db
python3 -m unittest discover -s tests
```
