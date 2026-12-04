import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from tts import uret
o=json.load(open('ek/metinler.json',encoding='utf-8'))
for k,t in o.items():
    yol='ek/mp3/'+k+'.mp3'; os.makedirs(os.path.dirname(yol),exist_ok=True)
    print(k, uret(t,yol), flush=True)
