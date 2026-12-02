"""Sonido de la estética «Cuaderno» de Planck (2-dic-2026).

La identidad sonora: piano solo (cálido, con pedal y un poco de cinta), el ruido del lápiz,
el resaltador y la hoja. Nada de bombos ni risers de tráiler: eso es lo que suena en todos
los videos hechos en serie. Todo sintetizado por código: es original y no arrastra licencia.

python3 sonido/cuaderno.py  →  public/sfx/c-*.wav

  c-piano      base de piano (Fmaj7 · Em7 · Dm7 · Cmaj7 a 72 bpm), 48 s
  c-firma      el sello sonoro: cuatro notas que abren y cierran todos los videos
  c-nota       una sola nota grave con pedal (para la pausa: la música se calla y queda esto)
  c-lapiz      lápiz escribiendo sobre papel (1,1 s)
  c-tacha      tachón rápido de lápiz
  c-resalta    resaltador que pasa sobre la hoja
  c-clic       clic de bolígrafo
  c-hoja       hoja de cuaderno que pasa
  c-sticker    sticker que se despega y se pega
  c-sello      sello de tinta sobre el papel
"""
import os
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
rng = np.random.default_rng(23)
os.makedirs("public/sfx", exist_ok=True)


def T(d):
    return np.arange(int(d * SR)) / SR


def filtro(x, tipo, fc, orden=2):
    return sosfilt(butter(orden, fc, btype=tipo, fs=SR, output="sos"), x, axis=0)


def reverb(y, seg=2.4, mezcla=0.3, brillo=4200, semilla=5):
    """Reverberación de sala pequeña de madera (estéreo, colas distintas por canal)."""
    r = np.random.default_rng(semilla)
    n = int(seg * SR)
    t = np.arange(n) / SR
    canales = []
    for c in range(2):
        ir = r.standard_normal(n) * np.exp(-t / (seg / 6.5))
        ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
        ir = filtro(ir, "lowpass", brillo)
        canales.append(ir / np.sqrt(np.sum(ir**2)))
    if y.ndim == 1:
        y = np.stack([y, y], 1)
    hum = np.stack([fftconvolve(y[:, c], canales[c])[: len(y)] for c in range(2)], 1)
    return (1 - mezcla) * y + mezcla * hum * 2.2


