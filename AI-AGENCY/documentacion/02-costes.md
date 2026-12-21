# Escenarios de coste

Precios consultados el 21/12/2026 en fuentes oficiales o, cuando no se pudo abrir la página oficial, en fuentes secundarias (se indica). **Revísalos antes de contratar nada.** No se ha contratado ningún servicio.

**Suscripción ≠ API.** La suscripción de Claude (Pro/Max) cubre las sesiones de Claude Code y las tareas programadas en la nube dentro de sus límites de uso, sin coste por token. La API de Claude se paga por token aparte y solo hace falta si un script sin sesión tiene que llamar al modelo.

## Precios de referencia

| Servicio | Precio | Fuente |
|---|---|---|
| API de Claude: Haiku 5.5 | 0,10 $ / 0,50 $ por millón de tokens (entrada/salida, prompts de hasta 100k) | [Precios de la Claude Platform](https://platform.claude.com/docs/en/about-claude/pricing) |
| API de Claude: Sonnet 5.5 | 2 $ / 10 $ por millón de tokens | ídem |
| API de Claude: Opus 5.5 | 4 $ / 20 $ por millón de tokens | ídem |
| Batch API | −50 %, acumulable con la caché | ídem, [caché de prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) |
| GitHub Actions | Gratis en repositorios públicos. En privados, cupo gratuito mensual de minutos. | GitHub |
| Google Analytics Data API, Search Console API y PageSpeed Insights API | Gratis con cuotas | Google |
| n8n Community (autoalojado) | Gratis (Sustainable Use License). La nube no tiene plan gratuito. | [docs n8n](https://docs.n8n.io/choose-n8n/), [precios n8n](https://n8n.io/pricing) |
| VPS Hetzner CX23 (2 vCPU / 4 GB) | ~5,99 €/mes con IPv4, tras la subida de junio de 2026. **Hay problemas de disponibilidad.** La alternativa CPX22 cuesta ~19,99 €. | [Hetzner](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/), [bitdoze](https://www.bitdoze.com/hetzner-cloud-cost-optimized-plans/) (secundaria) |
| Metricool MCP | Disponible en **todos los planes**, también el gratuito. La API REST solo está en Advanced (~53 $/mes según fuentes secundarias). | [Metricool: MCP y planes](https://help.metricool.com/mcp-limits-and-plan-requirements-h72jg) |
| Telegram Bot API, healthchecks.io (plan gratuito) | 0 € | — |

## Escenario A: económico (recomendado para empezar)

| Concepto | Coste |
|---|---|
| Coste inicial | 0 € |
| Coste mensual adicional | **0 €** (tu suscripción de Claude actual) |
| API de Claude | 0 € (todo pasa por las tareas programadas de la suscripción) |
| Alojamiento | 0 € (GitHub Actions + repositorio privado) |
| Imágenes | 0 € si se usan plantillas HTML/SVG renderizadas con Playwright con tu marca, o los créditos que ya tengas en Higgsfield |
| Vídeo | 0 € (FFmpeg/HyperFrames + voz con Chatterbox en local) |
| **Ventajas** | Sin servidores. Todo lo determinista es gratis. Con IA en cada artículo. |
| **Limitaciones** | Dependes de los límites de uso de tu plan de Claude, que comparten tus sesiones y los agentes. Las tareas programadas tienen un mínimo horario. El panel es estático (se regenera en cada ejecución). La voz clonada necesita tu ordenador. |
| Automatización | ~65-70 % |
| ¿Ordenador encendido? | **No**, salvo para la locución con tu voz y renders pesados |

## Escenario B: equilibrado

A + API de Claude (Haiku y Batch) para las tareas masivas, más presupuesto para imágenes.

| Concepto | Coste estimado |
|---|---|
| Coste inicial | 0 € |
| API de Claude | 3-10 €/mes (Haiku para clasificar, resumir datos y redactar alt y copys. Estimación: ~20-50 M de tokens al mes en Haiku, con un tope fijado en la consola) |
| Alojamiento | 0-6 €/mes (opcional: VPS pequeño para el panel con autenticación y Uptime Kuma) |
| Imágenes | 5-15 €/mes (≈ 8 portadas + 8-16 interiores + portadas de Replicante) |
| Vídeo | 0-20 €/mes (algún plano con IA de forma puntual) |
| **Total** | **~10-50 €/mes** |
| Ventajas | No te comes tu cuota personal de Claude. El panel tiene acciones en vivo. Más volumen. |
| Limitaciones | Hay que vigilar el gasto de la API (el Supervisor lo controla y para si se supera el tope). |
| Automatización | ~75 % |
| ¿Ordenador encendido? | No (solo para la voz clonada) |

## Escenario C: profesional (agencia con clientes)

| Concepto | Coste estimado |
|---|---|
| Coste inicial | 0-200 € (horas de configuración, sin licencias) |
| VPS | 20-40 €/mes (n8n, Postgres, panel, Uptime Kuma, MainWP para las 51 webs) |
| API de Claude | 30-80 €/mes (informes por cliente) |
| Metricool Advanced | ~53 $/mes (API + hasta 50 marcas), solo si gestionas las redes de clientes |
| Imágenes y vídeo | 30-100 €/mes |
| **Total** | **~130-280 €/mes**, que se repercute a los clientes como servicio |
| Ventajas | Multicliente, webhooks permanentes, panel con usuarios e informes de marca blanca |
| Limitaciones | Hay un servidor que mantener (copias, actualizaciones y seguridad) |
| Automatización | ~80 % |
| ¿Ordenador encendido? | No |

**Recomendación:** empezar en **A**, medir el consumo real durante 4 semanas (lo registra el Supervisor) y pasar a **B** solo en lo que se quede corto. **C** cuando haya al menos 3-5 clientes que paguen por el servicio.
