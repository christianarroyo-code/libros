# Puesta en marcha: lo único que tienes que hacer tú (unos 25 minutos)

Crear el canal pide iniciar sesión con tu cuenta de Google, y eso no lo puede hacer nadie por ti.

## 1. Crear el canal (5 min)

1. Entra en youtube.com con la cuenta de Google que quieras usar para el negocio.
2. Foto de perfil → **Crear un canal**. Elige **«usar un nombre personalizado»** (así se crea como cuenta de marca y más adelante puedes añadir gestores).
3. Nombre: **Chris Arroyo · IA con método**. Identificador: `@chrisarroyo` (si está cogido, `@chrisarroyo.ia` o `@iaconmetodo`).
4. Verifica el teléfono en youtube.com/verify. Así podrás subir vídeos de más de 15 minutos y miniaturas personalizadas.

## 2. Personalizarlo (10 min) · YouTube Studio → Personalización

| Apartado | Qué poner |
|---|---|
| Imagen de perfil | `marca/avatar.png` |
| Imagen de banner | `marca/banner.png` |
| Marca de agua | `marca/marca-agua.png` · «Al final del vídeo» |
| Descripción | El texto de `CANAL.md`, apartado 4 |
| Enlaces | Capítulo gratis, libro, TikTok, LinkedIn y web |
| Diseño → vídeo destacado | El 001 cuando esté publicado |

Y en **Configuración → Canal**: país España, palabras clave `claude, inteligencia artificial, ia para pymes, autonomos, productividad, prompts`.

## 3. Crear las listas (2 min) · Contenido → Listas

Empieza aquí: Claude desde cero · Prompts que funcionan · Skills y automatizaciones · Claude Code sin ser programador · IA en tu sector · Shorts: un truco al día.

## 4. Tu voz clonada (5 min, una vez)

Opción gratis (la del vídeo de @carlosai_):
1. Instala en tu ordenador un clonador de voz local, por ejemplo Voice Studio (el enlace está en su perfil de TikTok).
2. Graba 10–30 segundos hablando con naturalidad, en un sitio sin eco.
3. Para cada vídeo: pega el texto de `videos/NNN/voz.txt`, exporta un WAV y súbelo al chat.

> Consejo: graba también una vez la lectura de `voz.txt` con tu voz real. Si el clon suena raro en algún nombre (Claude, CLARO…), es fácil de comparar.

## 5. Opcional: dejarlo en piloto automático

- **Metricool → Conectar YouTube.** Así Claude puede programar los vídeos y los Shorts, y de paso los Shorts en TikTok.
- **Clave de la YouTube Data API** (Google Cloud → APIs → YouTube Data API v3 → Credenciales → Clave de API). Sirve para que la investigación diaria lea qué vídeos están funcionando. Claude te la pedirá con un formulario seguro.
- **La tarea programada de cada mañana** (paso 2): dile a Claude «activa la investigación diaria» y la crea.
