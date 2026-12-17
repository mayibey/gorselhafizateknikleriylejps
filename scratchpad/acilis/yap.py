"""Flow videosunu açılış animasyonuna çevirir: zemin krem rengine eşitlenir, kenarlar saydamlaşır, son kareler gerçek logoya geçer. python yap.py a-kivilcim.mp4 cikti.webp bas_sn son_sn"""
import sys,subprocess
import numpy as np
from PIL import Image
src,out,b,e=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); B=600
r=subprocess.run(['ffmpeg','-v','error','-ss',str(b),'-to',str(e),'-i',src,'-vf','crop=720:720:0:280','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F=np.frombuffer(r,np.uint8).reshape(-1,720,720,3).astype(np.float32); H=np.array([247,243,234],np.float32)
yy,xx=np.mgrid[:720,:720]; d=np.maximum(abs(xx-359.5),abs(yy-359.5)); feather=np.clip((359-d)/30,0,1); feather=feather*feather*(3-2*feather)
L=Image.open('../../tasarim-yenileme/logo-15ara/simdiki.png').convert('RGBA').resize((507,338),Image.LANCZOS); Z=Image.new('RGBA',(720,720),(247,243,234,255)); Z.alpha_composite(L,(107,191)); Z=np.asarray(Z.convert('RGB')).astype(np.float32)
ring=(d>330)&(d<358); K=[]
for n,f in enumerate(F):
    f=f*(H/np.median(f[ring],axis=0)); 
    fark=abs(f-H).max(2); k=np.clip((fark-5)/9,0,1)[...,None]; f=H*(1-k)+f*k   # sıkıştırma lekeleri düz zemine iner
    kalan=len(F)-1-n; g=np.clip(1-kalan/10,0,1); f=f*(1-g)+Z*g
    a=feather*255
    q=Image.fromarray(np.clip(f,0,255).round().astype(np.uint8)).resize((B,B),Image.LANCZOS); q.putalpha(Image.fromarray(a.round().astype(np.uint8)).resize((B,B),Image.BILINEAR)); K.append(q)
K[0].save(out,save_all=True,append_images=K[1:],duration=[42]*(len(K)-1)+[1500],loop=1,quality=72,alpha_quality=80,method=6)
import os; print(len(K),'kare',len(K)*42,'ms',os.path.getsize(out)//1024,'KB')
t=Image.new('RGB',(300*6,300*3),(247,243,234))
for i,j in enumerate(np.linspace(0,len(K)-1,18).astype(int)): m=K[j].resize((300,300)); t.paste(m,(i%6*300,i//6*300),m)
t.save(out[:-5]+'_yaprak.png')
