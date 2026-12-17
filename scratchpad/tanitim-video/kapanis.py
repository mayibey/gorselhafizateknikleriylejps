"""Hareketli kapanış: anka parlayarak büyür, kıvılcımlar yükselir, ışık süzülür, yazılar sırayla gelir."""
import math, random, subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'
W,H,FPS,SURE=1080,1920,30,4.4
N=int(SURE*FPS)
PF='../../node_modules/@expo-google-fonts/playfair-display/700Bold/PlayfairDisplay_700Bold.ttf'
font=ImageFont.truetype(PF,92)
logo0=Image.open('../../assets/images/anka-acilis@3x.png').convert('RGBA')
LW=660; logo0=logo0.resize((LW,round(logo0.height*LW/logo0.width)),Image.LANCZOS)
LC=(540,760)
# zemin: lacivert, ortası hafif aydınlık
zem=Image.new('RGB',(W,H),'#0B1F3A'); g=Image.new('L',(W,H),0); ImageDraw.Draw(g).ellipse((90,300,990,1220),fill=70); g=g.filter(ImageFilter.GaussianBlur(160))
zem=Image.composite(Image.new('RGB',(W,H),'#1A3560'),zem,g)
def yazi(s,renk):
    t=Image.new('RGBA',(W,140),(0,0,0,0)); ImageDraw.Draw(t).text((540,70),s,font=font,fill=renk,anchor='mm'); return t
Y1=yazi('Komisyon karşısına','#F7F3EA'); Y2=yazi('ilk kez çıkma.','#C9A227')
random.seed(7)
kiv=[dict(x=random.gauss(540,170),y0=random.uniform(820,1060),v=random.uniform(120,300),r=random.uniform(2,5.5),t0=random.uniform(0.2,3.4),om=random.uniform(1,3),ph=random.uniform(0,6),c=random.choice([(255,170,60),(255,120,40),(201,162,39),(255,210,110)])) for _ in range(70)]
def ez(x): x=max(0,min(1,x)); return 1-(1-x)**3
os.makedirs('_kap',exist_ok=True)
for i in range(N):
    t=i/FPS; im=zem.copy().convert('RGBA')
    # parıltı (logonun arkası)
    a=ez(t/1.0); puls=0.85+0.15*math.sin(t*3)
    gl=Image.new('L',(W,H),0); r=int(240+80*a); ImageDraw.Draw(gl).ellipse((LC[0]-r,LC[1]-r,LC[0]+r,LC[1]+r),fill=int(150*a*puls)); gl=gl.filter(ImageFilter.GaussianBlur(110))
    im=Image.composite(Image.new('RGBA',(W,H),(255,140,50,255)),im,gl)
    # logo
    s=0.72+0.28*ez(t/1.1)+0.03*max(0,t-1.1)/3.3
    L=logo0.resize((round(LW*s),round(logo0.height*s)),Image.LANCZOS)
    al=L.getchannel('A').point(lambda v:int(v*min(1,t/0.7)))
    # ışık süzmesi 1.1-1.8 sn
    if 1.1<t<1.9:
        p=(t-1.1)/0.8; band=Image.new('L',L.size,0); d=ImageDraw.Draw(band); x=int(-L.width*0.4+p*L.width*1.8)
        d.polygon([(x,0),(x+90,0),(x+90-L.height*0.5,L.height),(x-L.height*0.5,L.height)],fill=170); band=band.filter(ImageFilter.GaussianBlur(25))
        band=ImageChops.multiply(band,L.getchannel('A')); L=Image.composite(Image.new('RGBA',L.size,(255,255,255,255)),L,band)
    L.putalpha(al); im.alpha_composite(L,(LC[0]-L.width//2,LC[1]-L.height//2))
    # kıvılcımlar
    kl=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(kl)
    for k in kiv:
        dt=t-k['t0']
        if dt<0 or dt>1.6: continue
        y=k['y0']-k['v']*dt; x=k['x']+18*math.sin(k['om']*dt*3+k['ph']); o=int(255*(1-dt/1.6)*min(1,dt/0.15))
        d.ellipse((x-k['r'],y-k['r'],x+k['r'],y+k['r']),fill=(*k['c'],o))
    kl=Image.alpha_composite(kl.filter(ImageFilter.GaussianBlur(3)),kl); im.alpha_composite(kl)
    # yazılar
    for Y,bas,yy in ((Y1,1.5,1235),(Y2,1.95,1335)):
        p=ez((t-bas)/0.6)
        if p>0:
            y=Y.copy(); y.putalpha(y.getchannel('A').point(lambda v:int(v*p))); im.alpha_composite(y,(0,int(yy-70+40*(1-p))))
    # altın çizgi ortadan açılır
    p=ez((t-2.5)/0.5)
    if p>0: ImageDraw.Draw(im).rectangle((540-70*p,1418,540+70*p,1422),fill='#C9A227')
    # başta lacivertten açılış
    if t<0.3: im=Image.blend(Image.new('RGBA',(W,H),'#0B1F3A'),im,t/0.3)
    im.convert('RGB').save(f'_kap/{i:04d}.png')
subprocess.run([FF,'-y','-loglevel','error','-framerate',str(FPS),'-i','_kap/%04d.png','-f','lavfi','-t',str(SURE),'-i','anullsrc=r=44100:cl=stereo','-map','0:v','-map','1:a','-t',str(SURE),'-c:v','libx264','-pix_fmt','yuv420p','-r','30','-crf','18','-c:a','aac','-ar','44100','-ac','2','-b:a','160k','s11.mp4'],check=True)
print('tamam',N)
