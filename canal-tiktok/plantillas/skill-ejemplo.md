# SKILL (Short 103) · mensaje privado

¡Hola! Aquí tienes una Skill de ejemplo para que la pruebes. Crea una carpeta llamada `acta-reunion`, guarda dentro este texto como `SKILL.md`, comprime la carpeta en un .zip y súbela en Claude › Ajustes › Capacidades › Skills.

```markdown
---
name: acta-reunion
description: Redacta el acta de una reunión a partir de notas, una transcripción o un audio transcrito. Úsala cuando el usuario pida un acta, un resumen de reunión o las tareas que salieron de una reunión.
---

# Acta de reunión

Con las notas que te den, escribe el acta siempre con este formato:

1. **Datos:** fecha, asistentes y duración (si no aparecen, pregunta).
2. **Decisiones:** lo que se acordó, una por línea.
3. **Tareas:** tabla con tarea, responsable y fecha límite.
4. **Pendiente:** lo que quedó sin decidir.

Reglas:
- Español de España, frases cortas y sin adornos.
- No inventes nombres, fechas ni acuerdos. Si falta un dato, escribe «sin indicar».
- Máximo una página.
```

Pruébala en un chat nuevo: «Hazme el acta de esta reunión» y pega tus notas.
