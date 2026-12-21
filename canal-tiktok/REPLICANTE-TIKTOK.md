# Replicante · estrategia y calendario de TikTok

> Documento de trabajo para Claude Code. Repositorio: `christianarroyo-code/libros`, rama `claude/focused-euler-msvoo3`, carpeta `canal-youtube/`.
> Fecha: 17 de diciembre de 2026. Español de España en todos los textos.

## 1. Qué es

**Replicante** es un canal de TikTok con marca propia sobre IA práctica (ChatGPT, Claude y Gemini) para autónomos y pymes no técnicos de España.

- **Promesa:** «Te digo qué IA usar, para qué y si funciona en España».
- **Diferencia:** la mayoría repite el anuncio americano. Aquí se prueba y se comprueba qué ha llegado a España.
- **Estreno:** lunes 18 de enero de 2027. 24 vídeos hasta el 18 de febrero, de lunes a viernes a las 18:00.
- **No confundir con YouTube:** `CANAL.md` sigue valiendo para el canal de YouTube, centrado en Claude y sin noticias. En TikTok sí entran novedades y las tres IA. Ante un conflicto, en TikTok manda este documento.

## 2. Perfil

| Campo | Valor | Estado |
|---|---|---|
| Nombre | Replicante | Se cambia el 15 de enero |
| Usuario | @replicante.ia (alternativa: @replicanteia) | Se cambia el 15 de enero; hoy es @zarpitas.colorea |
| Descripción | ChatGPT, Claude y Gemini, a prueba. Qué usar y si funciona en España. | Puesta |
| Imagen | R sólida con dos copias en línea azul detrás, fondo oscuro (`replicante-perfil.png`) | Puesta |

La palabra recuerda a *Blade Runner*: no usar imágenes, tipografía ni frases de la película.

## 3. Series

| Día | Serie | Qué es | Busca |
|---|---|---|---|
| Lunes | Novedad | Una función nueva que se puede usar, o el aviso de que aquí no ha llegado | Alcance |
| Martes | Truco | Un encargo o ajuste que vale para las tres IA | Guardados |
| Miércoles | Skill | Una Skill explicada o regalada por comentario | Comentarios |
| Jueves | Duelo | La misma prueba en ChatGPT, Claude y Gemini | Comentarios |
| Viernes | Error o caso real | Un riesgo que evitar o una tarea resuelta | Compartidos |

La primera semana abre con un truco, porque el Short 001 ya está montado. La última es más libre.

## 4. Estilo de vídeo

Usar el diseño que ya existe en `remotion/src/claro/Short001Claro.tsx`: fondo papel, título arriba con la segunda línea en serif sobre azul, tarjeta oscura con borde de luz y subtítulos palabra a palabra. Vertical 1080×1920, 30 fps. No usar el estilo pixel.

| Serie | Tarjeta | Estado |
|---|---|---|
| Truco | Chat y antes/después | Existe |
| Skill | Lista de pasos que se completa | Existe (letras de CLARO) |
| Novedad | Titular con fecha y etiqueta «En España: sí / no» | Por crear |
| Duelo | Tres columnas con marcador | Por crear |
| Error o caso real | Documento con sello y tabla | Adaptar el sello «Genérico» |

Reglas:
- Duración entre 25 y 40 segundos. Una sola idea por vídeo.
- El título empieza a 120 px del borde superior, cerca de las pestañas de TikTok. Comprobarlo en un móvil y bajarlo si hace falta.
- Una cifra y su unidad o símbolo (%, €, h…) nunca se separan en dos líneas: `white-space: nowrap`.
- Nombrar ChatGPT, Claude y Gemini, sin usar sus logotipos.
- Nada de precios, límites ni funciones sin verificar en la fuente oficial y con fecha.
- Los duelos se hacen de verdad. Se anota el modelo, el plan y la fecha de cada prueba. No inventar resultados.
- No presentar como propio un caso que Chris no haya vivido.
- Si la voz es clonada, activar en TikTok la etiqueta de contenido generado por IA.

## 5. Cierres

TikTok pide 1.000 seguidores, o una cuenta de empresa verificada, para poner enlace en el perfil, y la cuenta tiene unos 533. Hasta entonces **no prometer nada «en mi perfil»**. Los cierres piden guardar, comentar una palabra o seguir.

