# Decisiones que necesito de ti

Actualizado el 22/12/2026. Las marcadas con ⛔ bloquean la siguiente fase.

## 0. Urgente (seguridad y cuota)
1. ✅ **Hecho 21/12/2026:** contraseña de aplicación rotada y guardada como secreto de red del entorno «libros». Ya no aparece en ningún prompt. Queda pendiente la clave de Supabase de la tarea del jardín (es una clave anon, de bajo riesgo).
2. ✅ **Hecho 21/12/2026:** tareas repartidas de lunes a viernes y panel y análisis en Sonnet. Ver [04-sistema-existente.md](04-sistema-existente.md).
3. **Plan de Claude** que tienes (Pro, Max 5x o Max 20x). Define cuántas tareas con Opus caben.

## A. Infraestructura y privacidad
4. ⛔ **Repositorio privado.** `libros` es **público**. Propongo crear `ai-agency` privado y mover allí `AI-AGENCY/`. Memoria, informes y leads no pueden ir a un repositorio público.
5. **Escenario de coste:** recomiendo A (0 € extra).
6. ✅ **Hecho:** chrisarroyo.com accesible desde el entorno «libros» con el secreto (`/status` responde 200).

## B. Accesos
7. **Bot de Telegram** (@BotFather): token a secretos de GitHub, para el resumen de las 09:00 y las alertas.
8. **Cuenta de servicio de Google:** ya **no** hace falta para chrisarroyo.com (tu endpoint `/ga` y `/stats` lo cubre). Solo para clientes, más adelante.
9. **El 403 de Jetpack:** es el cortafuegos de Webempresa. ¿Lo dejamos así (la API propia funciona) o pides que permitan WordPress.com?

## C. Contenido y proyectos
10. ✅ **Decidido 21/12/2026:** @zarpitas.colorea pasa a ser Replicante. Recordatorios de «Peques a colorear» desactivados.
11. **¿Siguen automáticas las publicaciones del blog?** Las tareas «Contenidos mensuales» y «Alerta semanal» programan entradas sin aprobación, por decisión tuya anterior. Tu prompt de la agencia pide borrador + aprobación. Opciones: a) seguir automático y recibir el resumen; b) programar como borrador y aprobar desde Telegram.
12. **Metricool:** ¿sigue activa la suscripción? La estrategia de Replicante dice que la cancelaste, pero el conector aún responde. Si no, Replicante se programa en TikTok Studio.
13. **Tono de Replicante:** confirmo que manda la estrategia de IA práctica y no el tono satírico del prompt original.
14. **Imágenes:** se mantiene `covers.py` (plantillas de marca, gratis). Higgsfield solo si lo pides.

## D. Notificaciones
15. **Canal:** Telegram para alertas y resumen diario; Gmail para informes semanales y mensuales. Hoy tus tareas avisan por notificación de Claude y correo.

## E. Clientes y negocio
16. **Listado de las 51 webs** (dominio + mantenimiento contratado) para el Webmaster.
17. **Comercial:** zona, sectores prioritarios (en el blog ya aparecen clínicas dentales, academias, industria, eventos, comercio local) y precios orientativos.
18. **Límite de gasto mensual** para API y créditos (propuesta: 0 € en A).
19. **Inferencia externa (NaN Builders, 70 €/mes):** descartado por ahora (22/12/2026). No resuelve el límite de uso de Claude y la calidad en español es peor para el blog. Revisar en la fase 3 frente a la API de Claude por uso, si los scripts necesitan un modelo para tareas sencillas.
