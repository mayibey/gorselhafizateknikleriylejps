"""Flow videosunu sorulara böler: python -X utf8 isle.py <video.mp4>... (hangi plan olduğu söylenen sözden bulunur)
Söylenen söz planla karşılaştırılır; uymayan soru ALINMAZ. Çıktı: cikti/f<kimlik>.mp3 (ses) ve .mp4 (sessiz, rütbeli, 4:3)."""
import sys,json,re,subprocess,difflib,os,cv2,numpy as np
K='D:/Mevzu/JSPS/uygulama/scratchpad/'; H=K+'mulakat-video/flow/'; F='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'
ZOR=os.environ.get('ZOR')=='1'; PLAN,BAKJ,ISL,ON,CIN=(('plan_zor.json','bak_zor.json','islenen_zor.json','g','kadin') if ZOR else ('plan.json','bak.json','islenen.json','f','erkek'))
os.makedirs(H+'cikti',exist_ok=True)
from faster_whisper import WhisperModel
M=WhisperModel('medium',device='cpu',compute_type='int8',local_files_only=True)
st,al=((cv2.imread(H+'kadin-temiz169.png'),cv2.imread(H+'kadin-yarbay169.png')) if ZOR else (cv2.imread(K+'tanitim-video/temiz-erkek.png'),cv2.imread(K+'tanitim-video/masa-erkek-albay.png'))); OLC=(0.85,1.15) if ZOR else (0.4,0.7)
fark=np.abs(al.astype(np.int16)-st.astype(np.int16)).max(2)
mask=cv2.GaussianBlur(cv2.dilate(((fark>6)*255).astype(np.uint8),np.ones((5,5),np.uint8)),(7,7),0)
sf=cv2.SIFT_create(4000); bf=cv2.BFMatcher()
def esle(a,ma,b,mb,thr):
    k1,d1=sf.detectAndCompute(a,ma); k2,d2=sf.detectAndCompute(b,mb)
    iyi=[x for x,y in bf.knnMatch(d1,d2,k=2) if x.distance<0.75*y.distance]
    A,i=cv2.estimateAffinePartial2D(np.float32([k1[x.queryIdx].pt for x in iyi]),np.float32([k2[x.trainIdx].pt for x in iyi]),method=cv2.RANSAC,ransacReprojThreshold=thr)
    return A,int(i.sum()) if i is not None else 0
sade0=lambda s:re.sub(r'[^a-zçğıöşü0-9 ]','',__import__('unicodedata').normalize('NFC',s).replace('İ','i').replace('I','ı').lower().replace('â','a').replace('î','i').replace('û','u'))
ES={'togg':'tok','on iki ada':'12 ada','montrö boğazlar':'montreboğazlar','hiper sonik':'hipersonik','typhoon':'tayfun','blok4':'blok dört','muazzaf':'muvazzaf','assubay':'astsubay','layıklık':'laiklik','zeka':'zekâ'}
SAY=dict(zip('0 1 2 3 4 5 6 7 8 9 10'.split(),'sıfır bir iki üç dört beş altı yedi sekiz dokuz on'.split()))
def sade(s):
    s=sade0(s)
    for a,b in ES.items(): s=re.sub(r'\b'+a,sade0(b),s)
    s=' '.join(SAY.get(k,k) for k in s.split())
    return s
def kontrol(o,t,q):   # klip tek başına dinlenince soru baştan sona, fazlasız duyuluyor mu? '' = iyi
    r=lambda a,b:difflib.SequenceMatcher(None,a,b).ratio(); qw=sade(q).split(); tw=sade(t).split()
    if o<0.85 or not tw: return 'oran'
    if max(r(qw[0],tw[0]),r(qw[0],''.join(tw[:2])))<0.6: return 'bas'
    if max(r(qw[-1],x) for x in tw[-2:])<0.6: return 'son'
    if len(tw)>len(qw)+1: return 'fazla'
    return ''