## 6. Filtro de novedades

Entra solo si cumple las tres: le sirve a un autónomo esta semana, está confirmada en la fuente oficial (fecha, plan y país) y se puede enseñar en pantalla o explicar por qué aquí no se puede.

El tema del lunes se decide el viernes anterior. Las novedades del calendario son de diciembre y están **en reserva**: cualquier noticia más reciente las sustituye.

Fuentes: claude.com/changelog · help.openai.com (ChatGPT release notes) · gemini.google/es/release-notes

## 7. Métricas

| Métrica | Objetivo orientativo | Si no llega |
|---|---|---|
| Lo ven entero | Más del 30 % | Acortar y cambiar la primera frase |
| Guardados por visualización | Más del 1 % | El truco es demasiado obvio |
| Seguidores por cada 1.000 visualizaciones | Más de 3 | No se entiende de qué va la cuenta |

- **29 de enero (10 vídeos):** repetir el formato con más guardados y retirar el peor.
- **18 de febrero (24 vídeos):** si la mediana no llega a 300 visualizaciones, valorar una cuenta nueva. Los seguidores actuales vinieron por cine y política.

## 8. Tareas para Code, en este orden

1. **Plantilla.** Separar los textos, el título y las escenas de `Short001Claro.tsx` en un archivo de datos por vídeo, reutilizando sus componentes. Un vídeo nuevo debe ser solo datos y voz. El Short 001 tiene que verse igual que ahora.
2. **Cierre del Short 001.** Quitar el libro, «Capítulo 4» y «Capítulo 1 gratis en el enlace de mi perfil» (escena 9). Nuevo texto de voz: «Guárdalo para tu próximo correo. Y sígueme: aquí te cuento qué IA usar y para qué.» Actualizar también `short/guion.md`, `short/voz.txt` y la línea de tiempo.
3. **Tarjetas nuevas.** Novedad, Duelo y Error/caso real, con el mismo estilo.
4. **Guiones de la primera semana** (18 al 22 de enero), partiendo de `marca-y-redes/guiones-30-videos.md`. Enseñárselos a Chris antes de producir.
5. **Voz.** Pendiente de Chris. Cuando haya WAV, ajustar los tiempos con `motor/tiempos.py`.
6. **Render y revisión** de los cinco primeros vídeos, mirando fotogramas antes del render completo.

Empezar por la tarea 1, enseñar el resultado y esperar el visto bueno antes de seguir.

## 9. Calendario: los 24 vídeos

En el título, la barra separa la primera línea de la segunda, que va resaltada. Los «guion n.º» se refieren a `marca-y-redes/guiones-30-videos.md`.


> **Cambio del 20-12-2026:** enero se publica con los Shorts 101–110 (vídeos útiles para guardar, 50–67 s). Ver `canal-tiktok/guiones/temas-enero-v2.md`. Las fichas de abajo (001–010) quedan en reserva para febrero.

### 1. Tu IA escribe correos / como un robot

- **Fecha:** lunes 18 de enero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Montado con voz (46,9 s)
- **Gancho:** ¿Tu IA te escribe correos que podría haber escrito cualquiera?
- **En la tarjeta:** Short 001: método CLARO y antes/después del correo.
- **Cierre:** Guárdalo para tu próximo correo. Y sígueme: aquí te cuento qué IA usar y para qué.
- **Comprobar:** Cambiar el final actual, que promete un capítulo gratis en el perfil.

Descripción para TikTok:

```text
El problema no es la IA, es el encargo. Cinco letras para pedir bien: contexto, logro, aportaciones, reglas y output.

¿Qué correo te cuesta más escribir?

#ia #chatgpt #claude #productividad
```

### 2. Añade esta frase / a tus prompts

- **Fecha:** martes 19 de enero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Montado con voz (31,9 s); el chat va marcado como ejemplo
- **Gancho:** Añade esta frase al final de cualquier petición importante.
- **En la tarjeta:** Chat: la frase «Antes de empezar, hazme las preguntas que necesites», las preguntas que devuelve y el antes/después.
- **Cierre:** Guárdala, que la vas a usar mañana.
- **Comprobar:** Guion n.º 2. Probarla en las tres IA.

Descripción para TikTok:

```text
Si le falta información, se la inventa. Con esta frase, te la pregunta.

Pruébala y cuéntame qué te ha preguntado.

#prompts #ia #chatgpt #trucos
```

