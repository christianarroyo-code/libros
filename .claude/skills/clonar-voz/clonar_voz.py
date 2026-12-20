#!/usr/bin/env python3
"""Clonación de voz local y gratuita con Chatterbox Multilingual (Resemble AI, licencia MIT).

Genera una locución con la voz de la muestra de referencia, sin servicios de pago.

Uso:
  python clonar_voz.py --muestra muestra.wav --texto "Hola, soy Christian." --salida hola.wav
  python clonar_voz.py --muestra muestra.wav --guion guion.txt --salida locucion.wav

El guion se parte en frases (los modelos funcionan mejor con trozos cortos) y se une
con pequeñas pausas; una línea en blanco en el guion produce una pausa más larga.
"""
import argparse
import re
import sys
from pathlib import Path

MAX_CHARS = 250  # trozo máximo por generación


def trocear(texto: str) -> list[str]:
    """Divide el guion en trozos de frases completas de hasta MAX_CHARS. '' = pausa de párrafo."""
    trozos: list[str] = []
    for parrafo in re.split(r"\n\s*\n", texto.strip()):
        parrafo = " ".join(parrafo.split())
        if not parrafo:
            continue
        frases = re.split(r"(?<=[.!?…])\s+", parrafo)
        actual = ""
        for frase in frases:
            if len(actual) + len(frase) + 1 <= MAX_CHARS:
                actual = f"{actual} {frase}".strip()
            else:
                if actual:
                    trozos.append(actual)
                # frase muy larga: cortar por comas
                while len(frase) > MAX_CHARS:
                    corte = frase.rfind(",", 0, MAX_CHARS)
                    corte = corte + 1 if corte > 0 else MAX_CHARS
                    trozos.append(frase[:corte].strip())
                    frase = frase[corte:].strip()
                actual = frase
        if actual:
            trozos.append(actual)
        trozos.append("")  # pausa de párrafo
    while trozos and trozos[-1] == "":
        trozos.pop()
    return trozos


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--muestra", required=True, help="Audio de referencia con la voz (10 s a 1 min, limpio)")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--texto", help="Texto a locutar")
    g.add_argument("--guion", help="Archivo .txt con el guion")
    ap.add_argument("--salida", required=True, help="Archivo de salida (.wav; .mp3 si hay ffmpeg)")
    ap.add_argument("--idioma", default="es", help="Código de idioma (es, en, fr, pt, it...). Por defecto es")
    ap.add_argument("--expresividad", type=float, default=0.5,
                    help="0.25 neutro · 0.5 natural · 0.7+ más emoción (exaggeration)")
    ap.add_argument("--ritmo", type=float, default=0.5,
                    help="cfg_weight: 0.3 más pausado/fiel al guion · 0.5 por defecto")
    ap.add_argument("--temperatura", type=float, default=0.8)
    ap.add_argument("--semilla", type=int, default=0, help="Fija la semilla para resultados repetibles (0 = aleatoria)")
    args = ap.parse_args()

    import torch
    import torchaudio as ta
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    texto = args.texto if args.texto else Path(args.guion).read_text(encoding="utf-8")
    trozos = trocear(texto)
    if not trozos:
        print("El texto está vacío.", file=sys.stderr)
        return 1

    if args.semilla:
        torch.manual_seed(args.semilla)

    device = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
    print(f"Cargando modelo en {device}…", file=sys.stderr)
    model = ChatterboxMultilingualTTS.from_pretrained(device=device)
    model.prepare_conditionals(args.muestra, exaggeration=args.expresividad)

    sr = model.sr
    pausa_frase = torch.zeros(1, int(sr * 0.25))
    pausa_parrafo = torch.zeros(1, int(sr * 0.7))
    partes = []
    hablados = [t for t in trozos if t]
    n = 0
    for t in trozos:
        if not t:
            partes.append(pausa_parrafo)
            continue
        n += 1
        print(f"[{n}/{len(hablados)}] {t[:70]}…", file=sys.stderr)
        wav = model.generate(
            t,
            language_id=args.idioma,
            exaggeration=args.expresividad,
            cfg_weight=args.ritmo,
            temperature=args.temperatura,
        )
        partes.append(wav.cpu())
        partes.append(pausa_frase)

    audio = torch.cat(partes, dim=1)
    salida = Path(args.salida)
    salida.parent.mkdir(parents=True, exist_ok=True)
    wav_path = salida if salida.suffix.lower() == ".wav" else salida.with_suffix(".wav")
    ta.save(str(wav_path), audio, sr)

    if salida.suffix.lower() != ".wav":
        import shutil
        import subprocess
        if shutil.which("ffmpeg"):
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav_path),
                            "-af", "loudnorm=I=-16:TP=-1.5", str(salida)], check=True)
            wav_path.unlink()
            wav_path = salida
        else:
            print("ffmpeg no está instalado: se deja en .wav", file=sys.stderr)

    print(f"Listo: {wav_path} ({audio.shape[1] / sr:.1f} s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
