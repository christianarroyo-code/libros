# Informe editorial — *Dominar Claude. Guía definitiva 2027*

**Manuscrito auditado:** `dist/dominar-claude-completo.md` (49.100 palabras, 5.798 líneas). He comprobado que es idéntico a la concatenación de `libro/capitulos/` y `libro/anexos/`, así que las líneas citadas (L.) valen para los dos. Lo he leído entero y he comprobado con grep las referencias cruzadas, la numeración, los marcadores y la terminología.

---

## 1. Estructura

**Lo que funciona.** El orden de las cinco partes es lógico: fundamentos, prompting, extensiones, casos y maestría. La dificultad sube de forma razonable y el libro tiene un hilo conductor claro: pasar de preguntar a delegar y de delegar a construir sistemas. La pirámide del cap. 19 cierra bien ese hilo. Los anexos F, H e I son un valor añadido real.

**Problemas:**

- **Hay dos libros con estilos distintos dentro del mismo volumen.** Las Partes I–III y V son capítulos con prosa, ejemplos, resumen y FAQ. La Parte IV (caps. 12–17, unas 10.000 palabras) es casi un catálogo de prompts en bloques de código, con muy poca prosa. Además, ningún capítulo de la Parte IV, ni el cap. 22, tiene resumen ni FAQ.
- **Los cierres de capítulo son irregulares.** Solo el cap. 1 tiene «Checklist del capítulo». El cap. 3 no tiene resumen y los caps. 5 y 20 no tienen FAQ. Esto contradice lo que dice el 21.6 (L.4752): «estructura fija (objetivos, contenido, casos, resumen, checklist)».
- **Se nota que el texto se escribió por capas: un manuscrito base y una ampliación posterior.** Muchos capítulos repiten un tema que ya habían tratado. El cap. 3 trata los Artifacts en 3.4 y otra vez en 3.10. El cap. 9 trata los hooks en 9.7 y 9.16, los plugins en 9.8 y 9.16 y el trabajo en paralelo en 9.9 y 9.16. El cap. 10 explica el multiagente en 10.7 y vuelve sobre él en 10.14, colocado *después* de la FAQ. En el cap. 15, la «Parte C – Investigar» y la «Parte F – Investigación rigurosa» se solapan, igual que la «D – Escribir textos largos» y la «G – Escritura larga».
- **El cap. 15 tiene «Partes A–G».** Choca con las Partes I–V del libro y hay que renombrarlas como «Bloque A» o subtítulos.
- **Los capítulos están desequilibrados.** El cap. 22 tiene 955 palabras y el 9 tiene 2.541. El Anexo B tiene 167 palabras para un recurso que se anuncia como producto. El cap. 14 queda corto para el lector técnico, que ya ha leído el cap. 9.
- **Portada duplicada.** Hay dos `# Dominar Claude` (L.1 y L.43) con subtítulos distintos: «Guía definitiva para trabajar con IA en 2027» y «…: prompting, Skills, agentes, automatización y casos reales». A eso se suma el título comercial «Guía definitiva 2027». Hay que fijar uno solo.
- **Los títulos del índice no coinciden con los encabezados.** El cap. 3 («web, escritorio, móvil…» frente a «todas las superficies»), el Anexo A y el Anexo F llevan títulos distintos en el índice y en el texto.

## 2. Repeticiones entre capítulos

| Idea / truco | Ubicaciones |
|---|---|
| «Escribe el prompt que me habría dado esto a la primera» | 3.12 (L.695), 4.6 (L.824), A-2 |
| «Hazme las preguntas que necesites» («uno de los trucos con más retorno») | 4.3-9 (L.792), 4.10, 12.2, A-1, E, F-día 3 |
| Editar el mensaje en lugar de corregir encima | 3.2 (dos veces seguidas, L.558 y L.560), 4.6, 4.11, 18.2-5, H-3 |
| Relevo de conversación | 6.5, 6.11 (en el mismo capítulo), 18.1, G, A-3 |
| Briefing matinal | 1.9, 8.4, caso 8.1, 10.4-receta 1, 10.9, 16 (rutina), 19.10, I, A-61 (18 apariciones) |
| Procesar facturas en PDF | 9.2, caso práctico 9.1, 9.13 (las tres en el mismo capítulo), 17.6.4, 20.5, I |
| Bandeja de ideas por voz | 3.7 (L.615), caso 16.11 |
| Manual de voz (dos métodos distintos) | caso 6.1 (entrevista de 15 preguntas) frente a caso 12.14 («en una hora»), además de C.3 e I |
| Hacer la tarea y convertirla en Skill | 7.6, 7.10, 7.16, 21.4, A-4 |
| «Un buen prompt importa más que el modelo» | 2.2, 2.13, 18.2-10 |
| Inyección de prompts | 8.6, 11.11, 18.5 |
| Simulación de negociación o inversor escéptico | 13.1, 13.5, 13.14, 13.22, 16.20 |
| «Este libro es un caso práctico en sí mismo» (casi literal) | 15-D (L.3613) y 21.6 (L.4748) |
| «Claude acelera; tú aportas…» | 15 (L.3623), 21.1 (L.4643) |

