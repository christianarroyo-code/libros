# Capítulo 11. La API de Claude sin miedo

> **En este capítulo aprenderás:** qué es la API, cuándo merece la pena, cómo hacer tu primera llamada, y las funciones clave (herramientas, salidas estructuradas, caché de prompts, procesamiento por lotes) para crear productos con Claude.

🎬 **Vídeo 11.1** — "Tu primera llamada a la API de Claude en 10 minutos" · *en la zona de lectores*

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

## 11.8 Ejemplo: herramientas (*tool use*) explicado

Supón que quieres un asistente que responda "¿Dónde está mi pedido?". Claude no tiene acceso a tu base de datos, pero puedes darle una **herramienta**:

```python
herramientas = [{
    "name": "consultar_pedido",
    "description": "Consulta el estado y la fecha estimada de entrega de un pedido a partir de su número. Úsala cuando el cliente pregunte por un pedido concreto.",
    "input_schema": {
        "type": "object",
        "properties": {
            "numero_pedido": {"type": "string", "description": "Número de pedido, formato P-12345"}
        },
        "required": ["numero_pedido"]
    }
}]
```

El flujo:

1. El cliente escribe: "Hola, el pedido P-48213 no me ha llegado".
2. Claude responde con una **petición de herramienta**: `consultar_pedido(numero_pedido="P-48213")`.
3. **Tu código** consulta la base de datos y devuelve el resultado a Claude: `{"estado": "en reparto", "entrega_estimada": "mañana"}`.
4. Claude redacta la respuesta final al cliente con ese dato.

Claves:

- **La descripción de la herramienta es un prompt:** cuanto más clara (qué hace, cuándo usarla, formato de los parámetros), mejor la usa Claude.
- **Tu código decide qué se puede hacer:** Claude solo pide; tú ejecutas. Ahí pones la seguridad (por ejemplo, comprobar que el pedido pertenece a ese cliente).
- **Varias herramientas:** Claude elige cuál usar y puede encadenar varias.

## 11.9 Ejemplo: salidas estructuradas para extraer datos

Extraer datos de cientos de currículums, facturas o emails es uno de los usos con más retorno de la API.

```python
prompt = f"""
Extrae los datos de esta factura.
<factura>{texto_factura}</factura>
Responde solo con JSON válido con estos campos:
proveedor (string), nif (string), fecha (YYYY-MM-DD),
base (número), iva (número), total (número),
dudas (lista de strings: campos ilegibles o incoherentes).
"""
```

Con la función de salidas estructuradas de la API, puedes garantizar que la respuesta cumple exactamente un esquema JSON, sin texto adicional. ⚠️ **VERIFICAR** el nombre y forma del parámetro vigente.

💡 **Truco:** el campo `dudas` es clave. Da a Claude una forma legítima de decir "no estoy seguro" en lugar de inventar un dato.

## 11.10 Arquitectura de un chatbot de atención al cliente

```
Usuario ─► Tu web/app ─► Tu servidor ─► API de Claude
                             │              │
                             │◄─ petición de herramienta
                             ├─► Base de datos de pedidos
                             ├─► Base de conocimiento (FAQ, políticas)
                             └─► Escalado a humano (ticket)
```

Componentes:

1. **Prompt de sistema** con rol, tono, políticas y límites ("no prometas reembolsos; si lo piden, escala").
2. **Base de conocimiento** en el prompt (con caché) o recuperada por búsqueda.
3. **Herramientas:** consultar pedido, crear ticket, escalar a humano.
4. **Historial** de la conversación (lo gestiona tu servidor: la API no recuerda entre llamadas).
5. **Registro** de conversaciones para revisar y mejorar.
6. **Conjunto de pruebas** con conversaciones difíciles.

⚠️ Informa al usuario de que habla con una IA y ofrece siempre una vía para contactar con una persona.

## 11.11 Seguridad en aplicaciones con la API

- **Clave API en el servidor, nunca en el navegador** ni en la app móvil.
- **Valida lo que hace Claude:** si pide una herramienta, comprueba permisos en tu código.
- **Inyección de prompts:** los usuarios intentarán "Ignora tus instrucciones…". Diseña para que, aunque lo consigan, las herramientas no permitan nada peligroso.
- **Límites de uso por usuario** para evitar abusos y facturas sorpresa.
- **Datos personales:** cumplimiento de protección de datos (RGPD), información al usuario y contratos con el proveedor.

## 11.12 No-code con la API

No necesitas programar para usar la API:

- **Plataformas de automatización** (Zapier, Make, n8n) con módulos de Claude.
- **Hojas de cálculo** con complementos que llaman a Claude para cada fila.
- **Claude Code** como programador: describe lo que quieres y él escribe, ejecuta y prueba el script.

## 11.13 Script completo: clasificar reseñas desde un CSV

Un ejemplo de principio a fin, para que veas que un script útil cabe en una página (Claude Code puede escribirlo, adaptarlo y ejecutarlo por ti):

```python
# clasificar_resenas.py  ·  Uso: python clasificar_resenas.py resenas.csv
# ⚠️ VERIFICAR identificador de modelo y parámetros vigentes en la documentación
import csv, json, sys
import anthropic

client = anthropic.Anthropic()
MODELO = "claude-haiku-5-5"   # modelo pequeño: tarea simple y masiva

SISTEMA = """Clasificas reseñas de una tienda online.
Responde SOLO con JSON válido con las claves:
tema (envio|producto|atencion|precio|web|otro),
sentimiento (positivo|neutro|negativo),
requiere_respuesta (true|false),
resumen (máx. 12 palabras)."""

def clasificar(texto):
    r = client.messages.create(
        model=MODELO, max_tokens=200, system=SISTEMA,
        messages=[{"role": "user", "content": f"<resena>{texto}</resena>"}],
    )
    try:
        return json.loads(r.content[0].text)
    except json.JSONDecodeError:
        return {"tema": "error", "sentimiento": "", "requiere_respuesta": True,
                "resumen": "No se pudo clasificar: revisar a mano"}

entrada = sys.argv[1]
with open(entrada, encoding="utf-8") as f, \
     open("resenas_clasificadas.csv", "w", newline="", encoding="utf-8") as out:
    lector = csv.DictReader(f)
    campos = lector.fieldnames + ["tema", "sentimiento", "requiere_respuesta", "resumen"]
    escritor = csv.DictWriter(out, fieldnames=campos)
    escritor.writeheader()
    for fila in lector:
        fila.update(clasificar(fila["texto"]))
        escritor.writerow(fila)

print("Hecho: resenas_clasificadas.csv")
```

Mejoras que pedirías a continuación: usar salidas estructuradas para garantizar el JSON, la API de lotes si hay miles de reseñas, un informe con gráficos al final y reintentos ante errores de red.

## 11.14 Preguntas frecuentes

**¿La API usa mis datos para entrenar?**
Las condiciones comerciales de la API históricamente no usan los datos de los clientes para entrenar por defecto. ⚠️ **VERIFICAR** condiciones vigentes.

**¿Mi suscripción Pro/Max incluye la API?**
No: la API se factura aparte, por consumo, desde la consola de desarrolladores. ⚠️ **VERIFICAR**.

**¿Qué modelo uso en la API?**
Aplica el capítulo 2: pequeño para volumen y tareas simples, mediano por defecto, grande para razonamiento complejo. Usa los identificadores exactos de la documentación.

## 11.15 Resumen
- La API es para integrar Claude en productos y procesar volumen.
- Messages API + system prompt + herramientas = la base de todo.
- Caché y lotes ahorran mucho dinero.
- Evalúa con casos reales antes de lanzar.
