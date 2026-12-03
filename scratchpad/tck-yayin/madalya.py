# Yeni kartlardaki madalya/defne çelengini düz altın levhayla örter; yazı aynı kalır.
from PIL import Image, ImageDraw, ImageFont
import sys
Y='../../../icerik-fabrikasi/karsilastirma/yeni/'
FONT='C:/Windows/Fonts/cambriab.ttf'
LACI=(14,30,58); ALTIN1=(236,200,110); ALTIN2=(196,150,50); KOYU=(40,26,8)
IS={
 'tck_m22_1':  dict(kutu=(535,1075,985,1395), sil=(530,1040,992,1425), satir=['CEZA','ÜÇTE BİRDEN','YARISINA','KADAR ARTAR'], boy=58),
 'tck_m317_1': dict(kutu=(110,1205,914,1475), sil=(40,1160,984,1528), satir=['İKİSİNE DE','MÜEBBET HAPİS'], boy=96),
 'tck_m325_1': dict(kutu=(150,1110,874,1400), sil=(40,1088,984,1436), satir=['1–3 YIL HAPİS'], boy=104),
}
def levha(k,v):
    im=Image.open(Y+k+'__chatgpt-3ara.png').convert('RGB')
    d=ImageDraw.Draw(im)
    d.rectangle(v['sil'],fill=LACI)
    x0,y0,x1,y1=v['kutu']
    # dikey altın geçiş
    h=y1-y0
    g=Image.new('RGB',(x1-x0,h))
    gd=ImageDraw.Draw(g)
    for y in range(h):
        t=abs(y/h-0.45)*2
        c=tuple(int(ALTIN1[i]*(1-t)+ALTIN2[i]*t) for i in range(3))
        gd.line([(0,y),(x1-x0,y)],fill=c)
    m=Image.new('L',g.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,g.size[0]-1,h-1),28,fill=255)
    im.paste(g,(x0,y0),m)
    d.rounded_rectangle((x0,y0,x1,y1),28,outline=(255,230,160),width=5)
    d.rounded_rectangle((x0+12,y0+12,x1-12,y1-12),20,outline=(150,105,30),width=3)
    f=ImageFont.truetype(FONT,v['boy'])
    sat=v['satir']; aralik=int(v['boy']*1.12)
    toplam=aralik*len(sat)
    y=y0+(h-toplam)//2+int(v['boy']*0.02)
    for s in sat:
        w=d.textlength(s,font=f)
        d.text(((x0+x1-w)/2,y),s,font=f,fill=KOYU)
        y+=aralik
    im.save(k+'__levha.png')
for k,v in IS.items(): levha(k,v)
print('ok')
