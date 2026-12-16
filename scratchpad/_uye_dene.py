"""Önizlemede premium kilidini açar, konuşan üye ekranlarını çeker."""
import re,glob,sys,io,threading,http.server,functools,os
from PIL import Image
from playwright.sync_api import sync_playwright
D='../_onizleme/dist'; n=0
for f in glob.glob(D+'/_expo/static/js/web/*.js'):
    t=open(f,encoding='utf8').read()
    t2,k=re.subn(r'=!(\w+)&&!!\((\w+)\.prova\|\|',r'=!1&&!!(\2.prova||',t); n+=k
    if k: open(f,'w',encoding='utf8',newline='').write(t2)
print('kilit',n)
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p)
    if os.path.isdir(q) or not os.path.exists(q):
      if os.path.exists(q.rstrip('\\/')+'.html'): return q.rstrip('\\/')+'.html'
      if '.' not in os.path.basename(q): return os.path.join(D,'index.html')
    return q
  def log_message(s,*a): pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8141),functools.partial(S,directory=D)); threading.Thread(target=h.serve_forever,daemon=True).start()
SES="""window.__soz=[];Object.defineProperty(window,'speechSynthesis',{value:{speak(u){__soz.push(u.text);u.onstart&&u.onstart();this.t=setTimeout(()=>{u.onend&&u.onend({})},SURE)},cancel(){clearTimeout(this.t)},getVoices(){return[]},pause(){},resume(){},speaking:false}});"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
  for w,hh in [(402,874),(320,568),(874,402)]:
    K=[]
    c=b.new_context(viewport={'width':w,'height':hh},device_scale_factor=2)
    c.add_init_script("localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','uzmerb');localStorage.setItem('jsps.mulakat.secim',JSON.stringify({gecis:'uzman-asb',brans:'jandarma'}));"+SES.replace('SURE','6000'))
    g=c.new_page(); g.set_default_timeout(6000); g.on('pageerror',lambda e:print('HATA',str(e)[:300]))
    cek=lambda: K.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    g.goto('http://localhost:8141/mulakat'); g.wait_for_timeout(3500); cek()
    g.goto('http://localhost:8141/mulakat?prova=1'); g.wait_for_timeout(3000); cek()
    for x in ('Kart çek','Başla'):
      if g.get_by_text(x,exact=True).count(): g.get_by_text(x,exact=True).last.click(); break
    g.wait_for_timeout(2000)
    for _ in range(3): cek(); g.wait_for_timeout(130)
    print(w,g.evaluate('__soz')); g.wait_for_timeout(6500); cek()
    g.get_by_text('Hazırım, anlatıyorum').last.click(); g.wait_for_timeout(1500); cek()
    H=560 if w<500 else 300
    K=[x.resize((round(x.width*H/x.height),H),Image.LANCZOS) for x in K]
    t=Image.new('RGB',(sum(x.width+10 for x in K),H),'#888'); X=0
    for x in K: t.paste(x,(X,0)); X+=x.width+10
    t.save(f'scratchpad/_uye-{w}.png'); c.close()
  b.close()
