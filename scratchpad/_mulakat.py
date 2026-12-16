"""Mülakat ekranlarını gezer. python _mulakat.py <402x874> <rutbe> <geçiş adı>"""
import io,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
from PIL import Image
dist='../_onizleme/dist'; w,h=map(int,sys.argv[1].split('x')); rut=sys.argv[2]; gec=sys.argv[3]; br=sys.argv[4]; ad=f'{w}-{rut}'
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p)
    if os.path.isdir(q) or not os.path.exists(q):
      k=q.rstrip('\\/')+'.html'
      if os.path.exists(k): return k
      if '.' not in os.path.basename(q): return os.path.join(dist,'index.html')
    return q
  def log_message(s,*a): pass
H=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=dist)); P=H.server_port; threading.Thread(target=H.serve_forever,daemon=True).start()
os.makedirs('scratchpad/_mul',exist_ok=True); n=[0]
with sync_playwright() as p:
  b=p.chromium.launch(channel='msedge'); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2)
  c.add_init_script(f"localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','{br}');localStorage.setItem('jsps.rutbe','{rut}')")
  g=c.new_page(); g.set_default_timeout(6000); g.on('pageerror',lambda e:print('HATA',str(e)[:300]))
  def cek(k): g.wait_for_timeout(700); n[0]+=1; g.screenshot(path=f'scratchpad/_mul/{ad}-{n[0]:02d}-{k}.png')
  def et(x):
    try: g.get_by_label(x).last.click(); g.wait_for_timeout(500)
    except Exception as e: print('BULUNAMADI',x,str(e)[:80])
  def kay(y): g.mouse.move(w/2,h/2); g.mouse.wheel(0,y); g.wait_for_timeout(300)
  g.goto(f'http://127.0.0.1:{P}/mevzuat'); g.wait_for_timeout(4500); cek('konutest')
  g.goto(f'http://127.0.0.1:{P}/?dolu=1'); g.wait_for_timeout(4500); cek('dolu')
  g.goto(f'http://127.0.0.1:{P}/'); g.wait_for_timeout(4500); cek('ana')
  et('Mülakat Hazırlık. '); cek('secim'); et(gec); kay(2000); cek('secim-alt'); et('Hazırlığa başla'); cek('merkez')
  et('Mülakat nasıl geçer'); cek('nasil'); kay(3000); cek('nasil-alt'); et('Geri')
  et('Liderlik ve ani durum'); cek('baslik'); kay(3000); cek('baslik-alt'); et('Geri')
  et('Okuduğunu özetleme,'); kay(3000); et('Parçayı oku. Devletin'); cek('parca'); et('Hazırım'); cek('parca-anlat'); et('Anlattım'); cek('ornek'); kay(3000); cek('ornek-alt'); et('Bitir'); et('Geri'); cek('merkez2')
  et('Provaya başla'); cek('prova')
  g.get_by_label('Kart çek',exact=True).or_(g.get_by_label('Başla',exact=True)).last.click(); cek('soru')
  for i in range(5):
    et('Hazırım'); et('Anlattım'); s=g.get_by_label('Sonraki soru')
    if s.count(): s.last.click(); g.wait_for_timeout(400)
    else: break
  print('soru',i+1); et('Kendini puanla'); cek('puan')
  q=g.get_by_role('radio'); t=q.count(); print('radyo',t)
  for i in range(0,t,5): q.nth(i+(2 if i%10 else 3)).click()
  kay(3000); cek('puan-alt'); et('Sonucu gör'); cek('sonuc'); et('Bitir'); cek('son'); print(g.url); b.close()
