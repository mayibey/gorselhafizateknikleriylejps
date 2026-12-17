"""TÜM ÖRNEK CEVAPLAR (17 Ara, başkan: "hepsine koyalım"). Kaynak tum_ornek.json (okunus alanı). Eski açıklama: ZOR KOMİSYON (17 Ara): bütün sorular kadın üyenin sesiyle (Mia, eleven_v3; Türkçeyi en doğru okuyan kadın ses, whisper ile seçildi) + baskı cümleleri.
Her ses whisper ile dinlenir; tutmazsa en çok 3 deneme, en iyisi kalır. Var olan geçerli dosya yeniden üretilmez."""
import os,json,re,subprocess,hashlib,sys,difflib,requests; import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); from el import K
from faster_whisper import WhisperModel
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'; V='LCHGt3rsPMP50Vs28amI'; TAVAN=16000
DUZ=[(' (COP31)',''),('30 Ağustos','Otuz Ağustos'),('15 Temmuz 2016’da','On beş Temmuz iki bin on altıda')]
L=json.load(open('tum_ornek.json',encoding='utf8')); OK={x['ornek']:x['okunus'] for x in L}; l=list(dict.fromkeys(x['ornek'] for x in L)); os.makedirs('hamc',exist_ok=True); os.makedirs('sonc',exist_ok=True)
D='durumc.json'; S=json.load(open(D,encoding='utf8')) if os.path.exists(D) else {}; top=sum(x['kredi'] for x in S.values())
w=WhisperModel('small',device='cpu',compute_type='int8'); d=lambda s:re.sub(r'[^a-zçğıöşü ]','',s.replace('I','ı').replace('İ','i').lower())
def dinle(f):
    s,i=w.transcribe(f,language='tr'); return ' '.join(x.text.strip() for x in s),i.duration
C={}
for q in l:
    m=OK[q]
    assert not re.search(r'\d|[()]',m),m
    ad='c'+hashlib.sha1(q.encode()).hexdigest()[:8]; h=f'hamc/{ad}.mp3'; x=S.get(ad,dict(kredi=0,deneme=0,oran=0,soru=q))
    while x['oran']<.9 and x['deneme']<3:
        if top>TAVAN: sys.exit(f'tavan aşıldı {top}')
        r=requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",headers={"xi-api-key":K},timeout=180,json={"text":m,"model_id":"eleven_v3","language_code":"tr","voice_settings":{"stability":0.6,"similarity_boost":0.8}})
        if not r.ok: sys.exit(f'HATA {r.status_code} {r.text[:200]}')
        k=int(r.headers.get('character-cost',0)); top+=k; x['kredi']+=k; x['deneme']+=1; g=f'hamc/{ad}.yeni.mp3'; open(g,'wb').write(r.content)
        y,sn=dinle(g); o=difflib.SequenceMatcher(None,d(m),d(y)).ratio()
        if not len(m)*.035<sn<len(m)*.13+1.5: o=min(o,.5)
        if o>x['oran']: x.update(oran=round(o,3),duyulan=y,sn=round(sn,2)); os.replace(g,h)
        else: os.remove(g)
        S[ad]=x; json.dump(S,open(D,'w',encoding='utf8'),ensure_ascii=False,indent=1)
    s=f'sonc/{ad}.mp3'
    subprocess.run([FF,'-y','-loglevel','error','-i',h,'-af','silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2:LRA=9','-ar','44100','-ac','1','-b:a','80k','-map_metadata','-1',s],check=True)
    C[q]=ad
json.dump({x['id']:C[x['ornek']] for x in L},open('tum_harita.json','w'),indent=1)
print('kredi',top,'dosya',len(C),'KB',sum(os.path.getsize(f'sonc/{a}.mp3') for a in C.values())//1024)
for x in S.values():
    if x['oran']<.92 or x['deneme']>1: print(x['oran'],x['deneme'],x['sn'],x['soru'],'|',x['duyulan'])
