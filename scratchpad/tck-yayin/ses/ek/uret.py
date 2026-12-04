import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from tts import uret
o=json.load(open('ek/metinler.json',encoding='utf-8'))
sec=sys.argv[1:]
for k,t in o.items():
    if sec and k not in sec: continue
    yol='ek/mp3/'+k+'.mp3'; os.makedirs(os.path.dirname(yol),exist_ok=True)
    print(k, uret(t,yol), flush=True)
