# Capítulo 18. Errores, límites, seguridad y ética

> **En este capítulo aprenderás:** los límites reales de Claude, cómo detectar y evitar errores, cómo proteger tus datos y los de tus clientes, y cómo usar la IA de forma responsable y legal.

🎬 **Vídeo 18.1** — "Los 10 errores que veo en todos los usuarios de IA" · *en la zona de lectores*

---

## 18.1 Límites que debes conocer

| Límite | Cómo se manifiesta | Qué hacer |
|---|---|---|
| Alucinaciones | Datos, citas o referencias inventadas con seguridad | Fuentes, búsqueda web, verificar lo crítico |
| Fecha de corte | Desconoce lo reciente | Búsqueda web o darle la información |
| Cálculo "de cabeza" | Errores en operaciones largas | Herramienta de análisis / código |
| Contexto saturado | Olvida instrucciones en chats largos | Relevo a chat nuevo |
| Complacencia | Darte la razón | Pedir crítica explícita |
| Sesgos | Respuestas sesgadas en temas sensibles | Pedir perspectivas múltiples, revisar |
| Conteo y formato estricto | Fallar en "exactamente 47 palabras" | Validar con código o aceptar aproximación |

## 18.2 Los 10 errores más comunes

1. Confiar en datos concretos sin verificarlos.
2. Prompts de una línea para tareas complejas.
3. No dar ejemplos.
4. Arrastrar conversaciones eternas.
5. Corregir con "no, así no" en lugar de editar el prompt.
6. Publicar texto generado sin pasarlo por tu voz.
7. Subir información confidencial sin revisar la política de privacidad.
8. Dar permisos amplios a agentes sin supervisión.
9. No guardar lo que funciona (prompts, Skills).
10. Pensar que el modelo es el problema cuando el problema es el contexto.

## 18.3 Detectar errores: el protocolo de verificación

Para cualquier contenido que vaya a publicarse o a usarse en una decisión:

1. **Datos y cifras:** ¿de dónde salen? Comprueba la fuente.
2. **Citas y referencias:** abre el enlace o busca la obra. ¿Existe? ¿Dice eso?
3. **Nombres, fechas, leyes, precios:** verificación externa siempre.
4. **Código:** ¿se ha ejecutado? ¿hay tests?
5. **Pregunta de control:** *"¿Qué partes de tu respuesta son más inciertas y por qué?"*

## 18.4 Privacidad y protección de datos

- **Conoce tu plan.** 📅 En los planes individuales (gratuito, Pro, Max, Ultra) eliges si tus conversaciones se usan para entrenar; en Team, Enterprise y la API no se usan por defecto. Pero hay una diferencia más importante: en los planes individuales el proveedor no actúa como **encargado del tratamiento** de tu empresa, porque no hay contrato de encargo. **Meter ahí datos de clientes o empleados es comunicárselos a un tercero sin base jurídica.**
- **Datos personales de terceros (RGPD en Europa):** clientes, empleados, alumnos, pacientes. Necesitas base legal, informar a los afectados y un plan de empresa con acuerdo de tratamiento de datos (DPA), en el que también figuren los subencargados y las transferencias internacionales.
- **Seudonimizar no es anonimizar:** cambiar "María López" por "Cliente A" reduce riesgos, pero si con el resto de datos se puede identificar a la persona, sigue siendo un dato personal y se aplica el RGPD.
- **Datos de salud, menores y otras categorías especiales** (art. 9 RGPD): necesitan una excepción legal concreta y casi siempre una evaluación de impacto. El acuerdo con el proveedor no basta por sí solo.
- **Secretos:** nunca pegues contraseñas ni claves API en un chat.
- **Documentos de clientes:** pide permiso o revisa contratos de confidencialidad.

## 18.5 Seguridad con agentes y conectores

- **Inyección de prompts:** contenido externo (webs, correos, documentos) puede intentar dar órdenes a Claude. Mantén la confirmación humana para acciones sensibles.
- **Principio de mínimo privilegio:** solo los permisos necesarios.
- **Skills, plugins y servidores MCP:** solo de fuentes de confianza, revisando el contenido.
- **Registros:** que quede constancia de lo que hacen los agentes.

## 18.6 Propiedad intelectual y transparencia

