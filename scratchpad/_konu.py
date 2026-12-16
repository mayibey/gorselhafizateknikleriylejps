import io,os
from playwright.sync_api import sync_playwright
from PIL import Image
D='scratchpad/ataturk-kongre/'
for ad,(w,h) in {'n':(402,874)}.items():
  with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge'); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5)
    c.add_init_script("localStorage.setItem('jsps.tanitim.tamam','1');localStorage.setItem('jsps.brans','jandarma');localStorage.setItem('jsps.rutbe','asb')")
    g=c.new_page(); g.set_default_timeout(15000); K=[]
    g.on('pageerror',lambda e:print('HATA',str(e)[:300]))
    g.route('**/tck/gk/*',lambda r:r.fulfill(path=D+'webp/'+r.request.url.split('/')[-1],content_type='image/webp'))
    def cek(): g.wait_for_timeout(900); K.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    def adim(ad2,f):
      try: f()
      except Exception as e: print(ad,ad2,str(e)[:200])
    g.goto('http://localhost:8098/mevzuat',timeout=170000); g.wait_for_timeout(7000)
    adim('genel',lambda:g.get_by_label('Genel Kültür.').last.click()); cek()
    adim('ata',lambda:g.get_by_label('Atatürk İlkeleri ve').last.click()); cek()
    adim('kart4',lambda:g.get_by_label('Sivas Kongresi, 4').last.click()); g.wait_for_timeout(1500); cek()
    g.mouse.move(w/2,h/2); g.mouse.wheel(0,3000); cek()
    for i in range(2): adim('sonraki',lambda:g.get_by_text('Sonraki',exact=True).last.click()); g.wait_for_timeout(800)
    cek(); adim('test',lambda:g.get_by_text('Testi çöz',exact=True).last.click()); cek()
    for i in range(18):
      adim('sik%d'%i,lambda:g.get_by_label('A şıkkı').last.click()); g.wait_for_timeout(350)
      if i in(12,16): cek()
      if i==0:
        adim('ilgili',lambda:g.get_by_text('İlgili kartı çalış').last.click()); cek(); adim('kapat',lambda:g.get_by_label('Kapat').last.click()); g.wait_for_timeout(700); cek()
      adim('ileri%d'%i,lambda:g.get_by_text('Sonucu gör' if i==17 else 'Sonraki',exact=True).last.click()); g.wait_for_timeout(350)
    cek(); adim('yanlis',lambda:g.get_by_text('Yanlış kartları çalış',exact=True).last.click()); cek()
    for i in range(5): adim('y%d'%i,lambda:g.get_by_text('Sonraki',exact=True).last.click()); g.wait_for_timeout(500)
    cek(); adim('don',lambda:g.get_by_text('Teste dön',exact=True).last.click()); g.wait_for_timeout(500); adim('bitir',lambda:g.get_by_text('Bitir',exact=True).last.click()); cek()
    g.mouse.wheel(0,3000); cek()
    H=760; K=[x.resize((round(x.width*H/x.height),H)) for x in K]; n=(len(K)+1)//2; W=max(x.width for x in K)+8
    t=Image.new('RGB',(W*n,H*2+8),'gray')
    for i,x in enumerate(K): t.paste(x,((i%n)*W,(i//n)*(H+8)))
    t.save(f'scratchpad/_konu-{ad}.png'); print(ad,len(K),t.size); b.close()
