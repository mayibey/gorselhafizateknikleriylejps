"""Tam açılış örneği: anka doğar, yazı logonun altından çıkar, şerit dolarken logo nefes alır. python ates.py"""
import subprocess,math,random
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageSequence
W,H=804,1748; KREM=(247,243,234); N='../../node_modules/@expo-google-fonts/'
PF=ImageFont.truetype(N+'playfair-display/700Bold/PlayfairDisplay_700Bold.ttf',56); 
HK=np.array(KREM,np.float32); F=[]
for f in ImageSequence.Iterator(Image.open('a.webp')):
    q=Image.new('RGBA',(600,600),KREM+(255,)); q.alpha_composite(f.convert('RGBA')); p=np.asarray(q.convert('RGB')).astype(np.float32)
    a=np.where(p<HK,1-p/HK,(p-HK)/(255-HK)).max(2); a=np.clip((a-.07)/.93,0,1)   # krem zemin gerçek saydamlığa çevrilir
    r=np.clip((p-(1-a[...,None])*HK)/np.maximum(a[...,None],.02),0,255)
    F.append(Image.fromarray(np.dstack([r,a*255]).astype(np.uint8)).resize((756,756),Image.LANCZOS))
CY=int(H*.40); yum=lambda t,b,s:(lambda x:x*x*(3-2*x))(min(1,max(0,(t-b)/s)))
def solgun(im,o): q=im.copy(); q.putalpha(im.getchannel('A').point(lambda v:int(v*o))); return q
# 1: ışık halkası + huzmeler
yy,xx=np.mgrid[:H,:W]; dx,dy=xx-W/2,yy-CY; R=np.hypot(dx,dy); A=np.arctan2(dy,dx)
hale=np.exp(-(R/430)**2)*.55; huz=(np.cos(A*16)*.5+.5)**2*np.exp(-(R/760)**2)*np.clip((R-120)/200,0,1)*.42
def isik(rot): 
    h=(np.cos((A+rot)*16)*.5+.5)**2*np.exp(-(R/760)**2)*np.clip((R-120)/200,0,1)*.42
    al=np.clip(hale+h,0,1); return Image.fromarray(np.dstack([np.full_like(al,255),np.full_like(al,206),np.full_like(al,104),al*255]).astype(np.uint8))
# 2: ana sayfa kapağı, üstü kreme karışır
k=Image.open('../../assets/ui/anasayfa/kapak-gok.jpg').convert('RGB'); kw=1150; k=k.resize((kw,int(1200*kw/1600)),Image.LANCZOS); sol=185; k=k.crop((sol,0,sol+W,k.height)); g=np.linspace(0,1,k.height); m=np.clip((g-.12)/.42,0,1); m=m*m*(3-2*m); k.putalpha(Image.fromarray((np.repeat(m[:,None],W,1)*255).astype(np.uint8)))
# 3: eğik kart sahneleri
KART=[('tar1_5',-12,-30,60),('cog1_5',9,560,-10),('gun1_1',-8,-70,1180),('tar3_1',11,590,1230),('cog3_1',4,262,1440),('gun2_2',-4,262,-190)]
def kart(a):
    i=Image.open(f'../gk/webp/{a}.webp').convert('RGB').crop((0,230,1024,1536)).resize((290,370),Image.LANCZOS); q=Image.new('RGBA',(310,390),(255,252,245,255)); q.paste(i,(10,10)); return q
KK=[(kart(a).rotate(-d,expand=True,resample=Image.BICUBIC),x,y) for a,d,x,y in KART]
random.seed(4); P=[(random.random()*W,random.random(),random.uniform(2,5),random.uniform(.15,.35),random.random()*6) for _ in range(46)]
def kor(im,t,o):
    d=Image.new('RGBA',(W,H),(0,0,0,0)); e=ImageDraw.Draw(d)
    for x,y,r,v,f in P:
        yy=((y-t*v*.6)%1)*H; xx=x+math.sin(t*2+f)*14; e.ellipse((xx-r,yy-r,xx+r,yy+r),fill=(240,150,40,int(190*o*(.5+.5*math.sin(t*5+f)))))
    im.alpha_composite(d)
def slogan(im,t,y,renk=(27,42,74)):
    for n,(s,c) in enumerate([('Maddeyi ezberleme,',renk),('sahnesini hatırla.',(184,90,16))]):
        o=yum(t,1.7+n*.3,.45)
        if o<=0: continue
        d=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(d).text((W/2,y+n*74+(1-o)*18),s,font=PF,fill=c+(int(255*o),),anchor='mm'); im.alpha_composite(d)

