# Capítulo 10. Agentes y automatizaciones

> **En este capítulo aprenderás:** qué es un agente de verdad, cómo diseñar automatizaciones con Claude (tareas programadas, flujos con herramientas no-code, Agent SDK) y cómo hacer que funcionen de forma fiable.

🎬 **Vídeo 10.1** — "Tu primer agente: tareas que se hacen solas cada lunes" · *en la zona de lectores*

---

## 10.1 Qué es un agente

Un **agente** es un modelo que, en lugar de responder una vez, trabaja en bucle: **piensa → usa una herramienta → observa el resultado → decide el siguiente paso**, hasta cumplir un objetivo. Claude Code es un agente. La función de investigación de Claude es un agente. Y puedes construir los tuyos.

La diferencia práctica:

- **Chat:** "Redacta un email de seguimiento para este cliente."
- **Agente:** "Cada viernes, revisa los clientes potenciales del CRM sin respuesta, redacta seguimientos personalizados, déjalos como borradores en mi correo y mándame un resumen."

## 10.2 El espectro de la automatización

| Nivel | Herramienta | Ejemplo | Dificultad |
|---|---|---|---|
| 1 | Prompt guardado / Skill | Informe semanal cuando lo pides | Muy baja |
| 2 | Tareas programadas en Cowork o Claude Code | Briefing diario a las 8:00 | Baja |
| 3 | Plataformas no-code (Zapier, Make, n8n…) con Claude | Cada formulario recibido → Claude lo clasifica → respuesta y alta en CRM | Media |
| 4 | Claude Code programado / en la nube (GitHub Actions, sesiones remotas) | Revisar cada día errores en la web y abrir incidencias | Media |
| 5 | Agente propio con Claude Agent SDK o API | Asistente de atención al cliente con acceso a tu base de datos | Alta |

📅 A diciembre de 2026, las tareas programadas están en Cowork (en todos los planes de pago) y en Claude Code; las sesiones en segundo plano en la nube dependen del plan.

## 10.3 Diseñar una automatización: el lienzo del agente

Antes de construir, rellena esto:

1. **Disparador:** ¿qué lo inicia? (hora, email recibido, formulario, archivo nuevo)
2. **Objetivo:** ¿qué resultado concreto produce?
3. **Datos de entrada:** ¿de dónde saca la información?
4. **Herramientas:** ¿qué puede hacer? (leer, escribir borradores, crear tareas…)
5. **Límites:** ¿qué NO puede hacer nunca? (enviar sin revisión, borrar, pagar)
6. **Salida:** ¿dónde deja el resultado y cómo te avisa?
7. **Verificación:** ¿cómo sabes que lo ha hecho bien? ¿qué pasa si falla?

💡 **Regla de oro:** empieza con agentes que **preparan** (borradores, informes, propuestas) y tú apruebas. Cuando lleven semanas funcionando bien, dale autonomía para **ejecutar** acciones de bajo riesgo.

## 10.4 Recetas de automatización

### Receta 1 — Briefing diario
- **Disparador:** cada día laborable a las 7:30.
- **Datos:** correo, calendario, tareas.
- **Salida:** resumen con urgencias, reuniones preparadas y borradores.

### Receta 2 — Clasificador de leads
- **Disparador:** nuevo formulario web (vía Zapier/Make/n8n).
- **Claude:** clasifica (presupuesto, urgencia, encaje), puntúa de 1 a 10 y redacta respuesta personalizada.
- **Salida:** alta en CRM + borrador de respuesta + aviso si puntuación ≥ 8.

### Receta 3 — Monitor de competencia
- **Disparador:** semanal.
- **Claude:** busca en la web novedades de 5 competidores (precios, lanzamientos, contenido).
- **Salida:** informe comparativo en tu Drive o Notion.

### Receta 4 — Reciclaje de contenido
- **Disparador:** nuevo vídeo/podcast publicado.
- **Claude:** a partir de la transcripción genera artículo de blog, 5 posts, newsletter e hilo.
- **Salida:** borradores en tu gestor de contenido para revisión.

