# Informe técnico de lectura de prueba: "Dominar Claude — Guía definitiva 2027"

**Lectora:** Laura, 38 años, desarrolladora senior y tech lead (uso diario de Claude Code y de la API).
**Alcance:** manuscrito completo (`dist/dominar-claude-completo.md`), con detalle en los caps. 7, 9, 10, 11 y 14 y los anexos B, C y G, más el kit `recursos/skills/`.
**Fuentes (10/12/2026):** code.claude.com/docs (setup, commands, memory, headless, agent-sdk/python), platform.claude.com/docs (Agent Skills) y referencia oficial de la API. Scripts ejecutados localmente.

---

## 1. Errores e imprecisiones técnicas

| # | Ubicación | Qué dice el libro | Qué es correcto | Fuente |
|---|---|---|---|---|
| 1 | 11.3 y 11.13 (`respuesta.content[0].text`) | Lee el texto del primer bloque de la respuesta | En Sonnet 5.5 y Haiku 5.5 el pensamiento adaptativo está **activado por defecto**. `content[0]` puede ser un bloque `thinking` (sin `.text`) y el script falla con `AttributeError`. Además, el pensamiento consume `max_tokens` (200 en 11.13), así que el JSON puede salir cortado. Hay que recorrer los bloques y quedarse con los de `type == "text"`, o usar `client.messages.parse()`. También hay que comprobar `stop_reason` (`max_tokens`, `refusal`). | Referencia de la API: tabla de *thinking* por modelo |
| 2 | 2.3 y 11.4 | "presupuesto de pensamiento o nivel de esfuerzo" | `budget_tokens` está **retirado** en Opus 5.5, Sonnet 5.5 y Haiku 5.5: la petición devuelve un 400. Lo vigente es `thinking: {type: "adaptive"}` + `output_config: {effort: "low"…"max"}`. Opus 5.5 y Haiku 5.5 usan `medium` por defecto. | Referencia de la API |
| 3 | 11.9 (VERIFICAR) | "nombre y forma del parámetro" de salidas estructuradas | `output_config: {format: {type: "json_schema", schema: …}}` en `messages.create`, o `client.messages.parse()` con un modelo Pydantic. `output_format` está obsoleto. | Referencia de la API |
| 4 | 10.10 | `claude -p "Revisa… deja el resultado en /salidas"` | Con `-p` y sin modo de permisos, Claude Code arranca en modo Manual: **las escrituras y la ejecución de Bash se deniegan**. Faltan `--allowedTools "Read,Edit,Write"` o `--permission-mode acceptEdits`. Para CI se recomienda `--bare`. | code.claude.com/docs/en/headless |
| 5 | 10.5 (Agent SDK) | `allowed_tools` como lista de "lo que puede hacer"; `async for` a nivel de módulo | `allowed_tools` **aprueba automáticamente esas herramientas, pero no restringe** el resto: para restringir hacen falta `disallowed_tools` o `tools`. Un `async for` fuera de una función async es un `SyntaxError`: hay que envolverlo en `async def main()` + `asyncio.run(main())`. `mcp__crm__buscar_cliente` no existe si no se declara `mcp_servers`. El paquete es `pip install claude-agent-sdk`. | code.claude.com/docs/en/agent-sdk/python |
| 6 | 9.5, tabla | "`#` o pedirlo → añadir a la memoria"; `/agents` gestiona subagentes | El atajo `#` ya no figura en la documentación: se usa `/memory` o se pide (y existe la memoria automática). Desde la v2.1.198, `/agents` solo recuerda que se los pidas a Claude o que edites `.claude/agents/`. `/review` es un alias de `/code-review`. Faltan `/memory`, `/rewind` y `/security-review`. | code.claude.com/docs/en/commands, /memory |
| 7 | 9.1 (VERIFICAR) | Instalación "con un script o con npm" | `curl -fsSL https://claude.ai/install.sh \| bash` (macOS/Linux/WSL), `irm https://claude.ai/install.ps1 \| iex` (PowerShell), `brew install --cask claude-code` o `winget install Anthropic.ClaudeCode`. npm sigue funcionando (Node 22+, sin `sudo`). Requiere Pro, Max, Ultra, Team, Enterprise o una cuenta de Console. El plan gratuito no incluye Claude Code. | code.claude.com/docs/en/setup |
| 8 | 9.4 | Tres niveles de CLAUDE.md | Faltan: la política gestionada (`/etc/claude-code/CLAUDE.md`…), `CLAUDE.local.md` (personal, en `.gitignore`), `.claude/rules/` con reglas por ruta, las importaciones `@ruta` y la pauta oficial de no pasar de ~200 líneas. Los CLAUDE.md de subcarpetas se cargan cuando Claude trabaja allí, no al arrancar. | code.claude.com/docs/en/memory |
| 9 | 7.1 | Una Skill "funciona también en Claude Code y en la API" | Funciona, pero **no se sincroniza**: hay que instalarla por separado en claude.ai, en la API (`/v1/skills` + `container.skills` + herramienta de ejecución de código) y en Claude Code. En la API, las Skills se ejecutan sin acceso a red. | platform.claude.com, Agent Skills |
| 10 | 7.3 / 7.15 (VERIFICAR) | Requisitos del frontmatter; disponibilidad por plan | `name`: máximo 64 caracteres, solo minúsculas, números y guiones, sin etiquetas XML ni las palabras "anthropic"/"claude". `description`: obligatoria, máximo 1.024 caracteres, sin XML. Las Skills personalizadas en claude.ai están en Pro, Max, Ultra, Team y Enterprise, con la ejecución de código activada. | Ídem |
| 11 | 7.3 vs 7.11 | `scripts/calcular_precio.py` frente a `scripts/presupuesto.py` | La misma Skill cita scripts con nombres distintos. Hay que unificarlos. | Coherencia interna |
| 12 | 8.11 | `claude mcp add nombre -- comando` | Es correcto para stdio. Faltan `--transport http <nombre> <url>` para los remotos y `--scope project`, que crea un `.mcp.json` compartido. | code.claude.com/docs/en/mcp |

