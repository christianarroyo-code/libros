# Informe de lectura de prueba: perfil directivo y legal

**Obra:** *Dominar Claude — Guía definitiva 2027* (manuscrito `dist/dominar-claude-completo.md`, ed. 2027.1)
**Lector:** "Javier", director general de una empresa de servicios de 60 personas, con formación en derecho digital y protección de datos (España/UE).
**Fecha:** 10/12/2026

> **Aviso importante:** esto es una lectura crítica, no asesoramiento jurídico ni fiscal. Las referencias normativas sirven para orientarse. Antes de publicar, un abogado especializado en propiedad industrial, consumo y protección de datos y un asesor fiscal deben revisar los puntos marcados con **[ABOGADO]** o **[FISCAL]**. El calendario del Reglamento de IA está siendo revisado ahora mismo (propuesta *Digital Omnibus* de la Comisión, noviembre de 2025), así que cualquier fecha que se cite debe comprobarse justo antes de imprimir.

---

## 1. Como directivo: ¿me sirven los capítulos 18, 19 y 20?

**Lo que funciona.** El capítulo 20 es lo mejor del libro para dirección. Explica bien por qué fracasan las implantaciones, propone una política de una página, un piloto con un grupo motor, el despliegue por departamentos, formación con trabajo real y un plan de 90 días. Los consejos son sensatos y se nota que vienen de la práctica. El capítulo 18 (verificación, inyección de prompts, mínimo privilegio, modo borrador) y la "pirámide" del capítulo 19 son útiles para mandos intermedios.

**Lo que me falta para decidir y firmar un presupuesto:**

| Necesidad del comité | Qué dice el libro | Qué falta |
|---|---|---|
| Costes | "Consulta la web" (2.4, 11.2) | Un orden de magnitud y un modelo de **coste total de propiedad** para 60 puestos: licencias, API, horas del responsable, formación, integración y el tiempo de revisión humana, que es un coste real y no aparece. |
| ROI | Fórmula de 20.8 y un ejemplo de 320 h al mes | Una línea base medida antes del piloto, la diferencia entre horas liberadas y horas **reasignadas o facturadas**, un escenario pesimista y un punto de equilibrio. Frases como "el ahorro suele superar con mucho el coste" no convencen a un consejo. |
| Riesgos | Lista genérica | Una **matriz de riesgos** (probabilidad × impacto) por caso de uso, un plan de incidentes (fuga de datos, error enviado a un cliente) y una revisión del seguro de responsabilidad civil profesional. |
| Proveedor | Ninguna comparación | Diligencia debida: acuerdo de encargo (DPA), subencargados, transferencias internacionales, ubicación de los datos, certificaciones (ISO 27001/42001, SOC 2), conservación de datos, estrategia de salida y dependencia de un solo proveedor. |
| Clientes | Poco ("pide permiso", 18.4) | En una empresa de servicios, lo crítico son **los contratos con clientes**: cláusulas de confidencialidad y de subcontratación del tratamiento que pueden prohibir meter sus datos en un proveedor de IA. Falta una checklist. |
| Gobernanza | "Gobernanza ligera" (20.9) | Un RACI, quién aprueba los casos de alto riesgo, un registro de casos de uso vinculado al registro de actividades de tratamiento, auditoría de lo que hacen los agentes y régimen disciplinario (que depende del convenio). |
| Personas | Mensajes contra el miedo (20.7) | La **obligación de alfabetización en IA** (art. 4 del Reglamento de IA, aplicable desde febrero de 2025; su alcance podría cambiar con el Omnibus) y el **derecho de información de la representación legal de los trabajadores** sobre algoritmos (art. 64.4.d del Estatuto de los Trabajadores). |

**¿Se lo regalaría a mi equipo?** Sí, pero solo los capítulos 4–8 y 18 y el Anexo C, como manual práctico para los empleados. **No** se lo daría al comité de dirección como guía de implantación sin un anexo ejecutivo, porque le faltan los números, el riesgo y la parte jurídica que me exigiría el consejo. Nota para un directivo: **6/10**.

---

## 2. Riesgos legales del propio libro y de su venta

