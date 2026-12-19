# 19 Ara: Flow'dan çıkmayan 3 geçen yıl sorusu için Ahmet sesi (eleven_v3), uret3 ile aynı ayar.
import os,json,re,subprocess,hashlib,sys,difflib,requests
os.chdir(os.path.dirname(os.path.abspath(__file__))); from el import K
from faster_whisper import WhisperModel
FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe'; V='ZsYcqahfiS2dy4J6XYC5'
L=['Mustafa Kemal Birinci Dünya Savaşı’nda Muş ve Bitlis’te ne yaptı?','Atatürk nerede doğdu, annesi ve babası kimdir?','Gazze’de yaşananlar dünyada nasıl tanımlanıyor?']
w=WhisperModel('small',device='cpu',compute_type='int8'); d=lambda s:re.sub(r'[^a-zçğıöşü ]','',s.replace('I','ı').replace('İ','i').lower())
top=0
for q in L:
    ad='a'+hashlib.sha1(q.encode()).hexdigest()[:8]; h=f'ham3/{ad}.mp3'; en=0
    for den in range(3):
        r=requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",headers={"xi-api-key":K},timeout=180,json={"text":q,"model_id":"eleven_v3","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
        if not r.ok: sys.exit(f'HATA {r.status_code} {r.text[:200]}')
        top+=int(r.headers.get('character-cost',0)); g=h+'.yeni.mp3'; open(g,'wb').write(r.content)
        s,_=w.transcribe(g,language='tr',initial_prompt='Gazze, Muş, Bitlis'); y=' '.join(x.text.strip() for x in s); o=difflib.SequenceMatcher(None,d(q),d(y)).ratio()
        print(round(o,3),q,'|',y)
        if o>en: en=o; os.replace(g,h)
        else: os.remove(g)
        if en>=.95: break
    subprocess.run([FF,'-y','-loglevel','error','-i',h,'-af','silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2:LRA=9','-ar','44100','-ac','1','-b:a','80k','-map_metadata','-1',f'son3/{ad}.mp3'],check=True)
print('kredi',top)