### 3. Enseña a la IA / a trabajar como tú

- **Fecha:** miércoles 20 de enero, 18:00 · **Serie:** Skill · **IA:** Claude · **Estado:** Montado con voz (37,5 s); planes comprobados: las Skills están en Free, Pro, Max, Team y Enterprise (support.claude.com, artículo 12512180)
- **Gancho:** Puedes enseñarle a Claude a hacer tu trabajo como lo haces tú.
- **En la tarjeta:** Carpeta con un archivo SKILL.md, sus tres partes y el resultado con y sin Skill.
- **Cierre:** El miércoles que viene te enseño a crear la tuya. Sígueme.
- **Comprobar:** Guion n.º 9. Qué planes admiten Skills.

Descripción para TikTok:

```text
Una Skill es una carpeta con tus instrucciones. Claude la carga cuando la necesita y tú dejas de explicarlo cada vez.

¿Qué tarea le enseñarías primero?

#claude #skills #ia #automatizacion
```

### 4. Antes de enviar un correo / de la IA, revisa esto

- **Fecha:** jueves 21 de enero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Montado con voz. Sustituye al duelo de correos: un duelo necesita una prueba real en las tres IA y no se publica nada que no haya pasado.
- **Gancho:** Antes de enviar un correo que te ha escrito la IA, revisa estas tres cosas.
- **En la tarjeta:** Correo de ejemplo con el sello SIN REVISAR y una lista de tres pasos: datos, tono y longitud.
- **Cierre:** ¿Cuál de las tres sueles saltarte?

Descripción para TikTok:

```text
Tres cosas que revisar antes de pulsar «Enviar». La primera es la que más se olvida.

#chatgpt #claude #gemini #ia
```

### 5. La IA se lo inventa / y parece verdad

- **Fecha:** viernes 22 de enero, 18:00 · **Serie:** Error · **IA:** Todas · **Estado:** Montado con voz (23,9 s); el «Estudio Nacional de Digitalización 2026» no aparece en ninguna búsqueda: se trata como inventado, que es lo que cuenta el vídeo
- **Gancho:** Esta cita parece real. No existe.
- **En la tarjeta:** Una cita inventada con sello «NO EXISTE» y la pregunta de control: «¿Qué partes de tu respuesta son más inciertas?».
- **Cierre:** Envíaselo a quien copia y pega sin mirar.
- **Comprobar:** Guion n.º 18. La cita de ejemplo se inventa para el vídeo, sin usar el nombre de una persona real.

Descripción para TikTok:

```text
Una referencia muy concreta puede ser falsa y sonar perfecta. Antes de publicar, comprueba la fuente.

¿Te ha colado alguna?

#ia #chatgpt #inteligenciaartificial
```

### 6. El nuevo Gemini / no está en España

- **Fecha:** lunes 25 de enero, 18:00 · **Serie:** Novedad · **IA:** Gemini · **Estado:** Montado con voz; texto en pasado, válido aunque Google lo amplíe antes del 25
- **Gancho:** Google ha presentado un Gemini que hace tareas por ti. Y en España todavía no lo puedes usar.
- **En la tarjeta:** Titular con fecha (14 de diciembre), tres cosas que hace y lista de países: EE. UU., Canadá, Australia y Corea del Sur.
- **Cierre:** Sígueme y te aviso cuando llegue aquí.
- **Comprobar:** El viernes 22 se decide si entra o la sustituye otra. Volver a mirar los países; si ya ha llegado a España, el vídeo cambia.

Descripción para TikTok:

```text
Gestiona varias tareas a la vez, te prepara un resumen cada mañana y pide permiso antes de actuar. De momento, fuera de Europa.

¿Le darías acceso a tu correo?

#gemini #google #ia #noticiasia
```

### 7. Una configuración / que mejora todo

- **Fecha:** martes 26 de enero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Montado con voz; menús comprobados y plantilla PERFIL en `canal-tiktok/plantillas/perfil.md`
- **Gancho:** Hay una pantalla en ChatGPT, Claude y Gemini que casi nadie rellena.
- **En la tarjeta:** Las tres pantallas de preferencias y una plantilla de tres líneas: quién soy, a qué me dedico y cómo quiero las respuestas.
- **Cierre:** Comenta PERFIL y te paso la plantilla.
- **Comprobar:** Guion n.º 7. Nombre actual del menú en cada app.

