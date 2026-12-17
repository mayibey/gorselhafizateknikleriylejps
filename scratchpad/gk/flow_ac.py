"""Flow'dan gelen grupları ham/ klasörüne adıyla, 1024x1536 açar; okuma yaprağı yapar (ikişerli). python flow_ac.py 1 2 ..."""
import json,re,base64,io,sys
from PIL import Image
SIRA={'1':'612345','2':'612534','3':'615234','4':'612345','5':'612534','6':'612534','7':'612354','8':'612345','9':'615234','10':'623451','11':'651234','12':'612345','13':'4312'}  # sayfadaki sıra -> istekteki sıra (başlıktan okundu)
for n in sys.argv[1:]:
    t=open(f'flow/r{n}.json',encoding='utf8').read(); J=json.loads(t[t.index('['):]); A=re.findall(r'\(adı: (\S+?)\)',open(f'flow/g{n}.txt',encoding='utf8').read())
    A=[A[int(c)-1] for c in SIRA[n]] if n in SIRA else A
    if len(J)!=len(A): print(n,'SAYI FARKI',len(J),len(A))
    K=[]
    for a,u in zip(A,J):
        i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'); i=i.resize((1024,1536),Image.LANCZOS); i.save(f'ham/{a}.webp',quality=95); K.append(i)
    for s in range(0,len(K),3):
        y=Image.new('RGB',(3*680,1020)); [y.paste(k.resize((672,1008),Image.LANCZOS),(j*680,0)) for j,k in enumerate(K[s:s+3])]; y.save(f'flow/y{n}_{s//3+1}.jpg',quality=90)
    print(n,A)
