# Anexo K. Kit para dirección: coste, riesgos y gobierno

Plantillas para quien tiene que decidir y responder de una implantación de IA en una empresa. Complementan el capítulo 20. No sustituyen el asesoramiento legal ni el de seguridad.

## K.1 Coste total y retorno (plantilla con escenarios)

Calcula siempre tres escenarios. El conservador es el que debe justificar la inversión: si solo sale a cuenta en el optimista, todavía no tienes un caso de negocio.

| Concepto (al año) | Conservador | Probable | Optimista |
|---|---|---|---|
| **Costes** | | | |
| Licencias (personas × precio × 12) | | | |
| Uso de API o créditos adicionales | | | |
| Formación (horas × coste/hora interno + externa) | | | |
| Tiempo del grupo motor y del responsable de IA | | | |
| Integraciones, conectores y mantenimiento | | | |
| Revisión legal, protección de datos y seguridad | | | |
| **Total costes** | | | |
| **Beneficios** | | | |
| Horas ahorradas por persona y semana (medidas en el piloto) | 1 | 2 | 4 |
| − Tiempo de revisión humana de lo que produce la IA | −40 % | −30 % | −20 % |
| = Horas netas × personas × 46 semanas × coste/hora | | | |
| % de esas horas que se reinvierte en trabajo de valor | 30 % | 50 % | 70 % |
| Otros beneficios medibles (menos errores, más ventas, menos rotación) | | | |
| **Beneficio atribuible** | | | |
| **Retorno = (beneficio − coste) / coste** | | | |

Reglas para no engañarse:

1. Las horas ahorradas salen del piloto medido (capítulo 20.8), no de estimaciones de proveedores ni de este libro.
2. Descuenta siempre la revisión humana: el texto, el análisis o el código de la IA hay que comprobarlos.
3. Una hora ahorrada solo vale dinero si se reinvierte o evita un coste. Si no cambia nada más, es comodidad, no retorno.
4. Revisa el cálculo a los 3 y a los 12 meses con datos reales.

## K.2 Matriz de riesgos

Puntúa probabilidad e impacto de 1 a 3. Todo lo que dé 6 o más necesita un responsable y una medida antes de desplegar.

| Riesgo | Ejemplo | P | I | P×I | Medida | Responsable |
|---|---|---|---|---|---|---|
| Fuga de datos personales o confidenciales | Un empleado pega la base de clientes en una cuenta personal | | | | Planes de empresa, política de uso, formación, bloqueo de cuentas personales | |
| Información incorrecta en un documento que sale fuera | Cifra inventada en una propuesta | | | | Revisión humana obligatoria en todo lo que sale de la empresa | |
| Decisiones sobre personas | Filtrar candidatos, evaluar desempeño | | | | Prohibido sin evaluación previa (capítulo 17.7 y Reglamento de IA) | |
| Inyección de prompts en agentes | Un correo con instrucciones ocultas que el agente obedece | | | | Permisos mínimos, aprobación humana para enviar o borrar | |
| Dependencia del proveedor | Cambio de precio o de condiciones | | | | Procesos documentados e independientes del modelo, plan de salida | |
| Incumplimiento de transparencia | Chatbot que no avisa de que es IA | | | | Revisión legal de cada uso de cara al cliente | |
| Propiedad intelectual | Contenido que reproduce material protegido | | | | Revisión de lo que se publica, uso de fuentes propias | |
| Uso no autorizado ("IA en la sombra") | Herramientas gratuitas sin control | | | | Ofrecer una alternativa aprobada y fácil de usar | |

## K.3 Diligencia debida del proveedor

Antes de firmar con cualquier proveedor de IA (también Anthropic o un revendedor):

- [ ] ¿Qué plan y qué condiciones aplican? ¿Comerciales (empresa) o de consumo?
- [ ] ¿Se usan nuestros datos para entrenar modelos? ¿Dónde está por escrito?
- [ ] ¿Cuánto tiempo se conservan las conversaciones y archivos? ¿Podemos borrarlos?
- [ ] ¿Hay contrato de encargado del tratamiento (art. 28 RGPD)? ¿Qué subencargados usa?
- [ ] ¿Dónde se procesan los datos? ¿Hay transferencias internacionales y con qué garantías?
- [ ] Certificaciones de seguridad (ISO 27001, SOC 2) e informes disponibles.
- [ ] Inicio de sesión único (SSO), gestión de usuarios, registros de auditoría y control de conectores.
- [ ] Qué ocurre si el proveedor sufre una brecha: plazos de aviso y contacto.
- [ ] Condiciones de salida: exportación de datos y plazo de borrado.
- [ ] Documentación del Reglamento de IA si el uso puede ser de alto riesgo.

📅 Las condiciones de cada plan cambian. Léelas en la web del proveedor el día que decidas y guarda una copia con fecha.

## K.4 Quién hace qué (matriz RACI)

R = lo hace · A = responde de ello · C = se le consulta · I = se le informa

| Tarea | Dirección | Responsable de IA | TI / seguridad | Protección de datos (DPD) | Jefes de área | Representantes de trabajadores |
|---|---|---|---|---|---|---|
| Aprobar la política de uso | A | R | C | C | C | C |
| Elegir proveedor y plan | A | R | C | C | I | I |
| Evaluación de impacto (si hay datos personales de riesgo) | I | C | C | R/A | C | I |
| Configurar cuentas, conectores y permisos | I | C | R/A | C | I | — |
| Formación (alfabetización en IA, art. 4) | A | R | C | C | R | I |
| Aprobar un caso de uso nuevo | I | A | C | C | R | I si afecta a personas |
| Revisar lo que sale fuera de la empresa | — | I | — | — | R/A | — |
| Gestionar incidentes | I | R | R | R | C | I |
| Medir resultados y revisar el plan | A | R | I | I | C | I |

Ajusta los nombres a tu organización. En una pyme, varias columnas pueden ser la misma persona: lo importante es que cada fila tenga un responsable con nombre.

## K.5 Plan de respuesta a incidentes

**Qué cuenta como incidente:** datos personales o confidenciales enviados a una herramienta no autorizada; un error de la IA que llega a un cliente o a un tercero; un agente que ejecuta una acción no prevista; un uso prohibido por la política.

**Pasos:**

1. **Contener (primera hora):** parar el agente o la automatización, revocar el acceso del conector, borrar la conversación si procede y guardar evidencias (capturas, registros).
2. **Evaluar (primeras 24 horas):** qué datos, cuántas personas, qué riesgo. Informar al responsable de IA y al DPD.
3. **Notificar si corresponde:** una brecha de datos personales con riesgo se notifica a la AEPD en un máximo de 72 horas, y a los afectados si el riesgo es alto. Si hay un cliente afectado, revisa tu contrato.
4. **Corregir:** rectificar el documento o la comunicación errónea y avisar a quien la recibió.
5. **Aprender (en 2 semanas):** qué falló (política, formación, permisos, revisión) y qué cambia. Registra el incidente aunque no haya hecho falta notificarlo.

Ten a mano: contacto del DPD, del responsable de IA y de TI, el procedimiento de la AEPD para notificar brechas y el contacto de soporte del proveedor.

## K.6 Una página para el comité de dirección

1. **Qué proponemos:** casos de uso, personas, plan.
2. **Cuánto cuesta y cuánto esperamos recuperar:** escenario conservador de K.1.
3. **Riesgos principales y cómo los controlamos:** los tres primeros de K.2.
4. **Qué decisiones necesitamos hoy:** presupuesto, responsable, plan y fecha de revisión.
5. **Cómo sabremos si funciona:** 3 indicadores medidos antes y a los 90 días.
