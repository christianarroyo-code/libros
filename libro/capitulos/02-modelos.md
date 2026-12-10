# Capítulo 2. La familia de modelos: cuál usar en cada caso

> **En este capítulo aprenderás:** cómo se organizan los modelos de Claude, qué significa cada nivel, cómo elegir el adecuado para cada tarea, y qué son el razonamiento (pensamiento) y el nivel de esfuerzo.

🎬 **Vídeo 2.1** — "¿Opus, Sonnet o Haiku? Elige bien y ahorra" · *en la zona de lectores*

---

## 2.1 Una familia, varios tamaños

Anthropic publica sus modelos en **generaciones** (Claude 3, 3.5, 4, 4.5, 5…) y, dentro de cada generación, en **niveles** con nombres de formas literarias:

| Nivel | Perfil | Cuándo usarlo |
|---|---|---|
| **Haiku** | Pequeño, rapidísimo y barato | Clasificar, extraer datos, respuestas cortas, tareas masivas, chatbots de alto volumen |
| **Sonnet** | El equilibrio: muy capaz y eficiente | El "caballo de batalla" para el 80 % de las tareas: escribir, analizar, programar |
| **Opus** | Muy potente; el punto de partida recomendado para trabajo serio | Problemas difíciles, razonamiento largo, trabajo agéntico complejo, decisiones con muchas variables |
| **Fable** | El más capaz de todos (y el más caro) | Lo más exigente: razonamiento muy largo, proyectos agénticos de horas, cuando la calidad importa más que el coste |

📅 A diciembre de 2026 la generación vigente es **Claude 5**:

| Modelo | Identificador en la API | Para qué |
|---|---|---|
| Fable 5.2 | `claude-fable-5-2` | El tope de gama |
| Opus 5.5 | `claude-opus-5-5` | Uso profesional exigente; el recomendado para empezar en la API |
| Sonnet 5.5 | `claude-sonnet-5-5` | Equilibrio entre capacidad, velocidad y coste |
| Haiku 5.5 | `claude-haiku-5-5` | Volumen alto y respuestas rápidas |

Todos tienen una ventana de contexto de 1 millón de tokens. Existe además Mythos, un modelo de acceso restringido a organizaciones verificadas que aquí no tratamos. La lista de modelos es el dato que más rápido caduca de todo el libro: la tabla al día está en la web de actualizaciones.

💡 **Truco para que este capítulo no caduque:** aprende la *lógica* (pequeño-rápido, mediano-equilibrado, grande-potente) y no te cases con un nombre. Cuando salga una generación nueva, la lógica será la misma.

## 2.2 Cómo elegir: la regla de las tres preguntas

1. **¿Es difícil de verdad?** (requiere razonamiento de varios pasos, mucha información cruzada, decisiones con consecuencias) → modelo más potente.
2. **¿Lo voy a hacer miles de veces?** (procesar cientos de emails, clasificar tickets) → modelo pequeño. La diferencia de coste se multiplica.
3. **¿Necesito respuesta inmediata?** (chat en directo, autocompletado) → modelo pequeño o mediano.

Si dudas, empieza con el modelo intermedio. Si el resultado no te convence y has dado buen contexto, sube de nivel.

⚠️ **Cuidado:** subir de modelo no arregla un mal prompt. Un buen prompt en Sonnet suele superar a un mal prompt en Opus.

## 2.3 Razonamiento y nivel de esfuerzo

Los modelos modernos de Claude pueden **pensar antes de responder**: generan un razonamiento interno (que a menudo puedes ver resumido) antes de la respuesta final. Esto mejora mucho el resultado en matemáticas, lógica, planificación, programación y análisis complejos.

**Cuándo activarlo:**

- Problemas con varios pasos o trampas.
- Estrategia, planificación, decisiones.
- Depurar código o analizar datos.

**Cuándo no hace falta:**

- Reescribir un texto, traducir, resumir algo sencillo.
- Preguntas factuales directas.

En los modelos de 2026 el razonamiento es **adaptativo**: el propio modelo decide cuánto pensar según la dificultad. En Opus y Fable no se puede apagar del todo. Lo que tú controlas es el **nivel de esfuerzo** (de bajo a máximo): más esfuerzo, respuestas más cuidadosas, pero más lentas y con más consumo. En las apps lo ajustas con el selector de modelo o de razonamiento; en la API, con el parámetro de esfuerzo (capítulo 11). 📅 El nombre exacto del selector cambia con las versiones de la app.