Que haya repetición entre los capítulos y los anexos es aceptable, porque los anexos son de consulta. Lo que hay que eliminar es la repetición *dentro* de un mismo capítulo (caps. 3, 6, 9, 10 y 15) y entre capítulos de texto corrido. Mi propuesta es dejar cada idea en su sitio «canónico» y poner una remisión en los demás.

## 3. Coherencia interna (comprobada con grep)

**Numeración rota:**
- **Cap. 14:** el orden es 14.1 → 14.2 → **14.4** (L.3454) → **14.3** (L.3465) → 14.5. Además, «## 14.1 El cambio de rol» y «Caso 14.1» comparten número.
- **Cap. 21:** hay dos «21.10» («Caso: servicio…» en L.4808 y «Resumen» en L.4833). El resumen debería ser el 21.12.
- **Cap. 12:** existe un «12.0» que no sigue el patrón del resto.
- **Dos sistemas de numeración de casos:** «Caso práctico N.1» (🧪) en las Partes I–III y «Caso 12.7», «Caso 17.1.3», etc., en la Parte IV. «Caso 13.4» y «caso práctico 4.1» se escriben igual pero remiten a cosas distintas.

**Referencias erróneas o imprecisas:**
- L.3299: «"Consejo" (cap. C.5)». Debe decir «Anexo C.5». Además, en el anexo se llama «Consejero de negocio», no «Consejo».
- L.5147, Anexo B: dice «informe-mensual-cliente | 12, 18». El cap. 18 es el de seguridad; debería ser el 19. En el cap. 13 (L.3303) la misma Skill aparece como «informe-mensual».
- L.1072, cap. 5.6: promete «Plantillas de instrucciones para **10 tipos** de Project (Anexo C)». El Anexo C solo tiene cuatro (C.2–C.5).
- L.2763, cap. 12: anuncia «**12 casos** prácticos completos» y hay 22.
- Anexo H, cap. 6, P2: pregunta por «cuatro pasos» para preparar el conocimiento de un Project. El 6.8 tiene seis pasos y la respuesta lo intenta arreglar con un paréntesis.
- L.4004 y L.5727: remiten al «caso 9.13», que es la *sección* 9.13.
- L.1732, 7.12: recomienda nombres «`verbo-objeto` o `objeto-tipo`», pero ninguno de los dos ejemplos es verbo-objeto.
- 19.7: la «Capa 1 — Prompting y preferencias» junta dos capas de la pirámide de seis del 19.1, así que el ejemplo acaba en la «Capa 5».
- El formato de las remisiones no es uniforme: se usan «capítulo 5.6», «cap. 6.11», «sección 8.7» y «caso 9.13» indistintamente. Propongo usar siempre «sección X.Y».

Las demás referencias que he comprobado (unas 50, a capítulos, casos y anexos) existen y apuntan a lo correcto.

**Datos técnicos que contradicen el estado actual (a 10-12-2026):**
- 2.1 (L.367): Opus figura como «El más potente», pero el mismo párrafo cita Fable 5.2, que hoy está por encima de Opus. La tabla de tres niveles necesita una cuarta fila o una nota.
- 2.3 (L.399) y 11.4: siguen hablando de un «presupuesto de pensamiento». En los modelos 5.x ese parámetro ya no existe: el pensamiento es adaptativo y se regula con el **esfuerzo**. Las tablas 2.5 y 2.7 («grande sin pensamiento extendido») describen algo que en Opus 5.5 ya no se puede desactivar.
- 2.12 (L.516): «en la API, ajusta los parámetros» se refiere a la temperatura, que deja de admitirse en la versión actual de la API.
- 11.4 (L.2575): dice «VERIFICAR estado (beta/general)» de las Skills en la API. Ya son de disponibilidad general.
- 1.2 (L.188): la ventana de contexto actual es de 1M tokens en los modelos 5.x. Ese dato ya permite resolver el ⚠️.
- Los identificadores `claude-sonnet-5-5` y `claude-haiku-5-5` son correctos.

## 4. Estilo

