import requests
K=[l.split('=',1)[1].strip() for l in open(r"D:\Mevzu\JSPS\icerik-fabrikasi\JSPS Fabrika\.env",encoding='utf-8-sig') if l.strip().startswith('ELEVENLABS_API_KEY')][0]
def uret(ses,metin,yol):
    r=requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{ses}?output_format=mp3_44100_64",headers={"xi-api-key":K},timeout=120,
      json={"text":metin,"model_id":"eleven_flash_v2_5","language_code":"tr","voice_settings":{"stability":0.55,"similarity_boost":0.75,"use_speaker_boost":True}})
    if r.status_code!=200: return None,r.text[:250]
    open(yol,'wb').write(r.content); return int(r.headers.get('character-cost',-1)),len(r.content)
