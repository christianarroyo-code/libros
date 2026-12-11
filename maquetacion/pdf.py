"""PDF profesional en dos pasadas.

1. Renderiza el HTML maquetado y localiza en qué página cae cada marca ⟦…⟧.
2. Rellena los números del índice y vuelve a renderizar.
3. Superpone cabeceras (verso: título del libro · recto: capítulo) y folios en el margen exterior.
   No se numeran cubierta, portadilla, páginas de parte, aperturas ni páginas en blanco.

Uso: python maquetacion/pdf.py dist/_maquetado.html dist/dominar-claude.pdf
"""
import io
import re
import subprocess
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

RAIZ = Path(__file__).resolve().parent
html_in, pdf_out = Path(sys.argv[1]), Path(sys.argv[2])
F = RAIZ / "fuentes/ttf"
pdfmetrics.registerFont(TTFont("Serif", F / "InstrumentSerif-Italic.ttf"))
pdfmetrics.registerFont(TTFont("Negra", F / "Manrope-ExtraBold.ttf"))
AZUL, TINTA = HexColor("#1230E6"), HexColor("#0B0B0C")
MM = 72 / 25.4


def render(html, pdf):
    subprocess.run(["node", str(RAIZ / "render.js"), str(html), str(pdf)], check=True)


def mapa(pdf):
    """Para cada página: lista de marcas y si está vacía."""
    paginas = []
    for pg in PdfReader(pdf).pages:
        t = pg.extract_text() or ""
        paginas.append(([x.replace(" ", "") for x in re.findall(r"⟦([^⟧]+)⟧", t)], len(t.strip()) < 3))
    return paginas


RECTO = re.compile(r"^(p[IVXAN]+|c\d\d|a[A-Z]|i|uso|ix|tit)$")


def blancos(paginas):
    """Índices (0-based, en el PDF sin blancos) antes de los que hay que meter una página en blanco
    para que partes, capítulos, anexos e introducción empiecen en página impar."""
    antes, extra = set(), 0
    for i, (marcas, _) in enumerate(paginas):
        if i == 0:
            continue
        if any(RECTO.match(m) for m in marcas) and (i + extra) % 2 == 1:
            antes.add(i)
            extra += 1
    return antes


def numeracion(paginas):
    """Marca → número de página final (contando las páginas en blanco añadidas)."""
    antes, extra, donde = blancos(paginas), 0, {}
    for i, (marcas, _) in enumerate(paginas):
        if i in antes:
            extra += 1
        for m in marcas:
            donde.setdefault(m, i + 1 + extra)
    return donde


html = html_in.read_text(encoding="utf-8")
tmp_html = html_in.with_name("_pasada.html")
tmp_pdf = html_in.with_name("_pasada.pdf")

# Pasada 1 con números provisionales del mismo ancho
tmp_html.write_text(re.sub(r"⟦pag:[^⟧]+⟧", "000", html), encoding="utf-8")
render(tmp_html, tmp_pdf)
paginas = mapa(tmp_pdf)
donde = numeracion(paginas)
final = re.sub(r"⟦pag:([^⟧]+)⟧", lambda m: str(donde.get(m.group(1), "")), html)
tmp_html.write_text(final, encoding="utf-8")
render(tmp_html, tmp_pdf)
paginas = mapa(tmp_pdf)
donde = numeracion(paginas)
huecos = blancos(paginas)

# Títulos de capítulo para las cabeceras, sacados del propio HTML
titulos = {}
for clave, num, cuerpo in re.findall(r'⟦((?:c\d\d|a[A-Z]|i))⟧</span><p class="ceja">[^<]*</p><span class="num">([^<]*)</span><h1[^>]*>(.*?)</h1>', final, re.S):
    corto = re.sub(r"<span class=\"acento sub-h1\">.*?</span>", "", cuerpo)
    corto = re.sub(r"<[^>]+>", "", corto).strip()
    titulos[clave] = (f"{num} · {corto}" if num else corto)

SIN_FOLIO = {"cub", "tit", "cred"}
lector = PdfReader(tmp_pdf)
w0, h0 = float(lector.pages[0].mediabox.width), float(lector.pages[0].mediabox.height)

# Todas las cabeceras y folios en un solo PDF auxiliar: las fuentes se incrustan una vez
buf = io.BytesIO()
c = canvas.Canvas(buf, pagesize=(w0, h0))
plan = []  # (página del lector, lleva capa, número físico)
actual, fisica, capas = None, 0, 0
for i, pg in enumerate(lector.pages):
    marcas, vacia = paginas[i]
    if i in huecos:
        fisica += 1
    fisica += 1
    nueva = [m for m in marcas if m in titulos]
    if nueva:
        actual = nueva[-1]
    es_apertura = bool(nueva) or any(m.startswith("p") for m in marcas)
    omitir = vacia or es_apertura or any(m in SIN_FOLIO for m in marcas)
    plan.append((i, None if omitir else capas, fisica))
    if omitir:
        continue
    capas += 1
    w, hgt = w0, h0
    recto = fisica % 2 == 1
    ext, inn = 15 * MM, 19 * MM
    y_pie, y_cab = 10 * MM, hgt - 11 * MM
    c.setFont("Serif", 11)
    c.setFillColor(AZUL)
    if recto:
        c.drawRightString(w - ext, y_pie, str(fisica))
    else:
        c.drawString(ext, y_pie, str(fisica))
    texto = (titulos.get(actual, "Dominar Claude") if recto else "Dominar Claude").upper()
    if len(texto) > 58:
        texto = texto[:56].rstrip() + "…"
    ancho = pdfmetrics.stringWidth(texto, "Negra", 5.6) + len(texto) * 0.75
    x = (w - ext - ancho) if recto else (ext + 9)
    c.setFillColor(AZUL)
    c.rect((x - 9) if recto else ext, y_cab - 0.3, 6, 2.6, stroke=0, fill=1)
    c.setFillColor(TINTA)
    t = c.beginText(x, y_cab)
    t.setFont("Negra", 5.6)
    t.setCharSpace(0.75)
    t.textLine(texto)
    c.drawText(t)
    c.setStrokeColor(HexColor("#D8D5CB"))
    c.setLineWidth(0.5)
    c.line(inn if recto else ext, y_cab - 3.5 * MM, (w - ext) if recto else (w - inn), y_cab - 3.5 * MM)
    c.showPage()
c.save()
buf.seek(0)
capa_pdf = PdfReader(buf)

escritor = PdfWriter()
anterior = 0
for i, capa, fis in plan:
    pg = lector.pages[i]
    while anterior < fis - 1:  # páginas en blanco para empezar en impar
        escritor.add_blank_page(w0, h0)
        anterior += 1
    if capa is not None:
        pg.merge_page(capa_pdf.pages[capa])
    escritor.add_page(pg).compress_content_streams()
    anterior = fis
fisica = anterior

escritor.add_metadata({"/Title": "Dominar Claude", "/Author": "Chris Arroyo",
                       "/Subject": "Guía práctica para trabajar con IA en 2027"})
# Marcadores del PDF (índice lateral del lector)
for clave in sorted(donde, key=lambda k: donde[k]):
    if clave in titulos:
        escritor.add_outline_item(titulos[clave], donde[clave] - 1)
escritor.compress_identical_objects(remove_identicals=True, remove_orphans=True)
escritor.write(pdf_out)
tmp_html.unlink()
tmp_pdf.unlink()
print(f"PDF: {pdf_out} · {fisica} páginas")
