# Capítulo 21. Crear y vender productos digitales con Claude

> **En este capítulo aprenderás:** a usar Claude para crear productos digitales (cursos, ebooks, plantillas, herramientas, Skills, servicios con IA), lanzarlos y venderlos, con un proceso completo de idea a primera venta y los límites éticos y legales que debes respetar.

🎬 **Vídeo 21.1** — "De idea a producto digital en un fin de semana" · *en la zona de lectores*

---

## 21.1 La oportunidad (y la trampa)

Claude reduce drásticamente el coste de **producir**. Un curso, un libro, una plantilla o una pequeña aplicación que antes llevaba meses hoy puede tener un primer borrador en días.

La trampa: **si producir es fácil para ti, también lo es para todos**. El mercado se está llenando de productos genéricos generados en una tarde. Lo que se vende y se recomienda es lo que tiene:

- **Experiencia real** del autor (resultados, casos, errores).
- **Especificidad** (un público concreto con un problema concreto).
- **Calidad verificada** (información correcta, probada).
- **Confianza** (una persona o marca reconocible detrás).

Claude acelera la producción; tú aportas estos cuatro elementos.

## 21.2 Tipos de productos que puedes crear

| Producto | Qué aporta Claude | Qué aportas tú | Dificultad |
|---|---|---|---|
| Plantillas (Notion, hojas de cálculo, documentos) | Estructura, fórmulas, instrucciones | Saber qué necesita tu público | Baja |
| Guías y ebooks | Estructura, borradores, edición | Experiencia, casos, verificación | Media |
| Libros completos | Todo lo anterior a mayor escala | Voz, profundidad, responsabilidad | Alta |
| Cursos online | Temario, guiones, materiales, ejercicios | Conocimiento, grabación, comunidad | Alta |
| Packs de prompts y Skills | Redacción y pruebas | Casos de uso reales, curación | Baja-media |
| Mini-herramientas (calculadoras, generadores) | Construcción (Artifacts, Claude Code) | Idea, validación, mantenimiento | Media |
| Aplicaciones con IA dentro | Desarrollo con Claude Code y la API | Producto, soporte, costes | Alta |
| Servicios "hechos con IA" | Productividad del servicio | Criterio y relación con el cliente | Media |

## 21.3 Proceso completo: de idea a primera venta

### Paso 1 — Encontrar el problema
```text
Mi experiencia: [qué sé hacer bien, años, resultados].
Mi audiencia actual: [seguidores, clientes, contactos].
Ayúdame a encontrar ideas de producto digital:
1. Pregúntame qué me preguntan más a menudo y qué problemas veo
   repetirse en mis clientes.
2. Con mis respuestas, propón 10 ideas de producto: problema, público
   concreto, formato, precio orientativo.
3. Evalúalas por: tamaño del problema, disposición a pagar, mi ventaja
   para crearlo, y facilidad de producción.
```

💡 Las mejores ideas suelen salir de las **preguntas que respondes gratis una y otra vez**.

### Paso 2 — Validar antes de producir
- Publica sobre el problema y mira la respuesta.
- Habla con 5–10 personas del público objetivo (Claude te prepara el guion).
- Crea una página de preventa o lista de espera con el precio visible (Claude escribe el copy; un Artifact o Claude Code construye la página).
- **Criterio:** si nadie se apunta o paga por adelantado, ajusta la idea antes de invertir semanas.

### Paso 3 — Diseñar el producto
```text
Producto: [x] para [público] que quiere [transformación].
Diseña la estructura completa: módulos/capítulos/componentes, qué
resultado obtiene el cliente en cada uno, qué incluye (textos, vídeos,
plantillas, herramientas), y el "mínimo producto vendible" que podría
lanzar en 2 semanas.
```

### Paso 4 — Producir con Claude (y contigo)
- **Texto:** cadenas de prompts por capítulo o lección (capítulo 5), con tus experiencias en cada uno.
- **Plantillas:** pide la estructura y las fórmulas; prueba con datos reales.
- **Herramientas:** Artifacts para prototipos; Claude Code para versiones publicables.
- **Vídeos:** guiones con la Skill guion-video.
- **Revisión:** editor exigente + verificación de datos + prueba con 3–5 usuarios reales.

