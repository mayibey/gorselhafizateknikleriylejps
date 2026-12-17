"""Mülakat filmi v4: albay sorar, aday kekeler, açılma (evde telefon), zayıf puan, 'bir daha deneyeceğim', yarbay yeni soru, iyi cevap, 100 puan, kapanış. Müzik Flow'dan."""
import subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'; HAM='../magaza-yeni/ham/'
A=['-c:v','libx264','-pix_fmt','yuv420p','-r','30','-crf','18','-c:a','aac','-ar','44100','-ac','2','-b:a','160k']
FONT=ImageFont.truetype('../../node_modules/@expo-google-fonts/inter/800ExtraBold/Inter_800ExtraBold.ttf',58)
def f(*a): subprocess.run([FF,'-y','-loglevel','error',*a],check=True)
def hap(ad,satir,y=1600):
    t=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(t)
    h=len(satir)*78+50; w=max(d.textlength(s,font=FONT) for s in satir)+90
    d.rounded_rectangle(((1080-w)/2,y-h/2,(1080+w)/2,y+h/2),36,fill=(11,31,58,228))
    for i,s in enumerate(satir): d.text((540,y-h/2+25+39+i*78),s,font=FONT,fill='#F7F3EA',anchor='mm')
    t.save(ad)
hap('n1.png',['Olmadı bu.','Bir daha deneyeceğim.'])
hap('n2.png',['Eksiğini hemen gör.'],1790)
hap('n3.png',['"Ekibine yeni katılan personel','zorlanıyor. Ne yaparsın?"'])
hap('n3b.png',['"Ekibine yeni katılan personel','zorlanıyor. Ne yaparsın?"'],1790)
hap('n4.png',['Önce nerede zorlandığını','anlarım, yanına tecrübeli','bir arkadaş veririm.'])
hap('n5.png',['Görevi küçük parçalara bölerim.','Herkesin bir ilk günü vardır.'])
hap('n6.png',['Konuş. Puanını gör.','Eksiğini kapat.'],1790)
# ev arka planı (telefon sahneleri)
f('-sseof','-0.5','-i','acilma.mp4','-frames:v','1','_ev.png')
W=700; H=round(2796*W/1290); px=(1080-W)//2; py=110; bz=22
bg=Image.open('_ev.png').convert('RGB').resize((1080,1920)).filter(ImageFilter.GaussianBlur(18)); bg=ImageEnhance.Brightness(bg).enhance(0.5)
t=bg.convert('RGBA'); g=Image.new('L',(1080,1920),0); ImageDraw.Draw(g).rounded_rectangle((px-bz,py-bz+25,px+W+bz,py+H+bz+40),100,fill=200); g=g.filter(ImageFilter.GaussianBlur(35))
t=Image.alpha_composite(t,Image.merge('RGBA',[Image.new('L',(1080,1920),0)]*3+[g])); d=ImageDraw.Draw(t)
d.rounded_rectangle((px-bz,py-bz,px+W+bz,py+H+bz),96,fill='#111418',outline='#3a3f47',width=3); t.convert('RGB').save('_evtel.png')
def telefon(ekran,sure,cik,alt,vid=None,vss=0,ses=None,sss=0):
    girdi=['-loop','1','-t',str(sure),'-i','_evtel.png','-loop','1','-t',str(sure),'-i',ekran,'-loop','1','-t',str(sure),'-i','_telmaske.png','-i',alt]
    fc=''
    if vid:
        girdi+=['-ss',str(vss),'-i',vid,'-loop','1','-t',str(sure),'-i','_maske.png']
        fc=f"[4:v]scale=-2:432,crop=690:432,format=rgba[v];[5:v]format=gray[vm];[v][vm]alphamerge[va];[1:v][va]overlay=300:198:shortest=1[ekr];"
        ek='[ekr]'
    else: ek='[1:v]'
    fc+=f"{ek}scale={W}:{H},format=rgba[e];[2:v]format=gray[m];[e][m]alphamerge[em];[0:v][em]overlay={px}:{py}:shortest=1[t];[t][3:v]overlay=0:0:enable='gte(t,0.5)',fps=30[o]"
    if ses: girdi+=['-ss',str(sss),'-i',ses]; si=len([x for x in girdi if x=='-i'])-1; fc+=f";[{si}:a]aresample=44100,apad[a]"
    else: girdi+=['-f','lavfi','-t',str(sure),'-i','anullsrc=r=44100:cl=stereo']; si=len([x for x in girdi if x=='-i'])-1; fc+=f";[{si}:a]anull[a]"
    f(*girdi,'-filter_complex',fc,'-map','[o]','-map','[a]','-t',str(sure),*A,cik)
