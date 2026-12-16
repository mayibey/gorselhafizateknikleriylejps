# _egez.py onek ad1,ad2|hepsi : emülatörde rotaları açar, üst + (kaydıysa) alt kareyi çeker
import subprocess,sys,json,time,glob,os
from PIL import Image,ImageChops
A='D:/ARACLAR/android-sdk/platform-tools/adb.exe'; on=sys.argv[1]; sec=sys.argv[2]
def sh(*a): return subprocess.run([A,*a],capture_output=True).stdout.decode('utf8','ignore')
def cek():
  for f in glob.glob('scratchpad/_emh/*'): os.remove(f)
  sh('emu','screenrecord','screenshot',r'D:\Mevzu\JSPS\uygulama\scratchpad\_emh'); time.sleep(.7); return Image.open(glob.glob('scratchpad/_emh/*.png')[0]).convert('RGB').copy()
L=[x[:2] for x in json.load(open('scratchpad/_tarama.json',encoding='utf8'))]; W,H=map(int,sh('shell','wm','size').split()[-1].split('x')); K=[]
for ad,yol in L:
  if sec!='hepsi' and ad not in sec.split(','): continue
  if 'gecici' in yol: continue
  u='mevzu://'+(yol or '/'); sh('shell',"am start -W -a android.intent.action.VIEW -d '%s' app.mevzujsps.android"%u); time.sleep(4)
  a=cek(); a.save(f'scratchpad/_emk/{on}{ad}.png'); K.append(f'{on}{ad}')
  for _ in range(3): sh('shell','input','swipe',str(W//2),str(int(H*.75)),str(W//2),str(int(H*.2)),'150')
  time.sleep(1); b=cek(); bb=ImageChops.difference(a.crop((0,int(H*.05),W,H)),b.crop((0,int(H*.05),W,H))).convert('L').point(lambda v:255 if v>25 else 0).getbbox()
  if bb and (bb[3]-bb[1])>H*.1: b.save(f'scratchpad/_emk/{on}{ad}-alt.png'); K.append(f'{on}{ad}-alt')
  print(ad,yol,'kaydı' if K[-1].endswith('alt') else '-',flush=True)
open(f'scratchpad/_emk/{on}liste.txt','w').write(' '.join(K))
