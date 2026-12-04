# Yeni kartı orantılı küçültür, altına eski kartlardaki gibi lacivert "AKLINA ÇİVİLE" şeridi ekler.
import json, os
from PIL import Image, ImageDraw, ImageFont
Y='../../../icerik-fabrikasi/karsilastirma/yeni/'
LACI=(0,20,50); W=1024; SERIT=212; H=1536  # 4 Ara (2): tum kartlar 2:3 standart; kaynak dikeyde hafif basilir, serit icinde
baslik=Image.open('baslik.png')
f=ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf',34); f.set_variation_by_name('SemiBold')
civi=json.load(open('civi.json',encoding='utf-8'))
os.makedirs('son',exist_ok=True)
def sar(d,metin,gen):
    s=[];a=''
    for k in metin.split():
        t=(a+' '+k).strip()
        if d.textlength(t,font=f)<=gen: a=t
        else: s.append(a); a=k
    return s+[a]
for k,metin in civi.items():
    kay=k+'__levha.png' if os.path.exists(k+'__levha.png') else Y+k+'__chatgpt-3ara.png'
    src=Image.open(kay).convert('RGB')
    h=H-SERIT; w=W
    out=Image.new('RGB',(W,H),LACI)
    out.paste(src.resize((w,h),Image.LANCZOS),((W-w)//2,0))
    d=ImageDraw.Draw(out)
    d.line([(0,h),(W,h)],fill=(201,162,39),width=3)
    out.paste(baslik,((W-baslik.width)//2,h+8))
    satir=sar(d,metin,940)
    n=len(satir); g=d.textlength(metin,font=f)/n*1.06
    while True:
        t=sar(d,metin,g)
        if len(t)<=n: satir=t; break
        g+=10
    bos=(H-(h+8+baslik.height+2))-len(satir)*40
    y=h+8+baslik.height+2+max(0,bos//2-6)
    assert len(satir)<=3,(k,satir)
    for s in satir:
        d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=(255,255,255)); y+=40
    assert y<=H-4,(k,y)
    out.save('son/'+k+'.png')
print('ok',len(civi))
