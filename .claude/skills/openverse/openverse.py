#!/usr/bin/env python3
"""Busca y descarga audio con licencia libre en Openverse. Solo librería estándar."""
import argparse, json, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

API = "https://api.openverse.org/v1/audio/"
LIBRES = {"cc0", "pdm", "by"}  # uso comercial y modificación permitidos
MAX_BYTES = 100_000_000


def pedir(url, reintentos=2):
    if not url.startswith("https://"):
        sys.exit(f"URL no segura: {url}")
    req = urllib.request.Request(url, headers={"User-Agent": "openverse-skill/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            datos = r.read(MAX_BYTES + 1)
    except urllib.error.HTTPError as e:
        if e.code == 429:
            espera = e.headers.get("Retry-After") or ""
            espera = int(espera) if espera.isdigit() else 20
            if reintentos and espera <= 60:
                time.sleep(espera + 1)
                return pedir(url, reintentos - 1)
            sys.exit(f"Límite de peticiones de Openverse: esperar {espera} s y repetir")
        sys.exit(f"HTTP {e.code} en {url}")
    except urllib.error.URLError as e:
        sys.exit(f"Sin acceso a {urllib.parse.urlsplit(url).hostname}: {e.reason}")
    if len(datos) > MAX_BYTES:
        sys.exit(f"Archivo demasiado grande: {url}")
    return datos


def limpio(texto):
    return re.sub(r"\s+", " ", str(texto or "")).strip()


def buscar(a):
    p = {"q": a.texto, "page_size": 20, "license": "cc0,pdm" if a.solo_cc0 else "cc0,pdm,by"}
    if a.musica:
        p["category"] = "music"
    vistos = 0
    for s in json.loads(pedir(API + "?" + urllib.parse.urlencode(p)))["results"]:
        seg = (s.get("duration") or 0) / 1000
        if a.max_seg and seg > a.max_seg:
            continue
        vistos += 1
        print(f"{s['id']}  {seg:6.1f}s  {s['license']:4}  {limpio(s['title'])} — {limpio(s.get('creator'))} ({s['source']})")
    if not vistos:
        print("Sin resultados: prueba otras palabras en inglés o quita --max-seg.")


def bajar(a):
    destino = Path(a.o)
    destino.mkdir(parents=True, exist_ok=True)
    creditos = destino / "CREDITOS.md"
    for i in a.ids:
        s = json.loads(pedir(API + urllib.parse.quote(i, safe="") + "/"))
        if s["license"] not in LIBRES:
            sys.exit(f"{i}: licencia {s['license']} no apta para vídeos comerciales")
        datos = pedir(s["url"])
        ext = Path(urllib.parse.urlsplit(s["url"]).path).suffix.lower()
        if not re.fullmatch(r"\.\w{2,4}", ext):
            ext = "." + re.sub(r"\W", "", s.get("filetype") or "mp3")
        nombre = re.sub(r"[^a-z0-9]+", "-", limpio(s["title"]).lower()).strip("-")[:50] or "audio"
        f = destino / f"{nombre}-{s['id'][:8]}{ext}"
        f.write_bytes(datos)
        linea = (f"- `{f.name}`: \"{limpio(s['title'])}\" de {limpio(s.get('creator')) or 'autor desconocido'}, "
                 f"{s['license'].upper()} {limpio(s.get('license_version'))} ({s.get('license_url')}). "
                 f"{s.get('foreign_landing_url')}\n")
        previo = creditos.read_text(encoding="utf-8") if creditos.exists() else "# Créditos de sonido\n\n"
        if linea not in previo:
            creditos.write_text(previo + linea, encoding="utf-8")
        print(f"{f}  ({len(datos) // 1024} KB, {s['license']})")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(required=True)
    b = sub.add_parser("buscar")
    b.add_argument("texto")
    b.add_argument("--max-seg", type=float)
    b.add_argument("--solo-cc0", action="store_true")
    b.add_argument("--musica", action="store_true")
    b.set_defaults(f=buscar)
    d = sub.add_parser("bajar")
    d.add_argument("ids", nargs="+")
    d.add_argument("-o", default="multimedia/sonidos")
    d.set_defaults(f=bajar)
    a = p.parse_args()
    a.f(a)


main()
