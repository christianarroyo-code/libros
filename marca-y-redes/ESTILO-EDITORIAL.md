# Estilo visual v2 — «editorial»

Inspirado en el formato de cuentas como kujira.so (fondo claro, titular con serifa, objeto 3D, serie con número de episodio, subtítulos tipo karaoke). Es una **inspiración de formato**: no se copian su mascota, su nombre ni su serie («Agentes de IA en un minuto»). Los elementos propios son la terracota, la serie «IA con método» y la firma @chrisarroyo.

Sustituye a la plantilla oscura (`portada.html`), que queda como alternativa.

## Paleta y tipografías

| Uso | Valor |
|---|---|
| Fondo papel | `#F2EEE6` |
| Tinta | `#1D1A17` |
| Acento (palabra clave en cursiva) | `#D9532B` terracota, un guiño a la cerámica de Castellón |
| Resalte (bloques y subtítulos) | `#FFC24B` |
| Titular | Serifa clásica: Times, Libre Caslon o Instrument Serif |
| Etiquetas y datos | Monoespaciada: JetBrains Mono o IBM Plex Mono |
| Bloque de apertura | Sans muy pesada: Inter Display ExtraBold |

## Anatomía de cada vídeo

1. **Portada** (`portada-editorial.html`, estilo editorial). Pregunta o contraste en 2–3 líneas, con **una sola** palabra en cursiva terracota. Objeto central grande, la serie y el episodio arriba, y un dato opcional en monoespaciada.
2. **Fotograma de apertura** (estilo `bloque`), 0–1 s. Tema en mayúsculas y una caja amarilla con el gancho, por ejemplo «SKILLS / EN 1 MINUTO» o «SEO / CON DATOS REALES».
3. **Cuerpo**. Tu cara, o una grabación de pantalla con fondo papel, y subtítulos karaoke:
   - 3–4 palabras por línea, sans negra, centradas en el tercio inferior;
   - la palabra que suena se resalta con fondo terracota y letra blanca;
   - el resto en tinta y la palabra siguiente en gris;
   - en CapCut: Subtítulos automáticos → plantilla «Karaoke/Resaltar» → cambiar colores a los de la paleta.
4. **Cierre**: «Esto es el capítulo X del libro. Link en el perfil.»

## Objetos 3D

Los emojis grandes sirven para probar, pero se pixelan. Para publicar, usa renders 3D propios con fondo transparente y pásalos con `img=ruta.png`:
- genera tus objetos con una IA de imagen (prompt base: *«3D render of a [objeto], soft clay style, matte, warm studio light, isolated on transparent background, minimal, centered»*) o compra un pack de iconos 3D con licencia comercial;
- mantén siempre el mismo estilo de luz y material para que la cuenta se reconozca;
- opcional: un personaje propio recurrente, por ejemplo un pequeño azulejo con ojos, pensado desde cero. No uses robots-ballena ni nada que recuerde a otra marca.

## Generar portadas

```bash
cd marca-y-redes/plantillas
node render-editorial.js          # edita la lista dentro del script
```

Parámetros: `titulo` (usa `|` para saltar línea y `*palabra*` para el acento), `objeto` o `img`, `dato`, `serie`, `ep`, `estilo=editorial|bloque`, `sub`, `marca`.

Ejemplos generados: `plantillas/ejemplos/ed-*.png`.