- **Derechos sobre lo generado:** la regulación varía por país y sigue evolucionando. En general, cuanto mayor es tu aportación creativa (selección, edición, contenido propio), más sólida es tu posición. Consulta a un abogado para casos comerciales importantes.
- **No copies estilos protegidos ni obras de terceros** ni pidas reproducir textos con derechos.
- **Transparencia:** en algunos contextos (academia, periodismo, ciertas plataformas, publicidad) debes declarar el uso de IA. El Reglamento Europeo de IA obliga desde agosto de 2026 a avisar cuando alguien habla con una IA y a marcar ciertos contenidos sintéticos (tabla al final de esta sección).

### El Reglamento Europeo de IA, en fechas

📅 Calendario a diciembre de 2026, tras la modificación de 2026 conocida como *Digital Omnibus*. Contrástalo con el texto oficial (DOUE) o con la AESIA antes de tomar decisiones: puede volver a cambiar.

| Desde | Qué se aplica | Qué significa para ti |
|---|---|---|
| 2 feb. 2025 | Prácticas prohibidas y **alfabetización en IA** (art. 4) | Si tu empresa usa IA, debe formar a quien la usa. Prohibido, entre otras cosas, el reconocimiento de emociones en el trabajo y en la educación |
| 2 ago. 2025 | Obligaciones de los modelos de IA de uso general | Afectan sobre todo a quien desarrolla los modelos |
| 2 ago. 2026 | **Transparencia** (art. 50) | Avisar de que se habla con una IA (chatbots) y marcar el contenido sintético, como imágenes, audio o vídeo realistas |
| 2 dic. 2027 | Sistemas de **alto riesgo** del Anexo III (empleo, educación, crédito, servicios esenciales…) | Requisitos estrictos para quien los ofrece y para quien los usa |
| 2 ago. 2028 | Alto riesgo ligado a productos regulados (Anexo I) | Maquinaria, productos sanitarios, juguetes… |

La autoridad de referencia en España es la **AESIA** (Agencia Española de Supervisión de la Inteligencia Artificial).

## 18.7 Uso ético

- No uses IA para engañar: reseñas falsas, testimonios inventados, suplantación.
- Responsabilidad: firmas lo que publicas; el error de la IA es tu error.
- Personas afectadas: en decisiones sobre personas (contratación, evaluación, crédito), la IA asiste, el humano decide y responde.
- Respeta las normas de uso de Anthropic.

## 18.8 Cómo piensa Anthropic sobre la seguridad (y por qué te importa)

Anthropic publica los principios que guían el comportamiento de Claude (su "constitución") y políticas de uso. Entenderlas te ayuda a saber por qué Claude a veces rechaza algo o pide contexto. Si una petición legítima es rechazada, normalmente basta con **explicar tu contexto real y el propósito**: quién eres, para qué lo necesitas y qué harás con el resultado. Inventarse un contexto para sortear los límites incumple las políticas de uso y puede costarte la cuenta.

## 18.9 Casos reales de errores (y cómo se habrían evitado)

Estos tipos de incidentes se han repetido muchas veces en distintas empresas y profesiones. Los presentamos de forma genérica.

**La cita que no existía.** Un profesional presentó un escrito con referencias a resoluciones que el asistente de IA había "recordado" con todo detalle: número, fecha, fragmento literal. No existían. *Prevención:* toda referencia se verifica en la fuente oficial antes de usarla. Sin excepciones.

**El precio inventado.** Un chatbot de atención al cliente prometió un descuento que la empresa no ofrecía y el cliente exigió que se cumpliera. *Prevención:* el prompt de sistema prohíbe prometer precios o compensaciones; los precios solo pueden venir de una herramienta conectada a la fuente oficial; escalado a humano para cualquier compensación.

**El email enviado a quien no debía.** Un flujo automático redactaba y **enviaba** respuestas. Un correo de un proveedor con instrucciones confusas hizo que se enviara información interna. *Prevención:* modo borrador para todo lo que sale fuera; listas de destinatarios permitidos; nunca dar autonomía de envío en flujos que leen contenido de terceros.