### Receta 5 — Revisión nocturna de la web (Claude Code)
- **Disparador:** cada noche.
- **Claude Code:** comprueba enlaces rotos, errores, rendimiento y SEO básico.
- **Salida:** informe y propuestas de corrección.

## 10.5 Claude Agent SDK 🔧

El **Claude Agent SDK** permite construir tus propios agentes con la misma infraestructura que Claude Code: bucle de agente, gestión de contexto, herramientas, permisos, subagentes, MCP. Disponible para Python (`pip install claude-agent-sdk`) y TypeScript (`npm install @anthropic-ai/claude-agent-sdk`).

Un agente mínimo que lee la documentación de una carpeta y responde preguntas, sin poder modificar nada:

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions

opciones = ClaudeAgentOptions(
    system_prompt="Eres el asistente interno de soporte. Responde solo con "
                  "lo que encuentres en la carpeta docs/ y cita el archivo.",
    cwd="docs",
    tools=["Read", "Grep", "Glob"],   # las únicas herramientas disponibles
    max_turns=10,
)

async def main():
    async for mensaje in query(prompt="¿Cuál es la política de devoluciones?",
                               options=opciones):
        print(mensaje)

asyncio.run(main())
```

⚠️ **Dos detalles que causan sustos:**

- `allowed_tools` **no restringe**: solo aprueba esas herramientas sin preguntar. Para limitar lo que el agente puede usar, define `tools` (la lista cerrada) o `disallowed_tools`.
- Las herramientas de servidores MCP (por ejemplo, un CRM) solo existen si declaras el servidor en `mcp_servers`. Un agente que lee contenido externo (correos, tickets, webs) **y** tiene acceso a datos privados **y** puede enviar información fuera es el escenario clásico de fuga por inyección de prompts. Quítale al menos una de las tres cosas.

Además, Anthropic ofrece **agentes gestionados** (*Managed Agents*, en beta) en su plataforma: el bucle y el entorno donde se ejecutan las herramientas corren en sus servidores, de modo que no tienes que alojar nada. 📅 Paquetes y opciones a diciembre de 2026.

## 10.6 Hacer agentes fiables

1. **Instrucciones claras de cuándo parar** y qué hacer si algo no está claro (preguntar, dejar nota, no adivinar).
2. **Herramientas con buenas descripciones.** El agente decide qué herramienta usar según su descripción.
3. **Registro.** Que deje constancia de lo que ha hecho.
4. **Pruebas con casos reales** antes de dejarlo solo, incluidos casos raros.
5. **Humano en el bucle** para acciones irreversibles.
6. **Coste.** Los agentes consumen muchos tokens. Usa el modelo adecuado para cada paso (un modelo pequeño para clasificar, uno grande para decidir).

## 10.7 Sistemas multiagente

Para trabajos grandes, un agente "orquestador" reparte tareas entre agentes especializados (investigador, redactor, revisor) que trabajan en paralelo. Es como funciona la investigación de Claude por dentro. Útil para investigación extensa, revisión de grandes bases de código o producción de contenido a escala. Coste mayor: úsalo cuando el paralelismo aporte de verdad.

🧪 **Caso práctico 10.1 — Tu primer agente**

Elige la receta 1 o 4. Rellena el lienzo del agente (10.3). Implántala con la herramienta más sencilla que tengas disponible. Déjala funcionando dos semanas en modo "solo borradores". Evalúa.

## 10.8 Ejemplo completo: el clasificador de leads paso a paso

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

Vamos a construir la receta 2 con una plataforma no-code (el ejemplo es genérico; los nombres de los módulos varían entre Zapier, Make y n8n).

**Situación:** una academia de inglés recibe 40–60 solicitudes de información al mes por el formulario web. La directora tarda en responder y se pierden alumnos.

**1. Disparador:** "Nuevo envío de formulario" (nombre, email, teléfono, edad del alumno, objetivo, disponibilidad, mensaje libre).

**2. Paso Claude (módulo de Anthropic/Claude o llamada a la API):**

Prompt de sistema:
```text
Eres el asistente de admisiones de Academia Puentelingua (Zaragoza). Analizas
solicitudes de información y preparas la respuesta.
Cursos: Kids (6–11), Teens (12–17), Adultos general, Preparación
Cambridge B2/C1, Business English. Horarios disponibles: [lista].
Precios: los da la directora en la llamada, NUNCA los pongas.
```

Mensaje:
```text
Solicitud:
<solicitud>{{datos del formulario}}</solicitud>

