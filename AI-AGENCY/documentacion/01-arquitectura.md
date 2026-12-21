# Fase 1: arquitectura

> **Importante:** esta arquitectura se monta **sobre lo que ya funciona** (tareas programadas, panel «SEO y blog», API propia de la web). Ver [04-sistema-existente.md](04-sistema-existente.md): allí se explica qué tarea existente se convierte en cada agente y el calendario repartido.

## 1. Principio rector: IA solo donde aporta

La mayor parte de lo que pide el sistema **no necesita un modelo de lenguaje**. Si comprobar un SSL o descargar datos de GA4 se hace con un script, no gasta tokens y no se equivoca. La IA queda para interpretar, redactar, decidir y crear.

| Capa | Tecnología | Coste | Ejemplos |
|---|---|---|---|
| **1. Ejecución determinista** | Python + GitHub Actions (cron) | 0 € | Disponibilidad, SSL, códigos HTTP, enlaces rotos, PageSpeed API, descarga de GA4/GSC, detección de anomalías estadísticas, registro de costes, *watchdog* |
| **2. Agentes IA** | Tareas programadas de Claude Code + subagentes + skills + conectores MCP | Suscripción de Claude (sin coste extra) | SEO, Editorial, Visual, Creativo, Comercial, Director, informes narrativos |
| **3. Memoria compartida** | SQLite (`memoria/agencia.db`) + Markdown versionado | 0 € | Calendarios, incidencias, ejecuciones, aprobaciones, costes |
| **4. Interfaz** | Panel web + Telegram + Gmail | 0 € | Aprobaciones, resumen de las 09:00, alertas críticas |

**Sin n8n, Make ni Zapier en los escenarios A y B.** GitHub Actions y las tareas programadas de Claude cubren la orquestación sin otro servidor que mantener. n8n entra en el escenario C (VPS) cuando haya clientes y hagan falta webhooks permanentes.

## 2. Por qué SQLite como memoria

| Opción | A favor | En contra | Veredicto |
|---|---|---|---|
| Google Sheets | Puedes editarlo a mano | Sin esquema ni integridad, cuotas de la API, frágil con 12 agentes escribiendo | Solo como **vista** de los calendarios, si la quieres |
| Google Drive (docs) | Ya lo usas | No se puede consultar como datos | Para documentos de proyecto |
| **SQLite** | Un solo archivo, SQL real, transacciones, gratis, copia = copiar el archivo, migra a Postgres sin rehacer el esquema | Un único escritor a la vez (suficiente: las ejecuciones van en serie) | **Elegido para A y B** |
| PostgreSQL / Supabase | Multiusuario, autenticación incluida, ideal con clientes | Otro servicio que mantener | **Escenario C** (mismo esquema) |

**Separación de datos:** cada tabla lleva `proyecto_id` (`chrisarroyo`, `replicante`, `cliente-xxx`). Cada agente tiene en `config/agentes.yaml` la lista de proyectos y tablas que puede leer y escribir, y el script de acceso (`scripts/memoria.py`, fase 2) lo hace cumplir. Los datos de clientes y leads **nunca** van a un repositorio público. La base de datos está en `.gitignore` y se guarda en un repositorio privado o en Drive.

## 3. Agentes: lista definitiva

Mantengo los 12 roles que pediste, pero no todos son agentes de IA. Cuatro son, sobre todo, scripts.

| # | Agente | Tipo | Modelo | Frecuencia | Proyecto |
|---|---|---|---|---|---|
| 01 | Director | IA | Sonnet | Diario 09:00 + lunes, viernes y día 1 | Todos |
| 02 | SEO | IA + datos | Sonnet | Lunes y miércoles | chrisarroyo, clientes |
| 03 | Editorial | IA | Opus para redactar / Sonnet para revisar | Según el calendario (2 por semana) | chrisarroyo |
| 04 | Visual | IA + script | Haiku + generador de imágenes | Por artículo | chrisarroyo |
| 05 | Publisher | **Script** + IA para la revisión final | Haiku | Por artículo | chrisarroyo |
| 06 | Analytics | **Script** + IA para los informes | Haiku (diario) / Sonnet (semanal y mensual) | Diario 07:30, viernes, día 1 | chrisarroyo, clientes |
| 07 | Webmaster | **Script** + IA solo si hay incidencias | Haiku | Diario 07:00, jueves para clientes | Todos los sitios |
| 08 | Replicante Creativo | IA | Opus | Diario 08:00 (tendencias), guiones según calendario | replicante |
| 09 | Replicante Studio | **Script** (FFmpeg/HyperFrames) + IA | Haiku | Por pieza | replicante |
| 10 | Replicante Social | IA + Metricool | Haiku / Sonnet | Por pieza + análisis a las 24 h, 72 h y 7 días + viernes | replicante |
| 11 | Comercial | IA | Sonnet | Martes | negocio |
| 12 | Supervisor | **Script** + watchdog externo | Ninguno (IA solo para proponer optimizaciones) | Tras cada ejecución + cada hora | Sistema |

