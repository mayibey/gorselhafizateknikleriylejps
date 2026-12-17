"""Küçük ve bozuk levha yazısını 4 kat büyütülmüş kesitte silip doğru yazar, geri küçültür."""
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
B='C:/Windows/Fonts/'
def duz(ad,kes,isler,kaynak):
    im=Image.open(kaynak).convert('RGB'); c=im.crop(kes); w,h=c.size; c=c.resize((w*4,h*4),Image.LANCZOS)
    for cok,satirlar,renk,font,kesik in isler:
        m=Image.new('L',c.size,0); ImageDraw.Draw(m).polygon(cok,fill=255)
        a=np.array(c).astype(float); M=np.array(m)>0; g=a.mean(2); 
        z=a[M]; acik=sum(renk)>380; s=np.percentile(g[M],72 if acik else 75); sec=z[g[M]<=s] if acik else z[g[M]>=s]
        d=Image.new('RGB',c.size,tuple(int(v) for v in np.median(sec,axis=0)))
        c.paste(d,(0,0),m.filter(ImageFilter.GaussianBlur(4)))
        for yazi,(cx,cy),en,boy,aci in satirlar:
            f=ImageFont.truetype(B+font,200); b=f.getbbox(yazi); t=Image.new('L',(b[2]-b[0]+20,b[3]-b[1]+20),0); ImageDraw.Draw(t).text((10-b[0],10-b[1]),yazi,font=f,fill=255)
            t=t.resize((en,boy),Image.LANCZOS)
            W=en+60; H=boy+80; T=Image.new('L',(W,H),0); T.paste(t,(30,40))
            e=np.tan(np.radians(aci)); T=T.transform((W,H),Image.AFFINE,(1,kesik,-kesik*H/2,e,1,-e*W/2),Image.BICUBIC)
            c.paste(renk,(int(cx-W/2),int(cy-H/2)),T)
    im.paste(c.resize((w,h),Image.LANCZOS),kes[:2]); im.save(f'ham/{ad}.webp',quality=95); return c
A=duz('tar1-3',(270,570,530,700),[
 ([(225,135),(485,135),(445,268),(205,268)],[('KUTADGU',(355,170),215,44,0),('BİLİG',(335,235),130,52,0)],(236,218,180),'georgiab.ttf',.22),
 ([(635,125),(870,130),(820,345),(590,335)],[('DİVANÜ',(752,170),190,54,0),('LÜGATİ\'T-',(730,240),235,54,0),('TÜRK',(708,305),140,54,0)],(236,218,180),'georgiab.ttf',.22)],'flow/duz4.webp')
C=duz('tur3-1',(700,890,960,1020),[
 ([(506,120),(700,108),(700,245),(510,262)],[('DOLAYLI',(602,148),180,48,4),('TÜMLEÇ',(602,212),172,66,4)],(50,34,24),'georgiab.ttf',0),
 ([(792,102),(944,92),(942,202),(798,220)],[('ZARF',(869,124),100,44,4),('TÜMLECİ',(869,177),142,52,4)],(50,34,24),'georgiab.ttf',0)],'flow/duz5.webp')
z=Image.new('RGB',(1060,1060)); z.paste(A,(0,0)); z.paste(C,(0,530)); z.save('flow/z.png')
