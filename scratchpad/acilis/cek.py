import sys,os,io,time,threading,http.server,functools
from playwright.sync_api import sync_playwright
from PIL import Image
dist='../_onizleme/dist'
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p); return q if os.path.isfile(q) else os.path.join(dist,'index.html')
  def log_message(s,*a): pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8137),functools.partial(S,directory=dist)); threading.Thread(target=h.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
  for w,hh in ((402,874),(320,568),(1024,1366),(1180,820)):
    c=b.new_context(viewport={'width':w,'height':hh}); c.add_init_script("localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','asb');localStorage.setItem('ozellik-kisi:yeni-logo','1');")
    K=[]
    for tur,anlar in (('uzun',(1.5,3,4.1,5,6.2,7.1,8.2)),('kisa',(.6,1.3,3.2))):
      g=c.new_page(); g.on('pageerror',lambda e:print('HATA',str(e)[:200])); t0=time.time(); g.goto('http://localhost:8137/',wait_until='commit'); g.wait_for_selector('[aria-label^="Mevzu JSPS. JSPS"]',timeout=15000); t1=time.time(); print(w,tur,'açılış göründü',round(t1-t0,2))
      for a in anlar:
        d=a-(time.time()-t1)
        if d>0: g.wait_for_timeout(d*1000)
        K.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
      print('depo',g.evaluate("localStorage.getItem('acilis-uzun-gun')"),'perde var mı',g.locator('[aria-label^="Mevzu JSPS. JSPS"]').count()); g.close()
    H=620; K=[x.resize((round(x.width*H/x.height),H)) for x in K]; t=Image.new('RGB',(sum(x.width+8 for x in K),H),'#888'); X=0
    for x in K: t.paste(x,(X,0)); X+=x.width+8
    t.save(f'scratchpad/acilis/_cek{w}.png')
