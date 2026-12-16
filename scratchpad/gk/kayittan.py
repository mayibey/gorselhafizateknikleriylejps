import json,re,sys
P='C:/Users/Administrator/.claude/projects/D--Mevzu-JSPS-uygulama/4efed380-f960-4c51-b59b-694c59c569cf.jsonl'
bul=None
for l in open(P,encoding='utf8'):
    if "cat > scratchpad/gk/any3.py <<'E'" not in l or "KOD='any4'" not in l: continue
    d=json.loads(l)
    for b in (d.get('message') or {}).get('content') or []:
        if isinstance(b,dict) and b.get('type')=='tool_use' and "KOD='any4'" in json.dumps(b['input']): bul=b['input']['command']
assert bul
for f,g in re.findall(r"cat > (scratchpad/gk/any\d\.py) <<'E'\n(.*?)\nE\n",bul,re.S): open(f,'w',encoding='utf8',newline='\n').write(g+'\n'); print(f,len(g))
i=bul.index("python - <<'E'\n")+len("python - <<'E'\n"); exec(bul[i:bul.index('\nE\n',i)])
