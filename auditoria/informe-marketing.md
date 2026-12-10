# Auditoría de lector beta: "Dominar Claude — Guía definitiva 2027"

**Lector:** Daniel, 33 años, consultor de marketing digital freelance (Madrid). Uso Claude a diario (Projects, algo de Skills) y he leído bastante sobre prompting en inglés.
**Lectura:** manuscrito completo (`dist/dominar-claude-completo.md`, unas 49.100 palabras) y, de paso, el kit `recursos/skills/`.

---

## Veredicto en una frase

Es un manual ordenado, prudente y correcto que haría muy bien su trabajo con un principiante. Para alguien como yo, que paga por ir más allá de la documentación oficial, el 70 % es material que ya conozco y el 30 % restante (los casos completos) está a medio construir. Tal como está ahora, no se puede vender: lleva **45 marcas "⚠️ VERIFICAR", 17 huecos "✍️ TU EXPERIENCIA" y 26 "[QR]"** sin rellenar.

---

## 1. Qué aporta que no esté gratis

**Lo que sí aporta:**
- **Está en español y cubre todo el ecosistema de punta a punta** (prompting, Projects, Skills, conectores, Claude Code, agentes, API e implantación). Ningún recurso gratuito junta todo eso en un solo sitio.
- **Los casos con nombre y desarrollo completo.** El 8.9 (informe de dirección de Laura), el 10.8 (clasificador de leads, con el JSON y las pruebas sobre leads antiguos), el 13.13 (validación de Carmen), el 19.7 (agencia de 4 personas) y el Anexo I (Raíz Cerámica). Son lo único que me haría recomendarlo.
- **El 12.13**, de prompt pobre a post, es el mejor momento del libro: enseña el resultado y no solo el prompt.
- **Los capítulos 20 (implantación) y 21 (productos digitales)** tienen criterio propio y sirven para vender servicios.

**Lo que es genérico o "de manual":**
- **El capítulo 4.** CLARO es CO-STAR/RTF con otro nombre. Los "10 principios" y los "7 pecados" reescriben la guía de prompting de Anthropic.
- **El capítulo 5.** Etiquetas XML, few-shot, encadenar prompts, documentos arriba, "extrae citas primero": todo está en la documentación oficial, y en el mismo orden.
- **Los capítulos 1–3, 9 y 11.** Son la documentación oficial resumida, y encima con huecos "VERIFICAR" justo en los datos útiles: tamaño de contexto, rutas de menú, comandos de instalación, planes.
- **El Anexo A (150 prompts).** Del 26 al 55 son versiones de una línea de los prompts de los capítulos 12 y 13, así que es relleno. Hay alguno engañoso: el n.º 38 pide "disponibilidad probable de dominio", algo que Claude no puede comprobar sin herramientas.
- **Los capítulos 16 y 17** (cocina, hijos, viajes, fontanería…). Sirven para que el índice parezca más amplio, pero un profesional de marketing se los salta.

## 2. Prompts y casos de marketing y negocio (caps. 4, 5, 12, 13, 21 y Anexo A)

**Funcionarían bien:** el 12.1 (buyer persona solo con datos reales y "cuántos datos apoyan cada conclusión"; es el mejor del libro), el 12.14 (manual de voz con textos "sí/no"), el 13.1 (validar con menos de 200 €), el 13.18 (seguimientos que aportan algo nuevo), el 13.22 (preguntas difíciles con nota) y la cadena del webinar del 5.10.

**Funcionarían mal o a medias, y cómo los mejoraría:**