Descripción para TikTok:

```text
Rellénala una vez y deja de repetir lo mismo en cada chat.

Comenta PERFIL y te la paso.

#chatgpt #claude #gemini #productividad
```

### 8. Tu primera Skill / sin programar

- **Fecha:** miércoles 27 de enero, 18:00 · **Serie:** Skill · **IA:** Claude · **Estado:** Montado con voz; pasos según la guía oficial (support.claude.com, artículo 12599426)
- **Gancho:** No necesitas programar para crear una Skill.
- **En la tarjeta:** Tres pasos: haz la tarea una vez, pide «conviértelo en una Skill» y pruébala en un chat nuevo.
- **Cierre:** Guárdalo y hazlo esta tarde.
- **Comprobar:** Guion n.º 10. Repetir los tres pasos en una cuenta real.

Descripción para TikTok:

```text
Primero haces la tarea con Claude hasta que quede bien. Después le pides que la convierta en Skill.

¿Cuál vas a crear?

#claude #skills #ia #productividad
```

### 9. Que la IA no se invente / nada de tu PDF

- **Fecha:** jueves 28 de enero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Montado con voz. Sustituye al duelo del PDF por el mismo motivo que el 004.
- **Gancho:** Si le pasas un PDF a la IA, puede inventarse lo que no encuentra.
- **En la tarjeta:** Chat con la frase resaltada y un antes y después: «12 meses (pág. 3)» y «no aparece en el documento».
- **Cierre:** ¿Con qué documentos la usarías?

Descripción para TikTok:

```text
Una frase para que la IA te diga «no aparece» en lugar de inventárselo.

#chatgpt #claude #gemini #ia
```

### 10. De facturas en PDF / a una hoja de cálculo

- **Fecha:** viernes 29 de enero, 18:00 · **Serie:** Caso real · **IA:** Claude · **Estado:** Montado con voz
- **Gancho:** Una carpeta llena de facturas y la gestoría las quiere en una tabla.
- **En la tarjeta:** Carpeta de PDF, tabla con fecha, proveedor, base, IVA y total, y aviso de las que no cuadran.
- **Cierre:** Guárdalo para el próximo trimestre.
- **Comprobar:** Guion n.º 15, que habla de 83 facturas: decir esa cifra solo si fue un caso real de Chris. Facturas de ejemplo, sin datos reales. Confirmar el plazo del IVA en la web de la AEAT.

Descripción para TikTok:

```text
El IVA del cuarto trimestre se presenta en enero. Esto te quita la parte de copiar datos.

¿Cómo lo haces tú ahora?

#autonomos #facturas #claude #ia
```

### 11. ChatGPT ha juntado / Chat y Work

- **Fecha:** lunes 1 de febrero, 18:00 · **Serie:** Novedad · **IA:** ChatGPT · **Estado:** Idea, en reserva
- **Gancho:** Si no encuentras la pestaña Work en ChatGPT, no te falta nada.
- **En la tarjeta:** Dos pestañas que se funden en una. Qué cambia y para qué planes: Plus, Pro y Business.
- **Cierre:** Sígueme si quieres enterarte sin leerte las notas de versión.
- **Comprobar:** El viernes 29 se decide si entra o la sustituye otra. Planes, en las notas oficiales de ChatGPT.

Descripción para TikTok:

```text
Desde el 14 de diciembre, ChatGPT reúne Chat y Work en una sola conversación y sube el nivel de razonamiento cuando la tarea lo pide.

¿Ya te ha llegado?

#chatgpt #openai #ia #noticiasia
```

### 12. Si le pasas un PDF / haz esto

- **Fecha:** martes 2 de febrero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Guion base
- **Gancho:** Si le pasas un PDF a la IA y te fías sin más, cuidado.
- **En la tarjeta:** Encargo en dos pasos: primero copia los fragmentos literales, después responde solo con ellos.
- **Cierre:** Comenta PDF y te paso el prompt.
- **Comprobar:** Guion n.º 4.

Descripción para TikTok:

```text
Así ves de dónde sale cada respuesta.

Comenta PDF y te lo paso.

#ia #pdf #chatgpt #claude
```

### 13. El acta de la reunión / sale sola

