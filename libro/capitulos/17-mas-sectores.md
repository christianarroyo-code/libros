# Capítulo 17. Más sectores: salud, legal, inmobiliario, hostelería, comercio y oficios

> **En este capítulo:** casos prácticos para profesiones y sectores concretos, con sus precauciones específicas. Lee el de tu sector y, después, ojea los demás: muchas ideas se trasladan.

🎬 **Vídeo 17.1** — "Claude en tu sector: 10 casos en 15 minutos" · *en la zona de lectores*

---

## 17.1 Salud y bienestar (clínicas, fisioterapia, psicología, nutrición)

⚠️ **Límite del sector:** Claude ayuda con la parte administrativa, comunicativa y formativa. **No diagnostica ni prescribe**, y los datos de pacientes son datos especialmente protegidos: no los introduzcas sin un plan y un acuerdo de tratamiento de datos adecuados, y anonimiza siempre que sea posible.

### Caso 17.1.1 — Materiales de educación para pacientes
```text
Crea una hoja informativa de una página para pacientes con
[lumbalgia mecánica] tras la primera sesión: qué es en lenguaje
sencillo, qué hacer y qué evitar en casa, 4 ejercicios con
descripción paso a paso (yo los revisaré), señales de alarma para
acudir a urgencias. Nivel de lectura: cualquier adulto. Tono tranquilizador.
```
El profesional revisa cada línea antes de entregarlo.

### Caso 17.1.2 — Comunicación de la clínica
Posts, newsletters, respuestas a reseñas (sin revelar nunca datos del paciente, ni siquiera confirmar que lo es), textos de la web. Usa el Project de ejemplo del capítulo 6.7.

### Caso 17.1.3 — Formación continua
*"Resume este artículo científico sobre [tratamiento]: diseño del estudio, muestra, resultados, limitaciones y aplicabilidad a mi consulta."* Verifica siempre en la fuente original.

### Caso 17.1.4 — Gestión
Protocolos internos, guiones de recepción para llamadas, procedimientos de citas y cancelaciones, plantillas de consentimiento para revisar con el asesor legal.

## 17.2 Legal y asesorías

⚠️ **Precauciones:** secreto profesional y confidencialidad; usa planes con garantías de privacidad adecuadas. La normativa cambia y el modelo tiene fecha de corte: **verifica cada artículo, plazo y sentencia** en fuentes oficiales. Nunca cites jurisprudencia sin comprobar que existe y dice lo que se afirma.

### Caso 17.2.1 — Primera lectura de documentación
```text
<documentacion>[escrituras, contratos, correos del cliente — anonimizados]</documentacion>
Cronología de hechos relevantes con referencia al documento y página.
Partes, obligaciones e importes. Contradicciones entre documentos.
Información que falta y debería pedir al cliente.
```

### Caso 17.2.2 — Borradores de escritos
Claude redacta estructura y argumentación a partir de tus instrucciones y hechos; el letrado revisa, ajusta y firma. Úsalo como un pasante muy rápido, no como un socio.

### Caso 17.2.3 — Explicar al cliente
*"Explica a mi cliente, sin tecnicismos, en qué consiste el procedimiento de [x], plazos aproximados, costes posibles y escenarios. Una página."* Reduce llamadas y mejora la confianza.

### Caso 17.2.4 — Asesorías fiscales y laborales
Calendarios de obligaciones por tipo de cliente, emails recordatorio personalizados, guías para clientes ("qué facturas guardar y cómo"), Skills para revisar documentación recibida (falta tal justificante, este gasto no parece deducible, revisar).

## 17.3 Inmobiliario

### Caso 17.3.1 — Anuncios que venden
```text
Anuncio para [piso, 85 m², 3 hab., reformado, 4º con ascensor, mucha luz,
barrio X, cerca de metro y colegios]. Público probable: familias jóvenes.
Versiones: portal inmobiliario (título de 60 caracteres + 150 palabras),
Instagram (gancho + 5 puntos) y ficha impresa. Sin exageraciones que
el comprador desmienta al visitar.
```

