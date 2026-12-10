# Capítulo 7. Skills: enseña a Claude a hacer tu trabajo como tú lo haces

> **En este capítulo aprenderás:** qué son las Skills, cómo funcionan por dentro, cómo crear las tuyas paso a paso, y las buenas prácticas para que Claude las use en el momento justo.

🎬 **Vídeo 7.1** — "Crea tu primera Skill en 10 minutos (sin programar)" · *en la zona de lectores*
🎬 **Vídeo 7.2** — "Skills avanzadas: scripts, plantillas y recursos" · *en la zona de lectores*

---

## 7.1 Qué es una Skill

Una **Skill** es una carpeta con instrucciones (y opcionalmente plantillas, scripts y recursos) que enseña a Claude a hacer una tarea concreta de una manera concreta. Piensa en ella como un **procedimiento de empresa** que Claude consulta cuando lo necesita.

Ejemplos:

- "Cómo redactamos las propuestas comerciales en mi agencia."
- "Cómo creo los informes mensuales de cliente con nuestra plantilla de Excel."
- "Cómo reviso un contrato de alquiler."
- "Cómo escribo un post de LinkedIn con mi estilo."

**Diferencia con un Project:** un Project es un *espacio de trabajo* con contexto fijo. Una Skill es una *capacidad* que Claude carga solo cuando la tarea la requiere, en cualquier conversación, y que también funciona en Claude Code y en la API (ojo: **no se sincroniza** entre ellos; hay que instalarla en cada sitio). Puedes tener decenas de Skills sin saturar el contexto.

## 7.2 Cómo funciona por dentro: carga progresiva

El diseño clave de las Skills es la **divulgación progresiva**:

1. Claude ve solo el **nombre y la descripción** de cada Skill instalada (unas pocas líneas).
2. Cuando tu petición encaja con una descripción, Claude **lee el archivo principal** (`SKILL.md`).
3. Si las instrucciones remiten a otros archivos (plantillas, ejemplos, scripts), Claude **los abre solo si los necesita**.

Por eso **la descripción es lo más importante de una Skill**: es lo que decide si Claude la usa o no.

## 7.3 Anatomía de una Skill

```
propuesta-comercial/
├── SKILL.md              ← obligatorio: instrucciones + metadatos
├── plantilla.md          ← opcional: estructura del documento
├── ejemplos/
│   ├── propuesta-buena-1.md
│   └── propuesta-buena-2.md
└── scripts/
    └── presupuesto.py   ← opcional: código que Claude ejecuta
```

El archivo `SKILL.md` empieza con una cabecera (*frontmatter*) en formato YAML:

```markdown
---
name: propuesta-comercial
description: Redacta propuestas comerciales de la agencia siguiendo nuestra
  estructura, precios y tono. Úsala cuando el usuario pida una propuesta,
  presupuesto, oferta o cotización para un cliente.
---

# Propuesta comercial

## Antes de empezar
Si no tienes estos datos, pregúntalos: nombre del cliente, sector,
problema principal, servicios solicitados, presupuesto aproximado, plazo.

## Estructura
Sigue exactamente `plantilla.md`.

## Precios
Calcula el precio con `scripts/presupuesto.py`. Nunca inventes precios.

## Tono
- Profesional y cercano, de usted.
- Centrado en el resultado para el cliente, no en nosotros.
- Ver ejemplos en `ejemplos/`.

## Checklist final
- [ ] El problema del cliente aparece en la primera frase.
- [ ] Hay 3 opciones de precio (básica, recomendada, premium).
- [ ] Fecha de validez de la oferta: 30 días.
```

**Reglas de la cabecera** (📅 diciembre de 2026): son obligatorios `name` y `description`. El `name` admite hasta 64 caracteres, solo minúsculas, números y guiones, y no puede contener las palabras «anthropic» ni «claude». La `description` admite hasta 1.024 caracteres y debe decir **qué hace la Skill y cuándo usarla**, en tercera persona: es lo que Claude lee para decidir si la carga.

## 7.4 Escribir una buena descripción

La descripción responde a dos preguntas: **qué hace** y **cuándo usarla**.

