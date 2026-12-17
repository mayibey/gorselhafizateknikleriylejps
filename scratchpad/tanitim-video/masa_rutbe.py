"""Dört kişilik komisyon masasına gerçek Jandarma rütbeleri (17 Ara düzeltme):
omuzda yeleğin üst köşesinden başlayan kısa uç, sol göğüste yatay işaret; zeminler SİYAH (başkan: lacivert değil)."""
import numpy as np
from PIL import Image, ImageEnhance
from rutbe_koy import yerlestir, gogus2
t=Image.open('masa-dort.jpg').convert('RGBA')
def siyah(src):
    a=np.array(src).astype(int); lac=(np.abs(a[:,:,0]-12)<25)&(np.abs(a[:,:,1]-17)<25)&(np.abs(a[:,:,2]-61)<30)&(a[:,:,3]>0)  # yalnız apolet zemini; armadaki mavi kalır
    a[lac,0:3]=(20,20,22); return Image.fromarray(a.astype('uint8'),'RGBA')
def uc(src,kose,yon,r0=0.64):
    """kose: yeleğin üst köşesi; yon: -1 sol omuz (görüntüde sol), +1 sağ."""
    w,h=src.size; p=src.crop((0,int(h*r0),w,h))
    r,g,b,a=p.split(); rgb=ImageEnhance.Brightness(ImageEnhance.Color(Image.merge('RGB',(r,g,b))).enhance(0.7)).enhance(0.8)
    x,y=kose; q=[(x-3*yon,y-2),(x+34*yon,y+10),(x+30*yon,y+28),(x-7*yon,y+16)]
    yerlestir(t,Image.merge('RGBA',(*rgb.split(),a)),q)
def zemin(x,y):
    a=np.array(t.convert('RGB').crop((x-25,y-25,x+25,y+25))).reshape(-1,3); return tuple(int(v) for v in np.median(a,0))
K=[('Binbasi.png',(545,905),[(235,785),(632,790)]),
   ('Albay.png',(1195,915),[(905,805),(1275,800)]),
   ('Yarbay.png',(1795,925),[(1545,830),(1875,828)]),
   ('Yuzbasi.png',(2440,915),[(2160,812),(2510,810)])]
for ad,(cx,cy),(sol,sag) in K:
    src=Image.open(ad).convert('RGBA')
    if src.width!=330: src=src.resize((330,758),Image.LANCZOS)
    src=siyah(src)
    uc(src,sol,-1); uc(src,sag,1)
    z=zemin(cx,cy); g=gogus2(src,400,z); g=g.resize((int(g.width*34/g.height),34),Image.LANCZOS); t.alpha_composite(g,(cx-g.width//2,cy-17))
t.convert('RGB').save('masa-dort-rutbeli.png')
for i,x0 in enumerate([150,800,1450,2050]): t.convert('RGB').crop((x0,720,x0+560,1000)).save(f'_mr{i}.jpg')
