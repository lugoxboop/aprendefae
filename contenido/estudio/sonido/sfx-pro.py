"""Paquete de sonido «pro» de Nino (1-dic-2026): efectos con capas, estéreo y reverberación,
y una base musical con más energía que el lofi. Todo sintetizado por código: es original y
no arrastra licencia de terceros.

python3 sonido/sfx-pro.py  →  public/sfx/p-*.wav
"""
import os
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
rng = np.random.default_rng(11)


def T(d):
    return np.arange(int(d * SR)) / SR


def ruido(d):
    return rng.standard_normal(int(d * SR))


def filtro(x, tipo, fc, orden=2):
    sos = butter(orden, fc, btype=tipo, fs=SR, output="sos")
    return sosfilt(sos, x)


def env(d, ataque=0.005, caida=0.2):
    t = T(d)
    return np.minimum(1, t / max(ataque, 1e-4)) * np.exp(-t / caida)


def estereo(y, ancho=0.25, pan=0.0):
    """Estéreo con un retardo corto en un canal (Haas) y paneo."""
    if y.ndim == 2:
        return y
    d = int(0.011 * SR)
    der = np.concatenate([np.zeros(d), y[:-d]]) if d < len(y) else y
    l = y * (1 - max(0, pan)) + ancho * 0.3 * der
    r = (1 - ancho) * y + ancho * der
    r = r * (1 + min(0, pan))
    return np.stack([l, r], 1)


def reverb(y, seg=1.1, mezcla=0.25):
    n = int(seg * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / (SR * seg / 6))
    ir = filtro(ir, "lowpass", 5200)
    ir /= np.sqrt(np.sum(ir ** 2))
    if y.ndim == 1:
        y = np.stack([y, y], 1)
    out = np.zeros((len(y) + n - 1, 2))
    out[: len(y)] += y
    ir2 = np.roll(ir, int(0.007 * SR))
    out[:, 0] += mezcla * fftconvolve(y[:, 0], ir)[: len(out)]
    out[:, 1] += mezcla * fftconvolve(y[:, 1], ir2)[: len(out)]
    return out


def mezcla(d, capas):
    out = np.zeros((int(d * SR), 2))
    for t0, s, g in capas:
        s = estereo(s) if s.ndim == 1 else s
        i = int(t0 * SR)
        k = min(len(s), len(out) - i)
        if k > 0:
            out[i : i + k] += s[:k] * g
    return out


