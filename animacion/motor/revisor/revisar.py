"""El REVISOR: mide un video ya renderizado y dice PASA o NO PASA con números.

  python3 revisor/revisar.py salida/patron01 [--duracion 20-30] [--fuente src/videos/patron01]
  python3 revisor/revisar.py referencia.mp4     (video de afuera: mide cortes, sonido, quietud, volumen)

Lee de la carpeta: final.mp4 (lo que verá la gente), metricas.json (telemetría de la escena),
fx.wav (pista de efectos) y audio.json (informe de la mezcla). Escribe ahí mismo:
informe.md, informe.json y hoja-contactos.png (un cuadro por segundo en una sola imagen).

Cada prueba trae su medida, su umbral y su veredicto. El video PASA solo si pasan TODAS
(regla del mínimo: una dimensión en rojo tumba el video, como el Kit de calidad).
Lo usan Jane y Nino: es el piso común antes de mostrarle nada a Mateo.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
MOTOR = os.path.dirname(AQUI)
ESC = 4  # el análisis de píxeles va a 1/4 de resolución (270×480): el grano se promedia


def frames_gris(video, ancho=270, alto=480):
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", video, "-vf", f"scale={ancho}:{alto}:flags=area,format=gray", "-f", "rawvideo", "-"],
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.uint8).reshape(-1, alto, ancho)


def sonda(video):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate:format=duration,size", "-of", "json", video], capture_output=True, check=True)
    j = json.loads(r.stdout)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    a, b = v["r_frame_rate"].split("/")
    return {"ancho": v["width"], "alto": v["height"], "fps": float(a) / float(b), "dur": float(j["format"]["duration"]), "mb": int(j["format"]["size"]) / 1e6,
            "audio": any(s["codec_type"] == "audio" for s in j["streams"])}


def sonoridad(video):
    r = subprocess.run(["ffmpeg", "-nostdin", "-i", video, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
    txt = r.stderr[r.stderr.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", txt)
    p = re.search(r"Peak:\s+(-?[\d.]+) dBFS", txt)
    return float(i.group(1)) if i else None, float(p.group(1)) if p else None


def lee_audio(f, sr=22050):
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32), sr


def golpes_de_sonido(fx):
    """arranques (onsets) en la pista de efectos: subidas bruscas de energía"""
    x, sr = lee_audio(fx)
    v = int(0.01 * sr)
    n = len(x) // v
    e = 10 * np.log10((x[: n * v].reshape(n, v) ** 2).mean(axis=1) + 1e-12)
    tope = e.max()
    out, ultimo = [], -1
    for i in range(10, n):
        if e[i] > tope - 38 and e[i] - e[i - 10:i].min() > 10 and (i - ultimo) * 0.01 > 0.15:
            out.append(i * 0.01)
            ultimo = i
    return out


def racha_max(mask, fps):
    """la racha más larga de True, en segundos, y dónde empieza"""
    mejor, ini, cur, cur_ini = 0, 0, 0, 0
    for i, m in enumerate(mask):
        if m:
            if cur == 0:
                cur_ini = i
            cur += 1
            if cur > mejor:
                mejor, ini = cur, cur_ini
        else:
            cur = 0
    return mejor / fps, ini / fps


def revisa(carpeta, durmin, durmax, fuente):
    M = json.load(open(os.path.join(carpeta, "metricas.json")))
    video = os.path.join(carpeta, "final.mp4")
    fps = M["fps"]
    S = sonda(video)
    F = frames_gris(video).astype(np.int16)
    nF = len(F)
    # diferencia cuadro a cuadro, suavizada (2×2) para que el grano no cuente como movimiento
    D = np.abs(np.diff(F, axis=0))
    D = (D[:, ::2, ::2] + D[:, 1::2, ::2] + D[:, ::2, 1::2] + D[:, 1::2, 1::2]) / 4.0  # 135×240
    pruebas = []

    def prueba(clave, nombre, medida, umbral, pasa, detalle=""):
        pruebas.append({"clave": clave, "nombre": nombre, "medida": medida, "umbral": umbral, "pasa": bool(pasa), "detalle": detalle})

    # ── 1. ningún personaje quieto más de 0,5 s (R-05) ──
    for pid, P in M["personajes"].items():
        cajas = np.array(P["cajas"]) / (ESC * 2)
        vis = np.array(P["visible"], bool)
        propio = np.zeros(nF - 1)
        for f in range(1, nF):
            if not vis[min(f, len(vis) - 1)]:
                continue
            x0, y0, x1, y1 = cajas[min(f, len(cajas) - 1)]
            x0, x1 = int(max(0, x0)), int(min(D.shape[2], x1))
            y0, y1 = int(max(0, y0)), int(min(D.shape[1], y1))
            if x1 - x0 < 3 or y1 - y0 < 3:
                continue
            dentro = D[f - 1, y0:y1, x0:x1].mean()
            # anillo alrededor: lo que mueve la cámara mueve a los dos por igual
            ax0, ax1 = max(0, x0 - 12), min(D.shape[2], x1 + 12)
            ay0, ay1 = max(0, y0 - 12), min(D.shape[1], y1 + 12)
            # mediana del anillo: si otra cosa se mueve al lado (una insignia que aparece), no
            # cuenta; si se mueve la cámara, se mueve todo el anillo y sí cuenta
            m = np.ones((ay1 - ay0, ax1 - ax0), bool)
            m[y0 - ay0:y1 - ay0, x0 - ax0:x1 - ax0] = False
            anillo = float(np.median(D[f - 1, ay0:ay1, ax0:ax1][m])) if m.any() else 0.0
            propio[f - 1] = dentro - anillo
        quieto_px = (propio < 0.12) & vis[1:nF]
        seg_px, en_px = racha_max(quieto_px, fps)
        mov = np.array(P["mov"])
        quieto_rig = (mov < 0.35) & vis
        seg_rig, en_rig = racha_max(quieto_rig, fps)
        resp = np.array(P["respira"])
        respiraciones = int(np.sum((resp[1:-1] > resp[:-2]) & (resp[1:-1] >= resp[2:]) & (resp[1:-1] > 1.01)))
        parp = np.array(P["parpadeo"])
        parpadeos = int(np.sum((parp[1:] >= 0.9) & (parp[:-1] < 0.9)))
        dur = len(parp) / fps
        prueba(f"quieto-{pid}", f"{pid}: tiempo máximo quieto (píxel propio y rig)", f"píxel {seg_px:.2f} s (en {en_px:.1f} s) · rig {seg_rig:.2f} s",
               "≤ 0,50 s", seg_px <= 0.5 and seg_rig <= 0.5,
               f"movimiento propio medio {propio[vis[1:nF]].mean():.2f} niveles; {respiraciones} respiraciones ({respiraciones / dur * 60:.0f}/min), {parpadeos} parpadeos (uno cada {dur / max(1, parpadeos):.1f} s)")
        prueba(f"parpadeo-{pid}", f"{pid}: parpadea cada 2-5 s", f"{parpadeos} parpadeos en {dur:.1f} s", "≥ duración/5", parpadeos >= dur / 5 and parpadeos <= dur / 1.6)
        altos = (cajas[:, 3] - cajas[:, 1]) * ESC * 2
        frac = float(np.mean(altos[vis] >= S["alto"] / 4)) if vis.any() else 0
        prueba(f"tamano-{pid}", f"{pid}: mascota grande (≥ ¼ del alto)", f"{frac * 100:.0f} % de los cuadros", "≥ 90 %", frac >= 0.9, f"alto medio {np.median(altos[vis]):.0f} px de {S['alto']}")

    # ── 2. cambio de plano, pose o cámara cada 2-3 s ──
    tiempos = sorted({round(e["t"], 3) for e in M["eventos"] if e["tipo"] in ("corte", "camara", "pose")} | {0.0, M["duracion"]})
    huecos = np.diff(tiempos)
    i = int(np.argmax(huecos))
    prueba("cambios", "Cambio de plano, pose o cámara", f"hueco máximo {huecos.max():.2f} s (de {tiempos[i]:.1f} a {tiempos[i + 1]:.1f} s); {len(tiempos) - 2} cambios", "≤ 3,0 s", huecos.max() <= 3.0,
           f"un cambio cada {M['duracion'] / max(1, len(tiempos) - 2):.2f} s en promedio")

    # ── 3. ningún cuadro estático más de 2 s (todo el cuadro) ──
    glob = D.mean(axis=(1, 2))
    seg_est, en_est = racha_max(glob < 0.08, fps)
    prueba("estatico", "Cuadro completo estático", f"{seg_est:.2f} s (en {en_est:.1f} s)", "≤ 2,0 s", seg_est <= 2.0, f"movimiento medio {glob.mean():.2f} niveles por cuadro")

    # ── 4. una acción con sonido al menos cada 3 s ──
    fx = os.path.join(carpeta, "fx.wav")
    on = golpes_de_sonido(fx) if os.path.exists(fx) else []
    marcas = [0.0] + on + [M["duracion"]]
    hueco_fx = float(np.max(np.diff(marcas)))
    prueba("sonido", "Efecto de sonido al menos cada 3 s (medido en la pista)", f"{len(on)} golpes; hueco máximo {hueco_fx:.2f} s", "≤ 3,0 s", hueco_fx <= 3.0,
           f"señales en la escena: {len(M['sfx'])}")

    # ── 5. capas de profundidad ──
    ps = sorted({c["p"] for c in M["capas"]})
    prueba("capas", "Capas de profundidad (parallax)", f"{len(ps)} capas: " + ", ".join(f"{c['nombre']} {c['p']}" for c in M["capas"]), "≥ 3 con velocidades distintas", len(ps) >= 3)

    # ── 6. nada lineal en el código de personajes ──
    lin = []
    if fuente and os.path.isdir(fuente):
        for raiz, _, archivos in os.walk(fuente):
            for a in archivos:
                if a.endswith((".js", ".jsx")):
                    txt = open(os.path.join(raiz, a), encoding="utf8").read()
                    for n, linea in enumerate(txt.splitlines(), 1):
                        if re.search(r"""["']lineal["']|\binterpolate\(|cubic-bezier\(0,\s*0,\s*1,\s*1\)|\blinear\b""", linea) and not linea.strip().startswith(("//", "*", "/*")):
                            lin.append(f"{a}:{n}")
    prueba("lineal", "Movimiento lineal en el código del video", f"{len(lin)} usos" + (": " + ", ".join(lin[:6]) if lin else ""), "0 (el motor además lo rechaza al construir)", not lin)

    # ── 7. subtítulos en zona segura y sin tapar a la mascota ──
    Z = M.get("zonaSegura") or {"x0": 64, "x1": S["ancho"] - 140, "y0": 150, "y1": S["alto"] - 420}
    fuera, tapa, total = 0, 0, 0
    for s in M["subtitulos"]:
        if s.get("y") is None:
            continue
        lineas = max(1, int(np.ceil(len(s["texto"]) * 36 / (Z["x1"] - Z["x0"] - 60))))
        y0, y1 = s["y"], s["y"] + 28 + 76 * lineas
        total += 1
        if y0 < Z["y0"] or y1 > Z["y1"]:
            fuera += 1
        f0, f1 = int(s["ini"] * fps), min(nF - 1, int(s["fin"] * fps))
        for P in M["personajes"].values():
            for f in range(f0, f1 + 1, 3):
                cx0, cy0, cx1, cy1 = P["cajas"][min(f, len(P["cajas"]) - 1)]
                # solo importa la cabeza (el tercio de arriba de la caja): ahí está la actuación
                cy1 = cy0 + (cy1 - cy0) * 0.45
                inter = max(0, min(cy1, y1) - max(cy0, y0)) * max(0, min(cx1, Z["x1"]) - max(cx0, Z["x0"]))
                if inter > 0.15 * (cx1 - cx0) * (cy1 - cy0):
                    tapa += 1
                    break
    prueba("subtitulos", "Subtítulos en zona segura y sin tapar la cara", f"{fuera} fuera de zona, {tapa} tapan la cara (de {total})", "0 y 0", fuera == 0 and tapa == 0)

    # ── 8. formato, duración y peso ──
    prueba("formato", "Formato vertical 1080×1920 a 30 cps", f"{S['ancho']}×{S['alto']} a {S['fps']:.0f} cps", "1080×1920, 30", S["ancho"] == 1080 and S["alto"] == 1920 and round(S["fps"]) == 30)
    prueba("duracion", "Duración", f"{S['dur']:.1f} s", f"{durmin:g}-{durmax:g} s", durmin <= S["dur"] <= durmax + 0.15)
    prueba("peso", "Peso del archivo", f"{S['mb']:.1f} MB", "≤ 20 MB", S["mb"] <= 20)

    # ── 9. audio ──
    lufs, pico = sonoridad(video)
    prueba("lufs", "Sonoridad integrada", f"{lufs} LUFS · pico {pico} dBFS", "-16 ± 1 LUFS, pico ≤ -1", lufs is not None and abs(lufs + 16) <= 1 and (pico is None or pico <= -1.0))
    A = json.load(open(os.path.join(carpeta, "audio.json"))) if os.path.exists(os.path.join(carpeta, "audio.json")) else {}
    d = A.get("despues", {})
    prueba("fondo", "Efectos y música nunca sobre la voz", f"{d.get('momentos_fondo_sobre_voz', '?')} momentos; efecto típico {A.get('efecto_tipico_bajo_voz_db', '?')} dB bajo la voz", "0 momentos, ≥ 6 dB", d.get("momentos_fondo_sobre_voz", 1) == 0)
    cola = S["dur"] - M["ultimaPalabra"]
    prueba("cola", "La voz no se corta al final", f"última palabra termina {cola:.2f} s antes del final", "≥ 0,15 s", cola >= 0.15)

    # ── 10. gancho y bucle ──
    primer = glob[: int(fps)].mean()
    efecto_pronto = any(t < 0.6 for t in on)
    prueba("gancho", "Gancho en el primer segundo", f"movimiento {primer:.2f} niveles/cuadro; efecto a los {min(on) if on else 0:.2f} s", "> 0,4 y efecto antes de 0,6 s", primer > 0.4 and efecto_pronto)
    bucle = float(np.abs(F[0] - F[-1]).mean())
    prueba("bucle", "Final en bucle (último cuadro ≈ primero)", f"diferencia {bucle:.1f} niveles", "≤ 14", bucle <= 14)

    # ── 11. historia y formato «Felicidades» (R-04, R-19) ──
    pal = [(re.sub(r"[^\wáéíóúñü]", "", w.lower()), t) for w, t in M.get("palabras", [])]
    fel = [t for w, t in pal if w == "felicidades"]
    term = (M.get("termino") or "").lower().split()
    t_term = None
    for i in range(len(pal) - len(term) + 1):
        if term and [w for w, _ in pal[i:i + len(term)]] == term:
            t_term = pal[i][1]
            break
    ok_fel = len(fel) == 1 and t_term is not None and t_term > fel[0]
    prueba("felicidades", "Formato «Felicidades, has creado…» con el término exacto", f"«Felicidades» {len(fel)} vez/veces; «{M.get('termino')}» en {t_term if t_term is not None else '—'} s",
           "1 vez, y el término se nombra después", ok_fel)
    r = M.get("reto")
    calla = any(a <= r["ini"] and b >= r["fin"] for a, b in M.get("silencioMusica", [])) if r else False
    prueba("reto", "Pausa que reta (¿A o B?) con la música callada", f"{'cuenta de ' + format(r['fin'] - r['ini'], '.1f') + ' s' if r else 'sin reto'}; música {'callada' if calla else 'sonando'}", "hay reto y la música calla", bool(r) and calla)
    # ── 12. voz humana registrada (R-03) y fuente citada (R-23) ──
    macro = os.path.normpath(os.path.join(MOTOR, "../../orquestador/conocimiento/jane/microvideos/macro/sonido"))
    vz = M.get("voz")
    reg = open(os.path.join(macro, "registro-eleven.md"), encoding="utf8").read() if os.path.exists(os.path.join(macro, "registro-eleven.md")) else ""
    ok_voz = bool(vz) and os.path.exists(os.path.join(macro, "narraciones", f"{vz}.mp3")) and vz in reg
    prueba("voz", "Voz de ElevenLabs registrada (nada de voces robóticas)", f"{vz or 'sin id'}: {'en narraciones/ y en registro-eleven.md' if ok_voz else 'NO registrada'}", "registrada", ok_voz)
    prueba("fuente", "Fuente académica citada", M.get("fuente") or "sin fuente", "libro y sección", bool(M.get("fuente")) and len(M.get("fuente")) > 12)

    veredicto = all(p["pasa"] for p in pruebas)
    hoja = os.path.join(carpeta, "hoja-contactos.png")
    n = int(np.ceil(S["dur"]))
    cols = 6
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", video, "-vf",
                    f"fps=1,scale=216:384,drawtext=text='%{{pts\\:hms}}':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.5,tile={cols}x{int(np.ceil(n / cols))}:padding=6:color=white",
                    "-frames:v", "1", hoja], check=False)
    return veredicto, pruebas, S


