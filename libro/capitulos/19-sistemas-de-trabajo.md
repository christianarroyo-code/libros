# Capítulo 19. Sistemas de trabajo: de usuario a arquitecto

> **En este capítulo aprenderás:** a combinar todo lo visto (prompts, Projects, Skills, conectores, agentes) en un sistema personal o de equipo que trabaje por ti, con un plan de implantación de 30 días.

🎬 **Vídeo 19.1** — "Mi sistema completo con Claude, por dentro" · *en la zona de lectores*

---

## 19.1 La pirámide del sistema

```
            ┌──────────────┐
            │   Agentes    │  ← trabajan solos (cap. 10)
            ├──────────────┤
            │  Conectores  │  ← acceso a tus datos (cap. 8)
            ├──────────────┤
            │    Skills    │  ← cómo haces las cosas (cap. 7)
            ├──────────────┤
            │   Projects   │  ← contexto por área (cap. 6)
            ├──────────────┤
            │ Preferencias │  ← quién eres (cap. 6)
            ├──────────────┤
            │   Prompting  │  ← la base de todo (cap. 4-5)
            └──────────────┘
```

Cada capa se apoya en la anterior. No empieces por los agentes.

## 19.2 Auditoría de tareas: ¿qué delegar?

Lista todas tus tareas de un mes y clasifícalas:

| Tarea | Horas/mes | Repetitiva (1-5) | Requiere criterio propio (1-5) | Candidata a… |
|---|---|---|---|---|
| Informe mensual de cliente | 6 | 5 | 2 | Skill + conector + agente |
| Posts de LinkedIn | 8 | 4 | 3 | Project de marca + Skill |
| Estrategia anual | 10 | 1 | 5 | Colaboración (chat) |

Regla: **alta repetición + bajo criterio = automatizar**. **Baja repetición + alto criterio = colaborar**.

💡 **Truco:** pídele a Claude que haga la auditoría contigo: *"Te describo mi semana tipo; ayúdame a identificar qué delegar y en qué capa del sistema."*

## 19.3 Plan de implantación de 30 días

**Semana 1 — Base**

- Preferencias de perfil configuradas.
- Biblioteca personal de 10 prompts CLARO.
- 2 Projects: marca/negocio + tu área principal.

**Semana 2 — Skills**

- 3 Skills de tus tareas más repetitivas.
- Prueba y versión 2 de cada una.

**Semana 3 — Conectores**

- Correo, calendario, documentos y tu herramienta principal.
- Rutina de briefing diario.

**Semana 4 — Primer agente**

- Una automatización en modo "borradores".
- Medición de tiempo ahorrado.

## 19.4 Sistemas para equipos

- **Biblioteca compartida** de Skills y Projects de equipo.
- **Responsable de IA** que mantiene Skills y recoge mejoras.
- **Guía de uso interna:** qué datos se pueden usar, qué se revisa, qué se declara.
- **Formación** con casos reales del equipo, no teoría genérica.
- **Medición:** horas ahorradas, calidad, satisfacción.

🧰 **Recurso:** plantilla de política interna de uso de IA (Anexo C).

## 19.5 Mantener el sistema

- **Revisión mensual** (30 min): ¿qué Skills fallan? ¿qué tarea nueva se repite? ¿hay funciones nuevas de Claude que cambien algo?
- **Documenta** lo que funciona.
- **Poda:** elimina Projects y Skills que ya no usas.

## 19.6 Tres sistemas de ejemplo

### Freelance de diseño/marketing
Project por cliente · Skills: propuesta, informe mensual, brief · Conectores: correo, Drive, calendario · Agente: informe mensual automático para revisión.

### Pequeño e-commerce
Project atención al cliente · Skills: descripción de producto, respuesta a reseñas, email de campaña · Conectores: tienda, email marketing · Agentes: clasificador de consultas, resumen semanal de ventas.

### Formador/creador de contenido
Project del curso · Skills: guion de vídeo, reciclaje de contenido, newsletter · Conectores: plataforma de cursos, redes · Agentes: reciclaje automático tras cada vídeo publicado.

## 19.7 Ejemplo detallado: el sistema de una agencia de 4 personas

*Caso ficticio e ilustrativo: personas, empresas y cifras son inventadas para enseñar el método.*

**Agencia:** marketing digital para clínicas y centros de salud privados. 4 personas, 18 clientes con cuota mensual.

**Problema inicial:** el 40 % del tiempo se iba en tareas repetitivas (informes, contenido estándar, propuestas, actas) y no quedaba tiempo para estrategia ni para captar clientes.

**Capa 1 — Prompting y preferencias.** Formación interna de 2 sesiones con el método CLARO. Cada persona configura sus preferencias.

**Capa 2 — Projects.**

- Un Project por cliente: ficha del cliente, manual de voz, plan anual, informes anteriores.
- Project "Agencia": servicios, precios, procesos, casos de éxito.