Fusiones que **descarto**: Visual dentro de Editorial (sus criterios de calidad son distintos y conviene revisarlos por separado) y Supervisor dentro de Director (el supervisor tiene que ser independiente de lo que supervisa).

Fusión que **aplico**: el resumen ejecutivo diario lo escribe el Director, pero lo **envía** un script. Si el Director falla, el script manda igualmente el resumen con los datos en bruto y un aviso.

## 4. Diagrama de comunicación

```mermaid
flowchart TB
    subgraph EXT[Fuentes externas]
        WP[(WordPress<br/>chrisarroyo.com)]
        G[(GA4 + GSC<br/>APIs Google)]
        MC[(Metricool)]
        SR[(Semrush)]
        WEB[(Webs de clientes)]
    end

    subgraph DET[Capa determinista · GitHub Actions]
        WM[07 Webmaster<br/>checks]
        AN[06 Analytics<br/>descarga + anomalías]
        SUP[12 Supervisor]
        WD{{Watchdog externo}}
    end

    MEM[(Memoria compartida<br/>SQLite)]

    subgraph IA[Agentes IA · tareas programadas de Claude]
        DIR[01 Director]
        SEO[02 SEO]
        ED[03 Editorial]
        VIS[04 Visual]
        PUB[05 Publisher]
        RC[08 Replicante Creativo]
        RS[09 Replicante Studio]
        RSO[10 Replicante Social]
        COM[11 Comercial]
    end

    YO((Christian))
    PANEL[Panel de control]
    TG[Telegram / Gmail]

    WEB --> WM
    WP --> WM
    G --> AN
    WM --> MEM
    AN --> MEM
    MEM <--> SEO
    SR --> SEO
    SEO -->|oportunidades| MEM
    MEM -->|calendario| ED
    ED -->|borrador| VIS
    VIS -->|imágenes| PUB
    PUB -->|borrador WP| WP
    PUB -->|aprobación| MEM
    MEM <--> RC
    RC -->|guion aprobado| RS
    RS -->|vídeo + SRT| RSO
    RSO <--> MC
    MEM <--> COM
    MEM --> DIR
    DIR -->|prioridades| MEM
    SUP -->|lee ejecuciones| MEM
    WD -.->|¿latido?| SUP
    WD -.->|si cae| TG
    DIR -->|resumen 09:00| TG
    WM -->|crítica inmediata| TG
    MEM <--> PANEL
    PANEL <--> YO
    TG --> YO
```

**Regla de comunicación:** los agentes **no se llaman entre sí**. Escriben en la memoria (tabla `tareas` con `agente_destino`) y el siguiente agente lo recoge en su ejecución. Así no hay bucles, cada paso queda registrado y cualquier paso se puede pausar desde el panel.

## 5. Flujos

### Blog (16 pasos → responsables)

| Paso | Responsable | Nivel |
|---|---|---|
| 1 Oportunidades | SEO | 1 |
| 2-3 Planning y artículo que toca | Editorial (lee las entradas `future` y la tabla `calendario_editorial`) | 1 |
| 4-6 Investigación, redacción y canibalización | Editorial | 1 |
| 7 Imágenes | Visual | 2 |
| 8 Revisión editorial y técnica | Editorial (revisor) + script de comprobaciones | 1 |
| 9-10 Borrador en WP + SEO + imágenes | Publisher | 2 |
| 11 Vista previa para aprobar | Publisher → panel/Telegram | — |
| 12 Programar | Publisher (**solo** con la aprobación registrada) | 2 |
| 13-14 Verificar y registrar la URL | Publisher (script) | 1 |
| 15 Análisis a los 7, 30 y 90 días | Analytics | 1 |
| 16 Propuesta de actualización | SEO | 1 |

### Replicante (16 pasos)

