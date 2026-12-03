"""Arma la pista de efectos (fx.wav) a partir de las señales de la escena: cada efecto suena
en su segundo exacto. Busca cada efecto por nombre, en este orden:
  macro/sonido/efectos/<id>.mp3  (ElevenLabs)  →  macro/public/sfx/el-<id>.wav  →  macro/public/sfx/<id>.wav
Un efecto que no existe DETIENE el armado (regla v3: cada acción con su sonido).

  python3 audio/pista_fx.py metricas.json fx.wav
"""
import json, os, subprocess, sys
import numpy as np

SR = 44100
AQUI = os.path.dirname(os.path.abspath(__file__))
MACRO = os.path.normpath(os.path.join(AQUI, "../../../orquestador/conocimiento/jane/microvideos/macro"))


def pico_db(f):
    r = subprocess.run(["ffmpeg", "-nostdin", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
    for l in r.stderr.splitlines():
        if "max_volume" in l:
            return float(l.split()[-2])
    return -99.0


_cache = {}
def busca(i):
    """el primer archivo que exista Y suene (regla R-31: un efecto casi mudo no cuenta como efecto)"""
    if i in _cache:
        return _cache[i]
    mudos = []
    for f in (f"{MACRO}/sonido/efectos/{i}.mp3", f"{MACRO}/public/sfx/el-{i}.wav", f"{MACRO}/public/sfx/{i}.wav"):
        if os.path.exists(f):
            if pico_db(f) < -30:
                mudos.append(os.path.basename(f))
                continue
            _cache[i] = f
            return f
    raise SystemExit(f"Falta el efecto «{i}»" + (f" (casi mudos: {', '.join(mudos)})" if mudos else "") + ". Pídelo a ElevenLabs (acción efectos) o elige otro.")


def lee(f):
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def arma(metricas, salida):
    m = json.load(open(metricas))
    n = int(m["duracion"] * SR)
    pista = np.zeros((n, 2))
    usados = {}
    for c in m["sfx"]:
        x = lee(busca(c["id"])) * c.get("vol", 1.0)
        # recorta silencios al inicio del archivo: que el golpe caiga en su cuadro
        e = np.abs(x).max(axis=1)
        ini = int(np.argmax(e > e.max() * 0.05)) if e.max() > 0 else 0
        x = x[ini:]
        if c.get("dur"):  # recorte con fundido de 60 ms
            k = int(c["dur"] * SR)
            x = x[:k].copy()
            f = min(len(x), int(0.06 * SR))
            x[len(x) - f:] *= np.linspace(1, 0, f)[:, None]
        i0 = int(c["t"] * SR)
        if i0 >= n:
            continue
        x = x[: n - i0]
        pista[i0:i0 + len(x)] += x
        usados[c["id"]] = os.path.relpath(busca(c["id"]), MACRO)
    pista /= max(1.0, np.abs(pista).max() / 0.95)
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", salida],
                   input=pista.astype(np.float32).tobytes(), check=True)
    return usados


if __name__ == "__main__":
    u = arma(sys.argv[1], sys.argv[2])
    print(json.dumps({"efectos": len(u), "archivos": u}, ensure_ascii=False))