**Edición:** quedan **45 marcas "⚠️ VERIFICAR"** en el texto final, además de marcadores como `[tuweb.com/...]` y `[enlace]`. Hay numeración rota: 14.4 aparece antes que 14.3 y hay dos 21.10. `recursos/plantillas/CLAUDE.md` termina con un ``` suelto (resto de copiar y pegar). El README del kit dice "1 contenido → 20 piezas" y el caso 12.9 dice "1 → 15". Casi todas las marcas VERIFICAR técnicas se resuelven con las filas 2, 3, 7 y 10 de esta tabla.

## 2. Código de ejemplo

- **`scripts/presupuesto.py` (7.11):** funciona (ejecutado), pero acepta horas negativas (total −199,65 €): validar `horas > 0`.
- **11.3:** correcto salvo `content[0].text` (error 1).
- **11.8 (tool use):** el esquema es correcto, pero **no hay bucle**. Falta el código que detecta `stop_reason == "tool_use"`, ejecuta la herramienta y devuelve un `tool_result` con su `tool_use_id`, más `is_error` y la devolución de todos los resultados en un único mensaje. Para un lector técnico es justo la parte que importa. También conviene recomendar `strict: true` y advertir de que en Opus/Sonnet 5.5 `tool_choice` forzado (`any`/`tool`) devuelve un 400.
- **11.13 (`clasificar_resenas.py`):** no lo daría por bueno sin cambios:
  1. Error 1 (bloque de pensamiento y `max_tokens=200`).
  2. `fila.update(...)` con claves que no esperas rompe `DictWriter`. Lo he comprobado: devuelve `ValueError: dict contains fields not in fieldnames` si el modelo añade una clave. Hace falta `extrasaction="ignore"` o validar las claves.
  3. Si la respuesta viene envuelta en ```json, `json.loads` falla y la reseña se clasifica como "error". Se resuelve con salidas estructuradas desde el principio, no como "mejora".
  4. Hay un `KeyError` si el CSV no tiene la columna `texto`.
  5. No captura `anthropic.RateLimitError`/`APIConnectionError`. El SDK ya reintenta dos veces por defecto, conviene decirlo y no escribir bucles propios.
  6. El procesamiento es secuencial: para miles de filas lo adecuado es la Batch API (−50 %).