### Paso 5 — Empaquetar
- Nombre y promesa (Claude propone; tú eliges y validas que no infrinja marcas).
- Formatos: PDF y EPUB (Claude Code con Pandoc, como este libro), ZIP con recursos, área de miembros.
- Página de producto (capítulo 12.8).
- Instrucciones de uso y de acceso claras.

### Paso 6 — Lanzar
```text
Plan de lanzamiento de 3 semanas para [producto] a una audiencia de
[n] suscriptores y [n] seguidores en [redes]. Incluye: contenido de
calentamiento (semana 1), apertura con precio de lanzamiento (semana 2),
cierre con fecha real (semana 3). Emails, posts y un directo.
Calendario día a día.
```

### Paso 7 — Mejorar
Recoge preguntas y feedback de los compradores. Cada pregunta frecuente es una mejora del producto o una idea para el siguiente.

## 21.4 Caso: un pack de Skills para un nicho

**Idea:** "Kit de IA para asesorías": 10 Skills para tareas repetitivas de asesorías (revisar documentación de clientes, calendario fiscal, emails de recordatorio, explicación de impuestos a clientes…).

**Producción:**

1. Entrevistas con 3 asesores (guion con Claude).
2. Por cada tarea: hacerla con Claude con casos reales anonimizados, convertir en Skill (capítulo 7.6), probar.
3. Documentación: guía de instalación, vídeo de 10 minutos, ejemplos.
4. Revisión por un asesor experto (fundamental: responsabilidad profesional).

**Venta:** página con demostraciones en vídeo, precio único o suscripción con actualizaciones. Upsell: sesión de implantación personalizada.

**Por qué funciona:** nicho concreto, ahorro de tiempo medible, experiencia del autor en el sector y actualizaciones.

## 21.5 Caso: una herramienta con IA dentro

**Idea:** generador de descripciones de anuncios para inmobiliarias pequeñas.

**Construcción con Claude Code:**

1. Especificación (caso 14.9): formulario con características del inmueble → 3 versiones de anuncio.
2. Backend mínimo que llama a la API de Claude con un prompt de sistema cuidado (capítulo 11).
3. Cuentas de usuario y pagos mediante un servicio externo.
4. Límite de uso por cliente para controlar el coste de la API.
5. Conjunto de pruebas con 30 inmuebles variados.

**Números que debes calcular antes:** coste por generación (tokens × precio), precio de suscripción, margen con usuarios intensivos, coste de soporte.

⚠️ Una aplicación con clientes implica responsabilidades: protección de datos, condiciones de uso, seguridad, soporte. Empieza pequeño.

## 21.6 Escribir un libro con Claude: lecciones de este libro

Este libro es, en sí mismo, un caso práctico. Proceso seguido:

1. **Concepto y público** definidos antes de escribir.
2. **Índice detallado** iterado.
3. **Manuscrito base** capítulo a capítulo con estructura común (introducción, contenido, casos, preguntas frecuentes y, en la mayoría, resumen y checklist).
4. **Ampliación** con ejemplos, casos y preguntas frecuentes.
5. **Revisión del autor**: experiencia propia, verificación de datos con fecha (📅), lectores de prueba y voz personal.
6. **Maquetación automatizada** desde Markdown (Claude Code + Pandoc).
7. **Multimedia**: vídeos y audiolibro adaptado.
8. **Actualizaciones** periódicas por ser un tema que cambia rápido.

El paso 5 es el que convierte un texto correcto en un libro que merece la pena comprar.

## 21.7 Ética y legalidad al vender productos hechos con IA

- **Honestidad sobre el contenido:** no prometas resultados que no puedes demostrar ("gana 10.000 € al mes con IA").
- **Testimonios reales**, nunca generados.
- **Transparencia** sobre el uso de IA cuando el contexto o la plataforma lo exijan (algunas tiendas de libros y audiolibros piden declararlo, y el Reglamento Europeo de IA exige indicar las voces sintéticas realistas). Lee las condiciones de cada plataforma antes de subir el producto.
- **Marcas:** no uses nombres ni logotipos de terceros de forma que parezca oficial (este libro incluye un aviso de independencia).
- **Derechos:** no incluyas textos, imágenes o código de terceros sin licencia.
- **Fiscalidad** de la venta de productos digitales (IVA según el país del comprador en la UE): consúltalo con tu asesor.
- **Protección de datos** de compradores y suscriptores.

## 21.8 Precios y modelos de venta