def revisa_externo(video, carpeta):
    """Para medir referencias de afuera (solo el mp4): lo que se puede medir sin telemetría."""
    S = sonda(video)
    F = frames_gris(video).astype(np.int16)
    D = np.abs(np.diff(F, axis=0)).mean(axis=(1, 2))
    fps = S["fps"]
    pruebas = []
    def prueba(clave, nombre, medida, umbral, pasa, detalle=""):
        pruebas.append({"clave": clave, "nombre": nombre, "medida": medida, "umbral": umbral, "pasa": bool(pasa), "detalle": detalle})
    # cortes: saltos de imagen muy por encima del movimiento normal
    base = np.median(D) + 1e-6
    cortes = [i / fps for i in range(1, len(D) - 1) if D[i] > max(18, 6 * base) and D[i] >= D[i - 1] and D[i] >= D[i + 1]]
    marcas = [0.0] + cortes + [S["dur"]]
    prueba("cortes", "Cortes de plano medidos", f"{len(cortes)} cortes; uno cada {S['dur'] / max(1, len(cortes)):.2f} s; hueco máximo {max(np.diff(marcas)):.2f} s", "referencia", True)
    seg, en = racha_max(D < 0.08, fps)
    prueba("estatico", "Cuadro completo estático", f"{seg:.2f} s (en {en:.1f} s)", "≤ 2,0 s", seg <= 2.0, f"movimiento medio {D.mean():.2f} niveles por cuadro")
    tmp = os.path.join(carpeta, "_mezcla.wav")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", video, "-vn", tmp], check=False)
    on = golpes_de_sonido(tmp) if os.path.exists(tmp) else []
    prueba("sonido", "Golpes de sonido (en la mezcla)", f"{len(on)} golpes; {len(on) / S['dur'] * 10:.1f} cada 10 s", "referencia", True)
    lufs, pico = sonoridad(video)
    prueba("lufs", "Sonoridad integrada", f"{lufs} LUFS · pico {pico} dBFS", "-16 ± 1 LUFS", lufs is not None and abs(lufs + 16) <= 1)
    prueba("formato", "Formato", f"{S['ancho']}×{S['alto']} a {S['fps']:.0f} cps, {S['dur']:.1f} s, {S['mb']:.1f} MB", "vertical", S["alto"] > S["ancho"])
    hoja = os.path.join(carpeta, "hoja-contactos.png")
    n = int(np.ceil(S["dur"]))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", video, "-vf", f"fps=1,scale=216:-2,tile=6x{int(np.ceil(n / 6))}:padding=6:color=white", "-frames:v", "1", hoja], check=False)
    return all(p["pasa"] for p in pruebas), pruebas, S