| Caso | Problema | Propuesta |
|---|---|---|
| **12.7 Anuncios** | Pide "respetar límites de caracteres" sin decir cuáles, y el propio libro admite en el 18.1 que Claude falla al contar. | Dar las especificaciones de cada campo (por ejemplo, en Google RSA titulares de 30 caracteres y descripciones de 90) y añadir: "añade una columna con el número de caracteres calculado con código y descarta las que se pasen". |
| **12.5 SEO** | "Busca qué responden los 5 primeros resultados" no reproduce la SERP real de España, y no hay ningún dato de keywords. | Usar como entrada una exportación de Search Console (consultas con muchas impresiones y CTR bajo) o de Semrush/Ahrefs, y luego pedir un brief por intención. |
| **12.10 Análisis** | No habla de atribución, ni de tamaño de muestra, ni de significación en tests A/B. Claude inventará "causas". | Añadir: "Para cada hipótesis, el dato que la apoya, el que la contradice y qué test la confirmaría. No declares ganador un A/B con menos de N conversiones." |
| **12.6 Emails** | No usa la persona del 12.1 ni las objeciones. | Encadenarlo: `<persona>`, `<objeciones>` y `<voz>` como entradas, y una objeción concreta por email. |
| **13.3 Precios** | "Justifica con psicología de precios" es vago. | Pedir un método concreto: cuestionario Van Westendorp para clientes, o anclar con el coste de la alternativa. |

Echo en falta lo que me haría pagar: **resultados reales**. Solo el 12.13 enseña una salida. Cada caso del capítulo 12 debería llevar la salida obtenida y la corrección del autor ("esto lo cambié porque…").

## 3. Dónde suena a texto generado por IA

El libro incumple su propia lista anti-IA del 12.4:
- **Cierres de frase sentenciosa:** "Este libro es ese método." · "Este capítulo es el antídoto." · "La diferencia de resultado no es del 10 %; es de otra liga." · "Te ha enseñado a multiplicarte con él." · "Esta diferencia es el corazón de este libro."
- **Superlativos repetidos:** "uno de los trucos con más retorno del libro" (4.3), "la acción de 5 minutos con más retorno de todo el libro" (6.2), "el documento más rentable que tendrás" (12.14), "Regla de oro" tres veces y "💡 Truco" 29 veces (45 💡 en total).
- **La misma moraleja al cerrar cada caso:** "ella sigue decidiendo" (1.9), "Lo que hizo Claude… Lo que hizo Carmen" (13.13), "Lo que no cambió: …100 % humanas" (19.7), "Lucía sigue dando las clases" (Anexo I), "La diferencia no es el modelo" (12.13).
- **Listas de cuatro o cinco términos abstractos:** "experiencia, especificidad, calidad, confianza" (21.1); "contexto, estructura, verificación, sistemas" (2.11); "delegar, criterio, verificar, sistemas, lo humano" (22.4).
- **La misma plantilla en los 22 capítulos** (En este capítulo aprenderás, vídeo, secciones, FAQ, resumen, ✍️) y tablas para todo, aunque no comparen nada.
- **Cifras inventadas sin avisar:** "de 2 días a 3 horas" (10.8) o "unas 5 horas" (20.12). Solo algunas llevan la nota "ilustrativo". En un libro que prohíbe inventar resultados, esto le quita credibilidad.

## 4. Falta de profundidad en temas avanzados

- **Skills (cap. 7).** Solo hay dos SKILL.md de ejemplo y ninguna Skill completa con `references/`, `scripts/` y ejemplos. Faltan las pruebas de activación (frases que deberían y que no deberían activarla), cuándo usar una Skill y cuándo un Project o un estilo, el control de versiones y cómo se empaqueta como plugin. **Además, el kit no sigue sus propios consejos:** las 8 Skills de `recursos/skills/` son un único SKILL.md de 140 a 250 palabras, sin ejemplos ni scripts. Y la `informe-mensual-cliente` no trae el "script de cálculo de variaciones" que promete el 19.7.
- **Conectores (cap. 8).** Para marketing se queda en "analítica web, email marketing, redes" y un prompt de una línea (8.4). Ni un flujo real con GA4, Search Console, Meta o Google Ads, HubSpot o Semrush vía MCP. Tampoco trata los límites prácticos: volumen de datos, consumo de contexto, cifras que no cuadran con el panel de la plataforma.
- **Agentes (cap. 10).** Las recetas tienen tres viñetas. La única hecha de principio a fin es la no-code del 10.8. Faltan un ejemplo real con `claude -p` y cron, una forma de evaluar el agente (lote de pruebas y métricas), costes orientativos por ejecución y cómo recuperarse de un fallo. Lo de las tareas programadas se queda en "VERIFICAR disponibilidad".

