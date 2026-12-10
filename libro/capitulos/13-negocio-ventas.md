# Capítulo 13. Negocio, ventas y emprendimiento

> **En este capítulo:** casos prácticos para validar ideas, planificar, vender, negociar, gestionar finanzas y operar un negocio con Claude como consejero.

🎬 **Vídeo 13.1** — "Valida una idea de negocio en una hora con Claude" · *en la zona de lectores*

---

## Caso 13.1 — Validar una idea de negocio

```text
Idea: [descripción]. Mi situación: [recursos, habilidades, tiempo, dinero].
Actúa como inversor escéptico con experiencia en [sector].
1. Las 5 suposiciones críticas de las que depende el éxito.
2. Cómo validar cada una en 2 semanas con menos de 200 €.
3. Busca en la web competidores y alternativas actuales.
4. Riesgos que no estoy viendo.
5. Veredicto sincero y qué cambiarías.
```

## Caso 13.2 — Plan de negocio vivo

Crea un Project "Mi negocio" con tus números y documentos. Pide el plan por secciones (resumen, mercado, propuesta, modelo de ingresos, marketing, operaciones, finanzas, riesgos). Para las finanzas, usa la herramienta de análisis: *"Construye un modelo financiero a 24 meses en Excel con tres escenarios. Supuestos editables en una hoja aparte."*

## Caso 13.3 — Fijar precios

```text
Vendo [producto/servicio] a [público]. Costes: [x]. Competencia: [precios].
Valor para el cliente: [qué gana o ahorra].
Propón estrategia de precios: modelo (único, suscripción, niveles),
3 niveles con nombre, contenido y precio, anclaje, y cómo comunicarlo.
Justifica con psicología de precios, sin trucos engañosos.
```

## Caso 13.4 — Preparar una llamada de venta

Con búsqueda web o conector de CRM:

```text
Tengo una llamada con [persona], [cargo] en [empresa].
Investiga la empresa (noticias, situación, retos del sector).
Prepárame: 3 hipótesis sobre sus problemas, 8 preguntas de
descubrimiento, objeciones probables con respuesta, y cómo conectar
nuestro servicio [x] con sus prioridades.
```

## Caso 13.5 — Role-play de negociación

```text
Vamos a simular una negociación. Tú eres [rol: comprador de una
cadena de tiendas / cliente que quiere descuento / inversor].
Sé duro pero realista. Mi objetivo: [x]. Mi límite: [x].
Juega tu papel sin ayudarme. Cuando escriba "PAUSA", sal del
personaje y evalúa lo que hice bien y mal.
```

💡 **Truco:** practícalo por voz en la app móvil para que sea más realista.

## Caso 13.6 — Propuesta comercial

Usa la Skill "propuesta-comercial" del kit (🧰). O el prompt: problema del cliente en sus palabras → solución → resultados esperados → 3 opciones de precio → próximos pasos → validez.

## Caso 13.7 — Respuesta a objeciones

```text
Lista las 15 objeciones más comunes para [producto] en [mercado].
Para cada una: qué hay realmente detrás, respuesta corta (1 frase),
respuesta larga (con ejemplo o dato), y qué NO decir.
```

## Caso 13.8 — Análisis financiero rápido

Sube tu exportación contable o extractos (anonimizados si es necesario):

```text
Analiza estos movimientos de los últimos 12 meses. Categoriza gastos,
detecta suscripciones recurrentes, gastos que han crecido, estacionalidad
de ingresos, y calcula margen y punto de equilibrio. Propón 5 ahorros
concretos. Usa la herramienta de análisis y genera gráficos.
```

⚠️ **Cuidado:** Claude ayuda a entender y preparar; para impuestos y decisiones fiscales, valida con tu asesor.

## Caso 13.9 — Procesos y manuales (SOP)

```text
Te voy a explicar cómo hago [proceso] de forma desordenada.
Conviértelo en un procedimiento operativo: objetivo, responsable,
herramientas, pasos numerados, checklist de calidad, errores comunes.
[explicación o transcripción de un audio tuyo]
```

💡 Estos SOP son la base perfecta para Skills (capítulo 7) y para delegar en personas.