**Capa 3 — Skills de equipo** (en un repositorio compartido):

- `informe-mensual-cliente` (con script de cálculo de variaciones)
- `propuesta-comercial`
- `post-salud` (contenido sanitario sin promesas ni afirmaciones no verificadas, con checklist legal)
- `acta-reunion`
- `respuesta-resenas-clinica`

**Capa 4 — Conectores.** Analítica web, gestor de anuncios, email marketing, Drive, gestor de proyectos, correo y calendario.

**Capa 5 — Agentes.**

- Día 1 de cada mes: borrador de informe mensual de cada cliente en su carpeta.
- Cada lunes: resumen de estado de todos los proyectos y tareas atrasadas.
- Tras cada reunión grabada: acta y tareas en el gestor de proyectos.

**Resultados tras 4 meses** (ilustrativos):

- Informes mensuales: de 3 h a 45 min por cliente (revisión y conclusiones).
- Contenido mensual: de 6 h a 2,5 h por cliente.
- Capacidad: de 18 a 24 clientes sin contratar.
- Lo que no cambió: las reuniones estratégicas, la relación con clientes y las decisiones creativas siguen siendo 100 % humanas, y son lo que los clientes más valoran.

## 19.8 Cómo documentar tu sistema

Un sistema que solo existe en tu cabeza no es un sistema. Mantén un documento "Mi sistema con Claude" (que también puede estar en un Project):

```markdown
# Mi sistema con Claude — actualizado [fecha]

## Preferencias generales
[copia de tus preferencias]

## Projects
| Nombre | Para qué | Documentos clave | Última revisión |

## Skills
| Nombre | Para qué | Versión | Problemas conocidos |

## Conectores
| Herramienta | Permisos | Para qué |

## Automatizaciones
| Nombre | Disparador | Qué hace | Dónde deja el resultado | Responsable |

## Pendiente de mejorar
- ...
```

Si trabajas en equipo, este documento es lo que permite que el sistema sobreviva a vacaciones, bajas o cambios de personal.

## 19.9 Del sistema personal al activo de negocio

Cuando tu sistema funciona, se convierte en un activo:

- **Para ti:** capacidad para atender más clientes o trabajar menos horas.
- **Para tu equipo:** cualquier persona nueva es productiva antes.
- **Para tu negocio:** procesos documentados que aumentan su valor.
- **Como producto:** tus Skills, plantillas y procesos pueden enseñarse o venderse (capítulo 21).

## 19.10 El sistema de un profesional individual, semana a semana

Si trabajas solo (freelance, autónomo, profesional liberal), el sistema puede ser muy sencillo y aun así transformar tu semana:

| Momento | Qué hace el sistema | Qué haces tú |
|---|---|---|
| Lunes 8:00 | Briefing semanal: agenda, entregas, cobros pendientes, oportunidades sin seguimiento | Decidir las 3 prioridades de la semana |
| Cada mañana | Briefing diario con borradores de respuesta | Revisar y enviar (15 min) |
| Antes de cada reunión | Ficha del cliente con historial y objetivos | Leerla (3 min) |
| Después de cada reunión | Acta, tareas y email de seguimiento | Revisar y enviar (5 min) |
| Al preparar propuestas | Skill de propuesta con tus tarifas | Ajustar estrategia y precio |
| Contenido | Reciclaje de tu contenido largo en piezas | Aportar experiencia y revisar |
| Viernes | Revisión semanal guiada y resumen de cifras | Reflexionar y ajustar |
| Fin de mes | Facturas procesadas, informe de ingresos y cobros | Revisar con la gestoría |

Con Projects, 4–6 Skills, 3–4 conectores y 2 automatizaciones tienes un sistema completo. No necesitas más. Cuánto tiempo recuperes dependerá de tu trabajo: mídelo tú (sección 20.8) en lugar de fiarte de cifras genéricas.

## 19.11 Preguntas frecuentes

**¿Cuánto tiempo lleva montar el sistema?**
El plan de 30 días (19.3) con 2–4 horas a la semana es realista para una persona. Un equipo, con el plan de implantación del capítulo 20, unos 90 días.

**¿Qué hago si cambia la herramienta?**
Tus activos principales son portables: prompts, procedimientos y Skills son texto. Los principios (contexto, procedimientos claros, verificación, automatización con supervisión) se aplican a cualquier herramienta.

**¿Y si no tengo tiempo para montar nada?**
Empieza solo por la capa de preferencias y un Project. Son 30 minutos y ya notarás la diferencia. El resto, cuando el ahorro te libere tiempo.

## 19.12 Resumen
- Construye de abajo arriba: prompting, preferencias, Projects, Skills, conectores, agentes.
- Audita tus tareas: repetitivas con poco criterio se automatizan; en las de alto criterio, colabora con Claude.
- Implanta en 30 días y revisa cada mes.
- Documenta tu sistema: es un activo.

