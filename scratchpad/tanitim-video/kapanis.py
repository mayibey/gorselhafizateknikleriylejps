"""Hareketli kapanış (17 Ara v2, başkan): uygulama açılışındaki anka doğar ve yanar (assets/images/acilis),
yazı harf harf kayarak gelir, altına Telegram, Google Play, App Store, Instagram simgeleri ve adresleri."""
import math, subprocess, os, shutil
from PIL import Image, ImageDraw, ImageFont, ImageSequence, ImageFilter
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'; NM='../../node_modules/'
W,H,FPS,SURE=1080,1920,30,7.6
KREM=(247,244,233)  # açılış dosyalarının zemini ile birebir
LAC='#0B1F3A'; ALT='#B88917'
DG=[f.convert('RGBA').copy() for f in ImageSequence.Iterator(Image.open('../../assets/images/acilis/dogus.webp'))]
YN=[f.convert('RGBA').copy() for f in ImageSequence.Iterator(Image.open('../../assets/images/acilis/yanan.webp'))]
S=1.6; AW,AH=round(540*S),round(621*S); AX,AY=(W-AW)//2,60
PF=ImageFont.truetype(NM+'@expo-google-fonts/playfair-display/700Bold/PlayfairDisplay_700Bold.ttf',88)
IN=ImageFont.truetype(NM+'@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf',29)
INB=ImageFont.truetype(NM+'@expo-google-fonts/inter/800ExtraBold/Inter_800ExtraBold.ttf',31)
FA=ImageFont.truetype(NM+'@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.ttf',74)
ez=lambda x:1-(1-max(0,min(1,x)))**3
def geri(x):  # hafif taşan yay
    x=max(0,min(1,x)); c=1.7; return 1+(c+1)*(x-1)**3+c*(x-1)**2
# zemin: krem, ortası biraz aydınlık
zem=Image.new('RGB',(W,H),KREM); g=Image.new('L',(W,H),0); ImageDraw.Draw(g).ellipse((40,80,1040,1100),fill=120); g=g.filter(ImageFilter.GaussianBlur(170))
zem=zem.convert('RGBA')  # düz krem: ortası aydınlatılınca ankanın kutusu görünüyordu
# harf harf kayan yazı
SATIR=[('Komisyon karşısına',LAC,1150,3.0),('ilk kez çıkma.',ALT,1262,3.75)]
def harfler(s,y):
    d=ImageDraw.Draw(Image.new('RGB',(1,1))); w=d.textlength(s,font=PF); x=(W-w)/2; L=[]
    for i,c in enumerate(s): L.append((c,x+d.textlength(s[:i],font=PF))); 
    return L
HARF=[(harfler(s,y),renk,y,bas) for s,renk,y,bas in SATIR]
def harf_resmi(c,renk):
    t=Image.new('RGBA',(130,150),(0,0,0,0)); ImageDraw.Draw(t).text((0,110),c,font=PF,fill=renk,anchor='ls'); return t
# simgeler
def daire(kod,renk,r=78,ig=False):
    t=Image.new('RGBA',(2*r,2*r),(0,0,0,0))
    if ig:
        gr=Image.new('RGB',(2*r,2*r)); px=gr.load(); a=(254,218,117); b=(214,41,118); c=(79,91,213)
        for yy in range(2*r):
            for xx in range(2*r):
                u=(xx+(2*r-yy))/(4*r)  # sol alttan sağ üste
                px[xx,yy]=tuple(int(a[k]*(1-u*2)+b[k]*u*2) for k in range(3)) if u<.5 else tuple(int(b[k]*(2-u*2)+c[k]*(u*2-1)) for k in range(3))
        gr=gr.convert('RGBA')
        m=Image.new('L',(2*r,2*r),0); ImageDraw.Draw(m).ellipse((0,0,2*r-1,2*r-1),fill=255); t.paste(gr,(0,0),m)
    else: ImageDraw.Draw(t).ellipse((0,0,2*r-1,2*r-1),fill=renk)
    ImageDraw.Draw(t).text((r,r+2),chr(kod),font=FA,fill='white',anchor='mm'); return t
