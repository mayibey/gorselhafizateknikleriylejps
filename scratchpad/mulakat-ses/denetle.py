import json,re,difflib,os
from faster_whisper import WhisperModel
os.chdir(os.path.dirname(os.path.abspath(__file__)))
t=open('../../src/assets/mulakat-sesleri.ts',encoding='utf8').read(); R=re.findall(r'^  ("(?:[^"\\]|\\.)*"): \["(\w+)", (\d), "(\d+)"\]',t,re.M); print(len(R))
w=WhisperModel('small',device='cpu',compute_type='int8'); d=lambda s:re.sub(r'[^a-zçğıöşü0-9 ]','',s.replace('I','ı').replace('İ','i').lower().replace('’','').replace("'",''))
K=0
for q,ad,u,z in R:
    q=json.loads(q); s,i=w.transcribe(f'son/{ad}.mp3',language='tr'); m=' '.join(x.text.strip() for x in s); o=difflib.SequenceMatcher(None,d(q),d(m)).ratio()
    if o<.9 or i.duration<len(q)*.04 or i.duration>len(q)*.12+1: K+=1; print(round(o,2),round(i.duration,1),'ses',u,ad,'|',q,'|',m,flush=True)
print('şüpheli',K)