- **Fecha:** miércoles 3 de febrero, 18:00 · **Serie:** Skill · **IA:** Claude · **Estado:** Idea
- **Gancho:** Termina la reunión, pegas las notas y el acta ya está hecha.
- **En la tarjeta:** Notas desordenadas que se convierten en acuerdos, responsables y fechas.
- **Cierre:** Comenta ACTA y te paso la Skill.
- **Comprobar:** La Skill ya está en recursos/skills/acta-reunion. Probarla con notas inventadas.

Descripción para TikTok:

```text
Acuerdos, responsables y fechas, siempre con el mismo formato.

Comenta ACTA y te paso la Skill.

#claude #skills #reuniones #productividad
```

### 14. Un cartel para un bar / tres IA

- **Fecha:** jueves 4 de febrero, 18:00 · **Serie:** Duelo · **IA:** Las tres · **Estado:** Idea
- **Gancho:** El mismo cartel, pedido a las tres. Ojo a las letras.
- **En la tarjeta:** Los tres carteles a pantalla completa y zoom en los textos.
- **Cierre:** ¿Cuál colgarías en tu bar?
- **Comprobar:** Bar inventado. Enseñar las imágenes enteras, sin recortar.

Descripción para TikTok:

```text
Mismo encargo y un solo intento. Fíjate en las tildes y en los precios.

#ia #diseño #gemini #chatgpt
```

### 15. Esto que subes a la IA / te puede salir caro

- **Fecha:** viernes 5 de febrero, 18:00 · **Serie:** Error · **IA:** Todas · **Estado:** Guion base
- **Gancho:** ¿Has subido documentos de tu empresa a tu cuenta personal de IA?
- **En la tarjeta:** Lista de tres comprobaciones y un texto con los nombres cambiados por «Cliente A».
- **Cierre:** Envíaselo a quien lleve esto en tu empresa.
- **Comprobar:** Guion n.º 21. Opción de privacidad actual en las tres apps.

Descripción para TikTok:

```text
Revisa la privacidad, quita los nombres y usa un plan de empresa para datos de clientes.

¿En tu trabajo hay normas para esto?

#ia #privacidad #rgpd #pymes
```

### 16. Gemini en Windows / con Alt + G

- **Fecha:** lunes 8 de febrero, 18:00 · **Serie:** Novedad · **IA:** Gemini · **Estado:** Idea, en reserva
- **Gancho:** Esto de Gemini sí funciona en España, y casi nadie lo usa.
- **En la tarjeta:** Ventana flotante sobre un documento y la combinación de teclas Alt + G.
- **Cierre:** Guárdalo y pruébalo en el ordenador.
- **Comprobar:** El viernes 5 se decide si entra o la sustituye otra. Probarlo en un PC en España.

Descripción para TikTok:

```text
Un chat pequeño encima de cualquier programa, sin cambiar de ventana.

¿Lo tenías?

#gemini #windows #ia #trucos
```

### 17. ¿Se vuelve tonta? / Abre otro chat

- **Fecha:** martes 9 de febrero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Guion base
- **Gancho:** ¿Notas que la IA empeora cuando el chat se hace largo? No son imaginaciones.
- **En la tarjeta:** Chat larguísimo, documento de relevo y chat nuevo con todo lo importante.
- **Cierre:** Comenta RELEVO y te paso el prompt.
- **Comprobar:** Guion n.º 5.

Descripción para TikTok:

```text
Pídele un resumen de relevo, abre un chat nuevo y pégalo.

Comenta RELEVO y te lo paso.

#ia #chatgpt #claude #prompts
```

### 18. Que no se note / que es IA

- **Fecha:** miércoles 10 de febrero, 18:00 · **Serie:** Skill · **IA:** Claude · **Estado:** Guion base
- **Gancho:** Tus clientes saben que ese texto lo escribió una IA. Por esto.
- **En la tarjeta:** Un texto con las muletillas tachadas una a una y la versión corregida.
- **Cierre:** Comenta HUMANO y te paso la Skill.
- **Comprobar:** Guion n.º 22. La Skill está en recursos/skills/humanizar-texto.

Descripción para TikTok:

```text
Todo de tres en tres, «en el mundo actual» y moraleja final. Se nota.

Comenta HUMANO y te paso la Skill.

#claude #copywriting #ia #skills
```

