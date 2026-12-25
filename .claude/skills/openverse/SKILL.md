---
name: "openverse"
description: "Buscar y descargar efectos de sonido, ambientes y música REALES con licencia libre en Openverse (Freesound, Jamendo, Wikimedia) para los vídeos, con sus créditos. Usar cuando un vídeo necesite un sonido grabado de verdad, un ambiente o música de fondo gratis, o cuando los efectos sintéticos suenen falsos."
---

# Openverse: sonidos reales con licencia libre

Openverse es el buscador de contenido abierto de WordPress. Sin cuenta ni clave.

```bash
O=.claude/skills/openverse/openverse.py
python3 $O buscar "page turn" --max-seg 5             # lista: id, duración, licencia, título, autor
python3 $O bajar ID [ID...] -o multimedia/sonidos     # descarga y apunta el crédito en CREDITOS.md
```

- **Buscar en inglés** y con palabras concretas ("page turn", "whoosh", "rain window"): casi todo está etiquetado así.
- Por defecto solo salen CC0, dominio público y CC BY, las que permiten uso comercial y modificación. Las NC y ND quedan fuera: los vídeos promocionan libros. `--solo-cc0` evita tener que dar crédito; `--musica` busca música.
- **CC BY obliga a citar al autor**: copiar la línea de `CREDITOS.md` en la descripción del vídeo.
- La licencia que muestra Openverse puede estar equivocada: abrir la página original antes de publicar.
- No se puede oír lo descargado: comprobar duración, picos y silencio inicial con ffmpeg, o con `earshot describe` si está instalado con `--escuchar`. Decirle a Christian que lo escuche.
- **Sin cuenta, solo 10 búsquedas al día por IP** (medido el 25-12-2026), y en la nube la IP es compartida: puede salir agotado a la primera. Pensar bien cada búsqueda. Las descargas por ID van aparte (1000 al día) y siguen funcionando. Si está agotado, usar `earshot`, o que Christian busque en openverse.org o freesound.org y pase el enlace: el ID de Openverse está en la URL. No intentar saltarse el límite.

Red necesaria: `api.openverse.org` y `cdn.freesound.org` (audios de Freesound).

## Qué usar en cada caso

| necesidad | skill |
|---|---|
| Un efecto suelto y rápido (clic, whoosh, pasos, papel) | `earshot` |
| Una grabación real concreta, un ambiente o música | `openverse` |
| Diseñar la banda sonora completa de un vídeo: escaletas, mezcla, máster y créditos | `real-sound` |

Las skills `earshot` y `real-sound` necesitan la herramienta: `bash .claude/skills/earshot/instalar.sh`.
En `real-sound`, `{{PY}}` es `~/earshot-venv/bin/python`.

Pocos efectos y bien puestos: de 2 a 5 en un vídeo corto, cada uno sobre el fotograma donde pasa algo y por debajo de la voz.
