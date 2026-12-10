# Capítulo 14. Desarrollo de software

> **En este capítulo:** cómo trabajan con Claude los equipos de desarrollo más productivos: del prototipo al código en producción, revisión, depuración, documentación y migraciones.

🎬 **Vídeo 14.1** — "Flujo profesional con Claude Code en un proyecto real" · *en la zona de lectores*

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

## Caso 14.9 — Especificación antes de código: ejemplo

Un buen documento de especificación es la mejor inversión en un proyecto con Claude. Ejemplo para una funcionalidad de "cupones de descuento" en una tienda:

```markdown
# Funcionalidad: cupones de descuento

## Objetivo
Permitir a marketing crear cupones para campañas sin pedir cambios a desarrollo.

## Reglas
- Tipos: porcentaje (1–90 %) o importe fijo.
- Opcional: importe mínimo de pedido, fecha de inicio/fin, usos máximos
  totales y por cliente, productos o categorías excluidos.
- Un solo cupón por pedido.
- No acumulable con productos ya rebajados (configurable).

## Casos límite
- Cupón caducado → mensaje "Este cupón caducó el DD/MM".
- Pedido por debajo del mínimo → indicar cuánto falta.
- Descuento fijo mayor que el total → total 0, nunca negativo.
- Dos pestañas aplicando el último uso disponible a la vez → solo uno.

## Criterios de aceptación
- Tests para cada regla y caso límite.
- Panel de administración para crear/editar/desactivar.
- Registro de cada uso (pedido, cliente, importe descontado).
```

Con esto, Claude Code puede planificar, escribir los tests y implementar con muy pocas idas y vueltas. Sin esto, tendrás que descubrir cada caso límite en producción.

💡 **Truco:** pide a Claude que te ayude a escribir la especificación: *"Entrevístame para escribir la especificación de [funcionalidad]. Céntrate en casos límite y en lo que puede salir mal."*

## Caso 14.10 — Trabajar con código heredado (legacy)

```text
Este módulo tiene 8 años, sin tests y nadie lo entiende bien.
1. Explícame qué hace, con un diagrama.
2. Escribe tests de caracterización que capturen el comportamiento
   ACTUAL (aunque parezca incorrecto); no cambies código.
3. Lista los riesgos y propón una refactorización por pasos pequeños,
   cada uno verificable con los tests.
```

Los tests de caracterización son la red de seguridad: después puedes refactorizar con confianza.

## Caso 14.11 — Rendimiento

```text
Esta página tarda 4 segundos en cargar. Mide primero (perfilado,
consultas a base de datos, tamaño de recursos), identifica los 3
cuellos de botella principales con datos, y propón cambios ordenados
por impacto/esfuerzo. No optimices nada sin medir antes y después.
```

## Caso 14.12 — Infraestructura y despliegue

Claude Code puede escribir configuraciones de contenedores, flujos de integración continua y scripts de despliegue. Precauciones:

- Revisa **especialmente** todo lo que toque permisos, redes y secretos.
- Nunca pegues credenciales de producción en el chat; usa variables de entorno y gestores de secretos.
- Prueba en un entorno de pruebas antes que en producción.
- Usa un hook o permisos para impedir comandos destructivos contra producción.

## Caso 14.13 — Aprender un lenguaje o framework nuevo

```text
Soy desarrollador de [lenguaje que conozco] y necesito ser productivo
en [nuevo] en dos semanas. Explícame [nuevo] comparándolo con lo que
ya sé: equivalencias, diferencias que suelen confundir, convenciones
de la comunidad. Después, propón un proyecto pequeño para practicar
y revisa mi código como lo haría un experto en [nuevo].
```

## 14.3 Un día de un desarrollador con Claude Code

