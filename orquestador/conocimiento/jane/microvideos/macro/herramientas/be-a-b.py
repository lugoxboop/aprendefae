import json, re, sys
p = sys.argv[1]; d = json.load(open(p))
f = lambda s: re.sub(r"\bbe\b", "b", s)
for e in d["escenas"]:
    e["texto"] = f(e["texto"])
    for w in e["palabras"]: w["w"] = f(w["w"])
json.dump(d, open(p, "w"), ensure_ascii=False)
