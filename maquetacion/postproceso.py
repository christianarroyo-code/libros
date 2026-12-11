"""Aplica la estructura visual de chrisarroyo.com al HTML que genera Pandoc.

Uso: python maquetacion/postproceso.py entrada.html salida.html

- Cubierta a sangre, página de créditos e índice con números de página (marcadores ⟦pag:…⟧
  que rellena maquetacion/pdf.py tras la primera pasada).
- Páginas de parte a sangre en azul.
- Aperturas de capítulo y anexo (ceja, número grande en serif cursiva, título condensado).
- Numeración de H2 en azul y avisos (💡 ⚠️ 📅 🎬) en tarjetas.
- Marcas invisibles ⟦c07⟧, ⟦aK⟧, ⟦p1⟧… para que pdf.py sepa qué hay en cada página.
"""
import html as h
import re
import sys
from pathlib import Path

entrada, salida = sys.argv[1], sys.argv[2]
raiz = Path(__file__).resolve().parent.parent
doc = open(entrada, encoding="utf-8").read()

# El índice automático de Pandoc sobra: el libro trae el suyo
doc = re.sub(r'<nav id="TOC".*?</nav>', "", doc, flags=re.S)


def marca(clave):
    return f'<span class="marca">⟦{clave}⟧</span>'


# ---------- Cubierta y créditos ----------
CUBIERTA = f"""<section class="cubierta">{marca('cub')}
  <div class="cub-top"><p class="ceja">IA con método</p><p class="ceja">Edición 2027</p></div>
  <h1 class="titulo" id="dominar-claude"><span class="t1">Dominar</span><span class="acento">Claude.</span></h1>
  <p class="sub">La guía práctica para trabajar con IA en 2027: prompting, Skills, agentes, automatización y 110 casos reales.</p>
  <svg class="sello" viewBox="0 0 200 200" aria-hidden="true">
    <defs><path id="circulo" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
    <circle cx="100" cy="100" r="98" fill="#0B0B0C"/>
    <circle cx="100" cy="100" r="60" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 4"/>
    <text font-family="Manrope" font-weight="800" font-size="15.5" letter-spacing="3.1" fill="#fff"><textPath href="#circulo">110 CASOS REALES · SKILLS · AGENTES · API ·</textPath></text>
    <text x="100" y="104" text-anchor="middle" font-family="Instrument Serif" font-style="italic" font-size="50" fill="#fff">+150</text>
    <text x="100" y="128" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="11" letter-spacing="2.4" fill="#fff">PROMPTS</text>
  </svg>
  <div class="ilus">{(raiz / "maquetacion/ilustracion-portada.svg").read_text(encoding="utf-8")}</div>
  <ul class="pegatinas" aria-hidden="true">
    <li style="left:9mm;top:132mm;--r:-8deg">Prompting</li>
    <li style="left:16mm;top:146mm;--r:6deg">Skills</li>
    <li style="left:7mm;top:161mm;--r:-4deg">Agentes</li>
  </ul>
  <div class="cub-banda"><span class="autor">Chris Arroyo</span><span class="web">chrisarroyo.com</span></div>
</section>
<section class="portadilla">
  <p class="ceja">Chris Arroyo</p>
  <p class="pt-titulo">{marca('tit')}Dominar<span class="acento">Claude.</span></p>
  <p class="sub">Guía práctica para trabajar con IA en 2027</p>
  <p class="pt-pie">Edición 2027.1</p>
</section>
<section class="creditos">""" + marca("cred")

doc = re.sub(r'<h1 id="dominar-claude">.*?<hr />', lambda _: CUBIERTA, doc, count=1, flags=re.S)
# Cierra créditos antes de «Cómo usar este libro»
doc = re.sub(r'<hr />\s*<h2 id="cómo-usar-este-libro">(.*?)</h2>',
             r'</section><h1 class="pagina" id="cómo-usar-este-libro">\1</h1>', doc, count=1)

# ---------- Índice con números de página ----------
indice_md = (raiz / "libro/01-indice.md").read_text(encoding="utf-8")
PARTES = []  # (romano, título, [(n, título)])
for bloque in re.split(r"^### ", indice_md, flags=re.M)[1:]:
    cab, *lineas = bloque.strip().splitlines()
    if cab.startswith("Parte"):
        rom, titulo = re.match(r"Parte ([IVX]+) — (.*)", cab).groups()
        caps = [re.match(r"(\d+)\. (.*)", l).groups() for l in lineas if re.match(r"\d+\. ", l)]
        PARTES.append((rom, titulo, caps))
    elif cab.startswith("Anexos"):
        ANEXOS = [re.match(r"- ([A-Z])\. (.*)", l).groups() for l in lineas if l.startswith("- ")]


def fila(num, titulo, clave, clase=""):
    return (f'<li class="{clase}"><span class="ix-n">{num}</span><span class="ix-t">{h.escape(titulo)}</span>'
            f'<span class="ix-p">⟦pag:{clave}⟧</span></li>')


