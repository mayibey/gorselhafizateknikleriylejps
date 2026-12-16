"""Kontrolü geçen resimleri küçültüp kovaya yükler, uygulamaya bağlar. python yerlestir.py any3-5 any3-6 ..."""
import sys,subprocess,os
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__))); K=[]
for a in sys.argv[1:]:
    k,n=a.rsplit('-',1); i=Image.open(f'ham/{a}.webp').convert('RGB'); assert i.size==(1024,1536),(a,i.size)
    i.save(f'webp/{k}_{n}.webp',quality=86,method=6); K.append(k)
os.chdir('../..')
for k in dict.fromkeys(K): print(subprocess.run(['node','scratchpad/gk/yukle.mjs',k],capture_output=True,text=True,encoding='utf8').stdout.strip()[-200:])
print(subprocess.run([sys.executable,'-X','utf8','scratchpad/gk/uret.py'],capture_output=True,text=True,encoding='utf8').stdout.strip()[-300:])
