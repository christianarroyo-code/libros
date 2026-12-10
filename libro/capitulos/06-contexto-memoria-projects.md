# Capítulo 6. Contexto, memoria y Projects: que Claude te conozca

> **En este capítulo aprenderás:** cómo funcionan la memoria y las preferencias, cómo diseñar Projects que trabajan como especialistas, y cómo gestionar conversaciones largas sin perder calidad.

🎬 **Vídeo 6.1** — "Monta tu segundo cerebro con Projects en 15 minutos" · *en la zona de lectores*

---

## 6.1 Tres capas de contexto

| Capa | Alcance | Ejemplo |
|---|---|---|
| **Preferencias de perfil / instrucciones personales** | Todos tus chats | "Soy consultor de marketing en Madrid. Respóndeme en español de España, directo y sin relleno." |
| **Memoria** | Lo que Claude recuerda de chats anteriores (si la activas) | Que tu negocio es una tienda de cerámica, que prefieres tablas |
| **Project** | Chats dentro del proyecto | Manual de marca, catálogo, instrucciones específicas |

📅 La memoria está disponible también en el plan gratuito. Puedes activarla o desactivarla, y revisar y editar lo que recuerda desde la configuración. Los detalles (por ejemplo, si cada Project tiene memoria separada) cambian con las versiones: compruébalos en el centro de ayuda.

## 6.2 Preferencias de perfil: configúralas hoy

Es la acción de 5 minutos con más retorno de todo el libro. Plantilla:

```text
Sobre mí: [profesión, sector, ciudad/país]. [Qué hago y para quién].
Mis herramientas: [las que uso a diario].
Cómo quiero las respuestas:
- Español de [España/México/...].
- Directo: primero la respuesta, luego la explicación si hace falta.
- Si algo que digo es incorrecto o hay una opción mejor, dímelo.
- Para textos para publicar, evita clichés y frases típicas de IA.
- Cuando no estés seguro de un dato, dilo.
```

💡 **Truco:** revisa tus preferencias cada trimestre. Tu trabajo cambia; tus instrucciones también deben hacerlo.

## 6.3 La memoria

Con la memoria activada, Claude puede recordar información relevante de conversaciones pasadas y buscar en tu historial. Buenas prácticas:

- **Díselo explícitamente** cuando algo sea importante: "Recuerda que mi cliente principal es…".
- **Revisa periódicamente** lo que recuerda y corrige lo desactualizado.
- **Separa contextos:** para temas sensibles o que no quieres mezclar, usa Projects separados o el modo de chat incógnito.

## 6.4 Projects que funcionan como especialistas

Un Project bien montado es como tener un empleado especializado. Anatomía:

### 1. Instrucciones (el "quién eres y cómo trabajas")
Usa la estructura del capítulo 5.6.

### 2. Conocimiento (el "qué sabes")
Sube documentos que:

- Son **estables** (no cambian cada día).
- **Usarías como referencia** al hacer el trabajo.
- Están **limpios**: mejor un documento de 5 páginas bien escrito que 50 páginas de notas caóticas.

💡 **Truco del documento maestro:** en lugar de subir 30 archivos sueltos, pide a Claude que te ayude a destilarlos en un "documento maestro" de tu negocio. Es más eficiente y Claude lo usa mejor.

### 3. Ejemplos de oro
Incluye un documento "Ejemplos de referencia" con tus mejores trabajos y por qué son buenos.

### Projects recomendados para empezar

| Project | Instrucciones clave | Conocimiento |
|---|---|---|
| Voz de marca | Tono, público, palabras prohibidas | Manual de marca, 10 mejores posts, FAQ |
| Atención al cliente | Política de respuestas, escalado | Catálogo, políticas de envío y devolución, respuestas tipo |
| Mi negocio (estratégico) | Rol de consultor crítico | Plan de negocio, cifras, competidores |
| Aprendizaje de [tema] | Modo tutor socrático | Temario, apuntes |
| Cliente X | Contexto del cliente | Brief, actas, entregables |

🧪 **Caso práctico 6.1 — Tu Project de marca**

