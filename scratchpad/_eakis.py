# _eakis.py onek "adim;adim;..." : git:yol | tik:metin | xy:x,y | yaz:metin | bekle:sn | cek:ad | geri | asagi | metin
import subprocess,sys,time,glob,os,re,html
from PIL import Image
A='D:/ARACLAR/android-sdk/platform-tools/adb.exe'; on=sys.argv[1]; K=[]
def sh(*a): return subprocess.run([A,*a],capture_output=True).stdout.decode('utf8','ignore')
def agac():
  for _ in range(3):
    sh('shell','rm -f /sdcard/u.xml; uiautomator dump /sdcard/u.xml'); x=sh('shell','cat /sdcard/u.xml')
    if '<node' in x: break
  return [(html.unescape(t),html.unescape(d),list(map(int,b))) for t,d,*b in re.findall(r'<node[^>]*? text="([^"]*)"[^>]*? content-desc="([^"]*)"[^>]*? bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',x)]
for s in sys.argv[2].split(';'):
  t,_,v=s.strip().partition(':')
  if t=='git': sh('shell',f"am start -W -a android.intent.action.VIEW -d 'mevzu://{v}' app.mevzujsps.android"); time.sleep(3.5)
  elif t=='tik':
    M=[n for n in agac() if n[0]==v or n[1]==v] or [n for n in agac() if v in n[0] or v in n[1]]
    if not M: print('BULUNAMADI',v); continue
    b=M[-1][2]; sh('shell','input','tap',str((b[0]+b[2])//2),str((b[1]+b[3])//2)); time.sleep(1.8)
  elif t=='xy': sh('shell','input','tap',*v.split(',')); time.sleep(1.8)
  elif t=='yaz': sh('shell','input','text',v); time.sleep(1)
  elif t=='bekle': time.sleep(float(v))
  elif t=='geri': sh('shell','input','keyevent','4'); time.sleep(1.5)
  elif t=='asagi': sh('shell','input','swipe','540','1700','540','600','200'); time.sleep(1.2)
  elif t=='metin': print([ (a or b) for a,b,_ in agac() if a or b][:60])
  elif t=='cek':
    for f in glob.glob('scratchpad/_emh/*'): os.remove(f)
    sh('emu','screenrecord','screenshot',r'D:\Mevzu\JSPS\uygulama\scratchpad\_emh'); time.sleep(.8)
    Image.open(glob.glob('scratchpad/_emh/*.png')[0]).convert('RGB').save(f'scratchpad/_emk/{on}{v}.png'); K.append(on+v)
print(' '.join(K)); subprocess.run([sys.executable,'scratchpad/_yan.py',f'scratchpad/_{on}.jpg',*K])
