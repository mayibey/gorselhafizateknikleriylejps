# ElevenLabs TTS (JSPS Fabrika ayarlari). Kullanim: tts.py <metin_dosyasi> <cikti.mp3>
import sys, requests
ENV=r"D:\Mevzu\JSPS\icerik-fabrikasi\JSPS Fabrika\.env"
KEY=[l.split('=',1)[1].strip() for l in open(ENV,encoding='utf-8') if l.strip().startswith('ELEVENLABS_API_KEY')][0]
def uret(metin,cikti):
    r=requests.post("https://api.elevenlabs.io/v1/text-to-speech/jNEAGPibhhLMspJ6h1ow?output_format=mp3_44100_128",
      headers={"xi-api-key":KEY,"Content-Type":"application/json"},timeout=180,
      json={"text":metin,"model_id":"eleven_flash_v2_5","language_code":"tr",
            "voice_settings":{"stability":0.5,"similarity_boost":0.75,"use_speaker_boost":True}})
    if r.status_code!=200: raise SystemExit(f"HATA {r.status_code} {r.text[:200]}")
    open(cikti,'wb').write(r.content); return len(r.content)
if __name__=='__main__':
    print(uret(open(sys.argv[1],encoding='utf-8').read(),sys.argv[2]))