- **10.5:** es pseudocódigo con un `SyntaxError` (error 5). Ya que se dice "para técnicos", mejor un ejemplo mínimo que funcione.

## 3. Seguridad

**Consejos peligrosos o incompletos:**

- **10.10 `claude -p`:** se presenta como "forma potente de automatizar" sin advertir que, sin `--bare`, ejecuta los hooks de `.claude/settings.json` y los servidores de `.mcp.json` del proyecto **sin diálogo de confianza** (aviso explícito en la documentación oficial). Ejecutarlo en un repositorio de terceros equivale a ejecutar código ajeno.
- **10.5:** un agente de soporte que lee tickets (entrada no confiable), con `WebSearch` y acceso al CRM, reúne datos privados, contenido no confiable y canal de salida. Si además el lector cree que `allowed_tools` restringe las herramientas, el riesgo de exfiltración es real.
- **9.12:** "o lo hace él si le das acceso" para publicar. Hay que precisar: credenciales de despliegue con alcance mínimo, nunca de producción en la sesión.
- **9.13 y 9.1 (facturas con NIF):** son datos personales y tributarios. Falta el apunte de RGPD que sí aparece en el cap. 18.

**Lo que falta:**

1. No usar `--dangerously-skip-permissions`/`bypassPermissions` fuera de un contenedor o sandbox. El libro no lo menciona y el lector lo encontrará en cualquier tutorial.
2. Reglas `deny` en `settings.json` para secretos (`Read(./.env)`, `Read(./secrets/**)`) y el sandbox de Bash (WSL2 en Windows).
3. Los hooks ejecutan shell con tus credenciales: hay que revisarlos en repositorios clonados.
4. Inyección de prompts a través de archivos del repositorio, issues o páginas web leídas por Claude Code (el cap. 8 lo trata solo para conectores).
5. GitHub Actions: la clave como *secret* y limitar quién puede invocar a Claude en issues o PR.
6. API: escapar la salida del modelo antes de pintarla en HTML (XSS) y no poner secretos en el prompt de sistema (puede extraerse).
7. MCP: servidores locales con descripciones de herramientas maliciosas; fijar versiones.

Bien resuelto: 7.8, 8.6, 11.11 (autorización en tu código, no en el modelo), 18.5 y 18.11.

## 4. Profundidad para un perfil técnico

Suficiente como **mapa conceptual**, insuficiente como **referencia práctica**: explica *qué existe*, casi nunca *cómo se configura*. Falta:

- **Hooks:** ningún ejemplo de `settings.json` (eventos `PreToolUse`, `PostToolUse`, `Stop`, `SessionStart`, `Notification`; `matcher`; código de salida 2 para bloquear).
- **Subagentes:** el formato de `.claude/agents/*.md` (frontmatter `name`, `description`, `tools`, `model`).
- **Permisos:** la sintaxis `allow/ask/deny` (p. ej. `Bash(git diff *)`) y los modos `plan`, `acceptEdits`, `auto` y `dontAsk`.
- **Skills en Claude Code:** comandos unificados con Skills, `$ARGUMENTS`, `allowed-tools`, `disable-model-invocation`.
- **MCP:** ámbitos (local, proyecto, usuario), `.mcp.json` y un servidor mínimo con FastMCP de unas 15 líneas.
- **CI:** la GitHub Action oficial y `--output-format json` + `--json-schema`.
- **API:** streaming (`.stream()` + `get_final_message()`), caché (`cache_control`, prefijo mínimo, TTL, `cache_read_input_tokens`), lotes con código, `count_tokens`, errores tipados, tiempos de espera y evaluaciones con código. No dar precios es defendible, pero hace falta al menos una forma de estimarlos.
- **Agent SDK:** herramientas propias (`@tool` + `create_sdk_mcp_server`), hooks, sesiones y `can_use_tool`. Agentes gestionados (Managed Agents) en una línea.