| Modelo | Ventajas | Cuándo usarlo |
|---|---|---|
| Pago único | Simple, atractivo para el comprador | Libros, plantillas, packs |
| Escalera de packs (básico/completo/pro) | Aumenta el ticket medio | Productos con extras (vídeos, comunidad) |
| Suscripción | Ingresos recurrentes; justifica actualizaciones | Contenido que cambia rápido (IA), herramientas |
| Preventa | Valida y financia la producción | Antes de producir |
| Licencias para equipos | Ticket alto | Empresas que quieren formar a varias personas |

💡 En temas que cambian rápido, como la IA, **"actualizaciones incluidas durante 12 meses"** es un argumento de venta potente y honesto, siempre que lo cumplas.

## 21.9 Caso: la página de venta de un libro práctico

Ejemplo de estructura para vender un libro como este en tu web. Pide a Claude el copy sección por sección con tu manual de voz.

1. **Titular con el resultado concreto**, sin exagerar ("Aprende a usar Claude con método en tu trabajo diario").
2. **Subtítulo** con el formato y lo que incluye (libro + vídeos + audiolibro + kit).
3. **El problema** en las palabras del lector (sácalas de comentarios y preguntas reales, caso 12.1).
4. **Qué suele fallar** al empezar: probar sin método, contenido genérico, información que caduca.
5. **La solución:** el método, las cinco partes, los casos prácticos.
6. **Qué incluye cada pack** (tabla comparativa con el pack recomendado destacado).
7. **Muestra:** índice completo y capítulo 1 gratuito a cambio del email.
8. **Sobre el autor:** tu experiencia real y solo resultados que puedas demostrar.
9. **Testimonios reales** de lectores de la preventa o del capítulo gratuito (nunca inventados).
10. **Condiciones claras:** política de devoluciones y de actualizaciones. Ojo: en contenido digital el derecho de desistimiento de 14 días solo se pierde si el comprador lo acepta expresamente antes de la descarga (consúltalo con tu asesor).
11. **Preguntas frecuentes:** "¿Sirve si no sé nada de tecnología?", "¿Y si cambia Claude?", "¿En qué formato llega?", "¿Factura?".
12. **Llamada a la acción** clara, sin cuentas atrás falsas ni escasez inventada.

**Secuencia de lanzamiento sugerida:**

- Semanas −4 a −2: contenido gratuito sobre el tema, capítulo 1 como lead magnet, lista de espera.
- Semana −1: emails con historias y casos del libro, anuncio de la fecha y del precio de lanzamiento.
- Semana 0: apertura con precio de lanzamiento y, si quieres, un extra real (por ejemplo, una sesión en directo).
- Semana +1: testimonios de los primeros lectores, cierre del precio de lanzamiento con fecha real.
- Continuo: contenido derivado del libro (posts, vídeos cortos de los casos prácticos) y actualizaciones como motivo para volver a comunicar.

## 21.10 Caso: servicio "hecho con IA" para pymes

Otra opción es vender servicios en lugar de productos: implantar Claude en empresas pequeñas (capítulo 20). Un paquete típico:

1. **Diagnóstico** (2 horas): auditoría de tareas con el equipo.
2. **Configuración:** Projects, 3–5 Skills a medida, conectores.
3. **Formación:** dos sesiones prácticas con su trabajo real.
4. **Seguimiento** de 30 días.
5. **Mantenimiento opcional** mensual: nuevas Skills, revisión, soporte.

Claude te ayuda a estandarizar el servicio (plantillas de diagnóstico, Skills base reutilizables, materiales de formación), lo que te permite ofrecerlo a precio competitivo con buen margen.

## 21.11 Checklist del producto digital

- [ ] Problema concreto de un público concreto
- [ ] Validado con personas reales antes de producir
- [ ] Experiencia propia visible en el producto
- [ ] Datos verificados y probado con usuarios
- [ ] Página de venta honesta, sin promesas exageradas
- [ ] Aspectos legales revisados (marcas, derechos, fiscalidad, datos)
- [ ] Plan de lanzamiento y de actualización
- [ ] Sistema para recoger feedback

## 21.12 Resumen
- Producir es fácil; diferenciarse requiere experiencia, especificidad, calidad y confianza.
- Valida antes de producir; lanza un mínimo vendible y mejora.
- Claude acelera cada paso: idea, diseño, producción, empaquetado y lanzamiento.
- Honestidad y legalidad no son opcionales.
