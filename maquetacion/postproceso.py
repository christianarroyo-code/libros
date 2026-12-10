"""Aplica la estructura visual de chrisarroyo.com al HTML que genera Pandoc.

Uso: python maquetacion/postproceso.py entrada.html salida.html [--sin-portada]

- Sustituye el bloque de título de 00-portada por una portada tipográfica.
- Convierte cada «Capítulo N. Título» y «Anexo X. Título» en una página de apertura
  (ceja con rectángulo azul, número grande en serif cursiva y título condensado).
- Separa la numeración de los H2 («7.1», «Caso 12.5», «Bloque A», «K.1») para pintarla en azul.
- Convierte en tarjetas los párrafos que empiezan por 💡, ⚠️, 📅 o 🎬.
"""
import re
import sys

entrada, salida = sys.argv[1], sys.argv[2]
sin_portada = "--sin-portada" in sys.argv
html = open(entrada, encoding="utf-8").read()

# El índice automático de Pandoc sobra en el PDF: el libro ya trae su índice detallado
html = re.sub(r'<nav id="TOC".*?</nav>', "", html, flags=re.S)

PORTADA = """<section class="portada">
  <div>
    <p class="ceja">IA con método · Edición 2027</p>
    <h1 class="titulo" id="dominar-claude">Dominar<span class="acento">Claude.</span></h1>
    <p class="sub">Guía práctica para trabajar con IA en 2027: prompting, Skills, agentes, automatización y casos reales.</p>
    <ul class="pildoras"><li>Prompting</li><li>Skills</li><li>Agentes</li><li>Claude Code</li><li>API</li><li>Casos reales</li></ul>
  </div>
  <div class="pie"><span class="autor">Chris Arroyo</span><span class="web">chrisarroyo.com</span></div>
</section>"""

# Portada: del H1 «Dominar Claude» hasta el primer <hr />
patron_portada = re.compile(r'<h1 id="dominar-claude">.*?<hr />', re.S)
html = patron_portada.sub("" if sin_portada else PORTADA, html, count=1)

# «Cómo usar este libro» e «Índice» empiezan en página nueva con titular grande
html = re.sub(r'<h2 id="(cómo-usar-este-libro|índice)">(.*?)</h2>',
              r'<h1 class="pagina" id="\1">\2</h1>', html)


def titulo_partido(texto):
    """«Skills: enseña a Claude…» → Skills + subtítulo en serif cursiva azul."""
    if ":" in texto:
        principal, resto = texto.split(":", 1)
        return f'{principal.strip()}<span class="acento sub-h1">{resto.strip()}</span>'
    return texto


def apertura(m):
    attrs, texto = m.group(1), m.group(2).strip()
    cap = re.match(r"Capítulo (\d+)\.\s*(.*)", texto, re.S)
    anx = re.match(r"Anexo ([A-Z])\.\s*(.*)", texto, re.S)
    if cap:
        ceja, num, titulo = "Capítulo", cap.group(1).zfill(2), cap.group(2)
    elif anx:
        ceja, num, titulo = "Anexo", anx.group(1), anx.group(2)
    else:
        ceja, num, titulo = "Dominar Claude", "", texto
    clase = "apertura" + ("" if num else " sin-num")
    return (f'<section class="{clase}"><p class="ceja">{ceja}</p>'
            f'<span class="num">{num}</span><h1{attrs}>{titulo_partido(titulo)}</h1></section>')


html = re.sub(r'<h1((?: id="[^"]*")?)>(.*?)</h1>', apertura, html, flags=re.S)


def h2(m):
    attrs, texto = m.group(1), m.group(2)
    num = re.match(r"((?:Caso |Bloque |Fase |Semana )?[0-9A-Z]+(?:\.[0-9]+)*(?:\.[0-9]+)?)\s*(?:—\s*)?(.*)", texto, re.S)
    if num and re.search(r"[0-9]|^(Bloque|Fase|Semana) ", num.group(1)) and num.group(2):
        return f'<h2{attrs}><span class="n">{num.group(1)}</span>{num.group(2)}</h2>'
    if num and re.fullmatch(r"[A-K]\.[0-9]+", num.group(1)):
        return f'<h2{attrs}><span class="n">{num.group(1)}</span>{num.group(2)}</h2>'
    return m.group(0)


html = re.sub(r'<h2((?: id="[^"]*")?)>(.*?)</h2>', h2, html, flags=re.S)

AVISOS = {"💡": "aviso truco", "⚠️": "aviso alerta", "⚠": "aviso alerta", "📅": "aviso", "🎬": "aviso video"}


def aviso(m):
    contenido = m.group(1)
    for icono, clase in AVISOS.items():
        if contenido.lstrip().startswith(icono):
            return f'<div class="{clase}"><p>{contenido}</p></div>'
    return m.group(0)


html = re.sub(r"<p>(.*?)</p>", aviso, html, flags=re.S)

open(salida, "w", encoding="utf-8").write(html)
print(f"Postproceso aplicado: {salida}")
