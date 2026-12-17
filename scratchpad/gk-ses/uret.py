# Genel kültür kart seslerini üretir (Flash v2.5, kanun kartlarıyla aynı ses). Var olanı atlar.
import json,sys,os,requests,time
sys.stdout.reconfigure(encoding='utf-8')
ENV=r"D:\Mevzu\JSPS\icerik-fabrikasi\JSPS Fabrika\.env"
KEY=[l.split('=',1)[1].strip() for l in open(ENV,encoding='utf-8') if l.strip().startswith('ELEVENLABS_API_KEY')][0]
r=json.load(open('scratchpad/gk-ses/okunus.json',encoding='utf-8'))
sec=sys.argv[1:] or list(r)
os.makedirs('scratchpad/gk-ses/mp3',exist_ok=True)
top=0
for k in sec:
    yol=f'scratchpad/gk-ses/mp3/{k}.mp3'
    if os.path.exists(yol) and os.path.getsize(yol)>20000: continue
    for d in range(3):
        try:
            x=requests.post("https://api.elevenlabs.io/v1/text-to-speech/jNEAGPibhhLMspJ6h1ow?output_format=mp3_44100_128",headers={"xi-api-key":KEY,"Content-Type":"application/json"},timeout=180,
              json={"text":r[k],"model_id":"eleven_flash_v2_5","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.75,"use_speaker_boost":True}})
            if x.ok: break
            print(k,'hata',x.status_code,x.text[:200]); time.sleep(5)
        except Exception as e: print(k,'hata',e); time.sleep(5)
    else: sys.exit('DURDU '+k)
    open(yol+'.part','wb').write(x.content); os.replace(yol+'.part',yol)
    c=x.headers.get('character-cost') or x.headers.get('x-character-count'); top+=int(c or 0)
    print(k,len(r[k]),'kredi',c,len(x.content),flush=True)
print('BITTI toplam kredi',top)