**2.1 Marca "Claude"/"Anthropic"** [ABOGADO]. Que el aviso de independencia esté en la página de créditos está bien, pero no basta. El título convierte la marca ajena en el elemento principal ("Dominar **Claude**"). El uso referencial está permitido si se ajusta a las prácticas leales (art. 37 de la Ley 17/2001 de Marcas y art. 14 del Reglamento de marca de la UE). El riesgo sube si la portada, los colores, la tipografía o la página de venta sugieren que el producto es oficial. Además, hay una incoherencia: `ESTRATEGIA.md` desaconseja usar "Claude" en el nombre de la cuenta "por ser marca registrada", y luego el libro la pone en el título. Hay que consultar las directrices de marca de Anthropic y el registro en EUIPO/OEPM.

**2.2 Afirmaciones que pueden ser engañosas** (Ley 3/1991 de Competencia Desleal, arts. 5 y 7; arts. 19–20 del texto refundido de consumidores, TRLGDCU):
- Promesas de resultados: "No necesitas más para recuperar entre 5 y 10 horas semanales" (19.10); "recuperas más de 6 horas al mes" (7.10); "el ahorro suele superar con mucho el coste" (20.8); "Es más de lo que la mayoría consigue en meses" (3.12).
- Casos con cifras que parecen reales: la agencia de 19.7 (de 18 a 24 clientes), el despacho de 20.12, la academia de 10.8 (de 2 días a 3 horas), Laura (8.9) y Marcos (9.13). Algunos llevan la marca ✍️ "sustituir por datos reales". Si se publican tal cual, son cifras inventadas presentadas como resultados. Lo mismo pasa con el guion de redes "Cómo una gestoría ahorra 5 h a la semana".
- Los nombres de los ejemplos podrían coincidir con negocios reales: "Txoko Lavapiés" con el correo `encargado@txokolavapies.es`, "English Corner Zaragoza", "Clínica Fisio Norte", "Logística Ebro". Hay que comprobarlos y usar dominios reservados (`example.com`).
- Detalles concretos que hay que poder demostrar: "340 páginas" (en `enlaces.html`), "150 prompts", "más de cien casos" y "actualizaciones durante 12 meses", que pasa a ser una obligación contractual.
- Hay 45 marcas ⚠️ VERIFICAR, 17 marcadores ✍️ y "[Nombre del autor]" sin rellenar. Publicar con algo pendiente es un riesgo de credibilidad y de veracidad.

**2.3 Consejos sectoriales (cap. 17, también 5.10, 13 y 16).** En general son prudentes: cada sector lleva su advertencia. Que un libro divulgativo genere responsabilidad es poco probable, pero falta un **aviso general** al principio ("información general; no sustituye el asesoramiento médico, jurídico, fiscal, financiero ni de recursos humanos"). Puntos a reforzar: el diagnóstico de calderas de gas (17.6.3), los ejercicios para pacientes (17.1.1), la Skill de asesorías que dice que un gasto "no parece deducible" (17.2.4), el webinar fiscal de 5.10 y el simulador de hipoteca (3.10). Hay además una frase éticamente discutible en 18.8: "explica el contexto: 'Soy profesor de seguridad informática…'". Se puede leer como una invitación a inventarse un pretexto para saltarse las salvaguardas. Hay que decir "aporta tu contexto **real**".

**2.4 RGPD y LSSI en la captación** (`enlaces.html` y la estrategia del embudo) [ABOGADO]:
- El formulario solo pide el email. Le falta la **primera capa informativa** (art. 13 RGPD: responsable, finalidad, base jurídica, destinatarios, derechos) junto al campo.
- Falta un consentimiento **expreso y separado** para comunicaciones comerciales (art. 21 LSSI). Si el capítulo gratis queda condicionado a recibir la newsletter, hay que decirlo con claridad. Mejor aún: usar una casilla no marcada y doble confirmación (*double opt-in*) para poder probar el consentimiento (art. 7.1 RGPD).
- Kit, MailerLite, Skool o Circle son encargados del tratamiento, a menudo en EE. UU. Hacen falta el DPA, la verificación del Data Privacy Framework y su mención en la política de privacidad.
- Las cookies de medición ("así mides") exigen un banner con consentimiento previo (art. 22.2 LSSI y guía de la AEPD).
- Hay que rellenar el aviso legal con los datos del art. 10 LSSI (NIF, domicilio, correo).
- La comunidad debe tener una edad mínima y normas propias.