Creativo (1-6) → Studio (7-10) → Social (11) → **aprobación** (12) → Social programa en Metricool (13-14) → Social analiza a las 24 h, 72 h y 7 días (15) → Creativo incorpora lo aprendido (16).

## 6. Calendario (Europe/Madrid)

Ajustes respecto a tu propuesta, para no gastar ejecuciones sin motivo:

| Hora / día | Tarea | Capa | Cambio y motivo |
|---|---|---|---|
| Diario 07:00 | Webmaster: checks | Script | Igual. La IA solo se activa si hay incidencias. |
| Diario 07:30 | Analytics: anomalías | Script | Igual. Sin IA si no hay anomalías. |
| Diario 08:00 | Replicante: tendencias | IA | **De lunes a viernes**. En fin de semana no compensa. |
| ~~08:30~~ | ~~Revisión del calendario~~ | — | **Eliminada como tarea aparte**: la incluyo en el resumen de las 09:00. |
| Diario 09:00 | Resumen ejecutivo | IA + script | Igual. Es el único mensaje del día. |
| Lunes 10:00 | SEO semanal + informe de estadísticas + prioridades | IA | Igual. |
| Martes 10:00 | Comercial | IA | La redacción de artículos va **según el calendario**, no fija en martes. |
| Miércoles 10:00 | Competencia + optimización de contenidos | IA | Igual. |
| Jueves 07:15 | Mantenimiento de clientes (checks ampliados) | Script | Igual. |
| Viernes 12:00 | Informe semanal + redes + objetivos + planificación | IA | Igual. |
| Día 1, 10:00 | Informe mensual + estrategia + costes | IA | Igual. |
| Cada hora | Latido del supervisor | Script | Nuevo. |

## 7. Herramientas necesarias

- **Ya las tienes:** Claude (suscripción), conectores Jetpack, Metricool, Semrush, Drive y Gmail, GitHub, FFmpeg, las skills de vídeo y voz del repo, y el plugin «Conexión de contenidos».
- **Gratis, hay que activarlas:** proyecto de Google Cloud con Analytics Data API, Search Console API y PageSpeed Insights API; un bot de Telegram; un monitor externo de latidos (healthchecks.io tiene plan gratuito); un repositorio **privado** para la memoria y los informes.
- **De pago, opcionales:** API de Claude con Haiku para tareas masivas (escenario B), créditos de imagen y vídeo, y un VPS (escenario C).

## 8. Orden de implementación

1. **Fase 2:** memoria SQLite + `scripts/memoria.py` + registro de ejecuciones + plantillas de agentes (está hecho en parte: el esquema y los agentes).
2. **Webmaster** (script en GitHub Actions + alerta en Telegram). Es lo que más rápido aporta valor y no gasta tokens.
3. **Analytics** (cuando haya cuenta de servicio de Google).
4. **SEO**, con datos reales de GSC.
5. **Editorial → Visual → Publisher**, probados primero con **un** artículo del calendario en modo borrador.
6. **Supervisor + watchdog** (antes de activar ninguna tarea programada de IA).
7. **Director + resumen de las 09:00.**
8. **Replicante** (Creativo → Studio → Social), cuando tenga la documentación.
9. **Comercial.**
10. **Panel de control.**
11. **Clientes** (escalabilidad).

Supervisor y Director los adelanto respecto a tu orden: no tiene sentido activar tareas automáticas sin algo que vigile si fallan.

## 9. Nivel de automatización alcanzable

| Área | Automatizable | Tu intervención |
|---|---|---|
| Monitorización técnica | ~95 % | Decidir cómo arreglar lo crítico |
| Informes de analítica | ~90 % | Leer el resumen |
| SEO (análisis y propuestas) | ~80 % | Aprobar los cambios de estrategia |
| Blog completo | ~75 % | Aprobar cada borrador (unos 10 min) y aportar experiencias reales |
| Imágenes del blog | ~70 % | Validar el estilo las primeras semanas |
| Replicante: ideas y guiones | ~70 % | Elegir la idea y aprobar el guion |
| Replicante: producción | ~50-60 % | Locución con tu voz (Chatterbox en local), material de archivo y revisión final |
| Replicante: redes | ~80 % | Aprobar antes de programar y responder comentarios delicados |
| Comercial | ~60 % | Enviar los correos y llevar la relación |
| **Global** | **~70-75 %** | **2-4 h por semana** de aprobaciones y decisiones |
