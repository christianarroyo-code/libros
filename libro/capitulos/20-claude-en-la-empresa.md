# Capítulo 20. Claude en la empresa: implantación en equipos

> **En este capítulo aprenderás:** cómo llevar Claude de "lo usan tres personas por su cuenta" a "es parte de cómo trabajamos": elección de plan, gobernanza, formación, casos por departamento, medición del retorno y gestión del cambio.

🎬 **Vídeo 20.1** — "Cómo implantar IA en un equipo sin que fracase" · *en la zona de lectores*

---

## 20.1 Por qué fracasan las implantaciones de IA

En la mayoría de empresas el patrón se repite: se compran licencias, se envía un email "ya tenéis IA", se hace una formación genérica de una hora y, tres meses después, lo usan de verdad un 15 % de las personas, casi siempre las que ya lo usaban antes.

Causas habituales:

1. **Formación genérica**: ejemplos que no tienen nada que ver con el trabajo real de cada persona.
2. **Miedo**: "si la IA hace mi trabajo, ¿qué pasa conmigo?". Nadie lo dice en voz alta, pero frena la adopción.
3. **Sin reglas claras**: la gente no sabe qué datos puede usar y, por prudencia, no lo usa (o lo usa a escondidas con herramientas no aprobadas).
4. **Sin casos de uso definidos**: "úsalo para lo que quieras" equivale a "no sé para qué sirve".
5. **Sin responsable**: nadie recoge lo que funciona ni lo comparte.

Este capítulo es el antídoto.

## 20.2 Fase 0 — Decisiones previas

### Elegir el plan
Para uso profesional con datos de la empresa, los planes de **equipo o empresa** suelen ser la opción correcta: administración centralizada, Projects compartidos, conectores corporativos, inicio de sesión único, controles de seguridad y condiciones contractuales sobre el uso de los datos (incluido el acuerdo de encargo de tratamiento). 📅 A diciembre de 2026, Team admite de 2 a 150 personas y Enterprise exige un mínimo de asientos; condiciones al día en claude.com/pricing.

Si además vas a construir productos o automatizaciones, necesitarás **acceso a la API** (facturación por consumo).

### Revisar el marco legal
- Protección de datos: base legal, información a empleados y clientes, acuerdos de tratamiento con el proveedor, evaluación de impacto si procede.
- Normativa de IA aplicable (Reglamento Europeo de IA en la UE): identificar si algún uso previsto entra en categorías de alto riesgo (calendario en la sección 18.6). Y una obligación que ya está en vigor: la **alfabetización en IA** de quien la usa (art. 4), que este plan cubre con la formación de la fase 2.
- Convenio, representación de los trabajadores (derecho de información sobre algoritmos, art. 64.4.d del Estatuto de los Trabajadores) y política interna, si el uso afecta a la evaluación o supervisión del trabajo.
- **Contratos con tus clientes:** en empresas de servicios, revisa sus cláusulas de confidencialidad y de encargo de tratamiento. Algunos prohíben expresamente meter sus datos en herramientas de terceros.
- **Proveedor:** revisa el acuerdo de tratamiento (DPA), los subencargados, dónde se procesan los datos, cuánto se conservan, certificaciones y cómo sacarías tus datos si cambias de herramienta.

### Nombrar un responsable
Una persona (o un pequeño grupo) con tiempo asignado para: mantener la política, la biblioteca de Skills y Projects, recoger casos de éxito y resolver dudas. Sin esto, todo lo demás se diluye.

## 20.3 Fase 1 — Política de uso (una página)

La política debe caber en una página y ser práctica. Usa la plantilla del Anexo C.8 y adáptala. Debe responder a cinco preguntas que todo empleado se hace:

1. **¿Qué puedo usar?** Herramientas y planes aprobados.
2. **¿Qué datos puedo meter?** Ejemplos concretos de sí y de no.
3. **¿Qué tengo que revisar?** Todo lo que sale fuera de la empresa o va a producción.
4. **¿Tengo que decir que he usado IA?** Cuándo sí y cuándo no.
5. **¿A quién pregunto?** El responsable.

💡 **Truco:** pide a Claude que convierta tu política en un FAQ de 15 preguntas con ejemplos del día a día de tu empresa. La gente lee un FAQ; no lee una política.

## 20.4 Fase 2 — Piloto con un grupo motor

No empieces con toda la empresa. Elige **un grupo motor de 5–15 personas**:

- De varios departamentos.
- Mezcla de entusiastas y escépticos razonables (los escépticos convencidos son tus mejores embajadores).
- Con tareas repetitivas claras.

Durante 4–6 semanas:

1. **Taller inicial práctico** (2–3 horas): cada persona trae una tarea real y sale con ella resuelta y un prompt guardado.
2. **Un caso de uso por persona** con objetivo medible ("reducir de 3 h a 1 h el informe mensual").
3. **Sesión semanal de 30 minutos**: qué ha funcionado, qué no, qué hemos aprendido.
4. **Biblioteca compartida**: los mejores prompts se convierten en Skills o Projects de equipo.
5. **Medición** (sección 20.8).

Al final del piloto tienes: casos reales de tu empresa, cifras de ahorro, Skills probadas y personas capaces de formar a otras.

## 20.5 Fase 3 — Despliegue por departamentos

Con el material del piloto, despliega departamento a departamento, con formación específica. Ejemplos de casos de uso por área:

| Departamento | Casos de uso de partida | Herramientas |
|---|---|---|
| Dirección | Briefings, preparación de consejos, análisis de escenarios | Project "Dirección", conectores |
| Comercial | Investigación de clientes, propuestas, seguimientos, análisis del embudo | Skills comerciales, CRM |
| Marketing | Contenido con voz de marca, campañas, informes | Project de marca, Skills de contenido |
| Atención al cliente | Borradores de respuesta, clasificación, base de conocimiento | Project de soporte, helpdesk |
| Operaciones | Procedimientos, actas, seguimiento de proyectos | Skills de SOP, gestor de tareas |
| Finanzas | Análisis de desviaciones, informes, procesado de facturas | Herramienta de análisis, Claude Code |
| RR. HH. | Ofertas, onboarding, comunicación interna, formación | Project RR. HH. |
| Legal/compliance | Primera revisión de contratos, resúmenes normativos | Project legal (con precauciones, cap. 17.2) |
| Tecnología | Desarrollo, revisión de código, documentación, soporte interno | Claude Code, API |

## 20.6 Formación que funciona

Principios:

- **Con trabajo real**, nunca con ejemplos genéricos.
- **Por niveles**: básico (prompting y Projects), intermedio (Skills y conectores), avanzado (automatizaciones, Claude Code).
- **Corta y frecuente**: sesiones de 60–90 minutos mejor que jornadas completas.
- **Con práctica inmediata**: la mitad del tiempo, haciendo.
- **Con material de consulta**: este libro, la biblioteca de prompts, la política.

Programa tipo para un departamento:

| Sesión | Contenido | Resultado |
|---|---|---|
| 1 (90 min) | Cómo pensar en Claude + método CLARO con tareas propias | 3 prompts propios guardados |
| 2 (90 min) | Projects del departamento + memoria y preferencias | Project del departamento funcionando |
| 3 (90 min) | Skills del departamento: usar y crear | 1 Skill nueva por persona o por pareja |
| 4 (60 min) | Conectores y seguridad | Flujo con conectores en uso |
| Seguimiento | 30 min cada dos semanas durante 2 meses | Mejora continua |

## 20.7 Gestionar el miedo y la resistencia

Habla del tema abiertamente. Mensajes que funcionan (si son verdad en tu empresa):

- "El objetivo es quitarnos trabajo repetitivo, no personas."
- "Lo que valoramos: criterio, relación con clientes, conocimiento del negocio. La IA amplifica eso."
- "Quien aprenda a trabajar con IA será más valioso, aquí y en cualquier sitio."

Y acciones coherentes:

- Que las horas ahorradas se reinviertan visiblemente en trabajo de más valor, formación o mejor conciliación.
- Reconocer públicamente a quien comparte buenas prácticas.
- No usar la IA para vigilar a los empleados.

⚠️ Si la implantación sí implica cambios en puestos de trabajo, la transparencia y el cumplimiento laboral son imprescindibles. La confianza perdida es muy difícil de recuperar.

## 20.8 Medir el retorno

Mide poco, pero mide:

**Indicadores de adopción**

- Porcentaje de personas que lo usan cada semana.
- Número de Skills y Projects de equipo activos.

**Indicadores de impacto**

- Horas ahorradas por caso de uso (estimación antes/después del piloto).
- Tiempos de ciclo: tiempo de respuesta a clientes, tiempo de elaboración de propuestas, tiempo de cierre mensual.
- Calidad: errores, satisfacción de clientes internos o externos.

