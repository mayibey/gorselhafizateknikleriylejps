"""Rütbe katmanını (temiz foto ile rütbeli foto farkı) konuşan videonun her karesine izleyerek yerleştirir.
python rutbe_video.py temiz.png rutbeli.png giris.mp4 cikis.mp4 govde_y0 govde_y1"""
import sys, cv2, numpy as np, subprocess
temiz,rut,gir,cik,y0,y1=sys.argv[1:7]; y0=int(y0); y1=int(y1)
st=cv2.imread(temiz); al=cv2.imread(rut)
fark=np.abs(al.astype(np.int16)-st.astype(np.int16)).max(2)
mask=cv2.GaussianBlur(cv2.dilate(((fark>6)*255).astype(np.uint8),np.ones((5,5),np.uint8)),(7,7),0)
cap=cv2.VideoCapture(gir); fps=cap.get(5); fr=[]
while True:
    ok,f=cap.read()
    if not ok: break
    fr.append(f)
H,W=fr[0].shape[:2]
s=cv2.SIFT_create(4000); bf=cv2.BFMatcher()
def esle(g1,m1,g2,m2,thr):
    k1,d1=s.detectAndCompute(g1,m1); k2,d2=s.detectAndCompute(g2,m2)
    mt=bf.knnMatch(d1,d2,k=2); iyi=[a for a,b in mt if a.distance<0.75*b.distance]
    p1=np.float32([k1[a.queryIdx].pt for a in iyi]); p2=np.float32([k2[a.trainIdx].pt for a in iyi])
    A,_=cv2.estimateAffinePartial2D(p1,p2,method=cv2.RANSAC,ransacReprojThreshold=thr); return A
g0=cv2.cvtColor(fr[0],cv2.COLOR_BGR2GRAY); m0=np.zeros_like(g0); m0[int(H*0.38):,:]=255
gs=cv2.cvtColor(st,cv2.COLOR_BGR2GRAY); ms=np.zeros_like(gs); ms[y0:y1,:]=255
A0=np.vstack([esle(gs,ms,g0,m0,3),[0,0,1]]); print('olcek',A0[0,0])
F='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'
p=subprocess.Popen([F,'-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-i',gir,'-map','0:v','-map','1:a','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','copy',cik],stdin=subprocess.PIPE)
onc=np.eye(3)
for i,f in enumerate(fr):
    if i:
        B=esle(g0,m0,cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),m0,2)
        R=np.vstack([B,[0,0,1]]) if B is not None else onc; R=0.6*R+0.4*onc
    else: R=np.eye(3)
    onc=R; T=(R@A0)[:2]
    ov=cv2.warpAffine(al,T,(W,H),flags=cv2.INTER_AREA); mk=cv2.warpAffine(mask,T,(W,H)).astype(np.float32)[...,None]/255
    out=(f*(1-mk)+ov*mk).astype(np.uint8)
    if i==len(fr)//2: cv2.imwrite('_orta.png',out)
    p.stdin.write(out.tobytes())
p.stdin.close(); p.wait(); print('kare',len(fr))