### 19. Si solo pagas una / ¿cuál?

- **Fecha:** jueves 11 de febrero, 18:00 · **Serie:** Duelo · **IA:** Las tres · **Estado:** Idea
- **Gancho:** Si solo vas a pagar una IA, depende de una pregunta.
- **En la tarjeta:** Árbol de decisión: qué haces más (escribir y documentos, imágenes, o trabajar en Gmail y Drive).
- **Cierre:** ¿Cuál pagas tú? Te leo.
- **Comprobar:** Precios y límites en las webs oficiales, el mismo día. Decidirlo con lo aprendido en los tres duelos anteriores.

Descripción para TikTok:

```text
Sin ganador universal: depende de para qué la quieres.

#chatgpt #claude #gemini #ia
```

### 20. Mi mayor error / con la IA

- **Fecha:** viernes 12 de febrero, 18:00 · **Serie:** Caso real · **IA:** Todas · **Estado:** Idea
- **Gancho:** Te cuento el error con la IA que más caro me ha salido.
- **En la tarjeta:** La historia de Chris en tres tarjetas: qué hice, qué pasó y qué hago ahora.
- **Cierre:** ¿Y el tuyo? Te leo.
- **Comprobar:** Guion n.º 29. Pedir la historia a Chris; no inventarla.

Descripción para TikTok:

```text
Yo también la he liado. Esto es lo que cambié después.

¿Cuál ha sido el tuyo?

#ia #autonomos #errores #claude
```

### 21. Claude ya diseña / dentro del chat

- **Fecha:** lunes 15 de febrero, 18:00 · **Serie:** Novedad · **IA:** Claude · **Estado:** Idea, en reserva
- **Gancho:** Ya no hace falta salir del chat para que Claude te haga un diseño.
- **En la tarjeta:** Un encargo de cartel y el diseño saliendo en la misma conversación.
- **Cierre:** Sígueme: cada lunes, una novedad que sí puedes usar.
- **Comprobar:** El viernes 12 se decide si entra o la sustituye otra.

Descripción para TikTok:

```text
Claude Design está integrado en Claude desde el 14 de diciembre.

¿Qué le pedirías?

#claude #diseño #ia #noticiasia
```

### 22. Haz que la IA / te lleve la contraria

- **Fecha:** martes 16 de febrero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Guion base
- **Gancho:** Antes de lanzarte con una idea, pídele a la IA que te la tumbe.
- **En la tarjeta:** Chat con el encargo: «Han pasado seis meses y esto ha fracasado. Escribe por qué».
- **Cierre:** Guárdalo para tu próxima idea.
- **Comprobar:** Guion n.º 6.

Descripción para TikTok:

```text
La IA te da la razón demasiado. Este encargo la obliga a buscar fallos antes de que los pagues tú.

¿Qué idea le vas a pasar?

#ia #emprender #prompts #negocios
```

### 23. Pide 20 ideas / y tira las 5 primeras

- **Fecha:** miércoles 17 de febrero, 18:00 · **Serie:** Truco · **IA:** Todas · **Estado:** Guion base
- **Gancho:** Las ideas que te da la IA son las mismas que le da a todo el mundo.
- **En la tarjeta:** Lista de 20: las cinco primeras tachadas y la 17 destacada.
- **Cierre:** Guárdalo para cuando te quedes en blanco.
- **Comprobar:** Guion n.º 8.

Descripción para TikTok:

```text
Las primeras son las obvias. Las que sorprenden suelen estar al final.

¿Qué número te ha gustado más?

#ia #ideas #contenido #prompts
```

### 24. Mete tus chats sueltos / en un proyecto

- **Fecha:** jueves 18 de febrero, 18:00 · **Serie:** Novedad · **IA:** Claude · **Estado:** Idea, en reserva
- **Gancho:** Si tienes cien chats sueltos en Claude, ya puedes ordenarlos.
- **En la tarjeta:** Chats sueltos que entran en una carpeta de proyecto.
- **Cierre:** Guárdalo y ordénalos hoy.
- **Comprobar:** Ver si sigue en beta y en qué planes está.

Descripción para TikTok:

```text
Claude ya deja mover tus chats a proyectos privados. Está en beta para Pro, Max y Ultra.

¿Cuántos tienes sueltos?

#claude #ia #productividad #noticiasia
```