- **9:00** — Lee los resúmenes que dejaron por la noche las sesiones en la nube que lanzó ayer: dos PR listas para revisar, una que se atascó (con explicación del bloqueo).
- **9:30** — Revisa las PR con ayuda de un subagente revisor. Aprueba una, pide cambios en otra.
- **10:30** — Nueva funcionalidad: escribe la especificación con Claude (entrevista), modo plan, ajusta el plan, ejecuta. Mientras tanto, en otra terminal, otra sesión investiga un error reportado por un cliente.
- **13:00** — El error tenía causa raíz en una condición de carrera. Claude escribió un test que lo reproduce y la corrección. Lo revisa con cuidado: es código delicado.
- **15:00** — Reunión de arquitectura: usa Claude para preparar una comparativa de dos enfoques con pros, contras y riesgos.
- **17:00** — Lanza dos tareas en la nube para la noche (actualizar dependencias y ampliar la documentación) con instrucciones claras de verificación.

Su trabajo ha cambiado: menos teclear, más especificar, revisar y decidir.

## 14.4 Errores típicos
- Aceptar código que no entiendes.
- Pedir "arregla los tests" sin ver si el test o el código es el que está mal (Claude podría modificar el test para que pase: indícale que no lo haga).
- Sesiones eternas: limpia contexto entre tareas.
- No dar forma de verificar: tests, capturas, comandos de comprobación.

## 14.5 Plantilla de CLAUDE.md para equipos de desarrollo

```markdown
# [Proyecto]

## Arquitectura
- Backend: [framework], en /api. Frontend: [framework], en /web.
- Base de datos: [motor]; migraciones en /api/migrations.
- Documentación de arquitectura: docs/arquitectura.md

## Comandos
- Instalar: `[...]`
- Tests unitarios: `[...]` (deben pasar antes de cualquier commit)
- Tests e2e: `[...]` (lentos; solo si se toca el flujo de pago o registro)
- Lint y formato: `[...]`

## Convenciones
- Nombres en inglés en el código; comentarios y commits en español.
- Toda función pública con tipos y docstring.
- Errores: nunca silenciar excepciones; usar el logger del proyecto.
- Commits: `tipo(ámbito): descripción` (feat, fix, refactor, docs, test).

## Reglas
- No modificar migraciones ya aplicadas: crear una nueva.
- No tocar /infra sin pedir confirmación.
- No desactivar ni modificar tests para que pasen: si un test falla,
  investigar si el error está en el código o en el test y preguntar.
- Antes de terminar: tests + lint + resumen de cambios y riesgos.

## Contexto de negocio
- Usuarios principales: [x]. Lo más crítico: [flujo de pago].
```

## 14.6 Métricas: ¿está funcionando?

Para equipos que adoptan Claude Code, mide de forma honesta:

- **Tiempo de ciclo** (de incidencia abierta a desplegada).
- **Tasa de defectos** en producción (¿sube o baja?).
- **Tiempo dedicado a revisión** (suele subir al principio: es esperable y sano).
- **Satisfacción del equipo.**

No midas líneas de código generadas: más código no es mejor código.

## 14.7 Programar sin ser programador: hasta dónde llegar

Con Claude Code, personas sin formación técnica construyen webs, herramientas internas y automatizaciones. Una guía de prudencia:

| Puedes construir con tranquilidad | Con supervisión técnica |
|---|---|
| Webs informativas y landing pages | Aplicaciones con cuentas de usuario |
| Scripts para tus propios archivos | Cualquier cosa que gestione pagos |
| Paneles con datos propios | Datos personales de clientes |
| Prototipos para validar ideas | Sistemas de los que otros dependen a diario |
| Automatizaciones personales | Integraciones con sistemas críticos de la empresa |

La regla: cuanto mayor es el daño posible si algo falla, más necesaria es la revisión de alguien que entienda el código.

## 14.8 Resumen

- El desarrollador pasa de escribir cada línea a especificar, revisar y decidir.
- Especificación antes de código, tareas pequeñas, tests y revisión humana de todo lo que llega a producción.
- Un buen CLAUDE.md de equipo y métricas reales (calidad, no solo velocidad) son lo que hace que funcione.
- Cuanto mayor es el daño posible si algo falla, más necesaria es la revisión de alguien que entienda el código.