def guarda(nombre, y, pico=0.85):
    if y.ndim == 1:
        y = estereo(y)
    # recorta el silencio del final
    nivel = np.abs(y).max(1)
    ult = np.nonzero(nivel > 1e-4 * nivel.max())[0]
    if len(ult):
        y = y[: ult[-1] + 1]
    fade = min(len(y), int(0.01 * SR))
    y[-fade:] *= np.linspace(1, 0, fade)[:, None]
    y = y / (np.abs(y).max() + 1e-9) * pico
    os.makedirs("public/sfx", exist_ok=True)
    with wave.open(f"public/sfx/{nombre}.wav", "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    print(f"{nombre}.wav  {len(y) / SR:.2f} s")


def seno_glide(f0, f1, d, curva=3.0):
    t = T(d)
    f = f1 + (f0 - f1) * np.exp(-t * curva / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def barrido(d=0.5, f0=300, f1=4000, q=0.35):
    """Ruido que barre un pasabanda de f0 a f1 y vuelve (whoosh)."""
    n = ruido(d)
    t = T(d)
    out = np.zeros_like(n)
    trozos = 40
    L = len(n) // trozos + 1
    for k in range(trozos):
        a, b = k * L, min(len(n), (k + 1) * L)
        if a >= b:
            break
        p = (a / len(n))
        fc = f0 + (f1 - f0) * np.sin(np.pi * p) ** 1.5
        lo, hi = max(40, fc * (1 - q)), min(SR / 2 - 100, fc * (1 + q))
        seg = filtro(n[max(0, a - 2000) : b], "bandpass", [lo, hi])
        out[a:b] = seg[-(b - a) :]
    return out * np.sin(np.pi * t / d) ** 2


# ── efectos ────────────────────────────────────────────────────────────────
def whoosh(d=0.45, f1=3800, pan=0.4):
    w = barrido(d, 250, f1)
    l = w * np.linspace(1 - pan, 1, len(w))
    r = w * np.linspace(1, 1 - pan, len(w))
    return reverb(np.stack([l, r], 1), 0.6, 0.18)


def impacto():
    sub = seno_glide(95, 34, 1.2, 4) * env(1.2, 0.002, 0.45)
    golpe = filtro(ruido(0.25), "lowpass", 2600) * env(0.25, 0.001, 0.04)
    crack = filtro(ruido(0.08), "highpass", 2500) * env(0.08, 0.0005, 0.015)
    y = mezcla(1.4, [(0, sub, 1.3), (0, golpe, 0.9), (0, crack, 0.5)])
    return reverb(y, 1.6, 0.35)


def riser(d=1.4):
    t = T(d)
    n = barrido(d * 2, 200, 7000)[: int(d * SR)] * (t / d) ** 2
    tono = np.sin(2 * np.pi * np.cumsum(180 + 900 * (t / d) ** 2) / SR) * (t / d) ** 2.5
    y = n * 0.8 + tono * 0.35
    y *= np.minimum(1, (d - t) / 0.01)
    return reverb(estereo(y, 0.5), 0.8, 0.2)


def campanita(f, d=0.9):
    t = T(d)
    parc = [(1, 1), (2.76, 0.45), (5.4, 0.25), (8.93, 0.12)]
    return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (2.2 + k * 1.4)) for k, a in parc) * np.minimum(1, t / 0.002)


def moneda(f=2400, d=0.45):
    t = T(d)
    parc = [(1, 1), (1.47, 0.6), (2.09, 0.5), (2.56, 0.35), (3.9, 0.2)]
    y = sum(a * np.sin(2 * np.pi * f * k * t + rng.uniform(0, 6)) * np.exp(-t * (9 + 5 * k)) for k, a in parc)
    return y + filtro(ruido(d), "highpass", 4000) * env(d, 0.0005, 0.006) * 0.6


def caja():
    clunk = filtro(ruido(0.12), "lowpass", 900) * env(0.12, 0.001, 0.03)
    resorte = np.sin(2 * np.pi * 420 * T(0.15)) * env(0.15, 0.001, 0.05)
    cajon = filtro(ruido(0.35), "bandpass", [600, 2400]) * env(0.35, 0.02, 0.12)
    y = mezcla(1.4, [
        (0, clunk, 1.0), (0.02, resorte, 0.4), (0.06, cajon, 0.5),
        (0.18, campanita(2093), 0.7), (0.30, campanita(2637), 0.8),
        (0.22, moneda(2600), 0.35), (0.34, moneda(3100), 0.3), (0.45, moneda(2200), 0.25),
    ])
    return reverb(y, 0.9, 0.2)


def beep(n=2):
    b = np.sin(2 * np.pi * 1760 * T(0.09)) * env(0.09, 0.003, 0.5) * np.minimum(1, (0.09 - T(0.09)) / 0.005)
    b = filtro(b, "lowpass", 5000)
    return reverb(mezcla(0.13 * n + 0.1, [(k * 0.13, b, 1) for k in range(n)]), 0.4, 0.12)


def impresora(d=0.9):
    t = T(d)
    motor = np.sign(np.sin(2 * np.pi * 118 * t)) * 0.3 + np.sin(2 * np.pi * 236 * t) * 0.3
    motor = filtro(motor, "bandpass", [150, 2200]) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 18 * t)))
    papel = filtro(ruido(d), "bandpass", [2500, 7000]) * 0.25
    y = (motor + papel) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.04)
    corte = filtro(ruido(0.05), "highpass", 1800) * env(0.05, 0.0005, 0.01)
    return reverb(mezcla(d + 0.15, [(0, y, 1), (d - 0.02, corte, 0.8)]), 0.4, 0.12)


