#!/usr/bin/env bash
# Genera el libro con la identidad de chrisarroyo.com: Markdown único, EPUB, HTML y PDF A5.
set -e
cd "$(dirname "$0")"
mkdir -p dist
FILES="libro/00-portada-y-creditos.md libro/01-indice.md libro/02-introduccion.md $(ls libro/capitulos/*.md | sort) $(ls libro/anexos/*.md | sort)"
META=(--metadata title="Dominar Claude" --metadata author="Chris Arroyo" --metadata lang=es)
cat $FILES > dist/dominar-claude-completo.md

# HTML base → estructura visual (portada, aperturas, avisos)
pandoc $FILES -s --wrap=none -o dist/_base.html --css ../estilo-libro.css "${META[@]}"
python3 maquetacion/postproceso.py dist/_base.html dist/_maquetado.html

# HTML autónomo (CSS y fuentes dentro del archivo; sin números de página)
python3 - <<'PY'
import base64, re
css = open("estilo-libro.css", encoding="utf-8").read()
def datos(m):
    b = base64.b64encode(open(m.group(1), "rb").read()).decode()
    return f"url(data:font/woff2;base64,{b})"
css = re.sub(r"url\((maquetacion/fuentes/[^)]+)\)", datos, css)
html = open("dist/_maquetado.html", encoding="utf-8").read()
html = re.sub(r"⟦pag:[^⟧]+⟧", "", html)
html = re.sub(r'<link rel="stylesheet" href="\.\./estilo-libro\.css" />', lambda _: f"<style>{css}</style>", html)
open("dist/dominar-claude.html", "w", encoding="utf-8").write(html)
PY

# PDF en dos pasadas: índice con números, cabeceras y folios
python3 maquetacion/pdf.py dist/_maquetado.html dist/dominar-claude.pdf
# Portada en imagen (EPUB, tiendas y redes)
pdftoppm -png -r 300 -f 1 -l 1 -singlefile dist/dominar-claude.pdf dist/portada

# EPUB con las fuentes incrustadas
pandoc $FILES -o dist/dominar-claude.epub --epub-cover-image=dist/portada.png --toc --toc-depth=1 "${META[@]}" \
  --css maquetacion/epub.css $(for f in maquetacion/fuentes/*.woff2; do printf -- '--epub-embed-font=%s ' "$f"; done)

rm -f dist/_base.html dist/_maquetado.html
echo "Listo en dist/"
