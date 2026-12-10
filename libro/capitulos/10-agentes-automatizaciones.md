# Capítulo 10. Agentes y automatizaciones

> **En este capítulo aprenderás:** qué es un agente de verdad, cómo diseñar automatizaciones con Claude (tareas programadas, flujos con herramientas no-code, Agent SDK) y cómo hacer que funcionen de forma fiable.

🎬 **Vídeo 10.1** — "Tu primer agente: tareas que se hacen solas cada lunes" · [QR]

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
| 2 | Tareas programadas en las apps de Claude | Briefing diario a las 8:00 | Baja |
| 3 | Plataformas no-code (Zapier, Make, n8n…) con Claude | Cada formulario recibido → Claude lo clasifica → respuesta y alta en CRM | Media |
| 4 | Claude Code programado / en la nube (GitHub Actions, sesiones remotas) | Revisar cada día errores en la web y abrir incidencias | Media |
| 5 | Agente propio con Claude Agent SDK o API | Asistente de atención al cliente con acceso a tu base de datos | Alta |

⚠️ **VERIFICAR** disponibilidad de tareas programadas y agentes en segundo plano en cada superficie y plan.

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

## 10.5 Claude Agent SDK (para técnicos)

El **Claude Agent SDK** permite construir tus propios agentes con la misma infraestructura que Claude Code: bucle de agente, gestión de contexto, herramientas, permisos, subagentes, MCP. Disponible para Python y TypeScript. ⚠️ **VERIFICAR** nombres de paquetes y API vigentes.

Esquema conceptual de un agente:

```python
# Pseudocódigo ilustrativo: consulta la documentación oficial para la API exacta
from claude_agent_sdk import query, ClaudeAgentOptions

opciones = ClaudeAgentOptions(
    system_prompt="Eres el agente de soporte de [empresa]...",
    allowed_tools=["Read", "WebSearch", "mcp__crm__buscar_cliente"],
    max_turns=20,
)

async for mensaje in query(prompt="Resuelve el ticket #4521", options=opciones):
    print(mensaje)
```

Además, Anthropic ofrece opciones de agentes gestionados en su plataforma, donde el bucle y el entorno de ejecución corren en sus servidores.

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

✍️ **TU EXPERIENCIA** — *Tu automatización favorita, cuánto tiempo ahorra a la semana y qué fallos tuvo al principio.*

## 10.8 Resumen
- Un agente trabaja en bucle con herramientas hasta cumplir un objetivo.
- Diseña con el lienzo: disparador, objetivo, datos, herramientas, límites, salida, verificación.
- Empieza preparando borradores; da autonomía poco a poco.
- Agent SDK para agentes a medida.
