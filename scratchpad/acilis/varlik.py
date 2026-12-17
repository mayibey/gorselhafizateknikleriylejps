"""Açılış ekranı dosyaları: doğuş + döngü (gerçek saydam webp), manzara, imza yazısı. python varlik.py"""
import re,os
s=open('ates.py',encoding='utf8').read(); exec(s[:s.index('LAC=np.zeros')])   # F, A2, k, T hazır
O='../../assets/images/acilis/'; os.makedirs(O,exist_ok=True)
ANIM=lambda L,ad,ms,loop,q: (L[0].save(O+ad,save_all=True,append_images=L[1:],duration=ms,loop=loop,quality=q,alpha_quality=70,method=6),print(ad,len(L),os.path.getsize(O+ad)//1024,'KB'))
# ortak tuval 756x1050; doğuş kareleri (756x756, merkez 378) tuvalde y=609 merkezine oturur
ALT=869; B=(540,round(ALT*540/756))   # logonun biraz altında biter; manzaranın görünen kısmına değmez
yy_,xx_=np.mgrid[:ALT,:756]; ke=np.clip(np.minimum(np.minimum(xx_,755-xx_),np.minimum(yy_,ALT-1-yy_))/44,0,1); ke=(ke*ke*(3-2*ke)*255).astype(np.uint8)
ALFA=Image.fromarray(ke).resize(B,Image.BILINEAR)
def tuval(f): c=Image.new('RGBA',(756,1050),(0,0,0,0)); c.paste(f,(0,609-378)); return c
def kis(i):   # düz krem üstüne basılır (dosya küçük kalsın), yalnız kenarlar saydam
    c=Image.new('RGBA',(756,1050),KREM+(255,)); c.alpha_composite(i); p=np.asarray(c.convert('RGB').crop((0,0,756,ALT))).astype(np.float32)
    fark=abs(p-HK).max(2); q=np.clip((fark-6)/10,0,1)[...,None]; p=HK*(1-q)+p*q
    o=Image.fromarray(p.round().astype(np.uint8)).resize(B,Image.LANCZOS); o.putalpha(ALFA); return o
son=len(F)
dog=[kis(tuval(f)) for f in F[:son]]+[kis(A2[int((.3+j/24)*24)]) for j in range(0,int(1.2*24))]   # doğuş + tutuşma, 1.5. saniyede döngüye bağlanır
ANIM(dog,'dogus.webp',42,1,55)
N0,N1=int(1.5*24),int(6.0*24); D=[]
for j in range(N0,N1):
    u=(j-(N1-12))/12; a=A2[j]
    if u>0: a=Image.blend(a,A2[N0-12+int(u*12)],u)   # son yarım saniye döngünün başına karışır
    D.append(kis(a))
ANIM(D,'yanan.webp',42,0,50)
k.save(O+'manzara.webp',quality=82,alpha_quality=85,method=6)
for (m,bb),ad in zip(T,('yazi-1','yazi-2','yazi-3')):
    c=m.crop((bb[0]-4,bb[1]-4,bb[2]+4,bb[3]+4)); i=Image.new('RGBA',c.size,(22,38,74,0)); i.putalpha(c); i.save(O+ad+'.webp',lossless=True,method=6); print(ad,bb[0]-4,bb[1]-4-CY,c.size)
print('manzara',k.size); print({f:os.path.getsize(O+f)//1024 for f in os.listdir(O)})
def genis():   # tablet: bütün kadraj (bere, helikopter, gemi)
    g=Image.open('../../assets/ui/anasayfa/kapak-gok.jpg').convert('RGB').crop((0,400,1600,1200)); m=np.clip(np.arange(800)/230,0,1); m=m*m*(3-2*m)
    g.putalpha(Image.fromarray((np.repeat(m[:,None],1600,1)*255).astype(np.uint8))); g.save(O+'manzara-genis.webp',quality=80,alpha_quality=85,method=6)
genis()
