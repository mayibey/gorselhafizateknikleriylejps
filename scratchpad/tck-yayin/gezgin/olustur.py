import json, re, base64, io, os
from PIL import Image
K='D:/Mevzu/JSPS/uygulama/'
S='C:/Users/ADMINI~1/AppData/Local/Temp/claude/e3aa17838e3b08ce/4efed380-f960-4c51-b59b-694c59c569cf/scratchpad/'
seed=open(K+'src/db/seed.ts',encoding='utf-8').read()
blok=seed[seed.index('const TCK_BASLIK'):]; blok=blok[:blok.index('};')]
BAS=dict(re.findall(r"'(\d+)':\s*'([^']*)'",blok))
app=json.load(open(S+'app_tck.json',encoding='utf-8'))
yeni=json.load(open(K+'scratchpad/tck-yayin/ses/yeni-metinler.json',encoding='utf-8'))
ham=[]
for fn in os.listdir(K+'assets/kartlar/tck'):
  key=fn.rsplit('.',1)[0]; g=key[4:]
  if g.startswith('ayirt_m'): n=[int(x) for x in g[7:].split('_')]; ham.append((n[0],2,key,f"m.{'–'.join(map(str,n))} ayırt"))
  elif g.startswith('ozet_m'): n=[int(x) for x in g[6:].split('_')]; ham.append((n[0],1,key,f"m.{'–'.join(map(str,n))} özet"))
  else:
    m=re.match(r'm(\d+)_?(.*)',g); no=int(m.group(1)); ham.append((no,0,key,f"m.{no} · {BAS.get(str(no),'Madde '+str(no))}"))
ham.sort(key=lambda h:(h[0],h[1],h[2]))
def kucult(p):
  im=Image.open(p).convert('RGB'); w,h=im.size; im=im.resize((600,int(h*600/w)),Image.LANCZOS)
  b=io.BytesIO(); im.save(b,'WEBP',quality=50); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
veri=[]
for no,r,key,ad in ham:
  yp=K+f'scratchpad/tck-yayin/webp/{key}.webp'
  veri.append({'ad':ad,'eskiG':kucult(K+f'assets/kartlar/tck/{key}.webp'),'yeniG':kucult(yp) if os.path.exists(yp) else None,
    'eskiM':app.get(key) or '', 'yeniM':yeni.get(key)})
s=open('sablon.html',encoding='utf-8').read().replace('%VERI%',json.dumps(veri,ensure_ascii=False))
open('tck-kartlar.html','w',encoding='utf-8').write(s)
print(len(veri), len(s)//1024,'KB', sum(1 for v in veri if not v['yeniG']), sum(1 for v in veri if not v['eskiM']))
print([v['ad'] for v in veri][:12])
