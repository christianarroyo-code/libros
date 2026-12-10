# Anexo B. Kit de Skills

El kit incluye 8 Skills listas para instalar (carpeta `recursos/skills/` y archivos ZIP descargables desde la zona de compradores).

| Skill | Qué hace | Necesita | Capítulo |
|---|---|---|---|
| propuesta-comercial | Propuesta de 2–4 páginas con tres opciones de precio; incluye un script que suma las partidas | Ejecución de código (para el script) | 13 |
| humanizar-texto | Quita patrones típicos de texto generado y devuelve la lista de cambios | — | 12 |
| acta-reunion | Transcripción → acta con decisiones, tareas con responsable y email de seguimiento | — | 16 |
| reciclaje-contenido | 1 contenido largo → unas 20 piezas (blog, posts, carruseles, newsletter, vídeos cortos) | — | 12 |
| post-linkedin | Post con tres ganchos alternativos y formato legible en móvil | — | 12 |
| informe-mensual-cliente | Informe con KPI, comparación, hipótesis y próximos pasos | Herramienta de análisis | 12, 19 |
| investigacion-cliente | Ficha, hipótesis y preguntas antes de una reunión comercial (solo información profesional) | Búsqueda web | 13 |
| guion-video | Guion en dos columnas (texto / visual) con duración por bloque | — | 12 |

Cada Skill trae un **ejemplo de entrada y salida** al final de su `SKILL.md`: léelo antes de usarla y sustitúyelo por uno tuyo cuando la personalices.

## Cómo saber si una Skill se está usando
Pide la tarea con palabras parecidas a las de su descripción ("hazme el acta de esta reunión"). En la app verás que Claude carga la Skill en el proceso de la respuesta. Si no la usa, nómbrala: *"Usa la Skill acta-reunion"*. Si tienes que nombrarla siempre, mejora su `description` (capítulo 7).

## Instalación
1. **App de Claude** (plan de pago, con la ejecución de código activada): en la configuración, apartado de Skills o capacidades, sube el ZIP. 📅 El nombre del menú puede cambiar con las versiones de la app.
2. **Claude Code:** copia la carpeta en `~/.claude/skills/` o en `.claude/skills/` de tu proyecto.
3. Las Skills no se sincronizan entre la app y Claude Code: si usas ambos, instálalas en los dos. Las Skills personalizadas no están disponibles en el plan Free.

## Problemas frecuentes
- **El ZIP no se sube:** comprueba que dentro del ZIP está la carpeta con `SKILL.md`, no los archivos sueltos, y que el `name` cumple las reglas del capítulo 7 (minúsculas, números y guiones).
- **Inventa precios o datos:** revisa que la regla "nunca inventes" está en la Skill y que le has dado tus tarifas.
- **Resultado genérico:** añade ejemplos reales tuyos; es la mejora que más se nota.

## Personalización recomendada (15 minutos por Skill)
1. Añade 1–2 ejemplos reales tuyos en una carpeta `ejemplos/`.
2. Ajusta las reglas de tono a tu marca.
3. Pruébala con un caso real y corrige lo que falle.

Consulta el capítulo 7 para crear las tuyas. El capítulo 7.10 incluye un taller completo con una novena Skill de ejemplo (respuesta-resenas) que puedes reproducir.