def tic(f=2900):
    return filtro(ruido(0.03), "bandpass", [f * 0.8, f * 1.2]) * env(0.03, 0.0003, 0.006) + np.sin(2 * np.pi * f * 0.5 * T(0.03)) * env(0.03, 0.0003, 0.008) * 0.4


def brillo():
    notas = [2093, 2637, 3136, 4186]
    return reverb(mezcla(0.9, [(k * 0.055, campanita(f, 0.6), 0.6 - 0.08 * k) for k, f in enumerate(notas)]), 1.0, 0.3)


def error():
    t = T(0.16)
    z = filtro(np.sign(np.sin(2 * np.pi * 140 * t)) + 0.5 * np.sign(np.sin(2 * np.pi * 147 * t)), "lowpass", 1400) * np.minimum(1, (0.16 - t) / 0.01) * np.minimum(1, t / 0.005)
    return reverb(mezcla(0.42, [(0, z, 1), (0.2, z, 1)]), 0.4, 0.12)


def pagina():
    d = 0.32
    t = T(d)
    n = filtro(ruido(d), "bandpass", [900, 6000]) * (np.sin(np.pi * t / d) ** 2) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 22 * t)))
    golpe = filtro(ruido(0.04), "lowpass", 1200) * env(0.04, 0.001, 0.01)
    return mezcla(0.4, [(0, n, 1), (d - 0.04, golpe, 0.6)])


def pop(f0=380, f1=900, d=0.13):
    y = seno_glide(f0, f1, d, -2.5) if False else np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, int(d * SR))) / SR)
    return reverb(y * env(d, 0.002, d / 3), 0.4, 0.12)


def tarjeta():
    d = 0.32
    t = T(d)
    n = filtro(ruido(d), "bandpass", [1200, 5500]) * np.sin(np.pi * t / d) ** 0.7
    return mezcla(0.4, [(0, n, 1)])


def sube(d=1.6):
    """Escala que sube (la cuenta crece): marimba sintética con 12 golpes."""
    escala = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79]
    def marimba(f, dd=0.35):
        tt = T(dd)
        return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt * 40)) * env(dd, 0.001, 0.09)
    paso = d / 12
    capas = [(k * paso, marimba(440 * 2 ** ((n - 69) / 12)), 0.6 + 0.03 * k) for k, n in enumerate(escala)]
    return reverb(mezcla(d + 0.4, capas), 0.7, 0.2)


def tension(d=3.2):
    t = T(d)
    dron = sum(np.sin(2 * np.pi * f * t + k) for k, f in enumerate([55, 55.4, 110.3, 164.8]))
    pulso = 0.5 + 0.5 * np.sin(2 * np.pi * 2 * t) ** 8
    y = filtro(dron, "lowpass", 600) * pulso * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.2)
    return reverb(estereo(y, 0.5), 1.2, 0.2)


def golpe_texto():
    """Texto que cae con peso: tom grave + chasquido."""
    tom = seno_glide(180, 70, 0.3, 5) * env(0.3, 0.001, 0.09)
    ch = filtro(ruido(0.03), "highpass", 3000) * env(0.03, 0.0005, 0.006)
    return reverb(mezcla(0.4, [(0, tom, 1), (0, ch, 0.5)]), 0.6, 0.15)