- **Tono:** cercano y didáctico, y el tuteo es coherente. No hay voseo ni «ustedes»; los dos «tenéis» están dentro de ejemplos de clientes. Es español de España en general, con algunas excepciones: «llamado a la acción» (L.757; en España es «llamada»), mezclado con «CTA» (8 veces) y «llamada a la acción» (1 vez).
- **Exceso de listas y tablas:** solo el 35 % de las palabras está en prosa. Las listas suman un 33 %, los bloques de código un 11 % y las tablas un 8 % (43 tablas). En la Parte IV la proporción de prosa baja muchísimo. Para un libro de pago, el lector notará que «se parece a una web de prompts».
- **Rasgos de texto generado por IA.** Es irónico, porque el caso 12.4 enseña a quitarlos:
  - Antítesis del tipo «no es X: es Y»: L.103 («No escriben preguntas: delegan trabajos»), L.146 («no se lee: se usa»), L.761 («no es del 10 %; es de otra liga»), L.2929, L.4562 y L.4938.
  - Superlativos inflados: «el concepto más importante del libro» (L.221), «la acción… con más retorno de todo el libro» (L.1263), «uno de los trucos con más retorno del libro» (L.792), «el documento más rentable que tendrás» (L.2946), «el triple de bien» (L.2771).
  - Unas 140 rayas (—) en prosa, sin contar títulos.
  - Tríadas constantes y cierres en moraleja, sobre todo en 22.9.
  - Etiquetas de truco repetidas: «Regla de oro» aparece en L.1913, L.2285 y L.3895 con contenidos distintos, más «Reglas de oro» (L.1000) y «Ejemplos de oro».
- **Anglicismos innecesarios:** *power users* (L.542), *marketers* (L.212), *upsell* (L.4726), *lead magnet*, *keyword*, *preview text*, *insight(s)*, *feedback* (10 veces), *e-commerce*, *checklist* (25 veces frente a 1 «lista de comprobación»), *onboarding* y *SOP*. Propongo aceptar los términos técnicos con glosa en su primera aparición y sustituir los demás.
- **Conceptos con dos nombres:** «prompt de sistema» (10) / «system prompt» (3); «Research» / «modo de investigación» / «función de investigación»; «Consola» / «Claude Platform»; «correo» (45) / «email» (75). Hay que fijar un término en una hoja de estilo.

## 5. Erratas, ortografía y gramática

| Línea | Error | Corrección |
|---|---|---|
| 811 | «propónme un plan» | «proponme» (llana acabada en vocal, sin tilde) |
| 757 | «Un único llamado a la acción» | «Una única llamada a la acción» |
| 1616 | «Toma el prompt… Sigue el proceso… **Instálala**» | Falta el antecedente: «Conviértelo en Skill e instálala» |
| 3524 | «Sistemas que otros dependan de ellos a diario» | «Sistemas de los que otros dependen a diario» |
| 4416 | «las de alto criterio, se colaboran» | «en las de alto criterio, colabora con Claude» (*colaborar* es intransitivo) |
| 4518–4522 | «90'», «60'», «30'» | «90 min» |
| 3154, 5006, 5051, 5143 | «30-60-90» con guion | «30–60–90» con semirraya, como en el resto del libro |
| 1871 / 1868 | «E-commerce» y «Comercio» en la misma tabla | Unificar |
| 4342, 4607 | La nota ✍️ va en mitad de una frase | Sacarla a un recuadro |

No he encontrado faltas de tildes sistemáticas, palabras duplicadas, «¿» desparejados ni espacios antes de signos de puntuación. La ortografía de base es limpia.

## 6. Marcadores pendientes

- **✍️ TU EXPERIENCIA:** hay 17 bloques, además de 4 marcas ✍️ en línea (L.325, L.2835, L.4342, L.4607). Faltan en los caps. 2, 4, 5, 6, 8, 9, 11 y 22, aunque este último lo tiene al final.
- **⚠️ VERIFICAR:** 45 apariciones, dos de ellas dentro de bloques de código (L.2535 y L.2704).
- **Corchetes del autor:** «[Nombre del autor]» (L.5 y L.11), las URL «[tuweb.com/…]» (L.15 y L.5793–5795) y «[enlace]» (L.5796). Hay además **26 «[QR]» de vídeo** sin destino.