IN=ImageFont.truetype(N+'inter/600SemiBold/Inter_600SemiBold.ttf',27)
# --- yanan bölüm: ates-2.mp4, krem zemin saydama çevrilir
b=subprocess.run(['ffmpeg','-v','error','-i','ates-2.mp4','-vf','crop=720:1000:0:60','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
V=np.frombuffer(b,np.uint8).reshape(-1,1000,720,3); A2=[]
ky=np.clip(np.minimum(np.minimum(np.arange(720),719-np.arange(720))[None,:],np.minimum(np.arange(1000),999-np.arange(1000))[:,None])/60,0,1)
for f in V:
    p=f.astype(np.float32); p=p*(HK/np.median(p[:60].reshape(-1,3),axis=0)); p=np.minimum(p,255)
    a=np.where(p<HK,1-p/HK,(p-HK)/(255-HK)*.9).max(2); a=np.clip((a-.06)/.94,0,1)
    r=np.clip((p-(1-a[...,None])*HK)/np.maximum(a[...,None],.02),0,255)
    A2.append(Image.fromarray(np.dstack([r,a*ky*255]).astype(np.uint8)).resize((756,1050),Image.LANCZOS))
def yan(t):   # 0.3. saniyeden başlar, 1.5-7. saniye arası yumuşak geçişle döner
    s=t+.3; 
    if s<6.5: return A2[min(len(A2)-1,int(s*24))]
    s=1.5+(s-6.5)%4.5; a=A2[int(s*24)]; u=(s-1.5)/.5
    return a if u>=1 else Image.blend(A2[int((s+5)*24)] if int((s+5)*24)<len(A2) else a,a,u)
# --- imza yazısı: kalemle yazılır gibi soldan sağa açılır
YZ=[('JSPS yolculuğunda',CY+318),('daima yanında',CY+428)]; z=170
while ImageDraw.Draw(Image.new('L',(9,9))).textlength(YZ[0][0],font=ImageFont.truetype('font/Damion-Regular.ttf',z))>690: z-=1
IM=ImageFont.truetype('font/Damion-Regular.ttf',z); T=[]
for y_,yk in YZ:
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m); d.text((W/2,yk),y_,font=IM,fill=255,anchor='mm',stroke_width=1,stroke_fill=255); T.append((m,m.getbbox()))
m=Image.new('L',(W*2,H*2),0); d=ImageDraw.Draw(m)   # imza altı çizgisi: ortada kalın, uçlarda ince
for q in np.linspace(0,1,1400):
    x=250+330*q; y_=CY+500-16*math.sin(q*math.pi*.9)-q*14; r=.8+3.4*math.sin(q*math.pi)**1.5; d.ellipse((2*x-r,2*y_-r,2*x+r,2*y_+r),fill=255)
m=m.resize((W,H),Image.LANCZOS); T.append((m,m.getbbox())); ZAMAN=[(3.1,1.35),(4.45,1.0),(5.45,.45)]
LAC=np.zeros((H,W,3),np.uint8); LAC[:]=(22,38,74)
DON=2.72; SURE=10.0; D=[]
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart','ates-acilis.mp4'],stdin=subprocess.PIPE)
for n in range(int(SURE*30)):
    t=n/30; im=Image.new('RGBA',(W,H),KREM+(255,)); o=yum(t,.35,1.2)
    im.alpha_composite(solgun(k,yum(t,.2,1.3)),(0,H-k.height+int((1-yum(t,.2,1.6))*50))); kor(im,t,o*.6)
    if t<DON: im.alpha_composite(F[min(len(F)-1,int(t/.042))],((W-756)//2,CY-378))
    else:
        g=yum(t,DON+.3,.6); nef=math.sin((t-DON)*2*math.pi/2.4)*g; b_=756*(1+.024*nef); o_=b_/756
        # kare merkezi (logo) kaynakta y=(640-60)*1.05=609; 900x1200 tuvalde (450,700) noktasına oturur
        q=yan(t-DON).transform((860,1200),Image.AFFINE,(1/o_,0,378-430/o_,0,1/o_,609-700/o_+9*nef/o_),Image.BICUBIC)
        ust=CY-700; im.alpha_composite(q.crop((28,0,832,1200)),(0,max(0,ust)),(0,max(0,-ust))) 
    for (m,bb),(b0,s0) in zip(T,ZAMAN):
        u=min(1,max(0,(t-b0)/s0))
        if u<=0: continue
        uc=bb[0]-30+(bb[2]-bb[0]+60)*u; a=np.asarray(m)*np.clip((uc-np.arange(W))/26,0,1)[None,:]; im.alpha_composite(Image.fromarray(np.dstack([LAC,a.astype(np.uint8)])))
        if u<1:   # kalemin ucundaki kıvılcım
            sut=np.where(np.asarray(m)[:,min(W-1,max(0,int(uc)-8))]>90)[0]; py=int(sut.mean()) if len(sut) else (bb[1]+bb[3])//2
            e=Image.new('RGBA',(120,120),(0,0,0,0)); ed=ImageDraw.Draw(e)
            for r,al in ((34,26),(22,60),(12,150),(5,255)): ed.ellipse((60-r,60-r,60+r,60+r),fill=(255,150+(34-r)*3,30+(34-r)*5,al))
            e=e.filter(ImageFilter.GaussianBlur(3)); im.alpha_composite(e,(max(0,min(W-120,int(uc)-68)),py-60))
    p=yum(t,DON,.5)
    if p>0:
        d=Image.new('RGBA',(W,H),(0,0,0,0)); e=ImageDraw.Draw(d); x0,x1,y0=132,W-132,H-104; u=min(1,max(0,(t-DON)/6.6)); u=1-(1-u)**1.4
        e.rounded_rectangle((x0-26,y0-66,x1+26,y0+40),30,fill=(255,252,245,int(225*p))); e.text((x0,y0-34),'Yükleniyor',font=IN,fill=(27,42,74,int(255*p)),anchor='lm'); e.text((x1,y0-34),f'%{int(u*100)}',font=IN,fill=(27,42,74,int(255*p)),anchor='rm')
        e.rounded_rectangle((x0,y0,x1,y0+14),7,fill=(237,227,207,int(255*p)))
        if u>.02: e.rounded_rectangle((x0,y0,x0+(x1-x0)*u,y0+14),7,fill=(201,162,39,int(255*p)))
        im.alpha_composite(d)
    r=im.convert('RGB'); ff.stdin.write(r.tobytes())
    if n in(40,80,84,112,150,290): D.append(r.resize((W//2,H//2)))
ff.stdin.close(); ff.wait(); y=Image.new('RGB',((W//2+10)*6,H//2)); [y.paste(i,(j*(W//2+10),0)) for j,i in enumerate(D)]; y.save('_tam.jpg',quality=92)