❌ `description: Ayuda con documentos.`
✅ `description: Convierte transcripciones de reuniones en actas con decisiones, responsables y plazos, en el formato de la empresa. Úsala cuando el usuario suba una transcripción, notas de reunión o pida un acta o resumen de reunión.`

💡 **Truco:** incluye las palabras que tú usarías al pedirlo ("acta", "resumen de reunión", "minuta"). Claude las relaciona con tu petición.

## 7.5 Buenas prácticas

1. **Concisa.** Claude ya es listo: no expliques lo obvio. Escribe solo lo que *tu* forma de hacerlo tiene de específico.
2. **Una Skill, una tarea.** Mejor tres Skills enfocadas que una gigante.
3. **Instrucciones accionables.** Pasos, checklists, criterios de calidad.
4. **Ejemplos reales.** Una o dos piezas de referencia valen más que diez párrafos de descripción.
5. **Scripts para lo determinista.** Cálculos, conversiones de formato, validaciones: mejor código que instrucciones. El código es fiable y no consume contexto al leerlo, solo al ejecutarlo.
6. **Archivos de referencia separados.** Si tienes mucho material, divídelo y enlázalo desde `SKILL.md`. Claude abrirá solo lo necesario.
7. **Prueba con casos reales** y ajusta. Observa: ¿la activa cuando debe? ¿sigue los pasos? ¿qué se salta?

## 7.6 Crear una Skill sin escribirla tú

La forma más rápida: **pídele a Claude que la cree.** Existe una Skill oficial para crear Skills (*skill-creator*), y en cualquier caso puedes pedir:

> Quiero crear una Skill para [tarea]. Hazme las preguntas necesarias sobre cómo lo hago yo, qué formato uso, qué errores quiero evitar, y genera la carpeta completa con SKILL.md, plantillas y ejemplos. Después la probaremos con un caso real.

Proceso recomendado:

1. Haz la tarea una vez con Claude en un chat, iterando hasta que quede perfecta.
2. Pide: "Convierte lo que hemos hecho en esta conversación en una Skill reutilizable".
3. Descarga la carpeta (ZIP), revísala, instálala.
4. Pruébala en un chat nuevo. Ajusta.

## 7.7 Instalar y usar Skills

- **En la app (claude.ai / escritorio):** en la configuración, sección de capacidades/Skills, puedes activar Skills oficiales (por ejemplo, las que crean documentos Word, Excel, PowerPoint y PDF) y subir las tuyas en ZIP (con la ejecución de código activada). 📅 El nombre exacto del menú cambia con las versiones de la app; búscalo como «Skills» o «Capacidades».
- **En Claude Code:** carpeta `.claude/skills/` del proyecto (compartida con el equipo vía repositorio) o `~/.claude/skills/` (personales). También mediante *plugins*.
- **En la API:** mediante el endpoint de Skills y la herramienta de ejecución de código. Allí las Skills se ejecutan sin acceso a internet.
- **En organizaciones:** los administradores pueden distribuir Skills a todo el equipo.

## 7.8 Seguridad

Una Skill puede incluir instrucciones y código que Claude ejecutará. **Instala solo Skills de fuentes en las que confíes** y revisa su contenido, especialmente los scripts y cualquier instrucción que envíe datos fuera.

## 7.9 Catálogo de ideas de Skills por profesión

| Profesión | Skills útiles |
|---|---|
| Marketing | Post LinkedIn con mi voz · Calendario editorial · Brief creativo · Análisis de campaña |
| Ventas | Propuesta comercial · Investigación de cliente antes de llamada · Seguimiento post-reunión |
| Freelance | Presupuesto · Factura · Contrato de servicios · Informe mensual |
| RR. HH. | Oferta de empleo · Guion de entrevista · Plan de onboarding |
| Formación | Diseño de clase · Generador de exámenes · Feedback a alumnos |
| Legal/administrativo | Revisión de contratos (checklist) · Escritos tipo |
| Programación | Convenciones del proyecto · Revisión de código · Notas de versión |
| Creador de contenido | Guion de vídeo · Hilos · Newsletter · Reciclaje de contenido |

🧰 **Recurso:** el kit incluye 8 Skills listas para instalar (Anexo B y carpeta `recursos/skills/`).

🧪 **Caso práctico 7.1 — Tu primera Skill**

