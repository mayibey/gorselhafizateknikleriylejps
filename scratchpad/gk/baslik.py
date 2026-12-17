"""Her resmin kırmızı başlık bandını istekteki doğru başlıkla yeniden yazar (yapay zekâ I/İ karıştırıyor). python baslik.py any3-8 ata1-1 ..."""
import sys,json,re,glob
from PIL import Image,ImageDraw,ImageFont
import numpy as np
INTER='../../node_modules/@expo-google-fonts/inter/800ExtraBold/Inter_800ExtraBold.ttf'
M={}
for f in ['_tumu.json','_kalan.json',*glob.glob('_any[0-9].json'),*glob.glob('_ek*.json')]:
    for x in json.load(open(f,encoding='utf8')):
        if isinstance(x,list): M.setdefault(x[0],x[1])
for a in sys.argv[1:]:
    m=re.search(r'Başlık: (.*?)(?:, altında: (.*?))?\. Sahne:',M[a]); s=[t for t in m.groups() if t]
    i=Image.open(f'ham/{a}.webp').convert('RGB'); W,H=i.size; A=np.asarray(i).astype(int)
    P=A[:int(H*.2)]; kir=(P[:,:,0]>95)&(P[:,:,1]<70)&(P[:,:,2]<80); beyaz=P.min(axis=2)>150
    r=((kir|beyaz).mean(axis=1)>.9)&(kir.mean(axis=1)>.35); ys=np.where(r)[0]; k=np.median(P[:,6:int(W*.03)],axis=1)
    if len(ys)<60: print(a,'BANT BULUNAMADI'); continue
    y0=ys[0]; y1=y0
    for y in ys:
        if y-y1>6: break
        y1=y
    if y0<71: y0=0
    h=y1-y0+1; renk=tuple(int(v) for v in np.median(k[y0+8:y1-8],axis=0)); d=ImageDraw.Draw(i); d.rectangle((0,y0,W,y1),fill=renk)
    # Ana başlık her zaman alt başlıktan büyük; uzun başlık yer varsa iki satıra iner.
    E=lambda t,b:next((z for z in range(int(b),8,-1) if d.textlength(t,font=ImageFont.truetype(INTER,z))<=W*.92),9)
    def yerles(L):
        b=min(E(t,H*.05) for t in L); u=min(E(s[1],H*.05),int(b*.7)) if len(s)>1 else 0
        o=min(1,h*.8/((len(L)*b+u)*1.18)); return int(b*o),int(u*o),L
    k=s[0].split(' '); A2=[yerles([s[0]])]+[yerles([' '.join(k[:j]),' '.join(k[j:])]) for j in range(1,len(k))]
    b,u,L=max(A2,key=lambda x:(x[0]-(6 if len(x[2])>1 else 0)))
    y=y0+(h-(len(L)*b+u)*1.18)/2
    for t,z in [(t,b) for t in L]+([(s[1],u)] if u else []):
        d.text((W/2,y+z*.59),t,font=ImageFont.truetype(INTER,z),fill='white',anchor='mm'); y+=z*1.18
    i.save(f'ham/{a}.webp',quality=94); print(a,y0,y1,b,u,L)