### Caso 17.3.2 — Fotos como fuente
Sube las fotos del inmueble: *"Describe los puntos fuertes que se ven en las fotos, sugiere el orden de las fotos para el anuncio y qué foto falta."*

### Caso 17.3.3 — Preparar visitas y negociaciones
Argumentario por perfil de comprador, respuestas a objeciones ("el precio está alto", "hay que cambiar la cocina"), simulación de negociación (caso 13.5).

### Caso 17.3.4 — Análisis de zona
Con búsqueda web: servicios, transporte, colegios, evolución de precios con fuentes. ⚠️ Verifica datos de precios en fuentes oficiales o portales reconocidos.

## 17.4 Hostelería y restauración

### Caso 17.4.1 — Carta y escandallos
- Descripciones de platos que abren el apetito sin cursilería.
- Traducción de la carta a varios idiomas adaptada culturalmente.
- **Escandallos con la herramienta de análisis:** coste por ración, margen, precio recomendado. *"Con este Excel de ingredientes y precios de proveedor, calcula el coste por ración de cada plato y propón precio de carta para un margen del 70 %."*
- Ingeniería de menú: qué platos son "estrella", "caballo de batalla", "enigma" o "perro" según popularidad y margen.

### Caso 17.4.2 — Reseñas
La Skill respuesta-resenas del capítulo 7.10, adaptada a tu restaurante.

### Caso 17.4.3 — Personal
Manual de bienvenida para nuevos camareros, protocolos de servicio, cuadrantes de turnos (con la herramienta de análisis y las restricciones de cada persona), formación sobre alérgenos.

⚠️ La información sobre alérgenos debe revisarla una persona responsable con la ficha técnica de cada proveedor. Un error aquí es un riesgo para la salud.

### Caso 17.4.4 — Eventos y grupos
Propuestas de menú para eventos con precio por persona, emails de confirmación y condiciones de reserva.

## 17.5 Comercio local y e-commerce

### Caso 17.5.1 — Fichas de producto a escala
Con la API o Claude Code: *"Para los 300 productos de este CSV, genera título SEO, descripción corta, descripción larga y 5 palabras clave, siguiendo esta plantilla y mi manual de voz. Marca los productos con datos insuficientes."* Revisa una muestra antes de publicar todo.

**Sin programar (ruta para cualquier tienda):**

1. Exporta el catálogo de tu tienda (Shopify, WooCommerce, PrestaShop) a CSV con nombre, categoría, atributos y precio.
2. Crea un Project "Fichas de producto" con tu manual de voz, una plantilla de ficha y 3 fichas buenas de ejemplo.
3. Sube el CSV en una conversación del Project. Claude usará la herramienta de análisis para leerlo.
4. Pide las fichas **por lotes de 20–30 productos**, devueltas en una tabla con las mismas columnas que tu tienda espera importar.
5. Revisa el primer lote a fondo y corrige la plantilla. Después revisa una muestra de cada lote, sobre todo medidas, materiales y precios.
6. Descarga la tabla en CSV y súbela con la importación masiva de tu tienda (prueba antes con 5 productos).

⚠️ Claude no puede comprobar lo que no está en tus datos: si el CSV no dice que una camiseta es de algodón orgánico, que no lo invente. Añade a la plantilla: *"Si falta un dato, escribe [FALTA] en lugar de suponerlo."*

### Caso 17.5.1 bis — Ejemplo completo: una tienda online de cerámica

*Caso ficticio e ilustrativo.* Una tienda con 140 piezas artesanas y fichas de una línea quiere mejorar su posicionamiento y sus conversiones.

- **Semana 1:** manual de voz (cálido, artesanal, sin superlativos) y plantilla de ficha: título con tipo de pieza + técnica + color, 2 párrafos (uso y cuidado), lista de medidas y 5 palabras clave.
- **Semana 2:** fichas en 5 lotes de 28 piezas. Se detectan 19 piezas sin medidas: se marcan [FALTA] y se completan en el taller.
- **Semana 3:** importación, revisión de 20 fichas en la web y preguntas frecuentes de envío y roturas creadas a partir de los correos reales de clientes (sin datos personales).
- **Después:** cada pieza nueva se fotografía, se describe con la misma plantilla y se publica en el mismo día.

