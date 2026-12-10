# Capítulo 7. Skills: enseña a Claude a hacer tu trabajo como tú lo haces

> **En este capítulo aprenderás:** qué son las Skills, cómo funcionan por dentro, cómo crear las tuyas paso a paso, y las buenas prácticas para que Claude las use en el momento justo.

🎬 **Vídeo 7.1** — "Crea tu primera Skill en 10 minutos (sin programar)" · [QR]
🎬 **Vídeo 7.2** — "Skills avanzadas: scripts, plantillas y recursos" · [QR]

---

## 7.1 Qué es una Skill

Una **Skill** es una carpeta con instrucciones (y opcionalmente plantillas, scripts y recursos) que enseña a Claude a hacer una tarea concreta de una manera concreta. Piensa en ella como un **procedimiento de empresa** que Claude consulta cuando lo necesita.

Ejemplos:
- "Cómo redactamos las propuestas comerciales en mi agencia."
- "Cómo creo los informes mensuales de cliente con nuestra plantilla de Excel."
- "Cómo reviso un contrato de alquiler."
- "Cómo escribo un post de LinkedIn con mi estilo."

**Diferencia con un Project:** un Project es un *espacio de trabajo* con contexto fijo. Una Skill es una *capacidad* que Claude carga solo cuando la tarea la requiere, en cualquier conversación, y que también funciona en Claude Code y en la API. Puedes tener decenas de Skills sin saturar el contexto.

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
    └── calcular_precio.py   ← opcional: código que Claude ejecuta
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
Calcula el precio con `scripts/calcular_precio.py`. Nunca inventes precios.

## Tono
- Profesional y cercano, de usted.
- Centrado en el resultado para el cliente, no en nosotros.
- Ver ejemplos en `ejemplos/`.

## Checklist final
- [ ] El problema del cliente aparece en la primera frase.
- [ ] Hay 3 opciones de precio (básica, recomendada, premium).
- [ ] Fecha de validez de la oferta: 30 días.
```

⚠️ **VERIFICAR** en la documentación oficial los campos admitidos en la cabecera, límites de longitud y requisitos del nombre (minúsculas, guiones) en el momento de publicar.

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

- **En la app (claude.ai / escritorio):** en la configuración, sección de capacidades/Skills, puedes activar Skills oficiales (por ejemplo, las que crean documentos Word, Excel, PowerPoint y PDF) y subir las tuyas en ZIP. ⚠️ **VERIFICAR** ruta exacta del menú.
- **En Claude Code:** carpeta `.claude/skills/` del proyecto (compartida con el equipo vía repositorio) o `~/.claude/skills/` (personales). También mediante *plugins*.
- **En la API:** mediante el endpoint de Skills y la herramienta de ejecución de código.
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

Toma el prompt que más repites (del caso 4.1). Sigue el proceso de la sección 7.6. Instálala. Úsala durante una semana y anota qué ajustarías. Haz la versión 2.

✍️ **TU EXPERIENCIA** — *Qué Skill te ha ahorrado más tiempo y cuánto.*

## 7.10 Resumen
- Una Skill = carpeta con `SKILL.md` + recursos opcionales.
- La descripción decide cuándo se usa: qué hace + cuándo.
- Concisa, enfocada, con ejemplos y scripts para lo determinista.
- La forma más rápida de crearlas: hacer la tarea con Claude y pedirle que la convierta en Skill.
