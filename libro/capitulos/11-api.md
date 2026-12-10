# Capítulo 11. La API de Claude sin miedo 🔧

> **En este capítulo aprenderás:** qué es la API, cuándo merece la pena, cómo hacer tu primera llamada, y las funciones clave (herramientas, salidas estructuradas, caché de prompts, procesamiento por lotes) para crear productos con Claude.

🎬 **Vídeo 11.1** — "Tu primera llamada a la API de Claude en 10 minutos" · *en la zona de lectores*

---

## 11.1 Cuándo usar la API

Usa la API cuando quieras:

- **Integrar Claude en tu producto** (tu web, tu app, tu herramienta interna).
- **Procesar volumen** (miles de documentos, emails, reseñas).
- **Automatizar** flujos sin intervención humana.
- **Controlar todo:** modelo, nivel de esfuerzo, coste, formato.

No la necesitas para tu uso personal diario: para eso están las apps.

## 11.2 Conceptos básicos

- **Consola / Claude Platform:** donde creas tu cuenta de desarrollador, tus **claves API** y controlas el gasto.
- **Clave API:** tu contraseña para la API. **Nunca** la publiques ni la pongas en código que suba a un repositorio público.
- **Tokens:** pagas por tokens de entrada (lo que envías) y de salida (lo que Claude genera). La salida es más cara.
- **Messages API:** el punto de entrada principal. Envías una lista de mensajes y recibes la respuesta.

📅 No damos precios porque cambian: están en la página de precios de la documentación. Como orientación, a diciembre de 2026 Haiku cuesta unas cuarenta veces menos que Opus por token, y el procesamiento por lotes tiene un 50 % de descuento.

## 11.3 Tu primera llamada (Python)

```bash
pip install anthropic
export ANTHROPIC_API_KEY="tu-clave"   # la creas en la consola de desarrolladores
```

(Si trabajas en tu propio ordenador, también puedes iniciar sesión sin clave con la herramienta de línea de comandos de Anthropic: `ant auth login`.)

```python
import anthropic

client = anthropic.Anthropic()  # lee la clave de la variable de entorno

respuesta = client.messages.create(
    model="claude-sonnet-5-5",   # identificadores: capítulo 2 (📅 diciembre de 2026)
    max_tokens=4000,
    system="Eres un experto en atención al cliente de una tienda de deportes.",
    messages=[
        {"role": "user", "content": "Un cliente dice que sus zapatillas se rompieron a los 2 meses. Redacta la respuesta."}
    ],
)

# La respuesta es una lista de bloques: puede haber razonamiento antes del texto
for bloque in respuesta.content:
    if bloque.type == "text":
        print(bloque.text)
```

⚠️ No uses `respuesta.content[0].text`: en los modelos actuales el primer bloque puede ser de razonamiento (`thinking`) y no de texto. Y no te quedes corto con `max_tokens`: el razonamiento también cuenta, y si se alcanza el límite la respuesta sale cortada (lo indica `respuesta.stop_reason == "max_tokens"`).

También existen SDK oficiales para TypeScript y otros lenguajes. Y no hace falta que lo escribas tú: Claude Code lo hace.

## 11.4 Funciones clave

### Prompt de sistema
El parámetro `system` define el rol y las reglas (capítulo 5.6).

### Herramientas (*tool use*)
Defines funciones (con nombre, descripción y parámetros en JSON Schema) y Claude decide cuándo llamarlas. Tu código las ejecuta y devuelve el resultado. Así Claude consulta tu base de datos, calcula envíos o crea pedidos. Hay también herramientas proporcionadas por Anthropic: búsqueda web, ejecución de código, uso del ordenador, entre otras.

### Salidas estructuradas
Para obtener JSON que cumple exactamente un esquema: imprescindible para automatizaciones (ejemplo en 11.9).

### Visión y documentos
Puedes enviar imágenes y PDF en los mensajes.

### Streaming
Recibir la respuesta mientras se genera: mejor experiencia en chats.

