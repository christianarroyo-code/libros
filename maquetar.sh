#!/usr/bin/env bash
# Genera el libro en Markdown único, EPUB, HTML y PDF (PDF vía Chromium/Playwright)
set -e
cd "$(dirname "$0")"
mkdir -p dist
FILES="libro/00-portada-y-creditos.md libro/01-indice.md libro/02-introduccion.md $(ls libro/capitulos/*.md | sort) $(ls libro/anexos/*.md | sort)"
cat $FILES > dist/dominar-claude-completo.md
pandoc $FILES -o dist/dominar-claude.epub --toc --toc-depth=1 --metadata title="Dominar Claude" --metadata lang=es
pandoc $FILES -s -o dist/dominar-claude.html --toc --toc-depth=1 --embed-resources --css estilo-libro.css --metadata title="Dominar Claude" --metadata lang=es
node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/dist/dominar-claude.html');
await p.pdf({path:'dist/dominar-claude.pdf',format:'A5',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style=\"font-size:8px;width:100%;text-align:center\"><span class=pageNumber></span></div>',margin:{top:'18mm',bottom:'20mm',left:'16mm',right:'16mm'}});
await b.close();})();"
echo "Listo en dist/"