Toma el prompt que más repites (del caso 4.1). Conviértelo en Skill con el proceso de la sección 7.6 e instálala. Úsala durante una semana y anota qué ajustarías. Haz la versión 2.

## 7.10 Taller: construimos una Skill completa paso a paso

Vamos a crear juntos una Skill real: **"respuesta-resenas"**, para responder reseñas de Google de un restaurante.

### Paso 1 — Hacer la tarea a mano con Claude

En un chat normal:

> Tengo un restaurante de cocina vasca en Madrid ("Taberna Sarmiento Azul"). Quiero responder reseñas de Google. Aquí tienes 6 reseñas reales (3 positivas, 2 negativas, 1 mixta) y las respuestas que escribí yo el mes pasado, que me gustaron. Ayúdame a definir cómo respondemos.

Iteras hasta tener respuestas que te encantan. Durante la conversación salen reglas que no habías pensado: "nunca discutir el precio", "si mencionan a un camarero por su nombre, mencionarlo en la respuesta", "en negativas, ofrecer el email del encargado, nunca descuentos públicos".

### Paso 2 — Pedir la Skill

> Convierte todo lo que hemos definido en una Skill llamada respuesta-resenas: SKILL.md con descripción, proceso, reglas y checklist, y un archivo ejemplos.md con las mejores respuestas de esta conversación clasificadas por tipo.

### Paso 3 — Revisar el resultado

Claude genera algo así:

```markdown
---
name: respuesta-resenas
description: Redacta respuestas a reseñas de clientes del restaurante
  Taberna Sarmiento Azul (Google, TripAdvisor, redes). Úsala cuando el usuario
  pegue una o varias reseñas o pida responder opiniones de clientes.
---

# Respuesta a reseñas

## Proceso
1. Clasifica la reseña: positiva, negativa o mixta.
2. Identifica lo concreto que menciona (plato, persona, momento).
3. Redacta según el tipo (ver reglas) y los modelos de ejemplos.md.

## Reglas generales
- Firma: "Iñaki y el equipo del Sarmiento".
- Menciona algo concreto de la reseña: demuestra que la hemos leído.
- Si nombran a alguien del equipo, nómbralo en la respuesta.
- Máximo 70 palabras en positivas, 90 en negativas.
- Sin emojis salvo que el cliente los use.

## Negativas
- Agradece y reconoce sin excusas largas.
- Nunca discutas datos (precio, tiempos) en público.
- Ofrece hablar: encargado@sarmientoazul.example
- Nunca ofrezcas descuentos ni invitaciones en público.

## Checklist
- [ ] Menciona algo específico de la reseña
- [ ] Longitud dentro del límite
- [ ] Ninguna promesa ni compensación pública
- [ ] Firma correcta
```

Revisa: ¿falta alguna regla? ¿hay alguna que sobre? ¿la descripción incluye las palabras que tú usarás al pedirlo?

### Paso 4 — Instalar y probar

Instala la Skill y, **en un chat nuevo sin ningún contexto**, pega una reseña nueva sin decir nada más. Observa:

- ¿Se activó la Skill sola? Si no, mejora la descripción.
- ¿Respetó todas las reglas?
- ¿El tono es el tuyo?

### Paso 5 — Iterar

Tras una semana, anota los fallos ("en reseñas en inglés respondió en español") y actualiza: *"Responde en el idioma de la reseña"*. Versión 2.

**Tiempo total:** unos 45 minutos. **Ahorro:** si respondes 20 reseñas a la semana a 5 minutos cada una, podrías recuperar unas 6 horas al mes (estimación: mide tu caso real antes y después).

## 7.11 Skills con scripts: cuándo y cómo

Los scripts convierten una Skill en una herramienta fiable. Úsalos cuando:

- Haya **cálculos** (precios, impuestos, estadísticas).
- Haya **conversiones de formato** (CSV a Excel con formato, Markdown a Word).
- Haya **validaciones** (¿el JSON cumple el esquema? ¿todos los enlaces funcionan?).
- Necesites **resultados idénticos** siempre.

Ejemplo de instrucción en SKILL.md:

```markdown
## Cálculo del presupuesto
Ejecuta `python scripts/presupuesto.py --horas N --tipo TIPO` y usa
exactamente el resultado. No calcules a mano. Si el script da error,
muestra el error al usuario y no inventes la cifra.
```

