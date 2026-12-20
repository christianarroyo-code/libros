#!/usr/bin/env python3
"""Línea de tiempo exacta a partir de la voz, palabra a palabra, con Whisper (gratis y local).

Uso:
  python alinear.py canal-tiktok/videos/NNN-slug voz.wav

Igual que tiempos.py con audio, pero en vez de adivinar los cortes por los silencios,
reconoce la voz con faster-whisper y encaja cada palabra del guion con la que suena.
Las palabras que Whisper no reconoce (marcas, siglas) se reparten entre sus vecinas.
Necesita: pip install faster-whisper (está en el entorno de la skill clonar-voz: ~/voz-local/.venv).
"""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import tiempos  # noqa: E402  (leer_guion y peso)


def norm(p):
    p = unicodedata.normalize("NFD", p.lower())
    return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in p if unicodedata.category(c) != "Mn"))


def reconocer(audio):
    import numpy as np
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(audio), "-f", "f32le", "-ac", "1",
                          "-ar", "16000", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    m = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(a, language="es", word_timestamps=True)
    return [(w.word.strip(), w.start, w.end) for s in segs for w in s.words], len(a) / 16000


def main():
    carpeta, audio = Path(sys.argv[1]), Path(sys.argv[2])
    frases = tiempos.leer_guion(carpeta)
    oidas, dur = reconocer(audio)

    guion = [(k, p) for k, f in enumerate(frases) for p in f["texto"].split()]
    a = [norm(p) for _, p in guion]
    b = [norm(w) for w, _, _ in oidas]
    tiempo = [None] * len(guion)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for j in range(blk.size):
            _, ini, fin = oidas[blk.b + j]
            tiempo[blk.a + j] = (ini, fin)

    # palabras sin pareja: repartir el hueco entre la anterior y la siguiente conocidas
    n = len(guion)
    k = 0
    while k < n:
        if tiempo[k] is not None:
            k += 1
            continue
        j = k
        while j < n and tiempo[j] is None:
            j += 1
        ini = tiempo[k - 1][1] if k > 0 else 0.0
        fin = tiempo[j][0] if j < n else min(dur, ini + 0.4 * (j - k))
        if fin - ini < 0.12 * (j - k):  # sin hueco: robar un poco a la vecina
            fin = ini + 0.25 * (j - k)
        pesos = [tiempos.peso(guion[x][1]) for x in range(k, j)]
        t = ini
        for x, w in zip(range(k, j), pesos):
            d = (fin - ini) * w / sum(pesos)
            tiempo[x] = (t, t + d)
            t += d
        k = j

    for idx, f in enumerate(frases):
        pal = [(guion[x][1], tiempo[x]) for x in range(n) if guion[x][0] == idx]
        f["palabras"] = [{"p": p, "i": round(i, 3), "f": round(e, 3)} for p, (i, e) in pal]
        f["inicio"], f["fin"] = f["palabras"][0]["i"], f["palabras"][-1]["f"]

    escenas = {}
    for f in frases:
        escenas.setdefault(f["escena"], f["inicio"])
    orden = sorted(escenas)
    lista = []
    for k, e in enumerate(orden):
        ini = 0 if k == 0 else round(escenas[e] - 0.25, 3)
        fin = round(escenas[orden[k + 1]] - 0.25, 3) if k + 1 < len(orden) else round(dur, 3)
        lista.append({"escena": e, "inicio": ini, "fin": fin})
    out = {"duracion": round(dur, 3), "audio": True, "escenas": lista, "frases": frases}
    (carpeta / "linea-de-tiempo.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    sin = sum(1 for x in a if x) - sum(blk.size for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks())
    print(f"{len(frases)} frases, {len(lista)} escenas, {dur:.1f} s · palabras reconocidas: {n - sin}/{n}")


if __name__ == "__main__":
    main()