def guarda(nombre, y, pico=0.85):
    if y.ndim == 1:
        y = np.stack([y, y], 1)
    y = y / (np.max(np.abs(y)) + 1e-9) * pico
    cola = min(len(y), int(0.02 * SR))
    y[-cola:] *= np.linspace(1, 0, cola)[:, None]
    datos = (y * 32767).astype(np.int16)
    with wave.open(f"public/sfx/{nombre}.wav", "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(datos.tobytes())
    print(f"{nombre}.wav  {len(y) / SR:.2f} s")


# ───────────────────────── piano ─────────────────────────
def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def piano(n, d=3.0, vel=0.7):
    """Una nota de piano: parciales inarmónicos (cuerda rígida), tres cuerdas levemente
    desafinadas (el «coro» del piano real), doble caída y golpe del martillo."""
    f0 = midi(n)
    t = T(d)
    B = 0.00012 * (1 + (n - 40) / 50)
    grave = np.clip((72 - n) / 36, 0, 1)
    y = np.zeros_like(t)
    for k in range(1, 16):
        fk = f0 * k * np.sqrt(1 + B * k * k)
        if fk > 9000:
            break
        brillo = vel**1.5
        a = (1 / k**1.15) * (brillo if k > 3 else 1) * (0.9 if k % 7 == 0 else 1)
        rapido = 0.35 / (1 + 0.25 * k)
        lento = (2.2 + 3.5 * grave) / (1 + 0.35 * k)
        envk = 0.68 * np.exp(-t / rapido) + 0.32 * np.exp(-t / lento)
        for det in (-0.6, 0.0, 0.7):
            y += a * envk * np.sin(2 * np.pi * (fk + det * k * 0.08) * t + rng.uniform(0, 6.28)) / 3
    martillo = rng.standard_normal(int(0.025 * SR)) * np.exp(-np.arange(int(0.025 * SR)) / (0.004 * SR))
    martillo = filtro(martillo, "bandpass", [min(f0 * 2, 3000), min(f0 * 8, 9000)])
    y[: len(martillo)] += 0.12 * vel * martillo
    ataque = np.minimum(1, t / 0.002)
    return y * ataque * vel


def pon(pista, t0, y, pan=0.0, gan=1.0):
    i = max(0, int(t0 * SR))
    if i >= len(pista):
        return
    y = y[: len(pista) - i]
    pista[i : i + len(y), 0] += y * gan * (1 - max(0, pan))
    pista[i : i + len(y), 1] += y * gan * (1 + min(0, pan))


def cinta(y, prof=0.0011, vel=0.55):
    """Leve vaivén de afinación de cinta (wow): lo que hace que suene tocado, no generado."""
    n = len(y)
    idx = np.arange(n) + prof * SR * np.sin(2 * np.pi * vel * np.arange(n) / SR) + 0.3 * prof * SR * np.sin(2 * np.pi * 0.13 * np.arange(n) / SR)
    idx = np.clip(idx, 0, n - 1)
    return np.stack([np.interp(idx, np.arange(n), y[:, c]) for c in range(2)], 1)


def vinilo(d, nivel=0.012):
    """Soplido suave y chasquidos de disco: la textura de fondo."""
    n = int(d * SR)
    soplo = filtro(rng.standard_normal(n), "bandpass", [300, 5000]) * nivel * 0.5
    clics = np.zeros(n)
    for _ in range(int(d * 5)):
        i = rng.integers(0, n - 200)
        clics[i : i + 60] += rng.standard_normal(60) * np.exp(-np.arange(60) / 9) * nivel * rng.uniform(2, 7)
    clics = filtro(clics, "highpass", 1200)
    return np.stack([soplo + clics, soplo + np.roll(clics, 37)], 1)


# progresión: Fmaj7 · Em7 · Dm7 · Cmaj7 (voicings abiertos, la mano izquierda grave)
ACORDES = [
    (41, [57, 60, 64, 65]),  # F  : A C E F
    (40, [55, 59, 62, 64]),  # Em : G B D E
    (38, [53, 57, 60, 64]),  # Dm : F A C E
    (36, [52, 55, 59, 62]),  # C  : E G B D
]
# la firma: cuatro notas que suben y se quedan suspendidas (C · E · G · A sobre F)
FIRMA = [(0.0, 72), (0.32, 76), (0.64, 79), (0.96, 81)]


def base_piano(DUR=48.0, BPM=72):
    pista = np.zeros((int((DUR + 4) * SR), 2))
    negra = 60 / BPM
    compas = 4 * negra
    melodia = [  # (compás, tiempo en negras, nota, vel)  — una melodía que respira, con silencios
        (0, 0.0, 76, .55), (0, 1.5, 77, .45), (0, 2.0, 79, .5),
        (1, 0.0, 76, .5), (1, 2.5, 74, .42),
        (2, 0.0, 72, .5), (2, 1.0, 74, .42), (2, 2.0, 77, .5), (2, 3.0, 76, .4),
        (3, 0.0, 74, .48), (3, 2.0, 71, .38),
    ]
    n_comp = int(DUR / compas) + 1
    for c in range(n_comp):
        t0 = c * compas
        bajo, voces = ACORDES[c % 4]
        vuelta = (c // 4) % 2
        pon(pista, t0, piano(bajo, 4.5, 0.55), pan=-0.15)
        pon(pista, t0 + 2 * negra, piano(bajo + 12, 3.0, 0.32), pan=-0.1)
        # arpegio suave de la mano derecha (corcheas con swing leve), voces a distinta fuerza
        for k in range(8):
            v = voces[[0, 1, 2, 3, 2, 1, 2, 3][k]]
            sw = 0.06 * negra if k % 2 else 0
            pon(pista, t0 + k * negra / 2 + sw + rng.uniform(-0.012, 0.012), piano(v, 2.6, 0.24 + 0.06 * (k % 4 == 0)), pan=0.12 * ((k % 3) - 1))
        if vuelta == 1 or c >= 8:  # la melodía entra en la segunda vuelta
            for (cc, tb, n, vel) in melodia:
                if cc == c % 4:
                    pon(pista, t0 + tb * negra + rng.uniform(-0.01, 0.01), piano(n, 3.2, vel), pan=0.1)
    pista = pista[: int(DUR * SR)]
    pista = filtro(pista, "lowpass", 7000)
    pista = reverb(pista, 2.6, 0.32)
    pista = cinta(pista)
    pista += vinilo(DUR)
    pista[: int(0.4 * SR)] *= np.linspace(0, 1, int(0.4 * SR))[:, None]
    return pista


def firma():
    d = 3.2
    pista = np.zeros((int(d * SR), 2))
    pon(pista, 0.0, piano(41, 3.2, 0.5), pan=-0.15)
    for t0, n in FIRMA:
        pon(pista, t0, piano(n, 2.6, 0.6), pan=0.08)
    pon(pista, 0.96, piano(84, 2.2, 0.25), pan=0.2)
    return cinta(reverb(filtro(pista, "lowpass", 7500), 2.8, 0.36)) + vinilo(d, 0.006)


def nota_sola():
    pista = np.zeros((int(4.0 * SR), 2))
    pon(pista, 0, piano(45, 4.0, 0.5))
    pon(pista, 0, piano(57, 4.0, 0.32))
    pon(pista, 0, piano(64, 4.0, 0.2))
    return reverb(filtro(pista, "lowpass", 6000), 3.0, 0.42)


# ───────────────────────── papelería ─────────────────────────
def lapiz(d=1.1, trazos=7, nivel=1.0):
    """Grafito sobre papel: ruido granuloso, cada trazo con su ataque y su roce."""
    n = int(d * SR)
    y = np.zeros(n)
    pos = 0
    for k in range(trazos):
        L = int(SR * rng.uniform(0.07, 0.17))
        if pos + L >= n:
            break
        s = rng.standard_normal(L)
        s = filtro(s, "bandpass", [rng.uniform(1800, 2600), rng.uniform(6500, 9000)])
        grano = (rng.random(L) < 0.08) * rng.standard_normal(L) * 2.5
        env = np.sin(np.linspace(0, np.pi, L)) ** 0.6 * (0.7 + 0.3 * np.sin(np.linspace(0, rng.uniform(8, 20), L)))
        y[pos : pos + L] += (s + filtro(grano, "highpass", 3000)) * env
        pos += L + int(SR * rng.uniform(0.01, 0.06))
    y = reverb(y * nivel, 0.35, 0.12, 6000)
    return y


def tacha():
    return lapiz(0.38, 3, 1.2)


def resalta(d=0.55):
    """Resaltador: roce más grave y húmedo, con un chillido leve de punta de fieltro."""
    t = T(d)
    s = filtro(rng.standard_normal(len(t)), "bandpass", [600, 3500])
    env = np.minimum(1, t / 0.04) * np.minimum(1, (d - t) / 0.08)
    chillido = 0.08 * np.sin(2 * np.pi * (1350 + 120 * np.sin(2 * np.pi * 5 * t)) * t) * env
    return reverb(s * env * 0.6 + chillido, 0.3, 0.1)


def clic():
    y = np.zeros(int(0.25 * SR))
    for t0, f, a in ((0.0, 4200, 1.0), (0.055, 3100, 0.7)):
        i = int(t0 * SR)
        L = int(0.012 * SR)
        y[i : i + L] += filtro(rng.standard_normal(L), "bandpass", [f * 0.7, f * 1.4]) * np.exp(-np.arange(L) / (0.0018 * SR)) * a
    return reverb(y, 0.25, 0.1)


def hoja(d=0.6):
    t = T(d)
    s = filtro(rng.standard_normal(len(t)), "bandpass", [700, 7000])
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.6 * (1 + 0.6 * np.sin(2 * np.pi * 9 * t))
    golpe = np.zeros_like(t)
    i = int(0.82 * d * SR)
    L = int(0.03 * SR)
    golpe[i : i + L] = filtro(rng.standard_normal(L), "lowpass", 900) * np.exp(-np.arange(L) / 200) * 1.5
    return reverb(s * env * 0.5 + golpe, 0.4, 0.15)


def sticker():
    d = 0.55
    t = T(d)
    despega = filtro(rng.standard_normal(len(t)), "highpass", 2500) * np.exp(-((t - 0.1) / 0.06) ** 2) * (1 + (rng.random(len(t)) < 0.15) * 3)
    pega = np.zeros_like(t)
    i = int(0.36 * SR)
    L = int(0.05 * SR)
    pega[i : i + L] = filtro(rng.standard_normal(L), "lowpass", 700) * np.exp(-np.arange(L) / 350) * 2.2
    return reverb(despega * 0.35 + pega, 0.3, 0.12)


def sello():
    d = 0.5
    t = T(d)
    golpe = filtro(rng.standard_normal(len(t)), "lowpass", 500) * np.exp(-t / 0.025) * 2
    cuerpo = np.sin(2 * np.pi * 95 * t) * np.exp(-t / 0.06)
    papel = filtro(rng.standard_normal(len(t)), "bandpass", [1500, 6000]) * np.exp(-t / 0.03) * 0.4
    return reverb(golpe + cuerpo + papel, 0.4, 0.15)


if __name__ == "__main__":
    guarda("c-piano", base_piano(), 0.8)
    guarda("c-firma", firma(), 0.85)
    guarda("c-nota", nota_sola(), 0.8)
    guarda("c-lapiz", lapiz(), 0.8)
    guarda("c-tacha", tacha(), 0.8)
    guarda("c-resalta", resalta(), 0.75)
    guarda("c-clic", clic(), 0.8)
    guarda("c-hoja", hoja(), 0.8)
    guarda("c-sticker", sticker(), 0.8)
    guarda("c-sello", sello(), 0.85)
