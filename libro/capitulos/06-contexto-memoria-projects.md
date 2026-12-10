# Capítulo 6. Contexto, memoria y Projects: que Claude te conozca

> **En este capítulo aprenderás:** cómo funcionan la memoria y las preferencias, cómo diseñar Projects que trabajan como especialistas, y cómo gestionar conversaciones largas sin perder calidad.

🎬 **Vídeo 6.1** — "Monta tu segundo cerebro con Projects en 15 minutos" · [QR]

---

## 6.1 Tres capas de contexto

| Capa | Alcance | Ejemplo |
|---|---|---|
| **Preferencias de perfil / instrucciones personales** | Todos tus chats | "Soy consultor de marketing en Madrid. Respóndeme en español de España, directo y sin relleno." |
| **Memoria** | Lo que Claude recuerda de chats anteriores (si la activas) | Que tu negocio es una tienda de cerámica, que prefieres tablas |
| **Project** | Chats dentro del proyecto | Manual de marca, catálogo, instrucciones específicas |

⚠️ **VERIFICAR** cómo funciona la memoria en el momento de publicar (activación, alcance por proyecto, cómo ver y editar lo que recuerda, disponibilidad por plan).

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
- Revisa la configuración de privacidad: si permites o no que tus conversaciones se usen para mejorar los modelos (en planes de consumo suele ser configurable; en planes empresariales, por defecto no se usan). ⚠️ **VERIFICAR** política vigente.
- Anonimiza: "Cliente A", "Empleado 1".

Más en el capítulo 17.

## 6.7 Resumen
- Configura tus preferencias hoy: 5 minutos, efecto en todos los chats.
- Usa la memoria con intención y revísala.
- Projects = especialistas: instrucciones + conocimiento limpio + ejemplos de oro.
- Chats largos: haz relevo con un resumen.