## Caso 13.10 — Atención al cliente

Project con políticas y catálogo + instrucciones: *"Redacta respuestas empáticas, resolutivas, máximo 120 palabras; si el caso implica reembolso mayor de X €, indica que lo revisará un humano."*

## Caso 13.11 — Contratación

Oferta de empleo inclusiva y atractiva → criterios de evaluación → preguntas de entrevista por competencia → rúbrica de puntuación → plan de onboarding de 30–60–90 días.

⚠️ La rúbrica la aplica una persona. No pases currículums ni entrevistas por Claude para puntuar u ordenar candidatos: es un uso de alto riesgo según la normativa europea y tiene implicaciones de protección de datos (detalles en la sección 17.7).

## Caso 13.12 — Consejo de administración virtual

```text
Simula una reunión de consejo con 4 perfiles: CFO prudente,
director de marketing ambicioso, cliente exigente, y mentor con
experiencia en startups. Les presento esta decisión: [x].
Que cada uno argumente, que debatan entre ellos, y cierra con
una síntesis y recomendación.
```

## Caso 13.13 — Ejemplo desarrollado: validar un servicio nuevo

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

**Situación:** Carmen tiene una gestoría con 120 clientes autónomos. Se plantea lanzar "Gestoría + asesor financiero": además de los impuestos, una revisión trimestral de finanzas personales y del negocio, por 40 € más al mes.

**Paso 1 — Suposiciones críticas** (prompt del caso 13.1). Claude identifica:

1. Los autónomos perciben un problema de gestión financiera (no solo fiscal).
2. Están dispuestos a pagar 40 € más.
3. Carmen puede dar el servicio sin ampliar plantilla hasta 30 clientes.
4. No canibaliza ni confunde su servicio actual.
5. Tiene autorización y capacitación para dar ese tipo de asesoramiento. ⚠️ (Claude lo señala como riesgo regulatorio a verificar.)

**Paso 2 — Experimentos baratos:**

- Encuesta de 5 preguntas a sus 120 clientes (Claude la redacta evitando preguntas sesgadas).
- 10 llamadas de 15 minutos con un guion de descubrimiento.
- Página de "lista de espera" con precio visible, enviada a los clientes.

**Paso 3 — Análisis de resultados:** sube las respuestas de la encuesta y las notas de las llamadas. Claude encuentra que el problema real no es "gestión financiera" sino "no sé cuánto puedo sacar del negocio cada mes sin que me falte para impuestos". Propone reformular el servicio como "Tu sueldo de autónomo: cuánto puedes pagarte cada mes sin sustos" y un precio de entrada menor.

**Paso 4 — Decisión:** Carmen lanza un piloto con 15 clientes. Claude le prepara la plantilla de informe trimestral (que luego convierte en Skill).

Lo que hizo Claude: estructurar, cuestionar, redactar y analizar. Lo que hizo Carmen: hablar con clientes, decidir y asumir el riesgo.

## Caso 13.14 — Pitch para inversores o socios

```text
Prepara un pitch de 10 diapositivas para [proyecto] dirigido a
[inversores ángel / banco / socio]. Para cada diapositiva: título que
sea una afirmación (no un tema), 3 puntos máximo, qué gráfico o imagen
iría, y lo que diría en voz alta (60 segundos). Después, simula ser un
inversor escéptico y hazme las 10 preguntas más duras.
```

Practica las respuestas por voz con la app móvil.

## Caso 13.15 — Análisis de contratos con proveedores o clientes

```text
<contrato>[...]</contrato>
Soy [la parte que contrata / la que presta el servicio]. Analiza:
1. Obligaciones de cada parte (tabla).
2. Plazos, renovaciones automáticas y preaviso.
3. Penalizaciones y limitación de responsabilidad.
4. Cláusulas inusuales o desequilibradas en mi contra.
5. Qué negociaría y cómo lo pediría (redacción alternativa).
6. Preguntas para mi abogado.
```

⚠️ Útil para preparar la revisión; no sustituye el asesoramiento jurídico en contratos relevantes.

## Caso 13.16 — Estudio de mercado exprés