**Cálculo sencillo de retorno**
```
Ahorro mensual = Σ (horas ahorradas por caso × coste/hora)
Coste mensual = licencias + API + horas del responsable + formación (prorrateada)
Retorno = (Ahorro − Coste) / Coste
```

Ejemplo ilustrativo: 20 personas que ahorran 4 horas a la semana cada una son unas 320 horas al mes. Antes de dar por bueno el ahorro, descuenta el tiempo de revisión humana, la formación y las horas que de verdad se reinvierten: es la única cifra que debería convencer a dirección. Lo difícil no es que salgan los números: es conseguir que esas 4 horas sean reales y se aprovechen bien.

## 20.9 Gobernanza ligera

- **Registro de casos de uso** (una hoja): qué, quién, datos que usa, nivel de riesgo, revisión requerida.
- **Revisión trimestral** de la política y de los casos de alto riesgo.
- **Catálogo de Skills y conectores aprobados**, con responsable de cada uno.
- **Canal de dudas e incidencias**.
- **Proceso para proponer nuevos casos de uso** o herramientas.

## 20.10 Errores de implantación

| Error | Consecuencia | Alternativa |
|---|---|---|
| Licencias para todos el primer día | Bajo uso, coste desperdiciado | Piloto primero |
| Prohibir todo por miedo | Uso a escondidas con herramientas no controladas | Política clara y herramientas aprobadas |
| Formación genérica de un día | Olvido en una semana | Sesiones cortas con trabajo real |
| No medir | No se puede justificar ni mejorar | 3–5 indicadores |
| Delegar todo en TI | Casos de uso que no responden al negocio | Responsable de negocio + TI |
| Automatizar procesos rotos | Errores más rápidos | Primero definir el proceso |

## 20.11 Plantilla de plan de implantación (90 días)

| Semanas | Hito |
|---|---|
| 1–2 | Plan elegido, política aprobada, responsable nombrado, grupo motor seleccionado |
| 3–8 | Piloto: taller, casos de uso, seguimiento semanal, biblioteca inicial |
| 9 | Evaluación del piloto: métricas, aprendizajes, decisión de despliegue |
| 10–13 | Despliegue al primer departamento con formación específica |
| Continuo | Un departamento nuevo cada 2–4 semanas; revisión trimestral |

## 20.12 Caso: implantación en un despacho profesional de 12 personas

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

**Situación:** asesoría con 12 personas (fiscal, laboral, contable). Tres empleados usaban IA por su cuenta con cuentas personales; la dirección estaba preocupada por la confidencialidad.

**Semanas 1–2.** Elección de un plan de equipo con garantías de privacidad, política de una página ("nunca datos de clientes en cuentas personales; en la cuenta corporativa, anonimizar siempre que sea posible; toda comunicación al cliente revisada por el responsable de la cuenta"). Responsable: la socia más interesada, con 3 horas semanales asignadas.

**Semanas 3–8. Piloto** con 5 personas (una por área más recepción). Casos de uso:

- Emails a clientes explicando novedades normativas (verificadas por el técnico).
- Primera revisión de la documentación que envían los clientes (Skill con checklist por tipo de trámite).
- Actas de reuniones con clientes.
- Respuestas a consultas frecuentes por email.
- Análisis de extractos para la contabilidad (en entorno corporativo).

**Resultados del piloto** (ilustrativos): unas 5 horas semanales ahorradas por persona; errores detectados antes gracias a la checklist; clientes más satisfechos por la rapidez de respuesta.

**Semanas 9–13. Despliegue** al resto del equipo con 4 sesiones de formación usando casos del propio despacho y la biblioteca de Skills creada en el piloto.

**Aprendizajes:**

- El miedo inicial ("¿nos va a sustituir?") se disipó cuando el tiempo ahorrado se dedicó a asesoramiento de más valor, que además se factura mejor.
- La Skill de revisión documental fue la más valorada: convirtió el conocimiento de los técnicos más veteranos en un procedimiento que todos aplican igual.
- La verificación de normativa nunca se delega: está escrita en la política y en cada Skill.

## 20.13 Resumen
- Las implantaciones fracasan por formación genérica, miedo, falta de reglas y falta de responsable.
- Política de una página, piloto con grupo motor, despliegue por departamentos.
- Formación con trabajo real, corta y frecuente.
- Mide adopción e impacto; gobierna con ligereza.
- Para dirección: plantillas de coste total, riesgos, proveedores, RACI e incidentes en el Anexo K.