def isle(gir):
    PL=json.load(open(H+PLAN,encoding='utf8'))
    cap=cv2.VideoCapture(gir); fps=cap.get(5); fr=[]
    while True:
        ok,f=cap.read()
        if not ok: break
        fr.append(f)
    hh,ww=fr[0].shape[:2]
    subprocess.run([F,'-y','-v','error','-i',gir,'-ar','16000','-ac','1',H+f'_s{os.getpid()}.wav'],check=True)
    W=[w for s in M.transcribe(H+f'_s{os.getpid()}.wav',language='tr',word_timestamps=True)[0] for w in s.words]
    hepsi=sade(' '.join(w.word.strip() for w in W)); oranlar=[difflib.SequenceMatcher(None,sade(' '.join(q for _,q in x)),hepsi,autojunk=False).ratio() for x in PL]; no=max(range(len(PL)),key=lambda n:oranlar[n]); P=PL[no]; print('== plan',no,round(oranlar[no],2),os.path.basename(gir))
    if oranlar[no]<0.6: print('ILGISIZ, atlandi'); return
    o=subprocess.run([F,'-hide_banner','-i',H+f'_s{os.getpid()}.wav','-af','silencedetect=n=-35dB:d=0.45','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; se=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    sure=len(fr)/fps; B=[]; bas=0.0
    for a,b in zip(ss,se+[sure]*(len(ss)-len(se))):
        if a>bas+0.3: B.append([bas,a])
        bas=b
    if bas<sure-0.3: B.append([bas,sure])
    yazi=lambda a,b:' '.join(w.word.strip() for w in W if a-0.25<=(w.start+w.end)/2<=b+0.25)
    # parçaları sorulara sırayla dağıt: bir soru birden çok cümleyse arada duraklama olabilir
    R=[]; i=0
    for d,q in P:
        en=(0,None,i)
        for j in range(i,len(B)):
            or_=difflib.SequenceMatcher(None,sade(q),sade(yazi(B[i][0],B[j][1]))).ratio()
            if or_>en[0]: en=(or_,(B[i][0],B[j][1]),j+1)
        if en[0]<0.93:   # sessizlik bölmesi kelimeyi kesmiş olabilir: kelime zamanlarıyla ara
            sq=sade(q); nk=len(q.split()); en2=(0,None)
            for u in range(len(W)):
                for v in range(u+max(1,nk-3),min(len(W),u+nk+4)):
                    o2=difflib.SequenceMatcher(None,sq,sade(' '.join(w.word.strip() for w in W[u:v]))).ratio()
                    if o2>en2[0]: en2=(o2,(W[u].start,W[v-1].end))
            if en2[0]>en[0]: en=(en2[0],en2[1],en[2])
        R.append((d,q,en[0],en[1])); i=en[2]
    hazir=lambda k: os.path.exists(H+'cikti/'+k+'.mp3') and os.path.exists(H+'cikti/'+k+'.mp4')
    gerek=[x for x in R if not hazir(ON+x[0][1:])]
    if not gerek: print('hepsi hazir'); return
    C=None; x0=(ww-hh*4//3)//2; kk=[]
    def bakla(d,q):
        B_=json.load(open(H+BAKJ,encoding='utf8')) if os.path.exists(H+BAKJ) else {}
        B_[d]=q; json.dump(B_,open(H+BAKJ,'w',encoding='utf8'),ensure_ascii=False,indent=0)
    for d,q,oran,ar in gerek:
        if not ar or oran<0.6: print('BAK',round(oran,2),ON+d[1:],'|',q,'| -'); bakla(d,q); continue
        a=max(0,ar[0]-0.25); b=min(sure,ar[1]+0.25); son=min(sure,ar[1]+0.7); c=H+'cikti/'+ON+d[1:]
        subprocess.run([F,'-y','-v','error','-ss',f'{a:.3f}','-to',f'{b:.3f}','-i',gir,'-vn','-af','loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1','-b:a','96k',c+'.mp3'],check=True)
        t2=' '.join(s.text for s in M.transcribe(c+'.mp3',language='tr')[0]).strip(); o2=difflib.SequenceMatcher(None,sade(q),sade(t2)).ratio()
        neden=kontrol(o2,t2,q)
        print('TAMAM' if not neden else 'BAK '+neden,round(o2,2),ON+d[1:],'|',q,'|',t2)
        if neden: os.remove(c+'.mp3'); bakla(d,q); continue
        if C is None:
            g0=cv2.cvtColor(fr[0],cv2.COLOR_BGR2GRAY); m0=np.zeros_like(g0); m0[int(hh*.45):]=255
            gs=cv2.cvtColor(st,cv2.COLOR_BGR2GRAY); ms=np.zeros_like(gs); ms[int(gs.shape[0]*.55):]=255
            A0,say=esle(gs,ms,g0,m0,4); olc=float(np.hypot(A0[0,0],A0[0,1])); print('rutbe eslesme',say,'olcek',round(olc,3))
            if not OLC[0]<olc<OLC[1]:
                print('RUTBE OLCEGI BOZUK, atlandi'); os.remove(c+'.mp3'); return
            A0=np.vstack([A0,[0,0,1]]); onc=np.eye(3); C=[]
            for n,f in enumerate(fr):
                B2,_=esle(g0,m0,cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),m0,2) if n else (np.eye(3)[:2],0)
                X=np.vstack([B2,[0,0,1]]) if B2 is not None else onc; onc=0.6*X+0.4*onc if n else X
                T=(onc@A0)[:2]; ov=cv2.warpAffine(al,T,(ww,hh),flags=cv2.INTER_AREA); mk=cv2.warpAffine(mask,T,(ww,hh)).astype(np.float32)[...,None]/255
                C.append((f*(1-mk)+ov*mk).astype(np.uint8))
        p=subprocess.Popen([F,'-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{hh*4//3}x{hh}','-r',str(fps),'-i','-','-an','-vf','scale=640:480','-c:v','libx264','-profile:v','main','-preset','slow','-crf','25','-pix_fmt','yuv420p','-g','48','-movflags','+faststart',c+'.mp4'],stdin=subprocess.PIPE)
        for f in C[round(a*fps):round(son*fps)]: p.stdin.write(f[:,x0:x0+hh*4//3].tobytes())
        p.stdin.close(); p.wait(); kk.append(C[round((a+b)/2*fps)][:,x0:x0+hh*4//3])
        if os.path.exists(H+BAKJ):
            B_=json.load(open(H+BAKJ,encoding='utf8')); B_.pop(d,None); json.dump(B_,open(H+BAKJ,'w',encoding='utf8'),ensure_ascii=False,indent=0)
    if kk: cv2.imwrite(H+f'_{ON}bak{no}.jpg',cv2.hconcat([cv2.resize(k,(480,360)) for k in kk]))
if __name__=='__main__':
    L=H+ISL; yukle=lambda: json.load(open(L)) if os.path.exists(L) else []
    A=sys.argv[1:]
    if os.environ.get('KARIS'): __import__('random').shuffle(A)
    for g in A:
        ad=os.path.basename(g); im=H+'isleniyor/'+ad+'.txt'
        if ad in yukle() or os.path.exists(im): continue
        os.makedirs(H+'isleniyor',exist_ok=True); open(im,'w').close()
        try: isle(g)
        except Exception as e: print('HATA',ad,repr(e))
        finally:
            D=yukle(); D.append(ad); json.dump(D,open(L,'w')); os.remove(im)
