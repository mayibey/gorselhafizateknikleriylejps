# Düzeltilen kartlarda yeni hükümdeki sayılar eski hükümde (aynı kartın bütün metninde) var mı?  python sayi_denetle.py <eski commit> [duzelt dosyası ...]
import re,sys,glob,os,subprocess
sys.stdout.reconfigure(encoding='utf-8'); sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ozet_ortak import *
D=os.path.dirname(os.path.abspath(__file__)); kok=os.path.join(D,'..','..')
YAZI={'bir':1,'iki':2,'üç':3,'dört':4,'beş':5,'altı':6,'yedi':7,'sekiz':8,'on':10,'yarısı':2,'yarı':2,'üçte':3,'dörtte':4,'beşte':5,'onda':10,'binde':1000}
def sayi(t): return set(re.findall(r'\d+(?:[.,]\d+)*',t))
eski={}
for f in glob.glob(os.path.join(D,'icerik','ozet_*.md')):
    y=os.path.relpath(f,kok).replace('\\','/')
    r=subprocess.run(['git','show',f'{sys.argv[1]}:{y}'],capture_output=True,cwd=kok)
    if r.returncode: continue
    for l in r.stdout.decode('utf-8').split('\n'): eski.setdefault(os.path.basename(f),[]).append(l)
tum='\n'.join('\n'.join(v) for v in eski.values()).split('\n')
# yeni kart satırı → aynı yerdeki eski kart satırı (satır sırası korunur)
bak=0; fark=0
for f in glob.glob(os.path.join(D,'icerik','ozet_*.md')):
    a=os.path.basename(f)
    if a not in eski: continue
    yb=re.split(r'(?m)^(?=## )',oku(f))[1:]; eb=re.split(r'(?m)^(?=## )','\n'.join(eski[a]))[1:]
    E={bolum_ad(b):b for b in eb}
    for b in yb:
        e=E.get(bolum_ad(b))
        if e is None: continue
        yn=list(noktalar(b)); en=list(noktalar(e))
        if len(yn)!=len(en): print('SAYI FARKLI',a,bolum_ad(b)); continue
        for x,y in zip(yn,en):
            if x[1]==y[1]: continue
            bak+=1; h=bol(x[1])['h']; ek=[s for s in sayi(h) if s not in sayi(y[1]) and s.rstrip('.,') not in sayi(y[1])]
            if ek: fark+=1; print(a,'|',bolum_ad(b)[:34],'|',bol(x[1])['b'][:40],'| yeni sayı:',ek)
print('değişen kart',bak,'yeni sayılı',fark)