**Propuesta:** un anexo técnico de 8–10 páginas con fragmentos verificados (`settings.json`, subagente, hook, `.mcp.json`, bucle de *tool use*).

## 5. Kit de Skills

**Formato correcto.** He validado las 8 Skills con un parser YAML. Todas tienen frontmatter con solo `name` + `description`, el nombre coincide con la carpeta, cumple las reglas (minúsculas y guiones, sin palabras reservadas) y las descripciones ocupan entre 173 y 288 caracteres, muy por debajo de 1.024. Todas describen *qué hace* + *cuándo usarla*, en tercera persona, como pide la guía oficial. Los ZIP tienen la carpeta en la raíz, que es lo correcto para subirlos a claude.ai.

**Mejoras:**

1. Ninguna incluye ejemplos reales. `propuesta-comercial/ejemplos/` solo contiene un README de relleno, cuando el propio cap. 7 dice que los ejemplos son lo que más rinde. Habría que incluir al menos un ejemplo ficticio por Skill.
2. Ninguna usa scripts, a pesar de que 7.11 los recomienda. `propuesta-comercial` sería la candidata natural (cálculo de opciones e IVA).
3. `informe-mensual-cliente` exige ejecución de código, y `investigacion-cliente` necesita búsqueda web: en la API no tiene red. Hay que documentar esos requisitos.
4. `investigacion-cliente` admite investigar "personas": convendría limitarlo explícitamente a su rol profesional (RGPD).
5. Corregir la incoherencia 20/15 piezas.

## 6. Valoración global

**Nota técnica: 5,5 / 10.** El enfoque conceptual es sólido y prudente: modo plan, verificación, borradores antes que autonomía, evaluar antes de lanzar, mínimo privilegio. Los identificadores de modelo son correctos. Pero un libro de pago no puede salir con 45 "VERIFICAR", con el código de la API rompiéndose en los modelos que el propio libro recomienda, ni con un ejemplo de automatización que no escribe archivos. Con las correcciones de abajo subiría a 7,5–8.

### Las 10 correcciones más importantes (por gravedad)

1. **Arreglar `content[0].text`** en 11.3 y 11.13: filtrar bloques `text`, comprobar `stop_reason`, subir `max_tokens` o usar `messages.parse()`.
2. **Reescribir 11.13 con salidas estructuradas** (`output_config.format`), `extrasaction="ignore"`, captura de errores tipados y opción Batch.
3. **Corregir 10.10:** añadir `--allowedTools`/`--permission-mode` y `--bare`, y advertir de que `-p` ejecuta hooks y MCP del proyecto sin confianza.
4. **Corregir 10.5:** código que funcione (`asyncio.run`), `mcp_servers` declarado y la explicación de que `allowed_tools` no restringe (`disallowed_tools`/`tools`). Añadir el aviso de inyección de prompts en agentes que leen tickets.
5. **Resolver las 45 marcas VERIFICAR** y los marcadores `[tuweb…]` antes de publicar.
6. **Sustituir "presupuesto de pensamiento"** por pensamiento adaptativo + `effort` (2.3, 11.4).
7. **Añadir un bloque de seguridad en Claude Code:** `bypassPermissions` solo en sandbox, reglas `deny` para secretos, revisar hooks y `.mcp.json` ajenos, Actions.
8. **Actualizar la tabla 9.5 y la instalación 9.1** (`#`, `/agents`, `/memory`, `/rewind`, `/security-review`; comandos de instalación y planes).
9. **Completar 11.8 con el bucle de *tool use*** (`tool_result`, `tool_use_id`, `is_error`, `strict`) y 9.4 con `CLAUDE.local.md`, `.claude/rules/`, `@imports` y el límite de ~200 líneas.
10. **Kit y coherencia:** ejemplos en las Skills, unificar `calcular_precio.py`/`presupuesto.py`, explicar que las Skills no se sincronizan entre superficies, quitar el ``` suelto de la plantilla y corregir la numeración 14.3/14.4 y 21.10.
