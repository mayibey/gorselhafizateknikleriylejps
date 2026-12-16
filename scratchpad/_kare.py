import subprocess,sys,time,glob,os
from PIL import Image
A='D:/ARACLAR/android-sdk/platform-tools/adb.exe'; K=[]
def sh(*a): return subprocess.run([A,*a],capture_output=True).stdout
for s in sys.argv[2:]:
    t,_,v=s.partition('=')
    if t=='git': sh('shell',f"am start -W -a android.intent.action.VIEW -d 'mevzu://{v}' app.mevzujsps.android")
    elif t=='bas': sh('shell','input','tap',*v.split(','))
    elif t=='bekle': time.sleep(float(v))
    elif t=='cek':
        for f in glob.glob('scratchpad/_emh/*'): os.remove(f)
        sh('emu','screenrecord','screenshot',r'D:\Mevzu\JSPS\uygulama\scratchpad\_emh'); time.sleep(.8)
        k=Image.open(glob.glob('scratchpad/_emh/*.png')[0]).convert('RGB'); K.append(k.resize((k.width*900//k.height,900)))
t=Image.new('RGB',(sum(k.width+8 for k in K),900)); x=0
for k in K: t.paste(k,(x,0)); x+=k.width+8
t.save(sys.argv[1])
