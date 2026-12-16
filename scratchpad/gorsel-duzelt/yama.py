# Eski resmin üzerine yalnız değişen yeri koyar.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
BAHN='C:/Windows/Fonts/bahnschrift.ttf'
INTER='../../node_modules/@expo-google-fonts/inter/800ExtraBold/Inter_800ExtraBold.ttf'
def font(boy,ad='SemiBold Condensed'):
    f=ImageFont.truetype(BAHN,boy); f.set_variation_by_name(ad); return f
def ac(n): return Image.open(f'giris/{n}.webp').convert('RGB')
def yeni(n,boyut): return Image.open(f'../gk/ham/{n}.webp').convert('RGB').resize(boyut,Image.LANCZOS)
def yapistir(a,b,kutu,kay=(0,0),yumusak=10):
    "kutu: oran (x0,y0,x1,y1); kay: b'deki karşılık için kayma (oran)"
    W,H=a.size; x0,y0,x1,y1=[int(v*s) for v,s in zip(kutu,(W,H,W,H))]
    dx,dy=int(kay[0]*W),int(kay[1]*H)
    p=b.crop((x0+dx,y0+dy,x1+dx,y1+dy)); m=Image.new('L',a.size,0)
    ImageDraw.Draw(m).rectangle((x0+yumusak,y0+yumusak,x1-yumusak,y1-yumusak),fill=255)
    m=m.filter(ImageFilter.GaussianBlur(yumusak/2)).crop((x0,y0,x1,y1))
    a.paste(p,(x0,y0),m); return a
def satirlar(d,metin,f,gen):
    o=[];s=''
    for k in metin.split():
        t=(s+' '+k).strip()
        if d.textlength(t,font=f)<=gen: s=t
        else: o.append(s); s=k
    o.append(s); return o
def civi(a,metin,ust=None):
    "AKLINA ÇİVİLE altındaki beyaz cümleyi değiştirir"
    W,H=a.size; A=np.asarray(a).astype(int); y0=int(H*.84)
    beyaz=(A[y0:].min(axis=2)>165).sum(axis=1)>W*.02
    ys=[i+y0 for i,v in enumerate(beyaz) if v]
    if ust is None:
        # en alttaki yazı öbeği (satır araları <H*.03)
        ust=ys[-1]
        for y in reversed(ys):
            if ust-y>H*.028: break
            ust=y
    alt=H; pay=int(H*.008); t=ust-pay
    # zemin: her satırın sol ve sağ kenar rengi
    P=np.asarray(a).copy()
    for y in range(t,alt):
        k=np.median(np.concatenate([A[y,3:int(W*.02)],A[y,-int(W*.02):-3]]),axis=0); P[y,:]=k
    n=Image.fromarray(P.astype('uint8')); d=ImageDraw.Draw(n)
    boy=int(H*.029)
    while True:
        f=font(boy); L=satirlar(d,metin,f,W*.93); yuk=len(L)*boy*1.12
        if len(L)<=2 and yuk<=alt-ust-H*.008: break
        boy-=1
        if boy<H*.015: raise SystemExit('sığmadı')
    y=ust+(alt-ust-H*.006-yuk)/2
    for s in L: d.text((W/2,y+boy*.56),s,font=f,fill=(250,248,242),anchor='mm'); y+=boy*1.12
    print('çivi',t/H,boy/H); return n
def kapat(a,kutu,yon='y'):
    "kutuyu kenar renkleri arasında geçişle boyar"
    W,H=a.size; x0,y0,x1,y1=[int(v*s) for v,s in zip(kutu,(W,H,W,H))]
    P=np.asarray(a).astype(float).copy()
    if yon=='x':
        s=P[y0:y1,x0-3:x0].mean(axis=1); e=P[y0:y1,x1:x1+3].mean(axis=1)
        for x in range(x0,x1): t=(x-x0)/(x1-x0); P[y0:y1,x]=s*(1-t)+e*t
    else:
        s=P[y0-3:y0,x0:x1].mean(axis=0); e=P[y1:y1+3,x0:x1].mean(axis=0)
        for y in range(y0,y1): t=(y-y0)/(y1-y0); P[y,x0:x1]=s*(1-t)+e*t
    return Image.fromarray(P.clip(0,255).astype('uint8'))
def yaz(a,xy,metin,boy,renk=(250,248,242),ad='SemiBold Condensed',hiza='mm',fnt=None):
    W,H=a.size; f=fnt or font(int(boy*H),ad); ImageDraw.Draw(a).multiline_text((xy[0]*W,xy[1]*H),metin,font=f,fill=renk,anchor=hiza,align='center',spacing=int(boy*H*.15)); return a
def bant(a,satir,alt):
    "kırmızı başlık bandını baştan yazar; alt: bandın alt kenarı (oran)"
    W,H=a.size; h=int(alt*H); d=ImageDraw.Draw(a); renk=a.getpixel((8,h//2)); d.rectangle((0,0,W,h),fill=renk)
    n=len(satir); pay=h*.10; kat=(h-2*pay)/n
    boy=int(kat*.86)
    while max(d.textlength(s,font=ImageFont.truetype(INTER,boy)) for s in satir)>W*.95: boy-=1
    f=ImageFont.truetype(INTER,boy)
    for i,s in enumerate(satir): d.text((W/2,pay+kat*(i+.5)),s,font=f,fill='white',anchor='mm')
    return a
def kaydet(a,n): a.save(f'son/{n}.webp',quality=88); a.save(f'son/{n}.jpg',quality=85)