### Razonamiento y nivel de esfuerzo
Los modelos actuales razonan de forma **adaptativa** y tú regulas cuánto con el nivel de esfuerzo: `output_config={"effort": "low"}` (también `medium`, `high`, `xhigh` y `max`). Bajo para clasificar y extraer; alto para analizar o programar. Ojo: Opus 5.5 y Haiku 5.5 usan `medium` por defecto. El antiguo «presupuesto de pensamiento» (`budget_tokens`) y la `temperature` ya no se admiten en estos modelos: devuelven error.

### Caché de prompts (*prompt caching*)
Si envías repetidamente el mismo contexto largo (un manual de 50 páginas, instrucciones extensas), la caché reduce mucho coste y latencia en las llamadas siguientes. **Uno de los trucos de ahorro más importantes.**

### Procesamiento por lotes (*Batch API*)
Para trabajos que no necesitan respuesta inmediata: envías miles de peticiones y las recibes en horas con un descuento importante.

### Skills y MCP en la API
Puedes usar Skills directamente desde la API (función estable) y conectar servidores MCP remotos (todavía en beta). 📅 Diciembre de 2026.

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

En código, ese ida y vuelta es un bucle: mientras Claude pida herramientas, las ejecutas y le devuelves los resultados.

```python
import json

def consultar_pedido(numero_pedido):        # tu función real
    return {"estado": "en reparto", "entrega_estimada": "mañana"}

mensajes = [{"role": "user", "content": "Hola, el pedido P-48213 no me ha llegado"}]
while True:
    r = client.messages.create(model="claude-sonnet-5-5", max_tokens=4000,
                               tools=herramientas, messages=mensajes)
    mensajes.append({"role": "assistant", "content": r.content})
    if r.stop_reason != "tool_use":
        break                                  # respuesta final
    resultados = []
    for bloque in r.content:
        if bloque.type == "tool_use":
            try:
                dato = consultar_pedido(**bloque.input)
                resultados.append({"type": "tool_result", "tool_use_id": bloque.id,
                                   "content": json.dumps(dato)})
            except Exception as e:
                resultados.append({"type": "tool_result", "tool_use_id": bloque.id,
                                   "content": str(e), "is_error": True})
    mensajes.append({"role": "user", "content": resultados})  # todos juntos

print(next(b.text for b in r.content if b.type == "text"))
```

Tres detalles: cada resultado lleva el `tool_use_id` de su petición; si Claude pide varias herramientas a la vez, se devuelven **todos** los resultados en un único mensaje; y si una falla, se devuelve el error con `is_error` en lugar de callar. Añadiendo `"strict": True` a la definición de la herramienta te aseguras de que los parámetros cumplen el esquema. Los SDK incluyen también un *tool runner* que hace este bucle por ti.

Claves:

- **La descripción de la herramienta es un prompt:** cuanto más clara (qué hace, cuándo usarla, formato de los parámetros), mejor la usa Claude.
- **Tu código decide qué se puede hacer:** Claude solo pide; tú ejecutas. Ahí pones la seguridad (por ejemplo, comprobar que el pedido pertenece a ese cliente).
- **Varias herramientas:** Claude elige cuál usar y puede encadenar varias.

## 11.9 Ejemplo: salidas estructuradas para extraer datos

Extraer datos de cientos de facturas, pedidos o correos es de los usos más rentables de la API. (Con currículums, cuidado: cribar candidatos con IA es un uso de alto riesgo según la normativa europea; capítulo 17.7.)

Con las **salidas estructuradas** defines el esquema y la API garantiza que la respuesta lo cumple, sin texto adicional. En Python lo más cómodo es describirlo con Pydantic:

```python
from pydantic import BaseModel

class Factura(BaseModel):
    proveedor: str
    nif: str
    fecha: str          # AAAA-MM-DD
    base: float
    iva: float
    total: float
    dudas: list[str]    # campos ilegibles o incoherentes

r = client.messages.parse(
    model="claude-haiku-5-5", max_tokens=2000,
    messages=[{"role": "user",
               "content": f"Extrae los datos de esta factura.\n<factura>{texto_factura}</factura>"}],
    output_format=Factura,
)
factura = r.parsed_output   # objeto Factura ya validado
```