Y el script, que Claude puede escribirte:

```python
# scripts/presupuesto.py
import argparse
TARIFAS = {"diseno": 55, "desarrollo": 65, "consultoria": 90}
IVA = 0.21

p = argparse.ArgumentParser()
p.add_argument("--horas", type=float, required=True)
p.add_argument("--tipo", choices=TARIFAS, required=True)
a = p.parse_args()
if a.horas <= 0:
    p.error("Las horas deben ser mayores que 0")

base = a.horas * TARIFAS[a.tipo]
print(f"Base: {base:.2f} €  IVA: {base*IVA:.2f} €  Total: {base*(1+IVA):.2f} €")
```

⚠️ Para que una Skill ejecute código, el entorno debe tener habilitada la ejecución de código (en la app) o permitirlo (en Claude Code).

## 7.12 Organizar una biblioteca de Skills

Cuando tengas más de cinco, organízalas:

- **Nombres claros y consistentes:** `objeto-tipo` o `verbo-objeto` (`propuesta-comercial`, `revisar-contrato`).
- **Descripciones que no se solapen:** si dos Skills podrían activarse para la misma petición, Claude puede elegir la equivocada. Diferéncialas: "para clientes nuevos" / "para renovaciones".
- **Un README** con la lista de Skills, para qué sirve cada una y su versión.
- **Control de versiones:** si trabajas en equipo, guárdalas en un repositorio (Git) o carpeta compartida.
- **Revisión trimestral:** ¿cuáles se usan? ¿cuáles fallan?

## 7.13 Skills para equipos y empresas

Las Skills son la mejor forma de **convertir el conocimiento de los mejores profesionales de la empresa en algo que todo el equipo puede usar**:

- La forma en que tu mejor comercial prepara una reunión.
- El checklist de revisión de tu mejor editor.
- El procedimiento de cierre mensual de tu responsable financiero.

Proceso para equipos:

1. Entrevista (con ayuda de Claude) a la persona experta: *"Hazme una entrevista de 20 preguntas para extraer cómo hace [tarea] alguien muy bueno, incluidos los trucos que no están escritos en ningún sitio."*
2. Convierte la entrevista en Skill.
3. Que la persona experta la valide.
4. Distribúyela al equipo.
5. Recoge feedback y mejora.

## 7.14 Errores comunes con Skills

| Error | Síntoma | Solución |
|---|---|---|
| Descripción vaga | No se activa nunca | Qué hace + cuándo + palabras clave |
| Descripción demasiado amplia | Se activa cuando no toca | Acotar el caso de uso |
| SKILL.md enorme | Claude se salta partes | Mover detalle a archivos de referencia |
| Explicar lo obvio | Instrucciones largas sin efecto | Quitar lo que Claude ya sabe hacer |
| Sin ejemplos | Resultado correcto pero sin tu estilo | Añadir 1–2 ejemplos reales |
| Cálculos "a mano" | Errores numéricos | Script |
| Nunca se actualiza | Se queda obsoleta | Revisión trimestral |

## 7.15 Preguntas frecuentes

**¿Las Skills funcionan en el plan gratuito?**
El plan gratuito incluye las Skills prediseñadas (crear documentos, hojas de cálculo, presentaciones). Para subir Skills propias necesitas un plan de pago. 📅 A diciembre de 2026.

**¿Puedo vender Skills?**
Son archivos de texto y código que tú creas, así que puedes distribuirlas como producto o como bonus (como hace este libro). Cuida la calidad y la documentación.

**¿Una Skill puede usar conectores?**
Sí. Las instrucciones de una Skill pueden indicar que use los conectores disponibles (por ejemplo, "busca los datos en el CRM"). Es una de las combinaciones más potentes.

**¿Las Skills de otros son seguras?**
Revisa siempre su contenido antes de instalarlas, especialmente scripts e instrucciones que envíen información a sitios externos.

## 7.16 Resumen
- Una Skill = carpeta con `SKILL.md` + recursos opcionales.
- La descripción decide cuándo se usa: qué hace + cuándo.
- Concisa, enfocada, con ejemplos y scripts para lo determinista.
- La forma más rápida de crearlas: hacer la tarea con Claude y pedirle que la convierta en Skill.
