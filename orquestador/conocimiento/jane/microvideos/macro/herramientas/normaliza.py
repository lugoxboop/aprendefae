# Uso: python3 -I herramientas/normaliza.py <palabras.json> <salida.json>
"""Expande cifras y símbolos de la transcripción (5x, -1, x², 2) a palabras, repartiendo el tiempo."""
import sys, json, re
NUM = {"0":"cero","1":"uno","2":"dos","3":"tres","4":"cuatro","5":"cinco","6":"seis","7":"siete","8":"ocho","9":"nueve","11":"once","12":"doce"}
def expande(w):
    m = re.match(r"^([¿¡(]*)(.*?)([.,:;?!)]*)$", w); pre, core, post = m.groups()
    out = []
    if core.startswith("-") and len(core) > 1: out.append("menos"); core = core[1:]
    if core.startswith("+") and len(core) > 1: out.append("más"); core = core[1:]
    mm = re.match(r"^(\d+)?([a-zA-Z])?(\^?[²³23])?$", core)
    if core and mm and (mm.group(1) or mm.group(2)) and core.lower() not in ("a","y","o","e","x") or core in ("x","X"):
        n, v, e = mm.groups()
        if n: out.append(NUM.get(n, n))
        if v: out.append("equis" if v.lower() == "x" else v)
        if e: out.append({"²":"cuadrado","2":"cuadrado","³":"cubo","3":"cubo"}[e[-1]])
    else: out.append(core)
    out = [o for o in out if o]
    out[0] = pre + out[0]; out[-1] += post
    return out
d = json.load(open(sys.argv[1])); P = []
for p in d["palabras"]:
    ws = expande(p["w"]); n = len(ws); dt = (p["fin"] - p["ini"]) / n
    for k, w in enumerate(ws): P.append({"w": w, "ini": round(p["ini"] + k*dt, 3), "fin": round(p["ini"] + (k+1)*dt, 3)})
d["palabras"] = P; json.dump(d, open(sys.argv[2], "w"), ensure_ascii=False)
print(" ".join(p["w"] for p in P)[:3000])
