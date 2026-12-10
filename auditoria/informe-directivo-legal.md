# Informe de lectura de prueba: perfil directivo y legal

**Obra:** *Dominar Claude — Guía definitiva 2027* (`dist/dominar-claude-completo.md`, ed. 2027.1) · **Lector:** "Javier", director general de una empresa de servicios de 60 personas, con formación en derecho digital y protección de datos · **Fecha:** 10/12/2026

> **No es asesoramiento jurídico ni fiscal.** Es una lectura crítica que orienta. Lo marcado con **[ABOGADO]** o **[FISCAL]** debe revisarlo un profesional antes de publicar. El calendario del Reglamento de IA puede cambiar con la propuesta *Digital Omnibus* (noviembre de 2025): hay que comprobarlo justo antes de imprimir.

## 1. Como directivo: capítulos 18, 19 y 20

**Lo que funciona.** El capítulo 20 es lo mejor para dirección: explica por qué fracasan las implantaciones y propone una política de una página, un piloto con grupo motor, despliegue por departamentos, formación con trabajo real y un plan de 90 días. Los capítulos 18 (verificación, inyección de prompts, modo borrador) y 19 (pirámide del sistema) son útiles para los mandos intermedios.

**Lo que me falta para decidir:**
- **Costes.** Solo dice "consulta la web" (2.4). Falta un orden de magnitud y un coste total para 60 puestos: licencias, API, el responsable, formación, integración y el **tiempo de revisión humana**, que no aparece en ningún sitio.
- **Retorno.** La fórmula de 20.8 no tiene línea base, ni escenario pesimista, ni distingue entre horas *liberadas* y horas *reasignadas o facturadas*. "El ahorro suele superar con mucho el coste" no convence a un consejo.
- **Riesgos.** No hay matriz por caso de uso, ni plan de incidentes (fuga de datos o un error enviado a un cliente), ni revisión del seguro de responsabilidad civil profesional.
- **Proveedor.** Falta la diligencia debida: acuerdo de encargo (DPA), subencargados, transferencias, ubicación y conservación de datos, certificaciones, dependencia de un solo proveedor y estrategia de salida.
- **Clientes.** En una empresa de servicios es lo crítico: sus contratos de confidencialidad o de encargo pueden **prohibir** meter sus datos en un proveedor de IA. No hay checklist.
- **Gobernanza.** Falta un reparto de responsabilidades (RACI), el vínculo del registro de casos de uso con el registro de actividades de tratamiento, quién aprueba lo que es de alto riesgo y el régimen disciplinario (que depende del convenio).
- **Personas.** Falta la **alfabetización en IA** (art. 4 del Reglamento de IA, desde febrero de 2025) y el derecho de información de la representación de los trabajadores sobre algoritmos (art. 64.4.d del Estatuto de los Trabajadores).

**¿Lo regalaría a mi equipo?** Sí: los capítulos 4–8 y 18 y el Anexo C son un buen manual práctico. Al comité de dirección no se lo daría sin un anexo ejecutivo. **Nota como directivo: 6/10.**

## 2. Riesgos legales del libro y de su venta

**Marca** [ABOGADO]. Que haya aviso de independencia en los créditos está bien, pero el título convierte la marca ajena en el elemento principal. El uso referencial se admite si se ajusta a las prácticas leales (art. 37 de la Ley 17/2001 de Marcas). El riesgo crece si la portada, los colores o la página de venta sugieren que el producto es oficial. Hay una incoherencia interna: `ESTRATEGIA.md` desaconseja usar "Claude" en el nombre de la cuenta por ser marca registrada, y luego el libro la pone en el título. Hay que revisar las directrices de marca de Anthropic y el registro en EUIPO/OEPM.