ix = ['<section class="indice"><h1 class="pagina" id="índice">' + marca("ix") + 'Índice</h1><ol class="ix">']
ix.append(fila("", "Cómo usar este libro", "uso", "ix-suelta"))
ix.append(fila("", "Introducción", "i", "ix-suelta"))
for rom, titulo, caps in PARTES:
    ix.append(f'<li class="ix-parte"><span class="ix-n">{rom}</span><span class="ix-t">{h.escape(titulo)}</span>'
              f'<span class="ix-p">⟦pag:p{rom}⟧</span></li>')
    ix += [fila(n, t, f"c{int(n):02d}") for n, t in caps]
ix.append('<li class="ix-parte"><span class="ix-n"></span><span class="ix-t">Anexos</span><span class="ix-p">⟦pag:pAN⟧</span></li>')
ix += [fila(l, t, f"a{l}") for l, t in ANEXOS]
ix.append("</ol></section>")
doc = re.sub(r'<h2 id="índice">.*?(?=<h1 id="introducción)', lambda _: "\n".join(ix), doc, count=1, flags=re.S)
doc = doc.replace('<h1 class="pagina" id="cómo-usar-este-libro">',
                  '<h1 class="pagina" id="cómo-usar-este-libro">' + marca("uso"), 1)

# ---------- Páginas de parte ----------
INICIO_PARTE = {f"c{int(caps[0][0]):02d}": (rom, t, caps) for rom, t, caps in PARTES}


def pagina_parte(rom, titulo, caps):
    lista = "".join(f'<li><span>{n}</span>{h.escape(t)}</li>' for n, t in caps)
    return (f'<section class="parte">{marca("p" + rom)}<p class="ceja">Parte</p><span class="num">{rom}</span>'
            f'<h2 class="parte-t">{h.escape(titulo)}</h2><ol>{lista}</ol></section>')


# ---------- Aperturas ----------
def titulo_partido(texto):
    if ":" in texto:
        principal, resto = texto.split(":", 1)
        return f'{principal.strip()}<span class="acento sub-h1">{resto.strip()}</span>'
    return texto


def apertura(m):
    attrs, texto = m.group(1), m.group(2).strip()
    cap = re.match(r"Capítulo (\d+)\.\s*(.*)", texto, re.S)
    anx = re.match(r"Anexo ([A-Z])\.\s*(.*)", texto, re.S)
    previo = ""
    if cap:
        ceja, num, titulo, clave = "Capítulo", cap.group(1).zfill(2), cap.group(2), "c" + cap.group(1).zfill(2)
        if clave in INICIO_PARTE:
            previo = pagina_parte(*INICIO_PARTE[clave])
    elif anx:
        ceja, num, titulo, clave = "Anexo", anx.group(1), anx.group(2), "a" + anx.group(1)
        if anx.group(1) == "A":
            lista = [(l, t) for l, t in ANEXOS]
            previo = pagina_parte("AN", "Anexos", lista).replace('<span class="num">AN</span>', '<span class="num">A–K</span>')
    else:
        ceja, num, titulo, clave = "Dominar Claude", "", texto, "i"
    clase = "apertura" + ("" if num else " sin-num")
    return (f'{previo}<section class="{clase}">{marca(clave)}<p class="ceja">{ceja}</p>'
            f'<span class="num">{num}</span><h1{attrs}>{titulo_partido(titulo)}</h1></section>')


doc = re.sub(r'<h1((?: id="[^"]*")?)>(.*?)</h1>', apertura, doc, flags=re.S)


# ---------- H2 numerados ----------
def h2(m):
    attrs, texto = m.group(1), m.group(2)
    num = re.match(r"((?:Caso |Bloque |Fase |Semana )?[0-9A-Z]+(?:\.[0-9]+)*)\s*(?:—\s*)?(.*)", texto, re.S)
    if num and num.group(2) and (re.search(r"[0-9]|^(Bloque|Fase|Semana) ", num.group(1))
                                 or re.fullmatch(r"[A-K]\.[0-9]+", num.group(1))):
        return f'<h2{attrs}><span class="n">{num.group(1)}</span>{num.group(2)}</h2>'
    return m.group(0)


doc = re.sub(r'<h2((?: id="[^"]*")?)>(.*?)</h2>', h2, doc, flags=re.S)

# ---------- Titulares que no se quedan solos al pie ----------
SIGUIENTE = r'(<p>(?:(?!</p>).){0,600}</p>)'
doc = re.sub(r'(<h([23])[^>]*>(?:(?!</h[23]>).)*</h\2>\s*)' + SIGUIENTE, r'<div class="junto">\1\3</div>', doc, flags=re.S)

# ---------- Avisos ----------
AVISOS = {"💡": "aviso truco", "⚠️": "aviso alerta", "⚠": "aviso alerta", "📅": "aviso", "🎬": "aviso video"}


def aviso(m):
    contenido = m.group(1)
    for icono, clase in AVISOS.items():
        if contenido.lstrip().startswith(icono):
            return f'<div class="{clase}"><p>{contenido}</p></div>'
    return m.group(0)


doc = re.sub(r"<p>(.*?)</p>", aviso, doc, flags=re.S)

open(salida, "w", encoding="utf-8").write(doc)
print(f"Postproceso aplicado: {salida}")