Devuelve SOLO un JSON con:
- curso_recomendado
- encaje_horario: "sí" | "parcial" | "no"
- urgencia: 1-5 (5 = examen o necesidad con fecha próxima)
- puntuacion: 1-10 (probabilidad de matrícula)
- resumen: una frase para la directora
- email_respuesta: email de respuesta personalizado, máx. 120
  palabras, que proponga 2 horarios de prueba y pida confirmar.
```

**3. Pasos siguientes:**

- Guardar todo en la hoja/CRM de leads.
- Crear borrador de email con `email_respuesta` (no enviar).
- Si `puntuacion` ≥ 8 o `urgencia` ≥ 4 → mensaje a la directora: "Lead prioritario: {{resumen}}".

**4. Pruebas antes de activar:** 15 solicitudes antiguas reales. Comparar la clasificación de Claude con lo que pasó en realidad (¿se matricularon?). Ajustar el prompt.

**5. Resultados tras un mes:** tiempo de respuesta de 2 días a 3 horas; la directora solo revisa y envía borradores; las de puntuación alta reciben llamada el mismo día.

💡 **Clave de este ejemplo:** Claude no decide nada irreversible. Prepara y prioriza; la persona actúa.

## 10.9 Tareas programadas desde la app

Cowork permite programar tareas recurrentes sin herramientas externas: le das un prompt y una frecuencia (con el comando `/schedule` o desde su apartado de tareas programadas) y Claude lo ejecuta con tus conectores, aunque tengas el ordenador apagado. Claude Code tiene funciones parecidas para técnicos. 📅 Disponible en los planes de pago a diciembre de 2026.

Buenas tareas programadas:

- Briefing diario (correo + calendario).
- Revisión semanal de métricas.
- Resumen de noticias del sector cada lunes.
- Recordatorio de seguimiento a clientes sin respuesta.

Cómo escribir el prompt de una tarea programada (no estarás ahí para aclarar nada):

1. **Autosuficiente:** todo el contexto necesario dentro del prompt o en el Project.
2. **Qué hacer si falta algo:** "Si un conector no responde, indícalo en el informe y continúa con el resto".
3. **Formato fijo:** para que puedas leerlo en un minuto.
4. **Límites explícitos:** "No envíes ni borres nada".

## 10.10 Claude Code como motor de automatización 🔧

Para usuarios algo más técnicos, Claude Code puede ejecutarse sin interacción (modo no interactivo o "headless"), por ejemplo desde un script, una tarea programada del sistema o un flujo de integración continua:

```bash
claude -p "Revisa los archivos nuevos de entradas/, procésalos según PROCESO.md y deja el resultado en salidas/" \
  --allowedTools "Read,Write,Edit" --output-format json