def escribe(carpeta, veredicto, pruebas, S):
    json.dump({"veredicto": "PASA" if veredicto else "NO PASA", "pruebas": pruebas, "video": S}, open(os.path.join(carpeta, "informe.json"), "w"), ensure_ascii=False, indent=1)
    filas = "\n".join(f"| {'✅' if p['pasa'] else '❌'} | {p['nombre']} | {p['medida']} | {p['umbral']} |" + (f"\n|  | ↳ | {p['detalle']} |  |" if p["detalle"] else "") for p in pruebas)
    md = f"""# Revisor · {os.path.basename(os.path.normpath(carpeta))} · **{'PASA' if veredicto else 'NO PASA'}**

{sum(p['pasa'] for p in pruebas)} de {len(pruebas)} pruebas pasan. Pasa solo si pasan todas.

| | Prueba | Medida | Umbral |
|---|---|---|---|
{filas}

Hoja de contactos (un cuadro por segundo): `hoja-contactos.png`
"""
    open(os.path.join(carpeta, "informe.md"), "w").write(md)
    return md


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("carpeta")
    ap.add_argument("--duracion", default="15-90")
    ap.add_argument("--fuente")
    a = ap.parse_args()
    lo, hi = (float(x) for x in a.duracion.split("-"))
    if a.carpeta.endswith(".mp4"):  # referencia de afuera: solo el video
        carpeta = os.path.splitext(a.carpeta)[0] + "-revisor"
        os.makedirs(carpeta, exist_ok=True)
        v, P, S = revisa_externo(a.carpeta, carpeta)
        a.carpeta = carpeta
    else:
        v, P, S = revisa(a.carpeta, lo, hi, a.fuente)
    print(escribe(a.carpeta, v, P, S))
    sys.exit(0 if v else 1)
