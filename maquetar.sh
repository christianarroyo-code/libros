#!/usr/bin/env bash
# Genera el libro con la identidad de chrisarroyo.com: Markdown único, EPUB, HTML y PDF A5.
set -e
cd "$(dirname "$0")"
mkdir -p dist
FILES="libro/00-portada-y-creditos.md libro/01-indice.md libro/02-introduccion.md $(ls libro/capitulos/*.md | sort) $(ls libro/anexos/*.md | sort)"
META=(--metadata title="Dominar Claude" --metadata author="Chris Arroyo" --metadata lang=es)
cat $FILES > dist/dominar-claude-completo.md

# EPUB con las fuentes incrustadas
pandoc $FILES -o dist/dominar-claude.epub --toc --toc-depth=1 "${META[@]}" \
  --css maquetacion/epub.css $(for f in maquetacion/fuentes/*.woff2; do printf -- '--epub-embed-font=%s ' "$f"; done)

# HTML base → estructura visual (portada, aperturas, avisos)
pandoc $FILES -s --wrap=none -o dist/_base.html --toc --toc-depth=1 --css ../estilo-libro.css "${META[@]}"
python3 maquetacion/postproceso.py dist/_base.html dist/_con-portada.html
python3 maquetacion/postproceso.py dist/_base.html dist/_sin-portada.html --sin-portada

# HTML autónomo (CSS y fuentes dentro del archivo)
python3 - <<'PY'
import base64, re
css = open("estilo-libro.css", encoding="utf-8").read()
def datos(m):
    b = base64.b64encode(open(m.group(1), "rb").read()).decode()
    return f"url(data:font/woff2;base64,{b})"
css = re.sub(r"url\((maquetacion/fuentes/[^)]+)\)", datos, css)
html = open("dist/_con-portada.html", encoding="utf-8").read()
html = re.sub(r'<link rel="stylesheet" href="\.\./estilo-libro\.css" />', lambda _: f"<style>{css}</style>", html)
open("dist/dominar-claude.html", "w", encoding="utf-8").write(html)
PY

# PDF: portada sin número de página + interior con pie, y se unen
node -e "
const {chromium}=require('playwright');const fs=require('fs');
const f=b=>fs.readFileSync('maquetacion/fuentes/'+b).toString('base64');
const pie='<style>@font-face{font-family:IS;font-style:italic;src:url(data:font/woff2;base64,'+f('instrument-serif-latin-400-italic.woff2')+')}@font-face{font-family:MR;font-weight:800;src:url(data:font/woff2;base64,'+f('manrope-latin-wght-normal.woff2')+')}</style>'+
 '<div style=\"width:100%;padding:0 15mm;display:flex;justify-content:space-between;align-items:baseline;-webkit-print-color-adjust:exact\">'+
 '<span style=\"font-family:MR;font-weight:800;font-size:6.5px;letter-spacing:.14em;text-transform:uppercase;color:#0B0B0C\"><span style=\"display:inline-block;width:9px;height:4px;background:#1230E6;margin-right:5px\"></span>Dominar Claude</span>'+
 '<span style=\"font-family:IS;font-style:italic;font-size:12px;color:#1230E6\" class=pageNumber></span></div>';
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/dist/_con-portada.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'dist/_portada.pdf',format:'A5',printBackground:true,pageRanges:'1',preferCSSPageSize:true});
await p.goto('file://'+process.cwd()+'/dist/_sin-portada.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'dist/_interior.pdf',format:'A5',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:pie,
 margin:{top:'17mm',bottom:'19mm',left:'15mm',right:'15mm'}});
await b.close();})();"
python3 -c "
from pypdf import PdfWriter
w=PdfWriter()
for f in ['dist/_portada.pdf','dist/_interior.pdf']: w.append(f)
w.add_metadata({'/Title':'Dominar Claude','/Author':'Chris Arroyo'})
w.write('dist/dominar-claude.pdf')"
rm -f dist/_base.html dist/_con-portada.html dist/_sin-portada.html dist/_portada.pdf dist/_interior.pdf
echo "Listo en dist/"
