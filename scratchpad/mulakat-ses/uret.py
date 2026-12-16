"""Mülakat sorularını üç üyeye dağıtıp seslendirir (başkan onayı 16 Ara), sesi eşitler, ağız zarfını çıkarır, src/assets/mulakat-sesleri.ts yazar.
Var olan ham dosyayı yeniden ÜRETMEZ (para). """
import os,json,re,subprocess,hashlib,sys; import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); from el import uret
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'
SES=['LCHGt3rsPMP50Vs28amI','KbaseEXyT9EE0CQLEfbB','ZsYcqahfiS2dy4J6XYC5']
DUZ=[(' (COP31)',''),('30 Ağustos','Otuz Ağustos'),('15 Temmuz 2016’da',"On beş Temmuz iki bin on altıda"),("15 Temmuz 2016'da","On beş Temmuz iki bin on altıda")]
l=json.load(open('sorular.json',encoding='utf8')); os.makedirs('ham',exist_ok=True); os.makedirs('son',exist_ok=True)
top=har=0; C={}
for i,q in enumerate(l):
    m=q
    for a,b in DUZ: m=m.replace(a,b)
    assert not re.search(r'\d|[()]',m),m
    ad='s'+hashlib.sha1(q.encode()).hexdigest()[:8]; u=i%3; h=f'ham/{ad}_{u}.mp3'
    if not os.path.exists(h):
        k,b=uret(SES[u],m,h)
        if k is None: sys.exit(f'HATA {q} {b}')
        top+=k; har+=len(m)
        if top>2500: sys.exit('kredi beklenenden çok, durdum')
    s=f'son/{ad}.mp3'
    subprocess.run([FF,'-y','-loglevel','error','-i',h,'-af','silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2:LRA=9','-ar','44100','-ac','1','-b:a','56k','-map_metadata','-1',s],check=True)
    d=np.frombuffer(subprocess.run([FF,'-loglevel','error','-i',s,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
    n=1280 # 80 ms
    r=np.array([np.sqrt((d[j:j+n]**2).mean()) for j in range(0,len(d),n)]); r=r/np.percentile(r,92); r=np.clip((r-.12)/.88,0,1)
    C[q]=[ad,u,''.join(str(int(round(x*9))) for x in r).rstrip('0')+'0']
print('kredi',top,'harf',har,'dosya',len(C),'boyut KB',sum(os.path.getsize('son/'+v[0]+'.mp3') for v in C.values())//1024)
with open('../../src/assets/mulakat-sesleri.ts','w',encoding='utf8',newline='\n') as f:
    f.write("// OTOMATİK ÜRETİLDİ: scratchpad/mulakat-ses/uret.py. Elle düzenleme. Soru -> [dosya, üye, ağız zarfı (80 ms'de bir 0-9)].\n// Dosyalar kovada: mulakat/<dosya>.mp3 (premium klasör).\nexport const MULAKAT_SESLERI: Record<string, [dosya: string, uye: 0 | 1 | 2, zarf: string]> = {\n")
    for q,v in C.items(): f.write('  '+json.dumps(q,ensure_ascii=False)+': '+json.dumps(v)+',\n')
    f.write('};\n')
