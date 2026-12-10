# Capítulo 11. La API de Claude sin miedo

> **En este capítulo aprenderás:** qué es la API, cuándo merece la pena, cómo hacer tu primera llamada, y las funciones clave (herramientas, salidas estructuradas, caché de prompts, procesamiento por lotes) para crear productos con Claude.

🎬 **Vídeo 11.1** — "Tu primera llamada a la API de Claude en 10 minutos" · [QR]

---

## 11.1 Cuándo usar la API

Usa la API cuando quieras:
- **Integrar Claude en tu producto** (tu web, tu app, tu herramienta interna).
- **Procesar volumen** (miles de documentos, emails, reseñas).
- **Automatizar** flujos sin intervención humana.
- **Controlar todo:** modelo, parámetros, coste, formato.

No la necesitas para tu uso personal diario: para eso están las apps.

## 11.2 Conceptos básicos

- **Consola / Claude Platform:** donde creas tu cuenta de desarrollador, tus **claves API** y controlas el gasto.
- **Clave API:** tu contraseña para la API. **Nunca** la publiques ni la pongas en código que suba a un repositorio público.
- **Tokens:** pagas por tokens de entrada (lo que envías) y de salida (lo que Claude genera). La salida es más cara.
- **Messages API:** el punto de entrada principal. Envías una lista de mensajes y recibes la respuesta.

⚠️ **VERIFICAR** precios por modelo en la página oficial. No los imprimas en el libro.

## 11.3 Tu primera llamada (Python)

```bash
pip install anthropic
export ANTHROPIC_API_KEY="tu-clave"
```

```python
import anthropic

client = anthropic.Anthropic()  # lee la clave de la variable de entorno

respuesta = client.messages.create(
    model="claude-sonnet-5-5",   # ⚠️ VERIFICAR identificador vigente
    max_tokens=1024,
    system="Eres un experto en atención al cliente de una tienda de deportes.",
    messages=[
        {"role": "user", "content": "Un cliente dice que sus zapatillas se rompieron a los 2 meses. Redacta la respuesta."}
    ],
)

print(respuesta.content[0].text)
```

También existen SDK oficiales para TypeScript y otros lenguajes. Y no hace falta que lo escribas tú: Claude Code lo hace.

## 11.4 Funciones clave

### Prompt de sistema
El parámetro `system` define el rol y las reglas (capítulo 5.6).

### Herramientas (*tool use*)
Defines funciones (con nombre, descripción y parámetros en JSON Schema) y Claude decide cuándo llamarlas. Tu código las ejecuta y devuelve el resultado. Así Claude consulta tu base de datos, calcula envíos o crea pedidos. Hay también herramientas proporcionadas por Anthropic: búsqueda web, ejecución de código, uso del ordenador, entre otras.

### Salidas estructuradas
Para obtener JSON que cumple exactamente un esquema: imprescindible para automatizaciones.

### Visión y documentos
Puedes enviar imágenes y PDF en los mensajes.

### Streaming
Recibir la respuesta mientras se genera: mejor experiencia en chats.

### Pensamiento extendido / esfuerzo
Parámetros para que el modelo razone más en tareas difíciles.

### Caché de prompts (*prompt caching*)
Si envías repetidamente el mismo contexto largo (un manual de 50 páginas, instrucciones extensas), la caché reduce mucho coste y latencia en las llamadas siguientes. **Uno de los trucos de ahorro más importantes.**

### Procesamiento por lotes (*Batch API*)
Para trabajos que no necesitan respuesta inmediata: envías miles de peticiones y las recibes en horas con un descuento importante.

### Skills y MCP en la API
Puedes usar Skills y conectar servidores MCP remotos directamente desde la API. ⚠️ **VERIFICAR** estado (beta/general) de cada función.

## 11.5 Patrones de producto

| Producto | Cómo |
|---|---|
| Chatbot de atención al cliente | System prompt + base de conocimiento (en caché) + herramientas para consultar pedidos |
| Clasificador de tickets | Modelo pequeño + salida estructurada + lotes |
| Generador de descripciones de producto | Plantilla + datos del catálogo + lotes |
| Asistente interno sobre documentación | Búsqueda en tus documentos (RAG) + respuesta con citas |
| Análisis de reseñas | Extracción estructurada + agregación |

### RAG en una frase
*Retrieval-Augmented Generation*: buscar los fragmentos relevantes de tus documentos y dárselos a Claude junto a la pregunta. Con ventanas de contexto grandes y caché, a veces basta con meter todos los documentos directamente: prueba primero lo simple.

## 11.6 Controlar costes

1. **Modelo adecuado** para cada tarea (capítulo 2).
2. **Caché** para contexto repetido.
3. **Lotes** para lo que no es urgente.
4. **`max_tokens`** ajustado.
5. **Prompts concisos**: cada token de instrucciones se paga en cada llamada.
6. **Límites de gasto** en la consola.
7. **Mide** el coste por tarea antes de escalar.

## 11.7 Evaluar antes de lanzar

Antes de poner un sistema con Claude en producción, crea un **conjunto de pruebas**: 20–100 casos reales con la respuesta esperada. Cada vez que cambies el prompt o el modelo, ejecuta las pruebas y compara. La consola ofrece herramientas para generar y evaluar prompts.

💡 **Truco:** pide a Claude que genere casos de prueba difíciles: "Genera 30 mensajes de clientes que podrían confundir a este chatbot, incluyendo intentos de que se salte las reglas".

🧪 **Caso práctico 11.1 — Clasificador de reseñas**

Con Claude Code, pide: *"Crea un script en Python que lea resenas.csv, use la API de Claude con un modelo pequeño para clasificar cada reseña (tema, sentimiento, si requiere respuesta) con salida JSON estructurada, y genere un informe en Excel con gráficos. Usa la API de lotes si hay más de 100 reseñas."*

## 11.8 Resumen
- La API es para integrar Claude en productos y procesar volumen.
- Messages API + system prompt + herramientas = la base de todo.
- Caché y lotes ahorran mucho dinero.
- Evalúa con casos reales antes de lanzar.
