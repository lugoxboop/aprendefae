"""Respaldo de mezcla.py cuando la máquina no tiene scipy ni pyloudnorm.

- Filtros 1D (máximo, mínimo y promedio móvil) con numpy, modo «nearest», en O(n).
- Medidor de sonoridad integrada (LUFS, ITU-R BS.1770) con el filtro ebur128 de ffmpeg.
Da los mismos números que las librerías originales a menos de 0,1 LU / dentro de redondeo.
"""
import re, subprocess, tempfile, os
import numpy as np


def _ventana(x, size, op):
    x = np.asarray(x)
    if x.ndim > 1:
        return np.stack([_ventana(x[:, c], size, op) for c in range(x.shape[1])], axis=1)
    size = max(1, int(size))
    if size == 1:
        return x.copy()
    n = len(x)
    izq = size // 2
    total = n + size - 1
    nb = -(-total // size)
    xp = np.pad(x, (izq, nb * size - n - izq), mode="edge").reshape(nb, size)
    pre = op.accumulate(xp, axis=1).ravel()
    suf = op.accumulate(xp[:, ::-1], axis=1)[:, ::-1].ravel()
    j = np.arange(n)
    return op(suf[j], pre[j + size - 1])


def maximum_filter1d(x, size, mode="nearest"):
    return _ventana(x, size, np.maximum)


def minimum_filter1d(x, size, mode="nearest"):
    return _ventana(x, size, np.minimum)


def uniform_filter1d(x, size, mode="nearest"):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim > 1:
        return np.stack([uniform_filter1d(x[:, c], size) for c in range(x.shape[1])], axis=1)
    size = max(1, int(size))
    izq = size // 2
    xp = np.pad(x, (izq, size - 1 - izq), mode="edge")
    c = np.concatenate([[0.0], np.cumsum(xp)])
    return (c[size:] - c[:-size]) / size


class Meter:
    def __init__(self, sr):
        self.sr = sr

    def integrated_loudness(self, x):
        x = np.asarray(x, dtype=np.float32)
        canales = 1 if x.ndim == 1 else x.shape[1]
        with tempfile.NamedTemporaryFile(suffix=".f32", delete=False) as f:
            f.write(np.ascontiguousarray(x).tobytes())
            ruta = f.name
        try:
            r = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-f", "f32le", "-ar", str(self.sr), "-ac", str(canales),
                                "-i", ruta, "-af", "ebur128=framelog=quiet", "-f", "null", "-"], capture_output=True, text=True)
        finally:
            os.unlink(ruta)
        m = re.findall(r"I:\s+(-?[\d.]+|-inf)\s+LUFS", r.stderr)
        if not m:
            raise RuntimeError("ffmpeg ebur128 no devolvió la sonoridad:\n" + r.stderr[-800:])
        v = m[-1]
        return float("-inf") if v == "-inf" else float(v)
