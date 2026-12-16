from PIL import Image,ImageDraw,ImageFilter
import cv2,numpy as np
def hizala(a,c,x):
    k=(x-85,110,x+85,330); A=cv2.cvtColor(np.array(a.crop(k)),cv2.COLOR_RGB2GRAY);C=cv2.cvtColor(np.array(c.crop(k)),cv2.COLOR_RGB2GRAY)
    ms=np.zeros_like(A); ms[:]=255; cv2.ellipse(ms,(95,170),(55,32),0,0,360,0,-1)
    M=np.eye(2,3,dtype=np.float32)
    cc,M=cv2.findTransformECC(A,C,M,cv2.MOTION_AFFINE,(3,500,1e-6),ms,5); print(x,round(cc,4),M.round(3).tolist())
    o=np.array([[1,0,-k[0]],[0,1,-k[1]],[0,0,1]],float);F=np.linalg.inv(o)@np.vstack([M,[0,0,1]])@o
    return Image.fromarray(cv2.warpAffine(np.array(c),F[:2],a.size,flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP))
K='scratchpad/mulakat-gorsel/'
a,b,c=[Image.open(K+x+'.png').convert('RGB') for x in ('komisyon','agiz-acik','goz-kapali')]
# kadraj: yüz + omuz, 4:3; agiz ve goz merkezleri (kaynak koordinat)
U=[dict(x=345,ag=(349,271,46,30),goz=[(334,225),(377,234)]),dict(x=775,ag=(785,278,44,27),goz=[(755,241),(800,230)]),dict(x=1225,ag=(1237,277,50,28),goz=[(1204,235),(1250,224)])]
W,H=400,300
import sys
for i,u in enumerate(U):
    C=hizala(a,c,u['x'])
    k=(u['x']-W//2,92,u['x']+W//2,92+H); S=(800,600)
    a.crop(k).resize(S,Image.LANCZOS).save(f'assets/images/mulakat-uye{i+1}.webp',quality=84)
    def kat(src,sek,ad,bul):
        m=Image.new('L',a.size,0);d=ImageDraw.Draw(m)
        for s in sek:d.ellipse((s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]),fill=255)
        m=m.filter(ImageFilter.GaussianBlur(bul)); r=src.copy();r.putalpha(m)
        r.crop(k).resize(S,Image.LANCZOS).save(f'assets/images/mulakat-uye{i+1}-{ad}.webp',quality=84)
    kat(b,[u['ag']],'acik',5);kat(C,[(x,y,17,8) for x,y in u['goz']],'goz',2)
P=Image.new('RGB',(1600,1800))
for i in range(3):
    t=Image.open(f'assets/images/mulakat-uye{i+1}.webp').convert('RGBA')
    L=lambda n:Image.open(f'assets/images/mulakat-uye{i+1}-{n}.webp').convert('RGBA')
    for j,q in enumerate([[],['yarim'],['acik'],['goz']]):
        z=t.copy()
        for n in q:z.alpha_composite(L(n))
        P.paste(z.convert('RGB').resize((400,300)).crop((0,0,400,300)),(j*400,i*300))
        P.paste(z.convert('RGB').crop((220,80,620,380)),(j*400,900+i*300))
P.save(K+'kiyas2.png')
