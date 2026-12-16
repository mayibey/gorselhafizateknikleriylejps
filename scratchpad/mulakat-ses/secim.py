import os,requests; os.chdir(os.path.dirname(os.path.abspath(__file__))); from el import K
A=[('1-mehmet','LCHGt3rsPMP50Vs28amI'),('2-ahmet','ZsYcqahfiS2dy4J6XYC5'),('3-murat','krLzmW3By9JzaVy294Ux'),('4-polat','lV90UmdRoVFQHzkxUPeu'),('5-adam','RXCCWbOxP7Hisa63Xsv5'),('6-belma','KbaseEXyT9EE0CQLEfbB'),('7-mia','PdYVUd1CAGSXsTvZZTNn')]
m='Neden muvazzaf subay olmak istiyorsun?'
top=0
for a,i in A:
  for md in ('eleven_v3','eleven_multilingual_v2'):
    b={"text":m,"model_id":md,"voice_settings":{"stability":0.5,"similarity_boost":0.8}}
    if md=='eleven_v3': b["language_code"]="tr"
    r=requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{i}?output_format=mp3_44100_128",headers={"xi-api-key":K},json=b,timeout=120)
    k=r.headers.get('character-cost'); print(a,md,r.status_code,k,'' if r.ok else r.text[:160],flush=True)
    if r.ok: top+=int(k or 0); open(f'secim/{a}-{"v3" if "v3" in md else "m2"}.mp3','wb').write(r.content)
print('kredi',top)
