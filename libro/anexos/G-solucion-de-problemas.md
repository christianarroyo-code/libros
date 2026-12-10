# Anexo G. Solución de problemas

Una guía rápida para los problemas más frecuentes. Busca el síntoma y aplica las soluciones en orden.

## Respuestas y calidad

**"Las respuestas son genéricas."**

1. Añade contexto: quién eres, para quién es, para qué se usará (cap. 4.2).
2. Da un ejemplo de lo que te gusta.
3. Pide que te haga preguntas antes de empezar.
4. Usa un Project con tu información.

**"Ignora una de mis instrucciones."**

1. Comprueba que no contradice otra instrucción.
2. Explica el porqué de la instrucción.
3. Muévela a un lugar destacado (inicio o final) y exprésala en positivo.
4. Si el chat es largo, empieza uno nuevo con relevo.
5. Prueba con un modelo superior.

**"Es demasiado largo / demasiado corto."**
Indica la longitud en palabras o párrafos y el motivo ("lo leerán en el móvil"). Para respuestas más cortas en general, ajusta tus preferencias o usa un estilo conciso.

**"Suena a IA."**
Manual de voz, ejemplos tuyos, Skill humanizar-texto (cap. 12.4) y, sobre todo, tu aportación personal.

**"Se inventa datos."**
Dale las fuentes, activa la búsqueda web, pide citas literales y un campo de "dudas", y verifica (cap. 18.3).

**"Me da siempre la razón."**
Pide crítica explícita: "Encuentra los 5 puntos débiles", "Actúa como abogado del diablo", y en tus preferencias: "Si me equivoco, dímelo".

**"Cada vez responde algo distinto."**
Es normal cierta variación. Para consistencia: instrucciones más precisas, ejemplos, plantilla de salida y, para tareas repetidas, una Skill.

## Conversaciones y contexto

**"Se ha olvidado de lo que dijimos al principio."**
La conversación es demasiado larga. Relevo a chat nuevo (cap. 6.11) o, en Claude Code, `/compact` o `/clear`.

**"Me quedo sin mensajes muy pronto."**
Conversaciones más cortas, documentos en Projects en lugar de subirlos repetidamente, modelo adecuado a la tarea, y evita regenerar muchas veces.

**"No recuerda lo que le dije ayer."**
Cada chat empieza de cero salvo memoria o Projects. Guarda lo importante en preferencias, memoria o un Project.

## Projects y Skills

**"El Project no usa mis documentos."**

1. Menciona el documento por su nombre en la petición.
2. Comprueba que el documento tiene texto (no es un escaneado sin texto).
3. Elimina documentos contradictorios o duplicados.
4. Indica en las instrucciones qué documento usar para qué.

**"Mi Skill no se activa."**
Mejora la descripción: qué hace + cuándo usarla + las palabras que usas al pedirlo. Comprueba que está instalada y activada. Como prueba, pídela por su nombre.

**"La Skill se activa cuando no toca."**
Acota la descripción y diferénciala de otras Skills parecidas.

**"La Skill se salta pasos."**
SKILL.md demasiado largo o con instrucciones poco claras. Convierte los pasos en lista numerada con checklist final; mueve el detalle a archivos de referencia.

## Conectores

**"No encuentra mis correos o archivos."**
Comprueba que el conector está activo en esa conversación, que la autorización no ha caducado y que tienes permisos sobre ese recurso. Sé explícito: "Busca en Gmail los correos de [persona] de la última semana".

**"Ha creado algo que no quería."**
Revisa los permisos y activa la confirmación para acciones de escritura. Trabaja en modo borrador.

## Claude Code

**"No sé por dónde empezar."**
Abre Claude Code en una carpeta y escribe: "Explícame qué hay en esta carpeta y qué podríamos hacer con ello".

**"Ha cambiado algo que no debía."**
Si usas git: "Deshaz los cambios del último commit" o vuelve a un punto anterior. Añade la regla a CLAUDE.md o un hook que lo impida.

**"Dice que algo funciona y no funciona."**
Pide verificación explícita: ejecutar tests, abrir la web y hacer capturas, ejecutar el script con datos reales. Incluye en CLAUDE.md: "Antes de dar una tarea por terminada, verifica que funciona".

**"Se atasca en un bucle de intentos."**
Interrumpe (Esc), pide que explique qué ha intentado y por qué falla, y que proponga un enfoque distinto. A veces es mejor `/clear` y replantear la tarea con más contexto.

## API y automatizaciones

**"Error de autenticación."**
Revisa la clave, que esté en la variable de entorno correcta y que la cuenta tiene saldo o método de pago.

**"Error de límite de uso (rate limit)."**
Espera y reintenta con pausas crecientes; para volumen, usa la API de lotes.

**"El JSON a veces viene mal formado."**
Usa salidas estructuradas, da el esquema exacto y valida en tu código.

**"El coste es mayor de lo previsto."**
Modelo más pequeño donde sea posible, caché de prompts, lotes, `max_tokens` ajustado y prompts más concisos (cap. 11.6).