Con el modo de investigación:
```text
Estudio de mercado de [producto/servicio] en [zona]: tamaño estimado
(indica fuente y método), tendencias de los últimos 2 años, principales
competidores con precios, perfil del cliente, barreras de entrada y
3 oportunidades. Cita fuentes; distingue datos de estimaciones.
```

## Caso 13.17 — Plan de 90 días

```text
Objetivo a 90 días: [x medible]. Recursos: [tiempo, dinero, equipo].
Divide en 3 meses con un hito cada uno, tareas por semana, métrica
de seguimiento semanal, y qué abandonar si a mitad de camino no se
cumple el hito. Formato: tabla semanal.
```

Guárdalo en un Project y cada viernes: *"Esto es lo que hice esta semana: [x]. ¿Voy bien? Ajusta el plan."*

## Caso 13.18 — Email comercial de seguimiento que no molesta

```text
Escribí a [cliente potencial] hace [n] días con [propuesta] y no ha
respondido. Redacta 3 seguimientos espaciados (día 3, día 10, día 21).
Cada uno debe aportar algo nuevo (un dato, un caso, una idea útil),
no "¿has podido ver mi email?". El tercero cierra con elegancia
dejando la puerta abierta. Máximo 80 palabras cada uno.
```

## Caso 13.19 — Análisis de clientes (quién te hace ganar dinero)

Sube la exportación de ventas por cliente:
```text
Analiza mis clientes de los últimos 24 meses: facturación, margen si
está, frecuencia, antigüedad. Segméntalos (por ejemplo, ABC o RFM).
¿Qué porcentaje de clientes genera el 80 % de los ingresos? ¿Qué
tienen en común los mejores? ¿Cuáles están en riesgo de irse?
Propón una acción para cada segmento.
```

## Caso 13.20 — Gestión de cobros sin perder clientes

```text
Tengo estas facturas vencidas: [lista con cliente, importe, días de
retraso, relación con el cliente]. Para cada una, redacta el mensaje
adecuado según el retraso: recordatorio amable (<15 días), seguimiento
firme (15–45 días), último aviso antes de acciones (>45 días), cuidando
la relación con los clientes valiosos. Propón también cambios en mis
condiciones de pago para reducir retrasos en el futuro.
```

## Caso 13.21 — Retención de clientes

```text
Estos son mis clientes que se han dado de baja en el último año con
el motivo que dieron (si lo hay) y su historial: [datos].
1. Patrones comunes antes de la baja (señales de alerta).
2. Qué podríamos haber hecho en cada caso.
3. Un sistema de alertas tempranas con las señales detectables.
4. Email de "recuperación" para exclientes, honesto y sin presión.
```

## Caso 13.22 — Preparar una ronda de preguntas difíciles

Antes de cualquier reunión importante (banco, inversor, cliente grande, socio):
```text
Te paso mi propuesta/plan. Eres [rol de la otra parte] y conoces bien
el sector. Hazme, de una en una, las 10 preguntas más incómodas que
me harías. Después de cada respuesta mía, valórala del 1 al 10 y dime
cómo mejorarla. Al final, resume mis puntos débiles.
```

## El emprendedor con un equipo de IA

Un esquema de Projects y Skills para un negocio pequeño:

| Área | Project | Skills | Conectores |
|---|---|---|---|
| Estrategia | "Consejero de negocio" (Anexo C.5) | — | Drive |
| Ventas | "Comercial" | propuesta-comercial, investigacion-cliente | CRM, correo |
| Marketing | "Marca" | post-linkedin, reciclaje-contenido, humanizar-texto | Redes, email marketing |
| Operaciones | "Procesos" | SOPs como Skills | Gestor de tareas |
| Finanzas | "Números" | informe-mensual | Hoja de facturación |
| Clientes | "Soporte" | respuesta-resenas | Correo, helpdesk |

## Resumen

- Claude sirve para validar ideas, fijar precios, preparar ventas, ordenar procesos y analizar números, siempre con tus datos.
- Las decisiones sobre personas (contratación, evaluación) no se delegan: Claude ayuda a preparar, no a decidir (capítulo 17.7).
- Los contratos y las finanzas se revisan con un profesional antes de firmar o presentar.
