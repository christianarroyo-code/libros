#!/usr/bin/env bash
# Instala la herramienta earshot (MIT), que usan las skills earshot y real-sound.
# Uso: bash instalar.sh [--escuchar]   (--escuchar añade los modelos que "oyen" audio: varios GB y Hugging Face)
# Entorno: ~/earshot-venv · comando: ~/.local/bin/earshot · necesita Python 3.10+, ffmpeg y github.com
set -euo pipefail
REV=613c86743cc912c1dbbbf7a8c54ac472184b5b05   # versión revisada
VENV="$HOME/earshot-venv"
EXTRA=""
[ -d "$VENV" ] || python3 -m venv "$VENV"
if [ "${1:-}" = "--escuchar" ]; then
  EXTRA="[listen,images]"
fi
"$VENV/bin/pip" install -q --disable-pip-version-check "earshot$EXTRA @ git+https://github.com/Leonxlnx/earshot@$REV"
mkdir -p "$HOME/.local/bin"
ln -sf "$VENV/bin/earshot" "$HOME/.local/bin/earshot"
echo "earshot instalado: $HOME/.local/bin/earshot (Python para real-sound: $VENV/bin/python)"
