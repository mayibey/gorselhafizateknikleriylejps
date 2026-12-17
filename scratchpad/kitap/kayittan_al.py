# Oturum kaydındaki çalışmamış Bash heredoc'unu dosyaya yazar: kayittan_al.py <jsonl> <dosya yolu parçası>
import json,sys,re
hedef=sys.argv[2]; son=None
for s in open(sys.argv[1],encoding='utf-8'):
    if hedef not in s: continue
    try: d=json.loads(s)
    except Exception: continue
    ic=(d.get('message') or {}).get('content')
    if not isinstance(ic,list): continue
    for p in ic:
        if isinstance(p,dict) and p.get('type')=='tool_use':
            k=p['input'].get('command','')
            m=re.search(r"cat > (\S*"+re.escape(hedef)+r") <<'E'\n(.*?)\nE\n",k,re.S)
            if m: son=m
open(son.group(1),'w',encoding='utf-8',newline='\n').write(son.group(2)+'\n'); print(son.group(1),len(son.group(2)))
