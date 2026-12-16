import os,requests; os.chdir(os.path.dirname(os.path.abspath(__file__))); from el import K
for ad,u,v,m in [('s0a67f52a',2,'ZsYcqahfiS2dy4J6XYC5','"Ağaç yaşken eğilir" ne anlatır?'),('s1e5e50b4',1,'KbaseEXyT9EE0CQLEfbB','Safahat, kimin eseridir?')]:
    r=requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{v}?output_format=mp3_44100_64",headers={"xi-api-key":K},json={"text":m,"model_id":"eleven_flash_v2_5","language_code":"tr","voice_settings":{"stability":0.6,"similarity_boost":0.75,"use_speaker_boost":True,"speed":0.85}})
    print(ad,r.status_code,r.headers.get('character-cost')); r.raise_for_status(); open(f'ham/{ad}_{u}.mp3','wb').write(r.content)