SIM=[(daire(62462,'#229ED9'),'Telegram','t.me/mevzujsps'),(daire(62379,'#01875F'),'Google Play','Mevzu JSPS'),
     (daire(61817,'#111111'),'App Store','Mevzu JSPS'),(daire(61805,None,ig=True),'Instagram','@mevzujsps')]
SX=[W/2+(i-1.5)*250 for i in range(4)]; SY=1560
os.makedirs('_kap',exist_ok=True); [os.remove('_kap/'+f) for f in os.listdir('_kap')]
N=int(SURE*FPS)
for i in range(N):
    t=i/FPS; im=zem.copy()
    k=int(t*1000/42)
    A=DG[k] if k<len(DG) else YN[(k-len(DG))%len(YN)]
    A=A.resize((AW,AH),Image.LANCZOS); m=Image.new('L',A.size,255)
    # webp'in krem zemini kenarda zemine karışsın
    mm=Image.new('L',A.size,0); ImageDraw.Draw(mm).rounded_rectangle((30,30,AW-30,AH-30),120,fill=255); mm=mm.filter(ImageFilter.GaussianBlur(40))
    B=Image.new('RGBA',A.size,KREM+(255,)); B.alpha_composite(A)  # saydam kenarlar siyah çizgi bırakmasın
    im.paste(B.convert('RGB'),(AX,AY),mm)
    if t<0.25: im=Image.blend(Image.new('RGBA',(W,H),KREM+(255,)),im,t/0.25)
    # yazı: her harf sağdan kayar, belirir
    for L,renk,y,bas in HARF:
        for j,(c,x) in enumerate(L):
            p=ez((t-bas-j*0.035)/0.45)
            if p<=0 or c==' ': continue
            hr=harf_resmi(c,renk); hr.putalpha(hr.getchannel('A').point(lambda v:int(v*p)))
            im.alpha_composite(hr,(int(x+60*(1-p)),int(y-110)))
    p=ez((t-4.55)/0.5)
    if p>0: ImageDraw.Draw(im).rounded_rectangle((540-80*p,1352,540+80*p,1357),3,fill='#C9A227')
    # simgeler sırayla zıplayarak gelir
    for j,(d,ad,adres) in enumerate(SIM):
        q=(t-4.9-j*0.14)/0.5
        if q<=0: continue
        s=max(0.01,geri(q)); dd=d.resize((max(1,int(d.width*s)),max(1,int(d.height*s))),Image.LANCZOS)
        im.alpha_composite(dd,(int(SX[j]-dd.width/2),int(SY-dd.height/2)))
        o=ez((t-5.15-j*0.14)/0.4)
        if o>0:
            yz=Image.new('RGBA',(250,110),(0,0,0,0)); z=ImageDraw.Draw(yz)
            z.text((125,22),ad,font=INB,fill=LAC,anchor='mm'); z.text((125,66),adres,font=IN,fill='#6E6047',anchor='mm')
            yz.putalpha(yz.getchannel('A').point(lambda v:int(v*o))); im.alpha_composite(yz,(int(SX[j]-125),SY+95+int(15*(1-o))))
    im.convert('RGB').save(f'_kap/{i:04d}.png')
subprocess.run([FF,'-y','-loglevel','error','-framerate',str(FPS),'-i','_kap/%04d.png','-f','lavfi','-t',str(SURE),'-i','anullsrc=r=44100:cl=stereo','-map','0:v','-map','1:a','-t',str(SURE),'-c:v','libx264','-pix_fmt','yuv420p','-r','30','-crf','18','-c:a','aac','-ar','44100','-ac','2','-b:a','160k','s11.mp4'],check=True)
print('tamam',N)