## 5. Posicionamiento y título

"Dominar Claude — Guía definitiva 2027" no vende a alguien como yo:
- **"Definitiva" choca con el propio libro**, que repite que todo caduca y remite a una web de actualizaciones. Además suena a infoproducto.
- **"Dominar X" es genérico** y compite con decenas de títulos iguales.
- **Le habla a todo el mundo** (principiantes, programadores, directivos, padres) y el resultado es poco profundo para cada uno.

**Propuesta:** centrarlo en el profesional no técnico que vende servicios. Por ejemplo, *"Claude como equipo: el sistema para profesionales que delegan de verdad. Projects, Skills, conectores y agentes, con casos reales de marketing y negocio (edición 2027)"*. En la página de venta destacaría tres cosas: casos con resultados reales, un kit de Skills profesionales y actualizaciones durante 12 meses. Pasaría el capítulo 14 y la mayor parte del 16 a un anexo o a material extra.

## 6. Nota global: **5/10** (tal como está). Con las mejoras: 7,5–8/10.

### Las 10 mejoras más importantes (por prioridad)

1. **Libro completo: rellenar o quitar los 45 "VERIFICAR", los 17 "TU EXPERIENCIA" y los 26 "[QR]"** antes de venderlo. Lo más urgente: la tabla de modelos del 2.1, los planes del 2.4 y las rutas de menú del 7.7, el 8.3 y el Anexo B. Un "VERIFICAR" impreso hace que el comprador pida la devolución.
2. **Caps. 12 y 13: enseñar salidas reales y la corrección del autor** en al menos 8 casos (12.1, 12.5, 12.6, 12.7, 12.10, 13.4, 13.13 y 13.18), igual que en el 12.13.
3. **Casos 1.9, 8.9, 10.8, 19.7, 20.12 y Anexo I: cifras reales o la etiqueta "ilustrativo" bien visible.** Ahora mismo el libro hace lo que prohíbe en el 18.7.
4. **Cap. 12: reescribir 12.5, 12.7 y 12.10** con datos de entrada reales (Search Console o exportación de anuncios), especificaciones de cada plataforma, conteo de caracteres con código y criterio estadístico. Las propuestas concretas están en la tabla de la sección 2.
5. **Cap. 8: un caso completo para agencia o consultor**: Project por cliente, Skill `informe-mensual-cliente`, conectores de GA4 y Ads, y tarea programada el día 1. Incluir los límites y cómo cuadrar las cifras con el panel de la plataforma.
6. **Cap. 7 y `recursos/skills/`: una Skill completa de nivel profesional** (con `references/`, `scripts/` y ejemplos), una batería de pruebas de activación, y subir las 8 Skills del kit al estándar que el propio libro defiende en el 7.5.
7. **Prosa en todo el libro: pasarle su propio checklist del 12.4.** Quitar las moralejas finales, los "con más retorno del libro" y las "reglas de oro", reducir los 💡 a la mitad y romper la plantilla fija de los capítulos.
8. **Título, subtítulo y página de venta (21.9): reposicionar** como en la sección 5. Quitar "definitiva" y apostar por un público concreto.
9. **Anexo A y caps. 16–17: recortar.** Dejar 50 prompts nuevos con ejemplo y reducir las profesiones a tablas breves. Ese espacio se puede dedicar al cap. 10: un agente real con `claude -p` y cron, su evaluación y su coste.
10. **Errores de maquetación:** el título aparece dos veces (líneas 1–3 y 43–44); el cap. 12 dice "12 casos" y tiene 22; en el cap. 14 la sección 14.4 va antes que la 14.3; en el cap. 21 hay dos "21.10"; en la tabla final del cap. 13, "(cap. C.5)" debería ser "(Anexo C.5)".
