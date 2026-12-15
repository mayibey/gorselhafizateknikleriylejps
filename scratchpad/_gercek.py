"""GERÇEK YOL turu: yamasız paket + yerel sunucuda giriş + başkanın bayrak listesi; dokunarak gezer. Dışarı giden istek kesilir."""
import sys,os,io,json,threading,http.server,functools
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
sys.argv=[sys.argv[0]]+sys.argv[1:]; cik=sys.argv[1]; mod=sys.argv[2] if len(sys.argv)>2 else 'ayar'
dist='D:/Mevzu/JSPS/_onizleme/gercek'
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p)
    if os.path.isdir(q) or not os.path.exists(q):
      k=q.rstrip('\\/')+'.html'
      if os.path.exists(k): return k
      if '.' not in os.path.basename(q): return os.path.join(dist,'index.html')
    return q
  def log_message(s,*a): pass
PORT=int(os.environ.get('PORT','8181')); h=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(S,directory=dist)); threading.Thread(target=h.serve_forever,daemon=True).start()
ot=open('scratchpad/_oturum.json').read(); K=[]
AY=['Branş','Hatırlatmalar','Hesap','Üyelik','Promosyon kodu','Destek','Telegram','Tanıtımı tekrar izle','Gizlilik ve Kullanım Şartları']
TUM=[x[:2] for x in json.load(open('scratchpad/_tarama.json',encoding='utf8')) if 'gecici' not in x[1]]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
  def ac():
    c=b.new_context(viewport={'width':402,'height':874},device_scale_factor=1.5)
    c.add_init_script("if(!localStorage.getItem('sb-127-auth-token'))localStorage.setItem('sb-127-auth-token',%s);localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','asb');"%json.dumps(ot))
    c.route(lambda u:'127.0.0.1' not in u and 'localhost' not in u and not u.startswith(('data:','blob:')),lambda r:r.abort())
    g=c.new_page(); g.set_default_timeout(7000); return c,g
  def koyu(im):
    k=im.convert('RGB').resize((80,174)); n=sum(1 for q in k.get_flattened_data() if q[2]>q[0]+18 and q[0]<90 and q[2]>35); return 100*n/(80*174)
  def cek(g,ad):
    im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); y=koyu(im); ad+=(' !!OTURUM DÜŞTÜ' if g.get_by_text('başka bir cihazdan').count() else ''); K.append((ad,im,y)); print(f'{ad:34} eski tema lacivert/petrol oranı %{y:.1f}',flush=True)
  c,g=ac(); C=c
  if mod=='ayar':
    for s in [None]+AY:
      try:
        g.goto(f'http://127.0.0.1:{PORT}/'); g.wait_for_timeout(5000)
        if s is None: cek(g,'Açılış')
        g.get_by_text('Profil',exact=True).last.click(); g.wait_for_timeout(1500)
        if s is None: cek(g,'Profil')
        g.get_by_text('Ayarlar',exact=True).last.click(); g.wait_for_timeout(1500)
        if s is None: cek(g,'Ayarlar')
        else: g.get_by_text(s,exact=True).last.click(); g.wait_for_timeout(2200); cek(g,'Ayarlar > '+s)
      except Exception as e: print(s,'HATA',str(e)[:160]); cek(g,'HATA '+str(s))
  else:
    for ad,yol in TUM:
      g.goto(f'http://127.0.0.1:{PORT}/{yol}'); g.wait_for_timeout(4500); cek(g,ad)
  b.close()
N=6; H=600; W=285; R=-(-len(K)//N); t=Image.new('RGB',(N*W,R*(H+26)),'#c00'); d=ImageDraw.Draw(t); from PIL import ImageFont; F=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',15)
for i,(ad,im,y) in enumerate(K):
  im=im.resize((276,H)); t.paste(im,(i%N*W,i//N*(H+26)+24)); d.text((i%N*W+3,i//N*(H+26)+4),ad.replace('Ayarlar > ','A: ')[:32],fill='white',font=F)
t.save(cik,quality=88)