**2.5 Venta online de productos digitales en España** [ABOGADO] [FISCAL]:
- **Información precontractual** (arts. 97 y 98 TRLGDCU): identidad, precio final con impuestos, formatos e interoperabilidad, duración y renovación de la suscripción, y un botón de "pedido con obligación de pago".
- **Desistimiento**: el contenido digital sin soporte material solo pierde el derecho de 14 días con un consentimiento expreso y el reconocimiento de esa pérdida, confirmados en un soporte duradero (art. 103.m). Comunidad y directos son servicios y tienen un régimen distinto. La "garantía de devolución de 14 días" (21.9) tiene que encajar con todo esto en las condiciones.
- **Conformidad y actualizaciones** de los contenidos digitales (arts. 114 y siguientes del TRLGDCU, tras el RDL 7/2021).
- **IVA**: el libro electrónico puede ir al 4 %, pero los packs con vídeos, Skills y comunidad probablemente vayan al 21 %, o habrá que desglosar el precio. Para ventas a consumidores de otros países de la UE: ventanilla única (OSS) por encima de 10.000 € al año, con pruebas de la ubicación del cliente. Hay que revisar también el calendario de VeriFactu. Una plataforma que actúe como *merchant of record* simplifica mucho.
- **Ley 10/2007 del libro**: hay que comprobar si el precio fijo y el límite del 5 % de descuento afectan a la preventa, al "precio de lanzamiento" y a los packs.
- **Prácticas comerciales**: la urgencia ficticia está prohibida. Para anunciar rebajas hay que indicar el precio más bajo de los 30 días anteriores.

**2.6 Uso de IA en la autoría.** El 21.6 cuenta el proceso, pero con ambigüedad, y la estrategia de redes prevé decir "Escribí un libro de 340 páginas con Claude". Hay que declararlo con claridad en los créditos y en la página de venta. Algunas plataformas (por ejemplo, Amazon KDP) piden declararlo. En un **audiolibro con voz sintética** o clonada hay que indicarlo, y conviene revisar el art. 50 del Reglamento de IA, aplicable desde agosto de 2026. En cuanto a derechos: en España el autor es una persona física (art. 5 de la Ley de Propiedad Intelectual), así que el "Todos los derechos reservados" se apoya sobre todo en la aportación humana. Es un motivo más para rellenar los ✍️.

---

## 3. Exactitud y ética de lo que dice el libro

**Correcto:** el uso de IA en empleo como alto riesgo (17.7), la revisión humana en decisiones sobre personas (18.7), el acuerdo de tratamiento de datos (18.4), la evaluación de impacto "si procede" (20.2), informar al usuario de un chatbot de que habla con una IA (11.10) y no vigilar a los empleados (20.7).

**Impreciso o incompleto:**
1. **"Anonimiza: 'Cliente A', 'Empleado 1'"** (6.6). Eso es **seudonimizar**: sigue siendo dato personal si se puede reidentificar. Hay que explicar la diferencia.
2. **Planes de consumo frente a planes de empresa.** No basta con "revisar la política". Con un plan de consumo, el proveedor trata los datos como **responsable**, no como encargado, así que meter datos de clientes o empleados sería una comunicación de datos sin base jurídica. Esto debe decirse sin rodeos.
3. **Salud** (17.1): el término correcto es "categorías especiales" (art. 9 RGPD). Necesitan una excepción del art. 9.2 y casi siempre una evaluación de impacto (EIPD). Un DPA solo no basta.
4. **Empleo** (17.7 y 13.11): "úsalo para asistir, nunca para decidir" no es del todo seguro. Usar un modelo de propósito general para **filtrar o clasificar currículums** puede hacer que la empresa pase a ser **proveedora** de un sistema de alto riesgo (art. 25 del Reglamento de IA) con todas sus obligaciones. Ojo también con el 11.9, que propone "extraer datos de cientos de currículums". Faltan además: la **prohibición del reconocimiento de emociones en el trabajo** (art. 5.1.f, vigente desde febrero de 2025), las decisiones automatizadas del art. 22 RGPD, los arts. 87–91 de la LOPDGDD y el art. 64.4.d del Estatuto de los Trabajadores.
5. **Reglamento de IA** (18.6, 20.2): "VERIFICAR calendario" no es suficiente. Hay que dar una tabla simple con las fechas: prohibiciones y alfabetización (02/2025), modelos de propósito general (08/2025), transparencia del art. 50 (08/2026) y alto riesgo (agosto de 2026, posiblemente aplazado por el Omnibus). Conviene mencionar a la AESIA como autoridad española.
6. Datos de **menores** (las academias de 10.8 y 15) y **transferencias internacionales**: no se mencionan.
7. Afirmaciones absolutas: "¿Puede ver mi pantalla o mis archivos sin que lo sepa? No" (1.10) y "accede dentro de la conversación" (8.14). Lo que entra en la conversación se conserva según la política de cada plan.
8. La web de ejemplo de 9.12 tiene formulario y testimonios pero no incluye aviso legal, privacidad ni cookies. Sorprende en un libro escrito por un diseñador web, y es una ocasión perfecta para aportar su experiencia.

