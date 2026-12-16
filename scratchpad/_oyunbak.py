import sys,json,re
from playwright.sync_api import sync_playwright
ts=open('src/assets/oyun-merkezi-html.ts',encoding='utf8').read(); html=json.loads(ts[ts.index('= "')+2:ts.rindex('";')+1])
import subprocess
css=open('src/components/yeni-ui/oyun-tema.ts',encoding='utf8').read()
subprocess.run(['node','scratchpad/_temajs.cjs'],check=True); js=open('scratchpad/_tema.js',encoding='utf8').read()
assert len(js)>1000
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge'); g=b.new_page(viewport={'width':int(sys.argv[2]) if len(sys.argv)>2 else 390,'height':760},device_scale_factor=1.5)
    g.add_init_script("window.__MEVZU_KAYIT={mevzu_premium:'1',mevzu_rumuz:'Deneme34'};"); g.add_init_script(js)
    g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if 'oyun' in r.request.url else r.abort())
    g.on('pageerror',lambda e:print('HATA',e)); g.goto('https://mevzujsps.com/oyun'); g.wait_for_timeout(1500)
    exec(open(sys.argv[1],encoding='utf8').read())
    b.close()