Sin Pydantic, el mismo resultado se consigue con `messages.create(..., output_config={"format": {"type": "json_schema", "schema": {...}}})`. 📅 Nombres de parámetros a diciembre de 2026.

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
# Requisitos: pip install anthropic pydantic  ·  modelos y parámetros a diciembre de 2026
import csv, sys
from typing import Literal
import anthropic
from pydantic import BaseModel, Field

client = anthropic.Anthropic()  # reintenta solo dos veces ante errores de red
MODELO = "claude-haiku-5-5"     # modelo pequeño: tarea simple y masiva

class Clasificacion(BaseModel):
    tema: Literal["envio", "producto", "atencion", "precio", "web", "otro"]
    sentimiento: Literal["positivo", "neutro", "negativo"]
    requiere_respuesta: bool
    resumen: str = Field(description="Máximo 12 palabras")

SISTEMA = "Clasificas reseñas de una tienda online española."
CAMPOS_NUEVOS = ["tema", "sentimiento", "requiere_respuesta", "resumen"]
ERROR = {"tema": "error", "sentimiento": "", "requiere_respuesta": True,
         "resumen": "No se pudo clasificar: revisar a mano"}

def clasificar(texto):
    try:
        r = client.messages.parse(
            model=MODELO, max_tokens=1024, system=SISTEMA,
            output_config={"effort": "low"},  # tarea sencilla: poco razonamiento
            messages=[{"role": "user", "content": f"<resena>{texto}</resena>"}],
            output_format=Clasificacion,      # la respuesta cumple el esquema
        )
    except anthropic.APIError as e:           # sin conexión, límite de uso…
        print(f"Error de la API: {e}", file=sys.stderr)
        return ERROR
    if r.stop_reason != "end_turn" or r.parsed_output is None:
        return ERROR                          # cortada o rechazada
    return r.parsed_output.model_dump()

entrada = sys.argv[1]
with open(entrada, encoding="utf-8") as f, \
     open("resenas_clasificadas.csv", "w", newline="", encoding="utf-8") as out:
    lector = csv.DictReader(f)
    if "texto" not in (lector.fieldnames or []):
        sys.exit("El CSV necesita una columna llamada 'texto'")
    escritor = csv.DictWriter(out, fieldnames=lector.fieldnames + CAMPOS_NUEVOS,
                              extrasaction="ignore")
    escritor.writeheader()
    for fila in lector:
        fila.update(clasificar(fila["texto"]))
        escritor.writerow(fila)

print("Hecho: resenas_clasificadas.csv")
```

Qué hace bien este script: usa salidas estructuradas (el JSON siempre cumple el esquema), comprueba si la respuesta salió cortada, no se rompe si la API falla en una reseña concreta y avisa si al CSV le falta la columna. Mejoras que pedirías a continuación: la **API de lotes** si hay miles de reseñas (mitad de precio, resultados en unas horas) y un informe con gráficos al final.

## 11.14 Preguntas frecuentes

**¿La API usa mis datos para entrenar?**
No por defecto: según las condiciones comerciales vigentes (📅 diciembre de 2026), los datos enviados a la API no se usan para entrenar. Aun así, revisa el acuerdo de tratamiento de datos si envías datos personales.

**¿Mi suscripción incluye la API?**
Pro no: la API se factura aparte, por consumo, desde la consola de desarrolladores. Max, Ultra y Team incluyen un crédito mensual de API; por encima de ese crédito, se paga por uso. 📅 Diciembre de 2026.

**¿Qué modelo uso en la API?**
Aplica el capítulo 2: pequeño para volumen y tareas simples, mediano por defecto, grande para razonamiento complejo. Usa los identificadores exactos de la documentación.

## 11.15 Resumen
- La API es para integrar Claude en productos y procesar volumen.
- Messages API + system prompt + herramientas = la base de todo.
- Caché y lotes ahorran mucho dinero.
- Evalúa con casos reales antes de lanzar.
