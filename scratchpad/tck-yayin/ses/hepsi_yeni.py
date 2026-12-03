# 34 yeni TCK kartinin sesini Turkce dil ayariyla yeniden uretir -> mp3/<anahtar>.mp3
import json, re, os
from tts import uret
o=json.load(open('yeni-metinler.json',encoding='utf-8'))
os.makedirs('mp3',exist_ok=True)
def duzelt(t):
    t=re.sub(r'(\w) deyin\b', r'\1, deyin', t)      # "vazgecme deyin" -> "vazgecmedigin" okunuyordu
    t=t.replace('A.Ş.', 'Anonim Şirket')
    return t
top=0
for k,t in o.items():
    yol=f'mp3/{k}.mp3'
    if os.path.exists(yol) and os.path.getsize(yol)>1024: continue
    t=duzelt(t); n=uret(t,yol); top+=len(t); print(k,n//1024,'KB',flush=True)
print('bitti, karakter',top)
