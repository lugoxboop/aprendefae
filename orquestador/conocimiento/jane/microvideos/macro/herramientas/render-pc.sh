#!/usr/bin/env bash
# Render completo de un video de Precálculo (entrada src/precalculo.jsx): imagen, voz y efectos por
# separado, y la mezcla final con sonido/mezcla.py (la voz manda; la música calla en el reto).
# Uso (desde macro/): bash herramientas/render-pc.sh <ID> <pista de música> <salida.mp4> [carpeta de trabajo]
set -euo pipefail
ID=$1; MU=$2; OUT=$3; W=${4:-/tmp/pc-$ID}; mkdir -p "$W"
export ENTRADA=precalculo.jsx
SIL=$(PROPS='{"sinSonido":true}' node render.mjs "$ID" "$W/imagen.mp4" | awk '/RETO_SILENCIO/{print $2}')
node sonido/pistas.mjs "$ID" voz "$W/voz.wav"
node sonido/pistas.mjs "$ID" fx "$W/fx.wav"
python3 sonido/mezcla.py --voz "$W/voz.wav" --fx "$W/fx.wav" --musica "sonido/musica/$MU.mp3" --video "$W/imagen.mp4" \
  --salida "$OUT" --informe "$W/informe.json" ${SIL:+--silencio "$SIL"}
echo "listo $OUT (silencio $SIL)"
