#!/bin/sh
# Voz del patrón 01: Brian (ElevenLabs, eleven_v3), acelerada ×1,12 y con 1,6 s de silencio
# para la pausa que reta (después de «¿…cuánto tarda?», segundo 21,4 de la toma original).
set -e
cd "$(dirname "$0")/../../.."
ORIG=../../orquestador/conocimiento/jane/microvideos/macro/sonido/narraciones/patron-01-paquete
VEL=1.12; EN=21.4; DURA=1.6
CORTE=$(python3 -c "print($EN/$VEL)")
ffmpeg -nostdin -v error -y -i $ORIG.mp3 -af "atempo=$VEL" -ar 44100 -ac 1 /tmp/voz-rapida.wav
ffmpeg -nostdin -v error -y -i /tmp/voz-rapida.wav -filter_complex "[0]atrim=0:$CORTE,asetpts=N/SR/TB[a];[0]atrim=$CORTE,asetpts=N/SR/TB[b];aevalsrc=0:d=$DURA:s=44100[s];[a][s][b]concat=n=3:v=0:a=1,apad=pad_dur=0.6" -c:a libmp3lame -q:a 2 public/patron01/voz.mp3
node -e "
const fs=require('fs');const d=JSON.parse(fs.readFileSync('$ORIG.palabras.json'));
const f=(t)=>+((t/$VEL)+(t>=$EN?$DURA:0)).toFixed(3);
fs.writeFileSync('src/videos/patron01/voz.palabras.json',JSON.stringify(d.palabras.map(p=>({w:p.w,ini:f(p.ini),fin:f(p.fin)})),null,0));"
echo listo