💡 **Truco:** para tareas sencillas, baja el esfuerzo; para análisis o decisiones, súbelo. Y en cualquier caso puedes pedir "Antes de responder, considera al menos dos enfoques y dime por qué eliges uno": te ayuda a revisar el razonamiento.

## 2.4 Planes y límites

Claude está disponible en:

- **Plan gratuito:** para probar, con límites de uso más estrictos y acceso a modelos limitado. Incluye memoria, conectores y las Skills prediseñadas, pero no Claude Code, ni Claude in Chrome, ni subir Skills propias.
- **Planes de pago individuales** (Pro, Max y Ultra): más uso, acceso a los modelos superiores, Claude Code, Cowork y funciones avanzadas. Max y Ultra incluyen además un crédito mensual para la API.
- **Planes de equipo y empresa** (Team, Enterprise): administración, seguridad, compartir Projects, conectores corporativos, y en general la garantía de que tus datos no se usan para entrenar.
- **API:** pago por uso (por millón de tokens de entrada y salida), para desarrolladores y empresas.

📅 Planes vigentes en diciembre de 2026. No damos precios porque cambian a menudo: los tienes en claude.com/pricing y en la web de actualizaciones del libro.

💡 **Truco para no quedarte sin mensajes:** los límites dependen de cuántos tokens consumes, no del número de mensajes. Conversaciones larguísimas con muchos archivos gastan mucho más. Empieza chats nuevos con resúmenes y usa Projects para no volver a subir los mismos documentos.

## 2.5 Tabla rápida de decisión

| Tarea | Modelo sugerido | Esfuerzo |
|---|---|---|
| Correo, post, resumen | Mediano | Bajo |
| Artículo largo con investigación | Mediano o grande | Medio |
| Estrategia de negocio | Grande | Alto |
| Análisis de contrato | Grande | Alto |
| Clasificar 5.000 comentarios (API) | Pequeño | Bajo |
| Programar una funcionalidad nueva | Mediano o grande | Alto |
| Agente que trabaja horas solo | Grande | Sí |
| Chatbot de atención al cliente | Pequeño o mediano | No |

🧪 **Caso práctico 2.1 — Comparativa personal**

Toma una tarea real y difícil de tu trabajo. Ejecútala con el modelo mediano sin pensamiento, con el mediano con pensamiento, y con el grande con pensamiento. Anota calidad y tiempo. Ahora tienes tu propia tabla de decisión, que vale más que cualquier benchmark.

## 2.6 Ejemplo real: la misma tarea en tres configuraciones

**Tarea:** "Tengo una tienda online de café de especialidad. Las ventas han caído un 18 % en tres meses. Te adjunto el informe de ventas por producto, el de tráfico web y las reseñas del trimestre. ¿Qué está pasando y qué hago?"

**Modelo pequeño, esfuerzo bajo.** Responde en segundos. Resume bien los datos y da recomendaciones razonables pero genéricas: "mejora el SEO, lanza promociones, cuida las reseñas". No cruza fuentes.

**Modelo mediano, esfuerzo alto.** Tarda algo más. Detecta que la caída se concentra en dos productos, que el tráfico no ha caído (el problema es la conversión) y que en las reseñas aparece varias veces "llegó tarde". Propone revisar la logística y la ficha de esos dos productos.

**Modelo grande, esfuerzo alto.** Además de lo anterior, observa que la caída empezó la misma semana en que cambiaron los gastos de envío (dato que aparecía en una nota del informe), estima el impacto de cada causa, propone un experimento para confirmar la hipótesis y prioriza acciones por impacto y esfuerzo.

**Conclusión:** para resumir datos, el pequeño basta. Para *diagnosticar*, el razonamiento marca la diferencia. Para decisiones con dinero en juego, el grande con esfuerzo alto paga su coste.

## 2.7 Coste, velocidad y calidad: el triángulo

Siempre eliges dos de tres:

```
          Calidad
            /\
           /  \
          /    \
   Velocidad ── Coste bajo
```

- **Calidad + velocidad** → modelo grande con esfuerzo bajo (caro).
- **Calidad + coste bajo** → modelo mediano con buen prompt y pensamiento (más lento).
- **Velocidad + coste bajo** → modelo pequeño (menos profundo).