Mide antes y después: tiempo por ficha, visitas orgánicas a fichas y tasa de conversión de producto. Si no mejoran en 8–12 semanas, revisa títulos y fotos antes de culpar a la IA.

### Caso 17.5.2 — Atención al cliente
Project con políticas (envíos, devoluciones, garantías), catálogo y respuestas tipo. Clasificación de consultas y borradores (capítulo 10).

### Caso 17.5.3 — Escaparate y punto de venta
*"Ideas de escaparate para [temporada] en una tienda de [x] con presupuesto de 100 €. Incluye lista de materiales."* Foto del escaparate actual: *"¿Qué mejorarías?"*

### Caso 17.5.4 — Análisis de ventas
Qué productos rotan, cuáles inmovilizan stock, estacionalidad, propuesta de pedido a proveedores (caso 12.10 aplicado a ventas).

## 17.6 Oficios y servicios técnicos (reformas, fontanería, electricidad, talleres)

### Caso 17.6.1 — Presupuestos profesionales
Dicta en la obra lo que hay que hacer: *"Baño de 5 m², quitar bañera y poner plato de ducha de 120, alicatado hasta el techo, cambiar lavabo y grifería, punto de luz nuevo."* Claude lo convierte en un presupuesto con partidas claras, usando tu tarifa (en un Project o en una Skill con script de cálculo). Revisas y envías.

### Caso 17.6.2 — Comunicación con clientes
Mensajes de confirmación, avisos de retrasos explicados con tacto, instrucciones de uso y mantenimiento tras el trabajo.

### Caso 17.6.3 — Diagnóstico de apoyo
Foto de una avería o un código de error: *"¿Qué puede significar este código en una caldera [marca/modelo]? Posibles causas ordenadas por probabilidad."* Útil como segunda opinión; verifica en la documentación del fabricante.

⚠️ Para instalaciones de gas, electricidad o estructuras, la normativa y la seguridad mandan: Claude no sustituye la formación ni la habilitación profesional.

### Caso 17.6.4 — Administración
Procesado de facturas de proveedores (sección 9.14), seguimiento de cobros, recordatorios de revisiones periódicas a clientes.

## 17.7 Recursos humanos y selección

Usos seguros y útiles:

- Ofertas de empleo inclusivas (caso 13.11).
- Guías de entrevista por competencias.
- Planes de formación y de acogida (*onboarding*).
- Encuestas de clima y análisis de respuestas abiertas, sin datos que identifiquen a nadie.
- Comunicación interna: anuncios de cambios, políticas explicadas en lenguaje claro.

⚠️ **Lo que no debes hacer con IA en recursos humanos**, o solo con asesoramiento legal:

- **Cribar, puntuar u ordenar candidatos o empleados.** La normativa europea lo considera de **alto riesgo** (obligaciones aplicables desde diciembre de 2027; tabla en el capítulo 18). Si usas un modelo general como Claude para filtrar currículums, tu empresa puede pasar a ser considerada **proveedora** de un sistema de alto riesgo, con todas sus obligaciones.
- **Decisiones automatizadas sobre personas** (contratar, despedir, sancionar): el art. 22 del RGPD da derecho a no ser objeto de ellas y a pedir intervención humana.
- **Reconocimiento de emociones** de empleados o candidatos (por ejemplo, analizar la cara o la voz en una entrevista): **prohibido** en el trabajo desde febrero de 2025.
- **Vigilar a la plantilla** con IA sin informar: en España, la representación de los trabajadores tiene derecho a conocer los algoritmos que afectan a las condiciones de trabajo (art. 64.4.d del Estatuto de los Trabajadores) y hay límites específicos de privacidad en el trabajo (arts. 87–91 de la LOPDGDD).

Regla práctica: la IA ayuda a **preparar** (redactar, estructurar, resumir lo que tú ya has decidido mirar); la persona **decide** y lo deja documentado.

## 17.8 Sector público, ONG y asociaciones