1. Crea un Project "Voz de [tu marca]".
2. Pide a Claude en un chat normal: "Hazme una entrevista de 15 preguntas para construir mi manual de voz de marca". Respóndela.
3. Pide que genere el manual a partir de tus respuestas. Revísalo.
4. Súbelo al Project junto a 5–10 piezas tuyas que te encanten.
5. Pega como instrucciones: "Escribe siempre con la voz definida en el manual. Antes de entregar, comprueba que el texto pasa la checklist del manual."
6. Prueba: pide tres piezas distintas. Ajusta el manual según lo que falle.

## 6.5 Gestionar conversaciones largas

Síntomas de un chat "saturado": Claude olvida instrucciones del principio, repite cosas, mezcla versiones.

**Solución: el relevo.**
> Resume esta conversación para continuarla en un chat nuevo: objetivo, decisiones tomadas, estado actual, próximos pasos y cualquier preferencia que te haya indicado. Formato listo para pegar.

Abre chat nuevo, pega el resumen, sigue. Resultado: Claude "fresco" con todo lo importante.

💡 **Truco:** una conversación = un tema. Si cambias de tema, cambia de chat.

## 6.6 Privacidad del contexto

- No subas datos personales de terceros, contraseñas o información confidencial si tu plan o la política de tu empresa no lo permite.
- Revisa la configuración de privacidad. 📅 En los planes individuales (gratuito, Pro, Max, Ultra) eliges si tus conversaciones se usan para mejorar los modelos; si lo permites, se conservan más tiempo (hasta 5 años), y si no, unos 30 días. En los planes Team, Enterprise y la API no se usan para entrenar por defecto.
- **Con un plan individual, no metas datos personales de clientes o empleados.** En esos planes no hay un contrato de encargo de tratamiento con tu empresa; para trabajar con datos de terceros usa un plan de equipo o empresa (capítulo 18).
- Seudonimiza: "Cliente A", "Empleado 1". Ojo: cambiar el nombre **no es anonimizar**; si con el resto de datos se puede identificar a la persona, sigue siendo un dato personal. Quita también lo que la delata (cargo único, dirección, fechas exactas).

Más en el capítulo 18.

## 6.7 Anatomía de un Project excelente: ejemplo completo

**Project: "Clínica Fisio Norte — Comunicación"**

**Instrucciones:**
```markdown
# Rol
Eres el responsable de comunicación de Clínica Fisio Norte, una clínica
de fisioterapia en Bilbao con 6 profesionales. Escribes posts, emails,
respuestas a reseñas y textos para la web.

# Público
- Principal: adultos de 35–65 años con dolor de espalda o cuello por
  trabajo de oficina.
- Secundario: deportistas aficionados (running, pádel).

# Voz
- Cercana y profesional. Tuteo en redes, usted en emails a pacientes
  mayores de 65 (si no sabes la edad, tuteo).
- Explicamos sin asustar ni prometer curas.
- NUNCA damos diagnósticos ni consejos médicos personalizados por
  escrito: invitamos a valoración presencial. Motivo: responsabilidad
  profesional y normativa sanitaria.

# Documentos del proyecto
- Manual_de_voz.pdf: tono, palabras que usamos y evitamos.
- Servicios_y_precios.pdf: única fuente válida de precios.
- Mejores_posts.md: 10 posts con buenos resultados y por qué.
- FAQ_pacientes.md: respuestas aprobadas a dudas frecuentes.

# Forma de trabajar
- Si te pido algo que implique precios, usa solo Servicios_y_precios.
- Para respuestas a reseñas negativas: agradece, no discutas, invita a
  hablar por privado, máximo 80 palabras.
- Antes de entregar, revisa: ¿promete algo que no podemos garantizar?
```

**Conocimiento:** los cuatro documentos citados, limpios y actualizados.

**Resultado:** cualquier persona del equipo puede pedir "respuesta a esta reseña" o "post sobre la importancia de las pausas activas" con una frase, y el resultado sale con la voz de la clínica, sin errores de precios y sin riesgos legales.

Observa tres cosas: las instrucciones **explican el porqué** de la regla más importante, **dicen qué documento usar para qué**, e incluyen una **comprobación final**.

## 6.8 Cómo preparar el conocimiento de un Project

El error más común es subir todo lo que tienes. Proceso recomendado:

1. **Inventario:** lista los documentos que podrían servir.
2. **Filtra:** ¿lo consultaría una persona nueva para hacer este trabajo? Si no, fuera.
3. **Limpia:** elimina versiones antiguas, borradores, duplicados. Si dos documentos se contradicen, Claude no sabrá cuál vale.
4. **Destila:** convierte notas dispersas en documentos claros con títulos. Claude puede ayudarte: *"Estos 12 documentos hablan de nuestra política de devoluciones con versiones distintas. Unifícalos en un documento coherente, señalando las contradicciones para que yo decida."*
5. **Nombra bien:** `Precios_2027_vigente.pdf` es mejor que `doc_final_v3_bueno.pdf`.
6. **Fecha de revisión:** anota cuándo revisar cada documento.

💡 **Formato:** el texto limpio (Markdown, Word, PDF con texto) funciona mejor que PDF escaneados o presentaciones con poco texto. Si tienes un PDF escaneado, pide primero a Claude que lo transcriba y sube la transcripción revisada.

## 6.9 Instrucciones personales: ejemplos por perfil

**Abogada laboralista:**
```text
Soy abogada laboralista en Valencia, trabajo con pymes. Cuando hable de
normativa, cita el artículo concreto y advierte si puede haber cambiado
después de tu fecha de corte. Distingue siempre entre lo que dice la ley
y la interpretación. Respuestas estructuradas, sin introducciones.
```

**Profesor de primaria:**
```text
Soy maestro de 5º de primaria en Sevilla. Cuando prepares material para
alumnos, usa vocabulario adecuado a 10–11 años y ejemplos de su entorno.
Para mí, respuestas breves y prácticas. Sigo la normativa educativa
andaluza; si no la conoces bien, dilo.
```

**Desarrollador:**
```text
Desarrollador backend (Python, PostgreSQL). Respuestas técnicas, sin
explicar conceptos básicos. Código con tipos y manejo de errores. Si
hay varias opciones, compáralas en una tabla con pros y contras.
```

**Emprendedora:**
```text
Tengo una marca de cosmética natural (venta online, 3 personas). Soy
de España. Me interesan las soluciones baratas y rápidas de implantar.
Cuando me propongas algo, indica coste aproximado y tiempo. Sé crítica
con mis ideas.
```

## 6.10 Memoria: qué guardar y qué no

| Sí conviene que recuerde | Mejor no |
|---|---|
| Tu profesión, sector, clientes tipo | Datos sensibles de salud, finanzas personales detalladas |
| Tus preferencias de formato y tono | Información confidencial de clientes |
| Proyectos en curso y sus objetivos | Contraseñas, números de cuenta |
| Herramientas que usas | Opiniones sobre personas concretas |

💡 **Truco de revisión:** pregunta de vez en cuando *"¿Qué recuerdas sobre mí?"* y corrige lo que esté desactualizado o no quieras que recuerde.

## 6.11 Plantilla de relevo de conversación

Guarda este prompt; lo usarás cientos de veces:

```text
Vamos a continuar este trabajo en una conversación nueva. Escribe un
documento de relevo con:
1. Objetivo del trabajo
2. Contexto esencial (quién, para qué, restricciones)
3. Decisiones tomadas y por qué
4. Estado actual (qué está hecho, con el texto final si es corto)
5. Pendiente, en orden
6. Preferencias que te he indicado durante la conversación
7. Errores a evitar que hemos detectado
Formato listo para pegar como primer mensaje del nuevo chat.
```

## 6.12 Preguntas frecuentes

**¿Cuántos documentos puedo subir a un Project?**
Hay un límite de capacidad que depende del plan; cuando el conocimiento es muy grande, Claude puede buscar dentro de él en lugar de leerlo entero. 📅 Los límites exactos cambian; si te avisa de que te pasas, resume o divide los documentos. En la práctica, la calidad importa más que la cantidad.

**¿Project o Skill?**
Project para un *ámbito* (cliente, marca, área). Skill para un *procedimiento* que usarás en muchos ámbitos. Se combinan: dentro del Project del cliente usas la Skill de informe mensual.

**¿Puedo tener el mismo documento en varios Projects?**
Sí, pero si cambia tendrás que actualizarlo en todos. Para documentos que cambian a menudo, considera conectarlos desde Drive u otro conector en lugar de subirlos.

## 6.13 Resumen
- Configura tus preferencias hoy: 5 minutos, efecto en todos los chats.
- Usa la memoria con intención y revísala.
- Projects = especialistas: instrucciones + conocimiento limpio + ejemplos de oro.
- Chats largos: haz relevo con un resumen.