En las apps de suscripción, "coste" se traduce en consumo de tu límite de uso: el modelo grande con esfuerzo alto agota el límite más deprisa. Úsalo para lo que lo merece.

## 2.8 Estrategia de "escalado": empieza abajo, sube si hace falta

Los profesionales no usan siempre el modelo más potente. Usan este flujo:

1. **Borrador con el mediano.** La mayoría de las veces es suficiente.
2. **Si falla, ¿es el prompt o el modelo?** Revisa contexto y ejemplos primero.
3. **Sube al grande** solo para la parte difícil (por ejemplo, la sección de estrategia del informe, no el informe entero).
4. **Baja al pequeño** para tareas mecánicas derivadas: formatear, clasificar, extraer.

En la API y en los agentes esto se automatiza: un modelo grande planifica y modelos pequeños ejecutan subtareas (capítulo 10).

## 2.9 Señales de que necesitas otro modelo

**Sube de nivel si:**

- Ignora alguna de tus instrucciones aunque estén claras.
- Se pierde en documentos largos o mezcla datos de fuentes distintas.
- Las conclusiones son superficiales en un análisis complejo.
- En programación, propone soluciones que no funcionan una y otra vez.

**Baja de nivel si:**

- La tarea es mecánica y el resultado ya era perfecto con un modelo menor.
- Necesitas respuesta inmediata.
- Estás procesando volumen en la API y el coste se dispara.

## 2.10 Modelos y "personalidad"

Distintos modelos y generaciones tienen matices de estilo: unos son más concisos, otros más exhaustivos; unos siguen las instrucciones de forma más literal. Cuando cambias de modelo (o cuando sale una generación nueva):

1. **Prueba tus prompts y Skills más importantes** con el modelo nuevo antes de cambiarlo todo.
2. **Revisa las instrucciones demasiado insistentes.** Lo que antes necesitaba "SIEMPRE haz X" puede provocar exceso de celo en un modelo más obediente.
3. **Ajusta la longitud** si el nuevo es más escueto o más extenso de lo que quieres.

💡 **Truco:** mantén un pequeño "banco de pruebas" personal: 5 tareas reales con un resultado que consideres excelente. Cuando cambie el modelo, ejecútalas y compara. En diez minutos sabes si tienes que ajustar algo.

## 2.11 Claude y otras herramientas de IA

Dominar Claude no significa usar solo Claude. Muchos profesionales combinan herramientas:

- **Generación de imágenes, vídeo o voz:** Claude escribe los briefings, los guiones y los prompts detallados para herramientas especializadas, y revisa el resultado (puede analizar imágenes).
- **Transcripción:** herramientas de grabación y transcripción de reuniones cuyo texto luego procesa Claude (actas, tareas, seguimiento).
- **Herramientas con IA integrada** (CRM, diseño, ofimática): para tareas que viven dentro de ellas.
- **Otros modelos de lenguaje:** algunos equipos los comparan para tareas concretas. Tu banco de pruebas (sección 2.10) es la mejor forma de decidir con datos y no por modas.

El método de este libro (contexto, estructura, verificación, sistemas) es transferible: lo que aprendas aquí te servirá con cualquier herramienta.

## 2.12 Preguntas frecuentes

**¿El modelo más nuevo es siempre mejor?**
Normalmente sí en capacidad general, pero no necesariamente en *tu* tarea concreta con *tu* prompt. Por eso existe el banco de pruebas.

**¿Por qué a veces responde distinto a la misma pregunta?**
Los modelos tienen un componente aleatorio. Para tareas donde necesitas consistencia, da instrucciones y ejemplos más precisos y fija el formato de salida. (En la API ya no se ajusta la «temperatura»: los modelos actuales no la admiten; la consistencia se consigue con instrucciones, ejemplos y salidas estructuradas, capítulo 11.)

**¿Puedo cambiar de modelo en mitad de una conversación?**
En muchas superficies, sí. Es útil: empieza con el mediano y, cuando llegues a la parte difícil, cambia al grande.

## 2.13 Resumen

- Pequeño = rápido y barato; mediano = equilibrio; grande = máxima capacidad.
- Un esfuerzo alto mejora tareas de razonamiento; no lo necesitas para todo.
- Un buen prompt importa más que el modelo.
- Los nombres cambian; la lógica no.