- Redacción de memorias y justificaciones de subvenciones a partir de datos del proyecto.
- Explicar trámites a la ciudadanía en lenguaje claro (lectura fácil).
- Preparación de proyectos para convocatorias: *"Analiza las bases de esta convocatoria y crea una checklist de requisitos, criterios de puntuación y documentación. Después, revisa mi borrador contra los criterios."*
- Comunicación con voluntarios y socios.

## 17.9 Finanzas, seguros y banca

⚠️ **Precauciones:** sector muy regulado. El asesoramiento financiero personalizado requiere habilitación; la información a clientes debe ser clara, completa y no engañosa; los datos financieros son sensibles.

- **Explicar productos en lenguaje claro:** *"Explica este producto [fondo, seguro, préstamo] a un cliente sin conocimientos: cómo funciona, costes, riesgos y para quién no es adecuado."* (Revisión por cumplimiento normativo.)
- **Preparar reuniones con clientes:** resumen de su situación (con datos anonimizados o en entorno corporativo autorizado), preguntas para conocer sus objetivos y tolerancia al riesgo.
- **Análisis de documentación:** pólizas, condiciones generales, folletos: tablas comparativas de coberturas y exclusiones.
- **Formación interna** sobre nuevos productos y normativa.
- **Hojas de cálculo:** modelos de amortización, simulaciones, conciliaciones con la herramienta de análisis.

## 17.10 Turismo y agencias de viajes

- **Itinerarios personalizados** a partir de un cuestionario al cliente (intereses, ritmo, presupuesto), con alternativas y tiempos realistas. Verifica horarios, precios y requisitos de entrada en fuentes oficiales.
- **Fichas de destino** en varios idiomas.
- **Respuestas a consultas** y presupuestos con la plantilla de la agencia (Skill).
- **Contenido** para redes y newsletter por temporada.
- **Gestión de incidencias:** mensajes empáticos ante cancelaciones o retrasos con las opciones disponibles según las condiciones.

## 17.11 Agricultura, industria y logística

- **Documentación técnica y de calidad:** procedimientos, instrucciones de trabajo, checklists de seguridad a partir de la explicación de un operario experto (grabada y transcrita).
- **Análisis de datos de producción** (rendimientos, paradas, consumos) con la herramienta de análisis o Claude Code.
- **Normativa y certificaciones:** checklists de requisitos para una auditoría a partir del texto de la norma (verificando versión vigente).
- **Comunicación con proveedores** en otros idiomas.
- **Formación** de nuevos operarios con materiales visuales y cuestionarios.

⚠️ En seguridad laboral e industrial, cualquier procedimiento debe validarlo la persona técnica responsable.

## 17.12 Deporte, fitness y entrenamiento

- **Planes de entrenamiento** genéricos por objetivo y nivel, que el entrenador personaliza.
- **Contenido educativo** para clientes (técnica, nutrición general, descanso), sin consejos médicos.
- **Gestión del centro:** horarios, comunicación con socios, campañas de captación y retención (*"Email para socios que no vienen desde hace 30 días: motivador, sin culpabilizar"*).
- **Análisis** de datos de asistencia y bajas.

## 17.13 Tabla resumen de precauciones por sector

| Sector | Principal precaución |
|---|---|
| Salud | No diagnosticar; datos de salud protegidos |
| Legal | Confidencialidad; verificar normativa y jurisprudencia |
| Inmobiliario | No exagerar ni omitir información relevante en anuncios |
| Hostelería | Alérgenos revisados por persona responsable |
| Comercio | Revisar muestras antes de publicar en masa |
| Oficios | Normativa y seguridad técnica |
| RR. HH. | Nada de decisiones automatizadas sobre personas |
| Sector público | Transparencia y lenguaje claro |

## Resumen

- Cada sector reutiliza el mismo método: Project con contexto, Skills para lo repetitivo y revisión humana.
- Lo que cambia son los límites: datos de salud, secreto profesional, decisiones sobre personas, normativa técnica.
- Antes de aplicar un caso, revisa la tabla de precauciones de tu sector y el capítulo 18.
