"""Aprieta una narración: acorta las pausas largas (deja `pausa` s) y acelera (atempo), y corrige
los tiempos de la transcripción para que sigan cuadrando.
Uso: python3 -I herramientas/aprieta.py <voz.mp3> <palabras.json> <salida.mp3> <salida.palabras.json> [pausa=0.32] [tempo=1.15]"""
import sys, json, subprocess
voz, pj, out, outj = sys.argv[1:5]
PAUSA = float(sys.argv[5]) if len(sys.argv) > 5 else 0.32
TEMPO = float(sys.argv[6]) if len(sys.argv) > 6 else 1.15
d = json.load(open(pj, encoding="utf-8")); P = d["palabras"]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", voz]))
# tramos que se conservan
cortes = []  # (desde, hasta) que se quitan
for a, b in zip(P, P[1:]):
    g = b["ini"] - a["fin"]
    if g > PAUSA + 0.1:
        cortes.append((a["fin"] + PAUSA / 2, b["ini"] - PAUSA / 2))
keep, x = [], 0.0
for c0, c1 in cortes:
    keep.append((x, c0)); x = c1
keep.append((x, dur))
def mapa(t):
    acc = 0.0
    for k0, k1 in keep:
        if t <= k1: return (acc + max(0.0, t - k0)) / TEMPO
        acc += k1 - k0
    return acc / TEMPO
f = "".join(f"[0:a]atrim={k0:.3f}:{k1:.3f},asetpts=PTS-STARTPTS[s{i}];" for i, (k0, k1) in enumerate(keep))
f += "".join(f"[s{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1,atempo={TEMPO}[o]"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", voz, "-filter_complex", f, "-map", "[o]", "-b:a", "160k", out], check=True)
for w in P: w["ini"] = round(mapa(w["ini"]), 3); w["fin"] = round(mapa(w["fin"]), 3)
json.dump({"texto": d.get("texto", ""), "palabras": P}, open(outj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
nd = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]))
print(f"{dur:.1f} s → {nd:.1f} s ({len(cortes)} pausas acortadas, ×{TEMPO})")
