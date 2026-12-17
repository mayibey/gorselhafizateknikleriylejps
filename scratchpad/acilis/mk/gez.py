"""Emülatörde (giriş yapılmış hesapla) rotaları açar; üst ve kaydırılmış alt kareyi çeker. python gez.py klasor [ad1,ad2|hepsi]"""
import subprocess,sys,json,time,os
from PIL import Image,ImageChops
A='D:/ARACLAR/android-sdk/platform-tools/adb.exe'; out=sys.argv[1]; sec=sys.argv[2] if len(sys.argv)>2 else 'hepsi'; os.makedirs(out,exist_ok=True)
ATLA={'09-tur','M7-onboarding','23-yonetim','07c-sifre-yenile','06-giris','07a-sifremi-unuttum','07b-telefon'}
def sh(*a): return subprocess.run([A,*a],capture_output=True).stdout.decode('utf8','ignore')
def cek():
  sh('shell','screencap','-p','/sdcard/k.png'); sh('pull','/sdcard/k.png',out+'/_k.png'); i=Image.open(out+'/_k.png').convert('RGB'); return i.resize((405,900))
for ad,yol in [x[:2] for x in json.load(open('scratchpad/_tarama.json',encoding='utf8'))]:
  if ad in ATLA or (sec!='hepsi' and ad not in sec.split(',')): continue
  sh('shell',"am start -W -a android.intent.action.VIEW -d '%s' app.mevzujsps.android"%('mevzu://'+yol)); time.sleep(5)
  a=cek(); sh('shell','input','swipe','540','1900','540','500','300'); sh('shell','input','swipe','540','1900','540','500','300'); time.sleep(1.5); b=cek()
  bb=ImageChops.difference(a.crop((0,60,405,860)),b.crop((0,60,405,860))).convert('L').point(lambda v:255 if v>25 else 0).getbbox()
  K=[a]+([b] if bb and bb[3]-bb[1]>80 else []); t=Image.new('RGB',(415*len(K),900),'#888')
  for j,k in enumerate(K): t.paste(k,(j*415,0))
  t.save(f'{out}/{ad}.png'); print(ad,len(K),flush=True)
  sh('shell','input','keyevent','KEYCODE_BACK'); time.sleep(.5)
