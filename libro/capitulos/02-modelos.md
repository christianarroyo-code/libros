# Capítulo 2. La familia de modelos: cuál usar en cada caso

> **En este capítulo aprenderás:** cómo se organizan los modelos de Claude, qué significa cada nivel, cómo elegir el adecuado para cada tarea, y qué son el pensamiento extendido y el esfuerzo.

🎬 **Vídeo 2.1** — "¿Opus, Sonnet o Haiku? Elige bien y ahorra" · [QR]

---

## 2.1 Una familia, varios tamaños

Anthropic publica sus modelos en **generaciones** (Claude 3, 3.5, 4, 4.5, 5…) y, dentro de cada generación, en **niveles** con nombres de formas literarias:

| Nivel | Perfil | Cuándo usarlo |
|---|---|---|
| **Haiku** | Pequeño, rapidísimo y barato | Clasificar, extraer datos, respuestas cortas, tareas masivas, chatbots de alto volumen |
| **Sonnet** | El equilibrio: muy capaz y eficiente | El "caballo de batalla" para el 80 % de las tareas: escribir, analizar, programar |
| **Opus** | El más potente | Problemas difíciles, razonamiento largo, trabajo agéntico complejo, decisiones con muchas variables |

A finales de 2026 la generación vigente es **Claude 5**, con modelos como Opus 5.5, Sonnet 5.5 y Haiku 5.5, y también la línea **Fable** (Fable 5.2). ⚠️ **VERIFICAR** la lista exacta de modelos, sus identificadores y sus puntos fuertes en la página oficial de modelos justo antes de publicar: es el dato que más rápido caduca de todo el libro. En la web de actualizaciones del libro mantendremos una tabla al día.

💡 **Truco para que este capítulo no caduque:** aprende la *lógica* (pequeño-rápido, mediano-equilibrado, grande-potente) y no te cases con un nombre. Cuando salga una generación nueva, la lógica será la misma.

## 2.2 Cómo elegir: la regla de las tres preguntas

1. **¿Es difícil de verdad?** (requiere razonamiento de varios pasos, mucha información cruzada, decisiones con consecuencias) → modelo más potente.
2. **¿Lo voy a hacer miles de veces?** (procesar cientos de emails, clasificar tickets) → modelo pequeño. La diferencia de coste se multiplica.
3. **¿Necesito respuesta inmediata?** (chat en directo, autocompletado) → modelo pequeño o mediano.

Si dudas, empieza con el modelo intermedio. Si el resultado no te convence y has dado buen contexto, sube de nivel.

⚠️ **Cuidado:** subir de modelo no arregla un mal prompt. Un buen prompt en Sonnet suele superar a un mal prompt en Opus.

## 2.3 Pensamiento extendido (*extended thinking*)

Los modelos modernos de Claude pueden **pensar antes de responder**: generan un razonamiento interno (que a menudo puedes ver resumido) antes de la respuesta final. Esto mejora mucho el resultado en matemáticas, lógica, planificación, programación y análisis complejos.

**Cuándo activarlo:**
- Problemas con varios pasos o trampas.
- Estrategia, planificación, decisiones.
- Depurar código o analizar datos.

**Cuándo no hace falta:**
- Reescribir un texto, traducir, resumir algo sencillo.
- Preguntas factuales directas.

En las apps suele haber un interruptor o selector de razonamiento; en la API se controla con parámetros (presupuesto de pensamiento o nivel de **esfuerzo**). ⚠️ **VERIFICAR** el nombre exacto del control en la interfaz vigente.

💡 **Truco:** aunque no actives el pensamiento extendido, puedes pedir "Antes de responder, piensa paso a paso y considera al menos dos enfoques". No es lo mismo, pero ayuda.

## 2.4 Planes y límites

Claude está disponible en:

- **Plan gratuito:** para probar, con límites de uso más estrictos y acceso a modelos limitado.
- **Planes de pago individuales** (Pro, Max): más uso, acceso a los modelos superiores, Claude Code, funciones avanzadas.
- **Planes de equipo y empresa** (Team, Enterprise): administración, seguridad, compartir Projects, conectores corporativos, y en general la garantía de que tus datos no se usan para entrenar.
- **API:** pago por uso (por millón de tokens de entrada y salida), para desarrolladores y empresas.

⚠️ **VERIFICAR** nombres de planes, precios y límites en la web oficial. No incluyas cifras en el libro impreso: remite a la web de actualizaciones.

💡 **Truco para no quedarte sin mensajes:** los límites dependen de cuántos tokens consumes, no del número de mensajes. Conversaciones larguísimas con muchos archivos gastan mucho más. Empieza chats nuevos con resúmenes y usa Projects para no volver a subir los mismos documentos.

## 2.5 Tabla rápida de decisión

| Tarea | Modelo sugerido | ¿Pensamiento extendido? |
|---|---|---|
| Email, post, resumen | Mediano | No |
| Artículo largo con investigación | Mediano o grande | Opcional |
| Estrategia de negocio | Grande | Sí |
| Análisis de contrato | Grande | Sí |
| Clasificar 5.000 comentarios (API) | Pequeño | No |
| Programar una funcionalidad nueva | Mediano o grande | Sí |
| Agente que trabaja horas solo | Grande | Sí |
| Chatbot de atención al cliente | Pequeño o mediano | No |

🧪 **Caso práctico 2.1 — Comparativa personal**

Toma una tarea real y difícil de tu trabajo. Ejecútala con el modelo mediano sin pensamiento, con el mediano con pensamiento, y con el grande con pensamiento. Anota calidad y tiempo. Ahora tienes tu propia tabla de decisión, que vale más que cualquier benchmark.

## 2.6 Resumen

- Pequeño = rápido y barato; mediano = equilibrio; grande = máxima capacidad.
- El pensamiento extendido mejora tareas de razonamiento; no lo necesitas para todo.
- Un buen prompt importa más que el modelo.
- Los nombres cambian; la lógica no.
