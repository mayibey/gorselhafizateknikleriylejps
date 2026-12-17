"""Kekeleme sahnesinin sonuna 'ELENDİN' mührü: çarparak düşer, ekran sarsılır, tok vuruş sesi. s2.mp4'ü yerinde değiştirir."""
import subprocess, os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'; NM='../../node_modules/'
VUR=4.75; FPS=30
def f(*a): subprocess.run([FF,'-y','-loglevel','error',*a],check=True)
# mühür
F=ImageFont.truetype(NM+'@expo-google-fonts/inter/900Black/Inter_900Black.ttf',150)
K=(192,0,0)
m=Image.new('RGBA',(820,300),(0,0,0,0)); d=ImageDraw.Draw(m)
d.rounded_rectangle((8,8,812,292),28,outline=K,width=16); d.rounded_rectangle((34,34,786,266),16,outline=K,width=6)
d.text((410,152),'ELENDİN',font=F,fill=K,anchor='mm')
random.seed(3); a=m.getchannel('A'); g=Image.new('L',m.size,255); gd=ImageDraw.Draw(g)
for _ in range(2600):  # mürekkep boşlukları
    x,y=random.randrange(820),random.randrange(300); r=random.choice([1,1,2,3]); gd.ellipse((x-r,y-r,x+r,y+r),fill=random.randint(0,120))
g=g.filter(ImageFilter.GaussianBlur(0.8))
m.putalpha(Image.composite(g,Image.new('L',m.size,0),a).point(lambda v:int(v*0.92)))
m=m.rotate(14,expand=True,resample=Image.BICUBIC)
os.makedirs('_muh',exist_ok=True); [os.remove('_muh/'+x) for x in os.listdir('_muh')]
f('-i','s2.mp4','_muh/%04d.png')
L=sorted(os.listdir('_muh'))
for i,ad in enumerate(L):
    t=i/FPS
    if t<VUR: continue
    im=Image.open('_muh/'+ad).convert('RGB'); dt=t-VUR
    im=ImageEnhance.Color(im).enhance(max(0.35,1-dt*4))  # renk çekilir
    p=min(1,dt/0.12); s=2.3-1.3*(1-(1-p)**3)
    mm=m.resize((int(m.width*s),int(m.height*s)),Image.LANCZOS)
    mm.putalpha(mm.getchannel('A').point(lambda v:int(v*min(1,p*1.4))))
    sx=sy=0
    if 0.12<=dt<0.42: k=(0.42-dt)/0.3; sx=int(random.uniform(-18,18)*k); sy=int(random.uniform(-18,18)*k)
    tuval=Image.new('RGB',im.size,'black'); tuval.paste(im,(sx,sy)); tuval=tuval.convert('RGBA')
    if dt<0.2:  # çarpma anında kısa beyaz parlama
        tuval=Image.blend(tuval,Image.new('RGBA',im.size,(255,255,255,255)),0.25*(1-dt/0.2))
    tuval.alpha_composite(mm,(540-mm.width//2+sx,860-mm.height//2+sy))
    # 17 Ara (başkan): mühürden sonra ekran kararır; kenarlardan içe kapanan karanlık, sonunda tam siyah
    son=(len(L)-1)/FPS; k=max(0,min(1,(dt-0.45)/(son-VUR-0.45)))
    if k>0:
        k=k*k*(3-2*k); kar=Image.new('L',im.size,0); r=int(1250*(1-k))+40
        ImageDraw.Draw(kar).ellipse((540-r,860-int(r*1.3),540+r,860+int(r*1.3)),fill=255); kar=kar.filter(ImageFilter.GaussianBlur(160))
        kar=kar.point(lambda v:int(v*(1-k)))
        tuval=Image.composite(tuval,Image.new('RGBA',im.size,(0,0,0,255)),kar)
    tuval.convert('RGB').save('_muh/'+ad)
# tok vuruş sesi: alçak gümleme + kısa çatırtı
f('-f','lavfi','-i',"aevalsrc='0.9*sin(2*PI*55*t)*exp(-t*9)+0.5*sin(2*PI*110*t)*exp(-t*14)':s=44100:d=0.9",
  '-f','lavfi','-i','anoisesrc=d=0.12:c=brown:a=0.6','-filter_complex','[1:a]afade=out:st=0.02:d=0.1[n];[0:a][n]amix=inputs=2:normalize=0,aformat=channel_layouts=stereo,volume=1.6[o]','-map','[o]','_vurus.wav')
f('-framerate',str(FPS),'-i','_muh/%04d.png','-i','s2.mp4','-i','_vurus.wav','-filter_complex',
  f'[2:a]adelay={int(VUR*1000)}|{int(VUR*1000)}[v];[1:a][v]amix=inputs=2:normalize=0:duration=first[a]','-map','0:v','-map','[a]',
  '-c:v','libx264','-pix_fmt','yuv420p','-r','30','-crf','18','-c:a','aac','-ar','44100','-ac','2','-b:a','160k','_s2m.mp4')
os.replace('_s2m.mp4','s2.mp4'); print('mühür tamam')