**Afirmaciones engañosas** (Ley 3/1991 de Competencia Desleal, arts. 5 y 7):
- Promesas de resultados: "recuperar entre 5 y 10 horas semanales" (19.10), "más de 6 horas al mes" (7.10), "Es más de lo que la mayoría consigue en meses" (3.12).
- Cifras que parecen reales en casos ficticios: 19.7 (de 18 a 24 clientes), 20.12, 10.8, 8.9 y 9.13. A algunas solo las acompaña un ✍️ "sustituir".
- Los guiones de redes ("Cómo una gestoría ahorra 5 h") tienen el mismo problema.
- Nombres de ejemplo que pueden existir: "Txoko Lavapiés" con `encargado@txokolavapies.es`, "English Corner Zaragoza", "Clínica Fisio Norte". Hay que usar `example.com` y una nota de "nombres ficticios".
- Hay que poder demostrar "340 páginas", "150 prompts" y "actualizaciones 12 meses" (esto último es una obligación contractual).
- Quedan **45 ⚠️ VERIFICAR, 17 ✍️ y "[Nombre del autor]"** sin resolver.

**Consejos sectoriales (cap. 17).** Son prudentes y cada sector lleva su advertencia, pero falta un **aviso general de no asesoramiento** al principio. Hay que reforzar el diagnóstico de calderas de gas (17.6.3), la Skill que dice que un gasto "no parece deducible" (17.2.4) y el webinar fiscal (5.10). En 18.8, el ejemplo "Soy profesor de seguridad informática…" puede leerse como una invitación a inventarse un pretexto: hay que decir "aporta tu contexto **real**".

**RGPD y LSSI en la captación** (`enlaces.html`) [ABOGADO]:
- El formulario solo pide el email. Le falta la primera capa informativa (art. 13 RGPD) y un **consentimiento separado** para comunicaciones comerciales (art. 21 LSSI).
- Si el capítulo gratis implica suscribirse, hay que decirlo claramente. Conviene usar doble confirmación para poder probar el consentimiento.
- Hacen falta DPA con Kit, MailerLite y la plataforma de la comunidad (transferencias a EE. UU.: verificar el Data Privacy Framework), un banner de cookies si se mide, el aviso legal completo (art. 10 LSSI) y una edad mínima para la comunidad.

**Venta online de productos digitales** [ABOGADO][FISCAL]:
- **Información precontractual** y botón "pedido con obligación de pago" (arts. 97 y 98 TRLGDCU).
- **Desistimiento**: en el contenido digital solo se pierde con consentimiento expreso y reconocimiento de esa pérdida, confirmados en soporte duradero (art. 103.m). La comunidad y los directos son servicios. La "devolución en 14 días" (21.9) tiene que encajar con todo esto.
- **Conformidad y actualizaciones** de los contenidos digitales (arts. 114 y siguientes).
- **IVA**: el libro electrónico puede ir al 4 %, pero los packs con vídeos, Skills y comunidad probablemente al 21 %, o habrá que desglosar el precio. Ventas a otros países de la UE: OSS por encima de 10.000 €. Revisar VeriFactu. Una plataforma *merchant of record* lo simplifica.
- **Ley 10/2007 del libro**: comprobar el precio fijo y el límite del 5 % de descuento en la preventa y el "precio de lanzamiento".
- La urgencia ficticia está prohibida. Al anunciar rebajas hay que indicar el precio más bajo de los 30 días anteriores.

**Uso de IA en la autoría.** El 21.6 lo insinúa y la estrategia de redes dice "Escribí un libro de 340 páginas con Claude", pero los créditos no lo declaran. Hay que declararlo en los créditos y en la página de venta; algunas plataformas, como Amazon KDP, lo exigen. Un audiolibro con voz sintética o clonada debe indicarlo (art. 50 del Reglamento de IA, aplicable desde agosto de 2026). En España el autor es una persona física (art. 5 de la Ley de Propiedad Intelectual), así que "Todos los derechos reservados" se apoya sobre todo en la aportación humana.

## 3. Exactitud y ética del contenido

**Correcto:** el empleo como uso de alto riesgo (17.7), la revisión humana en decisiones sobre personas (18.7), el DPA (18.4), la EIPD "si procede" (20.2), avisar de que se habla con una IA (11.10) y no vigilar a los empleados (20.7).

