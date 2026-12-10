# Capítulo 4. Los principios del buen prompt

> **En este capítulo aprenderás:** el método CLARO para escribir instrucciones que funcionan, los errores que arruinan la mayoría de prompts y cómo iterar hasta el resultado perfecto.

🎬 **Vídeo 4.1** — "El mismo prompt, mal y bien: antes y después en directo" · *en la zona de lectores*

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
> **Reglas:** Máximo 200 palabras. Nada de "nos vemos obligados". No pedir perdón en exceso. Una única llamada a la acción: pasarse al plan anual.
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
Añade: "Antes de empezar, hazme las preguntas que necesites para hacer esto excelente". Es un truco sencillo que mejora mucho los resultados.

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

> Quiero [objetivo general]. No tengo claro cómo enfocarlo. Hazme una entrevista: pregúntame una cosa cada vez, máximo 8 preguntas, y cuando tengas suficiente información, proponme un plan.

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

## 4.7 Taller: cinco prompts transformados

La mejor forma de interiorizar CLARO es ver transformaciones reales. En cada caso: el prompt original, qué le falta y la versión mejorada.

### Transformación 1 — Descripción de producto

❌ *"Descripción para mis velas aromáticas."*

**Qué falta:** público, canal, tono, longitud, qué las hace especiales.

✅
> Escribe la descripción de producto para la ficha de mi tienda online de la vela "Higuera de Agosto" (cera de soja, 200 g, 45 h de duración, notas de higo, hoja verde y madera). Mi cliente: mujeres de 30–50 años que compran como regalo o para darse un capricho, sensibles a lo artesanal y sostenible. Tono: evocador pero concreto, sin cursilería. Estructura: una frase que evoque una escena (máx. 20 palabras), un párrafo de sensaciones (40–60 palabras), y una lista de 4 datos prácticos. Evita las palabras "experiencia", "viaje sensorial" y "único".

### Transformación 2 — Preparar una reunión difícil

❌ *"¿Cómo le digo a mi jefe que quiero un aumento?"*

✅
> Llevo 3 años como diseñadora en una agencia de 25 personas. En este tiempo he liderado las cuentas de los dos clientes más grandes (35 % de la facturación) y formado a dos juniors. Mi salario está un 15 % por debajo de la media del mercado para mi puesto según dos portales de empleo. Mi jefe es analítico, valora los datos y odia los rodeos. Quiero un aumento del 12 %; mi mínimo aceptable es 8 % más formación pagada.
> Prepárame: 1) la estructura de la conversación (apertura, argumentos, petición, cierre); 2) las tres objeciones más probables y cómo responder; 3) qué hacer si dice "ahora no es buen momento". Antes de empezar, pregúntame lo que necesites.

### Transformación 3 — Analizar datos

❌ *"Analiza este Excel."*

✅
> El Excel adjunto tiene las ventas de 2026 de mis 3 tiendas por día y producto. Quiero decidir si cierro la tienda de Getafe. Usa la herramienta de análisis para: 1) comparar ingresos, margen y tendencia por tienda; 2) ver si hay productos que solo se venden en Getafe; 3) estimar cuánta venta se trasladaría a las otras tiendas (dime qué supuestos usas). Gráficos simples. Al final, tu recomendación con el nivel de confianza.

### Transformación 4 — Contenido educativo

❌ *"Explica la inflación."*

✅
> Explica qué es la inflación a mis alumnos de 4º de ESO (15–16 años) en una clase de 10 minutos. Usa un ejemplo con cosas que compran ellos (móviles, ropa, comida rápida). Incluye una actividad de 3 minutos en parejas y 3 preguntas para comprobar que lo han entendido. Evita fórmulas.

### Transformación 5 — Email en frío

❌ *"Escribe un email para conseguir clientes."*

✅
> Escribe un primer email en frío para directores de recursos humanos de empresas industriales de 100–500 empleados en Aragón. Ofrezco formación en prevención de riesgos con realidad virtual, que reduce un 30 % el tiempo de formación (dato de nuestros 12 clientes actuales). Objetivo del email: conseguir una llamada de 15 minutos, no vender. Máximo 110 palabras, sin adjuntos, sin "espero que estés bien". Un asunto que no parezca publicidad (3 opciones). Personalizable con [nombre] y [empresa].

