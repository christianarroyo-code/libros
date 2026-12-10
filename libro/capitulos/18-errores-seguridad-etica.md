# Capítulo 18. Errores, límites, seguridad y ética

> **En este capítulo aprenderás:** los límites reales de Claude, cómo detectar y evitar errores, cómo proteger tus datos y los de tus clientes, y cómo usar la IA de forma responsable y legal.

🎬 **Vídeo 18.1** — "Los 10 errores que veo en todos los usuarios de IA" · [QR]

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

- **Conoce tu plan:** las condiciones de uso de datos difieren entre planes de consumo, de empresa y API. Revisa la configuración de privacidad y la política vigente. ⚠️ **VERIFICAR**
- **Datos personales de terceros (RGPD en Europa):** clientes, empleados, alumnos, pacientes. Necesitas base legal y, en entornos profesionales, normalmente un plan empresarial con acuerdo de tratamiento de datos. Anonimiza siempre que puedas.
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
- **Transparencia:** en algunos contextos (academia, periodismo, ciertas plataformas, publicidad) debes declarar el uso de IA. El Reglamento Europeo de IA impone obligaciones de transparencia en determinados casos. ⚠️ **VERIFICAR** el estado de aplicación en 2027.

## 18.7 Uso ético

- No uses IA para engañar: reseñas falsas, testimonios inventados, suplantación.
- Responsabilidad: firmas lo que publicas; el error de la IA es tu error.
- Personas afectadas: en decisiones sobre personas (contratación, evaluación, crédito), la IA asiste, el humano decide y responde.
- Respeta las normas de uso de Anthropic.

## 18.8 Cómo piensa Anthropic sobre la seguridad (y por qué te importa)

Anthropic publica los principios que guían el comportamiento de Claude (su "constitución") y políticas de uso. Entenderlas te ayuda a saber por qué Claude a veces rechaza algo o pide contexto. Si una petición legítima es rechazada, normalmente basta con **explicar el contexto y el propósito**: "Soy profesor de seguridad informática y preparo un ejercicio para mi clase…".

✍️ **TU EXPERIENCIA** — *Un error real que cometiste con la IA y lo que aprendiste.*
