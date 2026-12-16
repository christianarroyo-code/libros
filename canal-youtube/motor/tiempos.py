#!/usr/bin/env python3
"""Calcula la línea de tiempo de un vídeo a partir de su guion.md.

Uso:
  python3 canal-youtube/motor/tiempos.py videos/NNN-slug            # tiempos estimados (150 ppm)
  python3 canal-youtube/motor/tiempos.py videos/NNN-slug voz.wav    # tiempos ajustados a tu audio

Escribe videos/NNN-slug/linea-de-tiempo.json con cada frase (escena, inicio, fin, palabras con su tiempo).
Con audio: busca los silencios entre frases y encaja cada frase en el suyo; dentro de cada frase
reparte el tiempo entre las palabras según su longitud.
"""
import json, re, subprocess, sys
from pathlib import Path

PAUSA = 0.45          # pausa estimada entre frases (s)
PPS = 2.5             # palabras por segundo (150 ppm)


def leer_guion(carpeta):
    frases, escena = [], 1
    for linea in (carpeta / 'guion.md').read_text(encoding='utf-8').splitlines():
        m = re.search(r'\[ESCENA (\d+)\]', linea)
        if m:
            escena = int(m.group(1))
        elif linea.startswith('VOZ:'):
            frases.append({'escena': escena, 'texto': linea[4:].strip()})
    (carpeta / 'voz.txt').write_text('\n'.join(f['texto'] for f in frases) + '\n', encoding='utf-8')
    return frases


def peso(p):
    return len(re.sub(r'[^\wáéíóúüñÁÉÍÓÚÜÑ]', '', p)) + 3


def repartir(frase, ini, fin):
    palabras = frase['texto'].split()
    total = sum(peso(p) for p in palabras)
    t, out = ini, []
    for p in palabras:
        d = (fin - ini) * peso(p) / total
        out.append({'p': p, 'i': round(t, 3), 'f': round(t + d, 3)})
        t += d
    frase.update(inicio=round(ini, 3), fin=round(fin, 3), palabras=out)


def silencios(audio):
    r = subprocess.run(['ffmpeg', '-i', str(audio), '-af', 'silencedetect=noise=-35dB:d=0.25', '-f', 'null', '-'],
                       capture_output=True, text=True)
    ini = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
    fin = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
    dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', r.stderr).groups()[2]) + \
        60 * float(re.search(r'Duration: (\d+):(\d+)', r.stderr).group(2)) + \
        3600 * float(re.search(r'Duration: (\d+)', r.stderr).group(1))
    return list(zip(ini, fin)), dur


def main():
    carpeta = Path(sys.argv[1])
    frases = leer_guion(carpeta)
    if len(sys.argv) > 2:
        sil, dur = silencios(sys.argv[2])
        habla_ini = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
        habla_fin = sil[-1][0] if sil and sil[-1][1] >= dur - 0.05 else dur
        medios = [(a + b) / 2 for a, b in sil if a > habla_ini + 0.1 and b < habla_fin - 0.1]
        pesos = [sum(peso(p) for p in f['texto'].split()) for f in frases]
        total, acum, cortes = sum(pesos), 0, []
        for w in pesos[:-1]:
            acum += w
            esperado = habla_ini + (habla_fin - habla_ini) * acum / total
            cand = [m for m in medios if not cortes or m > cortes[-1] + 0.5]
            cortes.append(min(cand, key=lambda m: abs(m - esperado)) if cand else esperado)
        limites = [habla_ini] + cortes + [habla_fin]
        for k, f in enumerate(frases):
            repartir(f, limites[k] + (0.12 if k else 0), limites[k + 1] - 0.12)
        total_dur = dur
    else:
        t = 0.6
        for f in frases:
            d = len(f['texto'].split()) / PPS
            repartir(f, t, t + d)
            t += d + PAUSA
        total_dur = t + 1.5
    # cada escena empieza con su primera frase (la primera, en 0) y termina donde empieza la siguiente
    escenas = {}
    for f in frases:
        escenas.setdefault(f['escena'], f['inicio'])
    orden = sorted(escenas)
    lista = []
    for k, e in enumerate(orden):
        ini = 0 if k == 0 else escenas[e] - 0.25
        fin = escenas[orden[k + 1]] - 0.25 if k + 1 < len(orden) else total_dur
        lista.append({'escena': e, 'inicio': round(ini, 3), 'fin': round(fin, 3)})
    out = {'duracion': round(total_dur, 3), 'audio': len(sys.argv) > 2, 'escenas': lista, 'frases': frases}
    (carpeta / 'linea-de-tiempo.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f"{len(frases)} frases, {len(lista)} escenas, {total_dur:.1f} s")


if __name__ == '__main__':
    main()