**Patrón común:** en todos los casos el prompt mejorado tiene **datos concretos que solo tú conoces**. Eso es lo que Claude no puede inventar y lo que convierte un texto genérico en uno útil.

## 4.8 El nivel de detalle adecuado

¿Significa esto que todos los prompts deben ser largos? No. La regla:

| Situación | Longitud del prompt |
|---|---|
| Tarea trivial y estándar ("traduce esto al inglés") | Una línea |
| Tarea con preferencias tuyas | Un párrafo |
| Tarea importante, para publicar o decidir | CLARO completo |
| Tarea que repites | CLARO completo guardado como Skill o en un Project |

💡 Si ya tienes un Project con tu contexto, tus prompts dentro de él pueden ser cortos: el contexto ya está puesto.

## 4.9 Prompts para pensar, no solo para producir

Claude no es solo una máquina de producir textos. Algunos de los usos más valiosos son de pensamiento:

- **Aclarar lo que quieres:** "Te voy a contar un problema de forma desordenada. Devuélvemelo ordenado: cuál es el problema real, qué opciones tengo y qué información me falta."
- **Encontrar puntos ciegos:** "¿Qué preguntas debería estar haciéndome y no me estoy haciendo?"
- **Simplificar:** "Explícame esto en 3 frases. Ahora en 1."
- **Cambiar de marco:** "¿Cómo abordaría este problema alguien de una industria completamente distinta, por ejemplo la aviación o la hostelería?"
- **Comprobar comprensión:** "Te explico lo que he entendido de este contrato. Corrígeme."

## 4.10 Ejercicio guiado: de cero a prompt excelente en 10 minutos

Elige una tarea real. Sigue estos pasos con un cronómetro:

**Minuto 0–2.** Escribe el prompt como lo harías normalmente. Guárdalo.

**Minuto 2–5.** Rellena CLARO en papel:

- C: ¿quién soy, para quién es, situación?
- L: ¿qué es un resultado excelente? ¿cómo lo voy a usar?
- A: ¿qué material tengo? ¿tengo un ejemplo de algo parecido que me guste?
- R: ¿qué no quiero? ¿por qué?
- O: ¿qué formato exacto?

**Minuto 5–7.** Escribe el prompt nuevo. Añade al final: "Si te falta información importante, pregúntame antes".

**Minuto 7–10.** Ejecuta ambos prompts en chats separados. Compara.

Repite este ejercicio con tres tareas distintas y el método se volverá automático.

## 4.11 Preguntas frecuentes

**¿Escribo los prompts en español o en inglés?**
En español. Los modelos actuales rinden muy bien en español y el resultado sale directamente en el idioma que necesitas.

**¿Sirven las "plantillas mágicas" de internet?**
Algunas tienen buenas ideas, pero ninguna sustituye tu contexto. Una plantilla genérica produce resultados genéricos. Úsalas como lista de comprobación, no como fórmula.

**¿Qué hago si Claude no hace lo que le pido?**
1) Comprueba si la instrucción es ambigua o contradictoria. 2) Explica el porqué. 3) Da un ejemplo de lo que quieres. 4) Edita el prompt original en lugar de corregir encima. 5) Si sigue sin funcionar, divide la tarea en pasos.

**¿Debo decirle "por favor" y "gracias"?**
No cambia el resultado de forma apreciable, pero escribir como hablarías a un colaborador suele producir prompts más claros y completos.

## 4.12 Resumen
- La prueba del becario brillante: ¿podría alguien sin contexto hacerlo bien?
- CLARO: Contexto, Logro, Aportaciones, Reglas, Output.
- Explica el porqué, da ejemplos variados, pide formato concreto.
- Deja que Claude te pregunte. Itera. Guarda lo que funciona.

🧰 **Recurso:** Plantilla CLARO imprimible y la biblioteca de prompts (Anexo A).