```

Sin `--allowedTools` (o `--permission-mode acceptEdits`), en modo no interactivo Claude Code **no puede escribir archivos ni ejecutar comandos**: no hay nadie para aprobarlo. Con `--output-format json` el resultado sale en un formato que otro programa puede leer.

⚠️ **Seguridad:** en modo `-p`, Claude Code carga los hooks y servidores MCP configurados en el proyecto **sin pedir confirmación**. Úsalo solo en carpetas tuyas; para entornos de integración continua, añade `--bare`, que arranca sin esa configuración. Ejecutarlo sobre un repositorio ajeno equivale a ejecutar su código.

También existen integraciones con GitHub en las que mencionas a Claude en una incidencia o una pull request y trabaja en ella automáticamente, y sesiones en la nube que trabajan en segundo plano mientras haces otra cosa.

## 10.11 Medir el retorno de una automatización

Antes de automatizar, mide. Después, compara.

| Métrica | Antes | Después |
|---|---|---|
| Tiempo por ejecución | | |
| Ejecuciones al mes | | |
| Horas al mes | | |
| Errores detectados | | |
| Coste (herramientas + IA) | | |
| Calidad percibida (1–10) | | |

Si una automatización ahorra menos de una hora al mes y requiere mantenimiento, quizá no merece la pena. Si ahorra diez, documenta y protege ese sistema como un activo de tu negocio.

## 10.12 Cuándo NO automatizar

- Tareas que haces dos veces al año.
- Tareas donde el valor está en tu juicio personal o en la relación (una conversación difícil con un cliente).
- Procesos que todavía no están claros: automatizar el caos produce caos más rápido. Primero define el proceso (Skill o SOP), luego automatiza.
- Acciones de alto riesgo sin posibilidad de revisión.

## 10.13 Ejemplo multiagente: informe de mercado

Para entender cómo funciona un sistema multiagente, veamos cómo se organizaría un informe de mercado sobre "academias online de idiomas en España":

**Orquestador** (modelo grande): recibe el objetivo, lo divide en subtareas y define qué debe entregar cada agente.

**Agentes investigadores** (en paralelo, cada uno con su contexto limpio):

- Agente 1: tamaño de mercado y tendencias (fuentes públicas, informes sectoriales).
- Agente 2: competidores principales (oferta, precios, posicionamiento).
- Agente 3: opinión de clientes (reseñas en plataformas y foros).
- Agente 4: regulación y aspectos fiscales relevantes.

Cada uno devuelve un resumen estructurado **con fuentes**, no todo lo que ha leído.

**Agente redactor:** integra los resúmenes en un informe coherente.

**Agente revisor** (contexto limpio): comprueba que cada afirmación tiene fuente, detecta contradicciones entre secciones y señala lo que falta.

**Orquestador:** decide si hace falta otra ronda de investigación y entrega el resultado.

Ventajas: paralelismo (más rápido), cada agente con un contexto limpio y enfocado, revisión independiente. Inconvenientes: más coste en tokens y más complejidad. La función de investigación de las apps de Claude funciona con una lógica similar, así que para muchos casos no necesitas construirlo tú: basta con usarla bien.

En Claude Code puedes reproducir este patrón con subagentes: *"Lanza cuatro subagentes en paralelo para investigar estos cuatro aspectos, cada uno debe devolver un resumen de 300 palabras con fuentes; después integra y revisa."*

## 10.14 Preguntas frecuentes

**¿Necesito la API para usar Claude en Zapier, Make o n8n?**
Normalmente sí: estas plataformas se conectan a Claude mediante una clave de API, con pago por uso. Con el plan Pro se paga aparte; los planes Max, Ultra y Team incluyen un crédito mensual de API que puede cubrir automatizaciones pequeñas. 📅 Diciembre de 2026. Si solo quieres tareas programadas sencillas, prueba antes las de Cowork (10.9), que no necesitan la API.

**¿Cuánto cuesta un agente?**
Depende del modelo, la longitud de los textos y la frecuencia. Un clasificador con un modelo pequeño cuesta céntimos al mes para decenas de ejecuciones; un agente que investiga a fondo con el modelo grande puede costar bastante más por ejecución. Mide con 10 ejecuciones reales antes de escalar.

**¿Qué pasa si el agente se equivoca?**
Por eso se empieza en modo borradores, con registro y con revisión humana. Cada error es información para mejorar las instrucciones.

## 10.15 Resumen
- Un agente trabaja en bucle con herramientas hasta cumplir un objetivo.
- Diseña con el lienzo: disparador, objetivo, datos, herramientas, límites, salida, verificación.
- Empieza preparando borradores; da autonomía poco a poco.
- Agent SDK para agentes a medida.