**Impreciso o incompleto:**
1. "Anonimiza: 'Cliente A'" (6.6) es **seudonimizar**: sigue siendo dato personal.
2. Con un plan de consumo, el proveedor actúa como **responsable**, no como encargado. Meter ahí datos de clientes o empleados es comunicarlos sin base jurídica. Hay que decirlo sin rodeos.
3. Salud (17.1): son "categorías especiales" (art. 9 RGPD). Necesitan una excepción del art. 9.2 y normalmente EIPD; el DPA solo no basta.
4. Empleo (17.7, 13.11 y 11.9, que propone "extraer datos de cientos de currículums"): usar un modelo general para **cribar candidatos** puede convertir a la empresa en **proveedora** de un sistema de alto riesgo (art. 25 del Reglamento de IA). Faltan la prohibición del **reconocimiento de emociones en el trabajo** (art. 5.1.f), el art. 22 RGPD y los arts. 87–91 de la LOPDGDD.
5. Reglamento de IA: "VERIFICAR calendario" se queda corto. Hay que dar una tabla de fechas (02/2025, 08/2025, 08/2026 y el alto riesgo posiblemente aplazado) y mencionar a la AESIA.
6. No se mencionan los menores (academias, 10.8) ni las transferencias internacionales.
7. Afirmaciones absolutas: "¿Puede ver mi pantalla…? No" (1.10) y "accede dentro de la conversación" (8.14). Lo que entra en la conversación se conserva según el plan.
8. La web de 9.12 tiene formulario y testimonios pero no aviso legal, privacidad ni cookies: es la ocasión ideal para aportar la experiencia del autor.

**Ética:** el tono es responsable. Pero la Skill gratuita "humanizar… para que no suene a IA", usada como reclamo, choca con el discurso de transparencia: hay que presentarla como herramienta de estilo.

## 4. Nota y recomendaciones priorizadas

**Nota global: 6,5/10.** Contenido práctico 8, utilidad para dirección 6, preparación legal para la venta 4.

| # | Dónde | Propuesta |
|---|---|---|
| 1 | Todo el manuscrito | No publicar con ⚠️, ✍️ ni marcadores sin resolver. Datos reales o la etiqueta "**Caso ficticio ilustrativo**". |
| 2 | Créditos | Añadir un aviso de **no asesoramiento** (salud, legal, fiscal, financiero, RR. HH.) y la **declaración de uso de IA** en el texto y el audio. |
| 3 | Título, portada, web y anuncios [ABOGADO] | Revisar el uso de la marca. Valorar "Dominar la IA con Claude". Aviso de independencia también en la contraportada, la página de venta y los anuncios. Sin logo, paleta ni la palabra "oficial". |
| 4 | `enlaces.html` [ABOGADO] | Primera capa RGPD, casilla comercial separada, doble confirmación, DPA, cookies y aviso legal. |
| 5 | Página de venta [ABOGADO] | Condiciones de contratación: información precontractual, desistimiento, suscripción, actualizaciones y garantía coherente. |
| 6 | Fiscalidad [FISCAL] | IVA por componente, OSS o *merchant of record*, VeriFactu y Ley 10/2007 en los descuentos. |
| 7 | 17.7, 13.11 y 11.9 | Reescribir el bloque de empleo: riesgo de ser proveedor de un sistema de alto riesgo, reconocimiento de emociones, art. 22 RGPD y representación de los trabajadores. |
| 8 | 18.4 y 6.6 | Anonimizar frente a seudonimizar, responsable frente a encargado según el plan, art. 9, EIPD, transferencias, menores y tabla de fechas del Reglamento de IA. |
| 9 | Cap. 20 (nuevo anexo ejecutivo) | Plantilla de coste total y ROI con escenarios, matriz de riesgos, diligencia debida del proveedor, revisión de contratos con clientes, alfabetización (art. 4) y RACI. |
| 10 | 3.12, 7.10, 19.10, 20.8 y guiones | Quitar las cantidades de horas garantizadas. En 18.8, "contexto real". Corregir la doble numeración 21.10. |

**Lo que debe revisar un abogado:** la marca en título y portada; las condiciones generales y el desistimiento; la privacidad, el aviso legal, las cookies y los consentimientos; la exención de responsabilidad; la declaración de IA y los derechos; los DPA con las plataformas. Con el asesor fiscal: IVA, OSS y precio fijo del libro.
