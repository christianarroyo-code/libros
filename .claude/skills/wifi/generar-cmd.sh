#!/usr/bin/env bash
# Junta scripts/diagnostico.ps1 en un único .cmd que se abre con doble clic.
# Uso: bash generar-cmd.sh [salida.cmd]
set -euo pipefail
cd "$(dirname "$0")"
salida="${1:-diagnostico-wifi.cmd}"
{
  cat <<'CMD'
@echo off
chcp 65001 >nul
title Diagnostico de wifi
set "WIFI_SELF=%~f0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t=[IO.File]::ReadAllText($env:WIFI_SELF,[Text.Encoding]::UTF8); $i=$t.LastIndexOf('#=INICIO=#'); & ([scriptblock]::Create($t.Substring($i))) -Escritorio"
echo.
pause
exit /b
#=INICIO=#
CMD
  sed '1s/^\xEF\xBB\xBF//' scripts/diagnostico.ps1
} | sed 's/\r$//; s/$/\r/' > "$salida"
echo "Creado: $salida"