# ── música: base con energía (100 bpm, 34 s) ───────────────────────────────
def musica(DUR=38.0, BPM=100):
    neg = 60 / BPM
    out = np.zeros((int((DUR + 2) * SR), 2))

    def pon(t0, s, g, pan=0.0):
        s = estereo(s, 0.2, pan) if s.ndim == 1 else s
        i = int(t0 * SR)
        k = min(len(s), len(out) - i)
        if k > 0:
            out[i : i + k] += s[:k] * g

    def nota(n):
        return 440 * 2 ** ((n - 69) / 12)

    def bombo():
        return seno_glide(120, 45, 0.3, 6) * env(0.3, 0.001, 0.11)

    def palmas():
        y = np.zeros(int(0.2 * SR))
        for k, dt in enumerate([0, 0.008, 0.017]):
            i = int(dt * SR)
            s = filtro(ruido(0.15), "bandpass", [900, 3200]) * env(0.15, 0.0005, 0.03 if k < 2 else 0.07)
            y[i : i + len(s)] += s[: len(y) - i]
        return y

    def shaker():
        return filtro(ruido(0.06), "highpass", 6000) * env(0.06, 0.004, 0.015)

    def pluck(f, d=0.5):
        # Karplus-Strong corto: cuerda pulsada
        n = int(SR / f)
        buf = rng.uniform(-1, 1, n)
        y = np.zeros(int(d * SR))
        for i in range(len(y)):
            y[i] = buf[i % n]
            buf[i % n] = 0.5 * (buf[i % n] + buf[(i + 1) % n]) * 0.996
        return y * env(d, 0.001, d / 2.5)

    def bajo(f, d):
        t = T(d)
        return filtro(np.sin(2 * np.pi * f * t) + 0.4 * np.sign(np.sin(2 * np.pi * f * t)), "lowpass", 380) * env(d, 0.004, d / 1.8)

    # C – Am – F – G, alegre y ligera
    ACORDES = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
    MELO = [[72, 76, 79, 76], [72, 69, 72, 76], [77, 76, 72, 69], [74, 71, 74, 79]]
    cache = {}
    def pl(n, d=0.45):
        k = (n, d)
        if k not in cache:
            cache[k] = pluck(nota(n), d)
        return cache[k]
    c, t0 = 0, 0.0
    while t0 < DUR:
        ac = ACORDES[c % 4]
        for b in range(4):
            tb = t0 + b * neg
            pon(tb, bombo(), 0.95)
            if b in (1, 3):
                pon(tb, palmas(), 0.42, 0.1)
            for s in range(4):
                pon(tb + s * neg / 4, shaker(), 0.10 + (0.05 if s % 2 else 0), -0.3)
            pon(tb, bajo(nota(ac[0] - 24), neg * 0.9), 0.55)
            pon(tb + neg / 2, bajo(nota(ac[0] - 12), neg * 0.4), 0.3)
            # acordes en corcheas sincopadas
            for s in (0.5, 1.5):
                for kk, n in enumerate(ac):
                    pon(tb + s * neg / 2 + kk * 0.006, pl(n, 0.35), 0.16, 0.35)
            if c >= 1:
                pon(tb, pl(MELO[c % 4][b], 0.6), 0.22, -0.2)
        t0 += 4 * neg
        c += 1
    y = out[: int(DUR * SR)]
    # «sidechain»: baja un poco con cada bombo, da bombeo
    t = np.arange(len(y)) / SR
    fase = (t % neg) / neg
    y = y * (0.72 + 0.28 * np.minimum(1, fase / 0.35))[:, None]
    y = reverb(y, 1.2, 0.12)[: len(y)]
    fade = int(1.5 * SR)
    y[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return y


if __name__ == "__main__":
    os.chdir(os.path.join(os.path.dirname(__file__), ".."))
    guarda("p-whoosh", whoosh(), 0.7)
    guarda("p-whoosh-corto", whoosh(0.25, 5000, 0.6), 0.6)
    guarda("p-impacto", impacto(), 0.95)
    guarda("p-riser", riser(), 0.7)
    guarda("p-caja", caja(), 0.75)
    guarda("p-beep", beep(), 0.5)
    guarda("p-impresora", impresora(), 0.55)
    guarda("p-moneda", reverb(moneda(), 0.5, 0.15), 0.6)
    guarda("p-tic", tic(2900), 0.6)
    guarda("p-tac", tic(2300), 0.6)
    guarda("p-brillo", brillo(), 0.55)
    guarda("p-error", error(), 0.55)
    guarda("p-pagina", pagina(), 0.55)
    guarda("p-pop", pop(), 0.7)
    guarda("p-tarjeta", tarjeta(), 0.55)
    guarda("p-sube", sube(), 0.6)
    guarda("p-tension", tension(), 0.6)
    guarda("p-golpe-texto", golpe_texto(), 0.85)
    guarda("p-musica", musica(), 0.62)
