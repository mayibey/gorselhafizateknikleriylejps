"""Mağaza görselleri için yeni temada ham ekranlar (430x932, 3 kat = 1290x2796). python cek.py <dist>"""
import sys,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
dist=sys.argv[1]; PORT=8137; OUT='scratchpad/magaza-yeni/ham'
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p)
    if os.path.isdir(q) or not os.path.exists(q):
      if os.path.exists(q.rstrip('\\/')+'.html'): return q.rstrip('\\/')+'.html'
      if '.' not in os.path.basename(q): return os.path.join(dist,'index.html')
    return q
  def log_message(s,*a): pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(S,directory=dist)); threading.Thread(target=h.serve_forever,daemon=True).start()
ON="localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','asb');localStorage.setItem('jsps.mulakat.premium-pencere','2026-12-17');if(!localStorage.getItem('jsps.mulakat.secim'))localStorage.setItem('jsps.mulakat.secim',JSON.stringify({gecis:'uzman-asb',brans:'jandarma'}));"
E=[('1-ana','',[]),('2-mulakat','mulakat',[]),('3-komisyon','mulakat?zarf=1',[('bekle',2500)]),('4-konular','mevzuat',[]),('5-kart','akis?lawId=1',[('tikla','Anladım')]),('6-soru','sinav?lawId=1&test=0',[('tikla','Anladım'),('bekle',800),('sik','B'),('bekle',800)]),('7-denemeler','tatbikat',[])]
E+=[('8-degerlendirme','mulakat?zarf=1',[('bekle',2500),('yaz','Komutanım, ben Ahmet Yılmaz. Altı yıldır asayiş timinde görev yapıyorum.'),('tikla','Cevabımı değerlendir'),('bekle',2500)]),
 ('9-zor','mulakat?zarf=1&zor=1',[('bekle',2500)]),
 ('10-deneme','sinav?genel=1',[('tikla','Anladım'),('bekle',1500),('tikla','Kendi yorumunu katarak'),('bekle',800)]),
 ('11-kart2','akis?lawId=1',[('tikla','Anladım'),('tikla','Öğrendim'),('bekle',1500)])]
E+=[('k%d'%i,'akis?lawId=%d'%i,[('tikla','Anladım'),('bekle',1500)]) for i in range(2,9)]
E+=[('12-oyunlar','er-meydani',[('bekle',2500)]),('13-altin','altin-ozet',[('bekle',2500)])]
E+=[('14-muvazzaf','mulakat?kart=x-ma-neden',[('js',"localStorage.setItem('jsps.mulakat.secim',JSON.stringify({gecis:'muv-asb',brans:'jandarma'}));location.href='/mulakat?kart=x-ma-neden'"),('bekle',9000)])]
MV="localStorage.setItem('jsps.mulakat.secim',JSON.stringify({gecis:'muv-asb',brans:'jandarma'}));location.href='/mulakat?kart=%s'"
IYI='Komutanım, önce onunla konuşup tam olarak nerede zorlandığını anlarım. Yanına sabırlı ve tecrübeli bir arkadaş veririm. Görevi küçük parçalara bölerim, çünkü her şeyi bir anda öğrenmek zordur. Ekibe de herkesin bir ilk günü olduğunu hatırlatırım.'
E+=[('15-egitim','x',[('js',MV%'x-ma-egitim'),('bekle',9000)]),
 ('16-zayif','x',[('js',MV%'x-ma-neden'),('bekle',9000),('yaz','Şey, ıı, yani, efendim, şey.'),('tikla','Cevabımı değerlendir'),('bekle',2500)]),
 ('16b-zayif','x',[('js',MV%'x-ma-neden'),('bekle',9000),('yaz','Şey, ıı, yani, efendim, şey.'),('tikla','Cevabımı değerlendir'),('bekle',2500),('kaydir',300),('bekle',800)]),
 ('17-iyi','x',[('js',MV%'x-ma-egitim'),('bekle',9000),('yaz',IYI),('tikla','Cevabımı değerlendir'),('bekle',2500)])]
if len(sys.argv)>2: E=[e for e in E if e[0] in sys.argv[2].split(',')]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
  for ad,yol,adim in E:
    c=b.new_context(viewport={'width':430,'height':932},device_scale_factor=3); c.add_init_script(ON)
    g=c.new_page(); g.set_default_timeout(6000)
    g.goto('http://localhost:%d/'%PORT+yol); g.wait_for_timeout(9500)
    for t,v in adim:
      try:
        if t=='tikla': g.get_by_text(v,exact=True).last.click()
        elif t=='sik': g.get_by_text(v,exact=True).first.click()
        elif t=='js': g.evaluate(v)
        elif t=='bekle': g.wait_for_timeout(v)
        elif t=='yaz': g.locator('textarea,input').last.fill(v)
        elif t=='kaydir': g.mouse.move(215,466); g.mouse.wheel(0,v)
      except Exception as e: print(ad,t,str(e)[:80])
      g.wait_for_timeout(900)
    g.screenshot(path=f'{OUT}/{ad}.png'); c.close(); print(ad,flush=True)
  b.close()