**Ética:** el tono es responsable (insiste en no inventar testimonios y en revisar siempre). Sin embargo, la Skill gratuita "humanizar textos… para que no suene a IA", usada como reclamo, choca con el discurso de transparencia. Hay que presentarla como herramienta de estilo, no para ocultar el uso de IA.

---

## 4. Nota y diez recomendaciones priorizadas

**Nota global: 6,5/10.** El contenido práctico es de 8, la utilidad para dirección de 6 y la preparación legal para la venta de 4.

| # | Dónde | Propuesta concreta |
|---|---|---|
| 1 | Todo el manuscrito | No publicar hasta resolver los **45 ⚠️ VERIFICAR, los 17 ✍️ y "[Nombre del autor]"**. Las cifras de casos inventados se sustituyen por datos reales o se etiquetan como "**Caso ficticio ilustrativo**". |
| 2 | Créditos + nuevo "Aviso" | Añadir un **aviso general de no asesoramiento** (salud, legal, fiscal, financiero, RR. HH.) y una **declaración de uso de IA** en la autoría y en el audiolibro. |
| 3 | Título, portada, web y anuncios **[ABOGADO]** | Revisar el uso de la marca y las directrices de Anthropic. Valorar un título como "Dominar la IA con Claude". Poner el aviso de independencia también en la contraportada, la página de venta, los emails y los anuncios. Nada del logotipo de Anthropic, su paleta ni la palabra "oficial". |
| 4 | `enlaces.html` y embudo **[ABOGADO]** | Añadir una primera capa RGPD junto al formulario, una casilla de comunicaciones comerciales y doble confirmación. Firmar los DPA con Kit, MailerLite y la plataforma de la comunidad. Banner de cookies. Aviso legal completo. |
| 5 | Web de venta **[ABOGADO]** | Redactar las condiciones de contratación: información precontractual, renuncia al desistimiento en el contenido digital, régimen de la suscripción, política de actualizaciones y garantía coherente con lo anterior. |
| 6 | Fiscalidad **[FISCAL]** | Decidir el tipo de IVA por componente del pack, el régimen OSS o una plataforma *merchant of record*, la facturación y VeriFactu. Revisar la Ley 10/2007 respecto a los descuentos de lanzamiento. |
| 7 | Cap. 17.7, 13.11 y 11.9 | Reescribir el bloque de empleo: riesgo de pasar a ser proveedor de un sistema de alto riesgo al cribar currículums, la prohibición del reconocimiento de emociones, el art. 22 RGPD y la información a la representación de los trabajadores. |
| 8 | Cap. 18.4 y 6.6 | Explicar la diferencia entre anonimizar y seudonimizar, la de responsable y encargado según el plan, las categorías especiales, la EIPD, las transferencias y los menores. Incluir una tabla de fechas del Reglamento de IA con la advertencia sobre el Omnibus. |
| 9 | Cap. 20 (nuevo 20.14) | Añadir un **anexo ejecutivo**: plantilla de coste total y ROI con escenarios, matriz de riesgos, checklist de diligencia debida del proveedor, revisión de contratos con clientes, plan de alfabetización (art. 4) y RACI. |
| 10 | Promesas de resultados (3.12, 7.10, 19.10, 20.8, guiones de redes) | Rebajar a "en nuestra experiencia / según tu caso" y quitar las cantidades de horas garantizadas. En 18.8 cambiar el ejemplo del pretexto por "aporta tu contexto real". Corregir la doble numeración 21.10. |

**Lo que debe revisar un abogado antes del lanzamiento:** el uso de la marca en título y portada; las condiciones generales y el desistimiento; la política de privacidad, el aviso legal, las cookies y los consentimientos del embudo; la cláusula de exención de responsabilidad; la declaración de IA y la titularidad de los derechos; los encargos de tratamiento con las plataformas; y, con el asesor fiscal, el IVA, la OSS y el precio fijo del libro.