**Los que quedarían mal si no se rellenan, por gravedad:**
1. Los **26 vídeos con [QR]**. El caso práctico 9.2 (L.2128) consiste solo en «Sigue el vídeo 9.3». Si no existe el vídeo, el ejercicio está vacío.
2. **L.153, Introducción:** sin la historia del autor, el libro arranca sin voz propia.
3. **L.4831 y L.4944:** el cierre y la historia del libro como producto dependen de que el autor los escriba.
4. **19.7 y 20.12:** los resultados «ilustrativos» con cifras exactas («de 18 a 24 clientes»), con una nota ✍️ en línea. Si se publican tal cual, parecen casos reales inventados, y eso contradice el 18.7 y el 21.7.
5. **L.265–267 y L.370:** la cronología y la lista de modelos con VERIFICAR a la vista.
6. Las indicaciones dirigidas al autor que el lector vería tal cual: L.412 («No incluyas cifras en el libro impreso»), L.2520 («No los imprimas en el libro») y L.38 («marcador para el autor»).

Los ⚠️ VERIFICAR dirigidos al lector del tipo «comprueba en la documentación» pueden quedarse, pero hay que reformularlos como aviso y no como tarea pendiente.

## 7. Valoración

**Nota editorial: 6,5 / 10.** El contenido es útil, actual y bien orientado, con un método claro (CLARO, lienzo del agente, pirámide). Le faltan una pasada de estructura (repeticiones internas, Parte IV como catálogo), la limpieza de numeración y referencias, la voz del autor y bajar las marcas de estilo de IA. Con las correcciones siguientes, puede llegar a 8.

### Las 15 correcciones más importantes, por prioridad

1. **Rellenar o retirar todos los marcadores** (17 ✍️, 45 ⚠️, 26 [QR], [Nombre del autor], URL) y quitar las indicaciones al autor que el lector vería (L.38, L.412, L.2520). Sin esto, el libro no se puede publicar.
2. **Cambiar de sitio los resultados «ilustrativos»** de 19.7, 20.12 y el Anexo I. Hay que rotularlos como ficticios en un recuadro o sustituirlos por datos reales.
3. **Actualizar el cap. 2 y el 11.4:** Fable por encima de Opus, esfuerzo y pensamiento adaptativo en lugar de «presupuesto», pensamiento no desactivable en Opus 5.5, retirada de la temperatura, Skills API ya general y contexto de 1M.
4. **Arreglar la numeración:** 14.4/14.3 (L.3454–3465), los dos 21.10 (L.4808 y L.4833), el 12.0 y la coincidencia «14.1» / «Caso 14.1».
5. **Unificar el sistema de casos:** «Ejercicio N.M» para los 🧪 y «Caso N.M» para la Parte IV, o al revés, y renombrar las «Partes A–G» del cap. 15 como «Bloques».
6. **Corregir las referencias erróneas:** «cap. C.5» → «Anexo C.5» (L.3299), Anexo B «12, 18» → «12, 19», «10 tipos de Project» (L.1072), «12 casos» (L.2763), Anexo H cap. 6 P2 y «caso 9.13» → «sección 9.13».
7. **Fusionar las secciones duplicadas dentro de un capítulo:** 3.4 y 3.10; 9.7, 9.8, 9.9 y 9.16; 10.7 y 10.14 (llevar 10.14 delante de la FAQ); 15-C y 15-F; 15-D y 15-G; 6.5 y 6.11.
8. **Recortar las repeticiones entre capítulos** de la tabla de la sección 2 (facturas, briefing, «a la primera», relevo). Cada idea se queda en un sitio canónico y en los demás va una remisión.
9. **Homogeneizar los cierres de capítulo:** «En este capítulo» al principio, y resumen y checklist al final en los 22 capítulos, o quitar el checklist del cap. 1 y corregir el 21.6.
10. **Dar prosa a la Parte IV:** una introducción de 150–250 palabras por capítulo y dos o tres casos por capítulo contados como historia (al estilo del 13.13). Los prompts sueltos pueden ir al Anexo A.
11. **Quitar las marcas de estilo de IA:** antítesis «no es X: es Y», superlativos «del libro», rayas y «Regla de oro» repetida. Una pasada con la propia checklist del caso 12.4.
12. **Hoja de estilo terminológica:** prompt de sistema, correo o email, llamada a la acción (o CTA glosado una vez), lista de comprobación o checklist, Investigación (*Research*), Consola. Se aplica con buscar y reemplazar.
13. **Corregir las erratas** de la tabla de la sección 5 (proponme, llamada, Instálala, «de los que dependen», «se colaboran», 90').
14. **Unificar la portada y los títulos:** un solo `# Dominar Claude` con un único subtítulo, y que el índice coincida con los encabezados (cap. 3, Anexo A, Anexo F).
15. **Ampliar el Anexo B** (167 palabras), con qué hace cada Skill, un ejemplo de entrada y salida y su versión, y **reforzar el cap. 22** (955 palabras) con algún caso o con la voz del autor para que el libro no termine de forma tan abrupta.