**El análisis con un cálculo "a ojo".** Un informe financiero incluía un porcentaje calculado mentalmente por el modelo, con un error de varios puntos. *Prevención:* cálculos siempre con la herramienta de análisis o con código; pedir que muestre el cálculo.

**El contenido que sonaba a todos los demás.** Una marca publicó durante meses contenido generado sin revisión. El alcance cayó y los comentarios empezaron a señalar que "parecía escrito por un robot". *Prevención:* manual de voz, aportación personal en cada pieza, Skill de humanización y revisión humana.

**El dato confidencial en una cuenta personal.** Un empleado subió un documento estratégico a su cuenta personal gratuita de un asistente de IA para resumirlo. *Prevención:* política clara, herramientas corporativas aprobadas y formación.

## 18.10 Señales de alarma en una respuesta

Desconfía especialmente cuando veas:

- **Precisión sospechosa** en datos que no le has dado (cifras exactas, fechas concretas, citas literales).
- **Referencias muy convenientes** que encajan perfectamente con lo que querías oír.
- **Tono de certeza absoluta** en temas discutidos.
- **Respuestas que cambian** si repites la pregunta (indica incertidumbre).
- **Datos "recientes"** sin búsqueda web activada.
- **Código que "debería funcionar"** pero no se ha ejecutado.

## 18.11 Seguridad práctica: configuración recomendada

| Ámbito | Configuración |
|---|---|
| Cuenta | Autenticación en dos pasos; plan adecuado para datos profesionales |
| Privacidad | Revisar si tus chats se usan para mejorar modelos y decidir conscientemente |
| Projects | Separar clientes; no mezclar información confidencial de varios clientes |
| Conectores | Solo los necesarios; revisar permisos cada trimestre; desconectar los que no uses |
| Claude Code | Permisos acotados; sin acceso a carpetas con secretos; git para poder deshacer |
| API | Claves en variables de entorno o gestor de secretos; límites de gasto; rotación de claves |
| Agentes | Modo borrador; registro; confirmación humana en acciones irreversibles |
| Skills/plugins | Solo de fuentes de confianza; revisar contenido y scripts |

## 18.12 Accesibilidad e inclusión

La IA puede ser una gran herramienta de inclusión, y también reproducir exclusiones si no se cuida:

- **A favor:** lectura fácil, resúmenes, dictado por voz, descripción de imágenes, traducción, apoyo a personas con dislexia o TDAH para organizar tareas.
- **Precauciones:** revisar que los textos generados usan lenguaje inclusivo cuando corresponde, que las imágenes y ejemplos representan la diversidad de tu público, y que los productos que construyes (webs, Artifacts) son accesibles (contraste, textos alternativos, navegación con teclado). Pide explícitamente: *"Revisa la accesibilidad de esta página según WCAG y corrige los problemas."*

## 18.13 Impacto ambiental

Entrenar y usar modelos grandes consume energía. Sin dramatizar ni ignorarlo, buenas prácticas que además ahorran dinero:

- Usa el modelo adecuado: no el más grande para todo.
- Evita regenerar decenas de veces: mejor un buen prompt.
- Usa caché y lotes en la API.
- No automatices por automatizar.

## 18.14 Preguntas frecuentes

**¿Puedo fiarme de Claude para temas médicos o legales?**
Para entender, prepararte y hacer mejores preguntas, sí es muy útil. Para decidir, consulta a un profesional. Y verifica cualquier dato concreto.

**¿Es legal usar textos generados por IA en mi web o mis libros?**
En general, sí, aunque la protección por derechos de autor de lo generado puede ser limitada según el país. Tu aportación creativa refuerza tu posición. Revisa también las políticas de cada plataforma donde publiques.

**¿Qué hago si Claude rechaza algo legítimo?**
Explica el contexto profesional y el propósito. Si sigue sin poder ayudarte, reformula la tarea o divídela; a veces el rechazo se debe a cómo está formulada la petición.

## 18.15 Resumen
- Conoce los límites: alucinaciones, fecha de corte, cálculos, contexto, complacencia.
- Verifica lo crítico con el protocolo de verificación.
- Privacidad: plan adecuado, anonimizar, nada de secretos.
- Agentes y conectores: mínimo privilegio, borradores y confirmación humana.
- Responsabilidad, transparencia y honestidad: firmas lo que publicas.

