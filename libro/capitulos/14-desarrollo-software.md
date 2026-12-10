# Capítulo 14. Desarrollo de software

> **En este capítulo:** cómo trabajan con Claude los equipos de desarrollo más productivos: del prototipo al código en producción, revisión, depuración, documentación y migraciones.

🎬 **Vídeo 14.1** — "Flujo profesional con Claude Code en un proyecto real" · [QR]

---

## 14.1 El cambio de rol

Con Claude Code, el desarrollador pasa de escribir cada línea a **definir, revisar y dirigir**. Las habilidades que más valen ahora: especificar bien, diseñar arquitectura, saber verificar y entender el código que se entrega.

## Caso 14.1 — Entender un proyecto ajeno

```text
Explora este repositorio y explícame: arquitectura general, flujo de una
petición desde la entrada hasta la base de datos, dependencias clave,
partes frágiles o con deuda técnica. Crea un diagrama (Mermaid).
No modifiques nada.
```

## Caso 14.2 — Funcionalidad nueva, flujo completo

1. **Especificación:** escribe (o pide a Claude que te entreviste para escribir) qué debe hacer, casos límite y criterios de aceptación.
2. **Plan** en modo plan. Revisa y corrige.
3. **Tests primero.**
4. **Implementación** hasta que pasen los tests.
5. **Revisión:** pide a un subagente revisor (contexto limpio) que revise el diff.
6. **Commit** con mensaje claro y PR con descripción.

## Caso 14.3 — Depuración

```text
Este error aparece en producción: [traza]. Pasos para reproducir: [x].
Investiga la causa raíz antes de proponer arreglos. Escribe un test
que reproduzca el fallo, arréglalo y confirma que el test pasa.
```

💡 **Truco:** pide "causa raíz" explícitamente; si no, a veces se arregla el síntoma.

## Caso 14.4 — Revisión de código

En PR de GitHub (con la integración de Claude) o local: *"Revisa este diff buscando bugs, problemas de seguridad, condiciones de carrera y casos límite no cubiertos. Prioriza por gravedad. Nada de comentarios de estilo."*

## Caso 14.5 — Migraciones y refactorizaciones grandes

Para cambios en cientos de archivos: pide un plan por fases, ejecuta una fase, verifica (tests, compilación), commit, siguiente fase. Se pueden paralelizar fases independientes con varias sesiones o subagentes.

## Caso 14.6 — Documentación

```text
Genera documentación para este módulo: README con propósito, instalación,
uso con ejemplos reales, y referencia de la API pública.
Verifica que cada ejemplo funciona ejecutándolo.
```

## Caso 14.7 — Seguridad

Pide revisiones de seguridad enfocadas (inyecciones, autenticación, secretos expuestos, dependencias vulnerables). Claude Code incluye un comando de revisión de seguridad. ⚠️ No sustituye a una auditoría profesional en sistemas críticos.

## Caso 14.8 — Prototipos rápidos

Para validar una idea: *"Prototipo funcional de [app] con [stack simple]. Prioriza que funcione sobre que sea perfecto. Datos de ejemplo realistas."* Después, si se valida, rehacer con calidad de producción.

## 14.2 Buenas prácticas de equipo

- **CLAUDE.md compartido** en el repositorio con convenciones, comandos y reglas.
- **Skills y comandos de equipo** (`.claude/`) versionados.
- **Hooks** para formateo, linters y bloqueo de archivos sensibles.
- **Revisión humana** obligatoria de lo que va a producción.
- **Permisos** acotados en repositorios con secretos o infraestructura.
- **Integración continua:** Claude puede actuar en GitHub Actions para revisar PRs o resolver incidencias etiquetadas.

## 14.3 Errores típicos
- Aceptar código que no entiendes.
- Pedir "arregla los tests" sin ver si el test o el código es el que está mal (Claude podría modificar el test para que pase: indícale que no lo haga).
- Sesiones eternas: limpia contexto entre tareas.
- No dar forma de verificar: tests, capturas, comandos de comprobación.

✍️ **TU EXPERIENCIA** — *Si programas: tu flujo real. Si no: pide a un desarrollador de confianza una entrevista para este capítulo.*