def dikey(src,ss,sure,cik,alt,alt_t=0.3,kirp=None):
    v=f"[0:v]{kirp+',' if kirp else ''}scale=1080:1920:flags=lanczos,fps=30[v];[v][1:v]overlay=enable='gte(t,{alt_t})'[o];[0:a]aresample=44100,apad[a]"
    f('-ss',str(ss),'-i',src,'-i',alt,'-filter_complex',v,'-map','[o]','-map','[a]','-t',str(sure),*A,cik)
# 17 Ara (başkan): odayı gösterme, yüze yaklaş; ışık evdeki sıcak ışığa yaklaşsın.
dikey('kekeme2.mp4',0,6.3,'s2.mp4','d2.png',0.3,kirp='crop=480:853:96:40,eq=brightness=-0.03:saturation=0.95,colorbalance=rm=0.05:bm=-0.05,vignette=PI/4.5')
subprocess.run(['python','-X','utf8','muhur.py'],check=True)  # 17 Ara: kekelemenin sonunda ELENDİN mührü
dikey('acilma.mp4',0.4,3.2,'s3.mp4','d3.png',0.6,kirp='fade=in:st=0:d=0.7')  # karanlıktan canlanır
telefon(HAM+'16b-zayif.png',2.8,'s4.mp4','n2.png')
dikey('acilma.mp4',3.8,3.6,'s5.mp4','n1.png',0.3)
dikey('yarbay-soru-rutbeli.mp4',0,3.4,'s6.mp4','n3b.png',0.3,kirp='crop=405:720:462:0')
telefon(HAM+'15-egitim.png',4.4,'s7.mp4','n3.png',vid='yarbay-soru-rutbeli.mp4',vss=3.4,ses='yarbay-soru-rutbeli.mp4',sss=3.4)
dikey('cevap1.mp4',0.8,6.9,'s8.mp4','n4.png',0.5)
dikey('cevap2.mp4',0,8.0,'s9.mp4','n5.png',0.5)
telefon(HAM+'17-iyi-dolu.png',3.2,'s10.mp4','n6.png')
subprocess.run(['python','-X','utf8','kapanis.py'],check=True)  # hareketli kapanış -> s11.mp4
L=['q1n.mp4','s2.mp4','s3.mp4','s4.mp4','s5.mp4','s6.mp4','s7.mp4','s8.mp4','s9.mp4','s10.mp4','s11.mp4']
open('_liste4.txt','w').write(''.join(f"file {x}\n" for x in L))
f('-f','concat','-safe','0','-i','_liste4.txt','-c','copy','_birlesik4.mp4')
sureler=[float(subprocess.run([FF.replace('ffmpeg.exe','ffprobe.exe') if os.path.exists(FF.replace('ffmpeg.exe','ffprobe.exe')) else FF,'-i',x],capture_output=True,text=True).stderr.split('Duration: ')[1].split(',')[0].split(':')[2]) for x in L]
bas=[sum(sureler[:i]) for i in range(len(L))]; toplam=sum(sureler); print('toplam',round(toplam,2),[round(b,1) for b in bas])
gerilim_son=bas[2]  # açılmaya kadar
umut_bas=max(bas[7]-0.8, toplam-22.2)
fc=(f"[1:a]atrim=0:{gerilim_son},asetpts=N/SR/TB,volume=0.30,afade=out:st={gerilim_son-0.35}:d=0.35[g];"
    f"[2:a]atrim=12.8:35,asetpts=N/SR/TB,volume=0.22,afade=in:d=1.2,adelay={int(umut_bas*1000)}|{int(umut_bas*1000)}[u];"
    f"[0:a][g][u]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[a]")
f('-i','_birlesik4.mp4','-i','muzik.wav','-i','muzik.wav','-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','komisyon-odasi-v4.mp4')
print('umut', round(umut_bas,1))
