import json,sys,subprocess,os
from playwright.sync_api import sync_playwright
from PIL import Image
ts=open('src/assets/oyun-merkezi-html.ts',encoding='utf8').read(); html=json.loads(ts[ts.index('= "')+2:ts.rindex('";')+1])
subprocess.run(['node','scratchpad/_temajs.cjs'],check=True); js=open('scratchpad/_tema.js',encoding='utf8').read(); kop=open('scratchpad/_kopru.js',encoding='utf8').read()
src=open('scratchpad/_yol2.py',encoding='utf8').read(); exec(src.split('print(')[0])
os.makedirs('scratchpad/_oy',exist_ok=True); R={}
with sync_playwright() as p:
  b=p.chromium.launch(channel='msedge')
  def ac(w,h,oy):
    g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
    g.add_init_script("window.__oyun=%s;window.__MEVZU_KAYIT={mevzu_premium:'1',mevzu_rumuz:'Deneme34'};"%json.dumps(oy)); g.add_init_script(js); g.add_init_script(kop)
    g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if 'oyun' in r.request.url else r.abort())
    g.on('pageerror',lambda e:print('HATA',oy,str(e)[:100])); g.goto('https://mevzujsps.com/oyun'); g.wait_for_timeout(1300); return g
  g=ac(390,760,'cengel'); ids=g.evaluate("OYUNLAR.map(o=>o.id)"); g.close(); print(ids)
  for w,h in ((390,700),(330,560)):
    for oy in ids:
      g=ac(w,h,oy)
      g.evaluate("()=>{const d=[...document.querySelectorAll('button')].find(x=>/anlad.m/i.test(x.textContent)&&x.offsetParent);if(d)d.click()}"); g.wait_for_timeout(1300)
      o=g.evaluate(OLC); ek=g.evaluate("()=>{const d=document.querySelector('.dugum.simdi'),u=document.querySelector('.haritaUst');if(!d)return '';const r=d.getBoundingClientRect();return ' siradaki gorunur='+(r.top>=u.getBoundingClientRect().bottom&&r.bottom<=innerHeight)}"); print(w,oy,o,ek,flush=True)
      f1=g.screenshot(path=f'scratchpad/_oy/{w}-{oy}-1.png')
      if 'harita yok' not in o:
        g.evaluate("()=>(document.querySelector('.dugum.simdi')||document.querySelector('.dugum')).click()"); g.wait_for_timeout(1500)
        g.evaluate("()=>{const d=[...document.querySelectorAll('button')].find(x=>/anlad.m/i.test(x.textContent)&&x.offsetParent);if(d)d.click()}"); g.wait_for_timeout(500)
      t=g.evaluate("()=>{const c=document.getElementById('govde');return c.scrollWidth-c.clientWidth}"); t and print('  yatay tasma',t)
      g.screenshot(path=f'scratchpad/_oy/{w}-{oy}-2.png'); g.close()
    for k in('1','2'):
      K=[Image.open(f'scratchpad/_oy/{w}-{i}-{k}.png') for i in ids]; n=7; W,H=K[0].size
      t=Image.new('RGB',(n*(W+8),((len(K)+n-1)//n)*(H+8)),'#888')
      for i,x in enumerate(K): t.paste(x,(i%n*(W+8),i//n*(H+8)))
      t.save(f'scratchpad/_oy/pano-{w}-{k}.png')
  b.close()
