# Capítulo 4. Los principios del buen prompt

> **En este capítulo aprenderás:** el método CLARO para escribir instrucciones que funcionan, los errores que arruinan la mayoría de prompts y cómo iterar hasta el resultado perfecto.

🎬 **Vídeo 4.1** — "El mismo prompt, mal y bien: antes y después en directo" · [QR]

---

## 4.1 La prueba del becario brillante

Antes de enviar un prompt, hazte esta pregunta:

> **Si le diera este mensaje a una persona muy inteligente que no sabe nada de mi empresa ni de mí, ¿podría hacer un trabajo excelente?**

Si la respuesta es no, a tu prompt le falta contexto. Esta prueba, por sí sola, mejora más resultados que cualquier "fórmula mágica".

## 4.2 El método CLARO

Cinco elementos. No siempre necesitas los cinco, pero cuantos más tengas, mejor.

| Letra | Elemento | Pregunta que responde |
|---|---|---|
| **C** | Contexto | ¿Quién soy, para quién es esto, cuál es la situación? |
| **L** | Logro | ¿Qué quiero conseguir exactamente? ¿Para qué se va a usar? |
| **A** | Aportaciones | ¿Qué material, datos o ejemplos tiene que usar? |
| **R** | Reglas | ¿Qué restricciones hay? Tono, extensión, lo que no quiero |
| **O** | Output | ¿Qué formato exacto quiero recibir? |

### Ejemplo

❌ **Prompt pobre:**
> Escríbeme un email para clientes sobre la subida de precios.

✅ **Prompt CLARO:**
> **Contexto:** Tengo una academia online de fotografía con 1.200 alumnos con suscripción mensual. Llevamos 3 años sin subir precios. Mi tono con la comunidad es cercano, de tú, con humor suave.
>
> **Logro:** Comunicar que el precio pasa de 15 € a 19 € al mes a partir del 1 de marzo, minimizando las bajas. Quiero que entiendan el porqué y sientan que siguen ganando.
>
> **Aportaciones:** Motivos: hemos añadido 40 cursos nuevos este año, mentorías mensuales en directo y la app móvil. Los alumnos actuales que paguen anual antes del 28 de febrero mantienen el precio antiguo un año más.
>
> **Reglas:** Máximo 200 palabras. Nada de "nos vemos obligados". No pedir perdón en exceso. Un único llamado a la acción: pasarse al plan anual.
>
> **Output:** Tres opciones de asunto + el cuerpo del email + una versión de 2 líneas para WhatsApp.

La diferencia de resultado no es del 10 %; es de otra liga.

💡 **Truco:** no necesitas escribir las etiquetas "Contexto:", "Logro:"… Puedes escribirlo como un párrafo natural. Lo importante es que la información esté.

## 4.3 Los diez principios

### 1. Sé explícito con lo que quieres
Los modelos modernos de Claude siguen las instrucciones con mucha precisión. Si quieres que "vaya más allá", dilo: "Incluye todas las funcionalidades relevantes que se te ocurran" o "Sé ambicioso con el diseño".

### 2. Explica el porqué
"No uses puntos suspensivos" funciona. "No uses puntos suspensivos porque este texto lo leerá un sintetizador de voz que no sabe pronunciarlos" funciona mejor: Claude generaliza la razón a otros casos (evitará también otros símbolos problemáticos).

### 3. Di lo que sí quieres, no solo lo que no
"No uses markdown" → mejor: "Escribe en párrafos de prosa fluida".

### 4. Dale ejemplos (y elígelos bien)
Los ejemplos son la instrucción más poderosa. Pero Claude los imita mucho: si das tres ejemplos que empiezan con una pregunta, todos los resultados empezarán con una pregunta. Da ejemplos variados y aclara qué rasgo quieres que copie.

### 5. Define la audiencia
"Explícalo para un niño de 10 años", "para un director financiero escéptico", "para un desarrollador senior que no conoce este framework". Cambia todo.

### 6. Asigna un rol cuando aporte
"Actúa como un editor de libros de no ficción con 20 años de experiencia que es muy exigente con el ritmo." Útil, sobre todo combinado con contexto. Un rol sin contexto aporta poco.

### 7. Pide el formato exacto
Tabla con columnas X, Y, Z. JSON con estos campos. Lista de 5 puntos de máximo 15 palabras. Un correo listo para copiar.

### 8. Divide lo complejo
Para trabajos grandes, mejor varios pasos: primero el esquema, luego validas, luego cada sección. Lo vemos en el capítulo 5.

### 9. Deja que pregunte
Añade: "Antes de empezar, hazme las preguntas que necesites para hacer esto excelente". Es uno de los trucos con más retorno del libro.

### 10. Itera como con una persona
El primer resultado es un borrador. Da feedback concreto: "El segundo párrafo es demasiado técnico; el cierre me encanta, mantenlo".

## 4.4 Los siete pecados del prompt

1. **La frase única.** "Hazme un plan de marketing." Sin contexto, recibes un plan de manual.
2. **Contradicciones.** "Breve pero detallado." Elige o define: "300 palabras, con detalle en la sección de precios".
3. **Suponer que recuerda.** En un chat nuevo, Claude no sabe nada de ayer (salvo memoria/Projects).
4. **Corregir a gritos.** MAYÚSCULAS, "IMPORTANTÍSIMO", "NUNCA JAMÁS". Con los modelos actuales suele provocar sobrerreacción. Explica con calma y con el porqué.
5. **Aceptar el primer borrador.** Itera.
6. **Pedirle datos que no tiene.** Cifras de tu empresa, precios actuales de un competidor. Dáselos o pídele que busque.
7. **Prompt kilométrico sin estructura.** Si es largo, organízalo con secciones o etiquetas (capítulo 5).

## 4.5 La técnica de la entrevista inversa

Cuando no sabes ni cómo plantear algo:

> Quiero [objetivo general]. No tengo claro cómo enfocarlo. Hazme una entrevista: pregúntame una cosa cada vez, máximo 8 preguntas, y cuando tengas suficiente información, propónme un plan.

Claude se convierte en consultor y te ayuda a pensar. Ideal para estrategia, proyectos personales y decisiones.

## 4.6 Iterar con método

El ciclo profesional:

1. **Prompt inicial CLARO.**
2. **Evalúa:** ¿qué está bien? ¿qué falla? Sé específico.
3. **Feedback concreto** o **edición del prompt original** (si el fallo es de planteamiento, edita y regenera en lugar de corregir).
4. **Cuando funcione, guárdalo:** en tu biblioteca de prompts, en las instrucciones de un Project o como Skill (capítulo 7).

💡 **Truco "hazlo prompt":** cuando por fin tengas un resultado perfecto tras varias iteraciones, pide: *"Escribe el prompt que, en un chat nuevo, me habría dado este resultado a la primera."* Ahorrarás horas en el futuro.

🧪 **Caso práctico 4.1 — Reescribe tus tres prompts más usados**

Busca en tu historial los tres prompts que más repites. Reescríbelos con CLARO. Pruébalos. Guárdalos en un documento "Mis prompts". Este documento será la semilla de tus Skills.

## 4.7 Resumen
- La prueba del becario brillante: ¿podría alguien sin contexto hacerlo bien?
- CLARO: Contexto, Logro, Aportaciones, Reglas, Output.
- Explica el porqué, da ejemplos variados, pide formato concreto.
- Deja que Claude te pregunte. Itera. Guarda lo que funciona.

🧰 **Recurso:** Plantilla CLARO imprimible y la biblioteca de prompts (Anexo A).
