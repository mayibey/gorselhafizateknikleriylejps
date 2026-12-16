import json,subprocess
from playwright.sync_api import sync_playwright
subprocess.run(['node','scratchpad/_temajs.cjs'],check=True); js=open('scratchpad/_tema.js',encoding='utf8').read(); kop=open('scratchpad/_kopru.js',encoding='utf8').read()
with sync_playwright() as p:
  b=p.chromium.launch(channel='msedge')
  for ad,f in(('ESKI','scratchpad/_eskioyun.ts'),('YENI','src/assets/oyun-merkezi-html.ts')):
    ts=open(f,encoding='utf8').read(); html=json.loads(ts[ts.index('= "')+2:ts.rindex('";')+1])
    c=b.new_context(viewport={'width':390,'height':760},has_touch=True,is_mobile=True); g=c.new_page()
    g.add_init_script("window.__oyun='terazi';window.__MEVZU_KAYIT={mevzu_premium:'1',mevzu_rumuz:'Deneme34'};"); g.add_init_script(js); g.add_init_script(kop)
    g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if 'oyun' in r.request.url else r.abort()); g.on('pageerror',lambda e:print('  HATA',str(e)[:100]))
    g.goto('https://mevzujsps.com/oyun'); g.wait_for_timeout(1500)
    an="()=>{const d=[...document.querySelectorAll('button')].find(x=>/anlad.m/i.test(x.textContent)&&x.offsetParent);if(d)d.click()}"
    g.evaluate(an); g.wait_for_timeout(500); g.evaluate("bolumBasla(0)"); g.wait_for_timeout(700); g.evaluate(an); g.wait_for_timeout(400)
    print(ad,g.evaluate("()=>{const i=(typeof tL!=='undefined'&&tL)?tL.findIndex(x=>!x.kosul):-2;if(i>=0){ti=i;tCiz();}return [i,document.getElementById('govde').innerText.slice(0,120)]}"))
    cdp=c.new_cdp_session(g)
    def sur(x0,y0,x1,y1):
      cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
      for i in range(1,11): cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/10,'y':y0+(y1-y0)*i/10}]}); g.wait_for_timeout(15)
      cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); g.wait_for_timeout(600)
    durum=lambda:g.evaluate("()=>({kaydirici:!!document.getElementById('tA'),harita:!!document.getElementById('harita'),alt:document.getElementById('tA')?.value,ust:document.getElementById('tU')?.value})")
    for s in('tA','tU'):
      r=g.evaluate("s=>{const e=document.getElementById(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width*(e.value/240),r.top+r.height/2]}",s)
      if not r: break
      sur(r[0],r[1],r[0]+150,r[1]+2); print(ad,s,'saga suruklendi ->',durum())
    if durum()['kaydirici']:
      sur(60,r[1]+260,260,r[1]+262); print(ad,'bos yerde saga kaydirma ->',durum())
    c.close()
  b.close()
