import sys
k=open('scratchpad/_uye_dene.py',encoding='utf8').read(); bas=k[k.index('from PIL'):k.index('with sync_playwright')]
bas='import re,glob,sys,io,threading,http.server,functools,os\nn=0;D="../_onizleme/dist"\n'+bas.split("D='../_onizleme/dist'; n=0")[0]+bas[bas.index('class S('):]; exec(bas)
# premium açık taklidi: kilitli=!premium
def ac():
  n=0
  for f in glob.glob(D+'/_expo/static/js/web/*.js'):
    t=open(f,encoding='utf8').read(); i=t.find('Mülakat Hazırlık'); 
    if 'mulakat?zarf=1' not in t: continue
    t2,c=re.subn(r'\{premium:(\w+),yukleniyor:(\w+)\}=\(0,\w+\.useUyelik\)\(\)',r'{premium:\1,yukleniyor:\2}={premium:window.__pr,yukleniyor:!1}',t); n+=c; open(f,'w',encoding='utf8',newline='').write(t2)
  print('yama',n)
ac()
def tur(pr,w,hh,ad,adim):
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args=['--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    c=b.new_context(viewport={'width':w,'height':hh},device_scale_factor=2,permissions=['microphone'])
    c.add_init_script("window.__pr=%s;localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','sb');localStorage.setItem('jsps.mulakat.secim',JSON.stringify({gecis:'muv-sb',brans:'jandarma'}));"%('true' if pr else 'false')+SES.replace('SURE','800'))
    g=c.new_page(); g.set_default_timeout(6000); g.on('pageerror',lambda e:print('HATA',str(e)[:300])); K=[]
    def cek(): K.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    def git(y,b=2500): g.goto('http://localhost:8141'+y); g.wait_for_timeout(b)
    def kay(n): g.mouse.move(w/2,hh/2); g.mouse.wheel(0,n); g.wait_for_timeout(400)
    adim(g,cek,git,kay)
    H=800 if w<500 else 402
    K=[x.resize((round(x.width*H/x.height),H)) for x in K]; t=Image.new('RGB',(sum(x.width+8 for x in K),H),'#888'); X=0
    for x in K: t.paste(x,(X,0)); X+=x.width+8
    t.save(f'scratchpad/_m3-{ad}.png'); b.close()
def kilitli(g,cek,git,kay):
  git('/mulakat'); cek(); kay(600); cek(); git('/mulakat?konu=kisi'); cek(); git('/mulakat?hepsi=1'); cek(); git('/mulakat?kart=z-kisi-1'); cek()
def acik(g,cek,git,kay):
  git('/mulakat'); cek(); kay(600); cek(); git('/mulakat?kart=z-kisi-1'); cek(); kay(500); cek()
  g.get_by_label('Sesini kaydet').last.click(); g.wait_for_timeout(5000); g.get_by_label('Kaydı bitir').last.click(); g.wait_for_timeout(1200); kay(-2000); cek()
  g.get_by_placeholder('Cevabın burada görünecek').last.fill('Asker olmayı şey küçükken istedim, yani ailemde kimse asker değildi ama galiba insanlara yardım etmeyi sevdiğim için seçtim işte'); g.wait_for_timeout(500); kay(350); cek(); kay(500); cek()
def prova(g,cek,git,kay):
  git('/mulakat?prova=1'); cek(); g.get_by_text('Başla',exact=True).last.click(); g.wait_for_timeout(1200)
  for i in range(5):
    g.get_by_text('Hazırım, anlatıyorum').last.click(); g.wait_for_timeout(700)
    if i!=2: g.get_by_placeholder('Cevabın burada görünecek').last.fill('Devletin görevi milletin birliğini korumaktır, çünkü bu görevi yaparken insanlara yardım ettim ve bundan çok şey öğrendim, örneğin geçen yıl bir kazada ilk müdahaleyi yaptım')
    g.wait_for_timeout(300); g.get_by_text('Cevabımı değerlendir' if i!=2 else 'Anlattım, örneğe bak').last.click(); g.wait_for_timeout(700)
    if i==0: cek()
    g.get_by_text('Sonraki soru' if i<4 else 'Sonucu gör').last.click(); g.wait_for_timeout(900)
  cek(); kay(700); cek()
{'k':lambda:tur(0,402,874,'kilitli',kilitli),'a':lambda:tur(1,402,874,'acik',acik),'p':lambda:tur(1,402,874,'prova',prova),'d':lambda:tur(1,320,568,'dar',acik)}
def izin(g,cek,git,kay):
  git('/mulakat?kart=z-kisi-1'); kay(300); g.get_by_label('Sesini kaydet').last.click(); g.wait_for_timeout(800); cek()
  g.get_by_text('Hayır, telefonum değerlendirsin').last.click(); g.wait_for_timeout(3500); cek()
  g.get_by_label('Kaydı bitir').last.click(); g.wait_for_timeout(1500); cek()
  g.get_by_text('Yapay zekâ dinlesin, daha').last.click(); g.wait_for_timeout(600); g.get_by_text('İzin veriyorum').last.click(); g.wait_for_timeout(900); cek()
  print('kayit',g.evaluate("localStorage.getItem('mulakat-dinletme-izni')"))
  git('/mulakat?kart=z-kisi-1'); kay(300); g.get_by_label('Sesini kaydet').last.click(); g.wait_for_timeout(2500); cek()
tur(1,402,874,'izin',izin); tur(1,320,568,'izindar',izin); tur(1,874,402,'izinyan',izin)
