"""
Sonda: ¿las páginas que citan los microvideos de Gestión de Proyectos son las reales?

Uso:  python3 -I sonda-pmbok.py <texto-de-la-guia.txt> <guiones-bloque0.md>
El texto de la Guía es privado (archivos del proyecto: jane/gestion-proyectos/fuente/
pmbok-v6-es.txt) y nunca entra al repositorio.

Cómo mide: reconstruye la página impresa de cada línea con las cabeceras del texto
(«N Parte 1 - Guía» en las pares, el número solo en las impares, siempre crecientes),
busca el encabezado de cada sección citada (p. ej. «4.1.3.1 Acta de Constitución…»)
y comprueba que cae dentro de las páginas que cita el guion. Imprime una línea por
video: OK o la sección que cae fuera. Resultado del 29-nov-2026: 68 de 68 OK.
"""
import re, json, sys
txt = open(sys.argv[1], encoding='utf-8').read().split('\n')
page = [0]*len(txt); cur = 0
for i, l in enumerate(txt):
    m = re.match(r'^(\d{1,3}) (Parte|Production)\b', l)
    if m and int(m.group(1)) % 2 == 0 and int(m.group(1)) > cur: cur = int(m.group(1))
    else:
        m2 = re.match(r'^(\d{1,3})\s*$', l)
        if m2 and int(m2.group(1)) == cur + 1: cur += 1
    page[i] = cur
# headings
head = {}
for i, l in enumerate(txt):
    m = re.match(r'^((?:\d{1,2}\.){1,4}\d{1,2}) +[A-ZÁÉÍÓÚÑ]', l)
    if m and 0 < page[i] < 700:
        head.setdefault(m.group(1), []).append(page[i])
gu = open(sys.argv[2], encoding='utf-8').read()
res = {}
for m in re.finditer(r'^## GP-(\d\d) · (.+?) \((.+)\)\s*$', gu, re.M):
    n, tit, ref = m.group(1), m.group(2), m.group(3)
    pags = []
    for grp in re.findall(r'p\. ((?:\d+(?![.\d])(?:[–-]\d+)?(?:, | y )?)+)', ref):
        for a, b in re.findall(r'(\d+)(?:[–-](\d+))?', grp):
            pags.append((int(a), int(b or a)))
    for a in re.findall(r'(?:y|,) (\d+)(?=[,;)\s]|$)', ref.split('p.')[-1] if 'p.' in ref else ''):
        pass
    secs = re.findall(r'\b(\d{1,2}(?:\.\d{1,2}){1,4})\b', ref)
    lo = min(p[0] for p in pags) if pags else None; hi = max(p[1] for p in pags) if pags else None
    out = []
    for s in secs:
        h = head.get(s)
        if not h: out.append((s, None, 'NO-ENCONTRADA')); continue
        dentro = [p for p in h if any(a <= p <= b for a, b in pags)]
        out.append((s, dentro[0] if dentro else h, 'ok' if dentro else 'FUERA'))
    res[n] = dict(titulo=tit, ref=ref, pags=pags, secciones=out)
    bad = [o for o in out if o[2] != 'ok']
    print(n, ref[:90], '| rangos', pags, '|', 'OK' if not bad else bad)
