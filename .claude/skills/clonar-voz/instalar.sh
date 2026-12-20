#!/usr/bin/env bash
# Instala Chatterbox Multilingual (clonación de voz local, gratuita, licencia MIT).
# Uso: bash instalar.sh [carpeta]   (por defecto ~/voz-local)
# Necesita: Python 3.10-3.12, ~6 GB de disco, acceso a pypi.org y huggingface.co.
set -euo pipefail
DIR="${1:-$HOME/voz-local}"
mkdir -p "$DIR"
if command -v uv >/dev/null; then
  [ -d "$DIR/.venv" ] || uv venv -q -p 3.12 "$DIR/.venv"
  uv pip install -q -p "$DIR/.venv/bin/python" chatterbox-tts faster-whisper "setuptools<81"
else
  [ -d "$DIR/.venv" ] || python3.12 -m venv "$DIR/.venv"
  "$DIR/.venv/bin/pip" install -q chatterbox-tts faster-whisper "setuptools<81"
fi
"$DIR/.venv/bin/python" -c "import chatterbox.mtl_tts; print('Chatterbox instalado en $DIR/.venv')"
