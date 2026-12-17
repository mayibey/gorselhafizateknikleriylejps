# Eksik Taraması sayfalarını gerçek tarayıcıda baştan sona dener.  python sayfa_denetle.py <calisma>/v2 <slug> [ekran_klasoru]
import sys, os, re, json, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
D, SLUG = sys.argv[1], sys.argv[2]; EK = sys.argv[3] if len(sys.argv) > 3 else None
hatalar = []; gecen = 0
def ol(ad, kosul, ek=''):
    global gecen
    if kosul: gecen += 1
    else: hatalar.append(ad); print('  HATA', ad, ek)
TEMA = re.search(r'MASA_TEMA_JS\s*=\s*`([\s\S]*?)`;', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/components/yeni-ui/masa-tema.ts'), encoding='utf-8').read())
KOPYA = 'window.__posta=[];window.ReactNativeWebView={postMessage:s=>window.__posta.push(JSON.parse(s))};'
with sync_playwright() as p:
    br = p.chromium.launch(channel='chrome', headless=True)
    def ac(dosya, kayit=None, premium=True, uid='u1', ctx=None):
        ctx = ctx or br.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=2)
        s = ctx.new_page(); s.hata = []
        s.on('pageerror', lambda e: s.hata.append(str(e)))
        s.route('https://mevzujsps.com/masa', lambda r: r.fulfill(body=open(os.path.join(D, dosya), encoding='utf-8').read(), content_type='text/html; charset=utf-8'))
        s.add_init_script(KOPYA + f"window.MERKEZ_KAYIT={json.dumps(kayit or {})};window.MERKEZ_PREMIUM={'true' if premium else 'false'};window.MERKEZ_UID={json.dumps(uid)};")
        s.goto('https://mevzujsps.com/masa', wait_until='domcontentloaded'); s.wait_for_selector('#bRontgen')
        return s, ctx
    son = lambda s: s.evaluate("(window.merkezFlush(),window.__posta.filter(x=>x.tip==='kaydet').slice(-1)[0].veri)")
    def foto(s, ad):
        if EK: os.makedirs(EK, exist_ok=True); s.screenshot(path=f'{EK}/{SLUG}-{ad}.png')
    def metin(s, ad):
        t = s.inner_text('#ekran'); b = re.findall(r'\b(?:undefined|NaN|null)\b|\[object', t)
        ol(f'{ad}: bozuk kelime', not b, str(b[:3])); tas = s.evaluate('document.documentElement.scrollWidth-innerWidth'); ol(f'{ad}: yana taşma', tas <= 1, str(tas)); return t
    def coz(s, n, yanlis=0, bos=0):
        # sayfadaki veriden doğru şıkkı bilerek çözer: ilk `bos` boş, sonraki `yanlis` yanlış, kalanı doğru
        for i in range(n):
            kok = s.inner_text('.kok'); 
            dg = s.evaluate("k=>{const duz=x=>x.replace(/[^\\p{L}\\p{N}]/gu,'').toLocaleLowerCase('tr');const V=window.__V||(window.__V=JSON.parse(document.getElementById('veri').textContent));const sk=[...document.querySelectorAll('.sik span:last-child')].map(x=>x.textContent);for(const a of V.kanun)for(const q of a.q)if(q.s.length===sk.length&&q.s.every((x,j)=>x===sk[j])&&duz(q.k)===duz(k))return q.d;return -1}", kok)
            if i == 0: ol('doğru şık verisi bulundu', dg >= 0)
            if i < bos: s.click('#snr')
            else: s.click(f'.sik >> nth={(dg + 1) % 4 if i < bos + yanlis else dg}')
        s.click('#snr')
        if bos: s.click('#snr')
    dosya = f'masa-app-{SLUG}.html'
    s, c = ac(dosya); foto(s, '1-giris'); metin(s, 'giriş')
    s.click('#adim'); ol('ilk adım kısa röntgen', s.inner_text('.say').endswith('/ 20'))
    s.evaluate("document.querySelector('#snr').click()")
    for _ in range(19): s.evaluate("document.querySelector('#snr').click()")
    ol('hiç cevapsız bitmez', s.query_selector('.sinav') is not None)
    s.evaluate('merkezGeri()'); ol('yarım kalan öne çıkar', 'Yarım kalanı tamamla' in s.inner_text('#adim'))
    s.click('#adim'); 
    while not s.inner_text('.say').startswith('1 /'): s.click('#onc')
    coz(s, 20, yanlis=8); t = metin(s, 'röntgen sonucu'); foto(s, '2-rontgen')
    ol('röntgen 12/20', '12/20 doğru' in t); v = son(s); ol('kayıt yollandı', len(v['tani']) == 20 and len(v['zt']) == 20 and v['rontgen']['n'] == 20)
    ol('yanlış listesi 8', 'Yanlış yaptığın sorular (8)' in t)
    s.evaluate('merkezGeri()'); s.evaluate('merkezGeri()'); metin(s, 'giriş 2'); foto(s, '3-giris2')
    # check-up: soru sayısı 45+ olan ilk kanun
    kid = s.evaluate("JSON.parse(document.getElementById('veri').textContent).kanun.filter(k=>k.g==='mus'&&k.q.length>60)[1].id")
    s.click('#bCheckup'); metin(s, 'check-up listesi'); foto(s, '4-liste'); s.click(f'.satir.cu[data-id="{kid}"]')
    coz(s, 20, yanlis=6, bos=5); t = metin(s, 'check-up analizi'); foto(s, '5-analiz'); v = son(s); cu = v['checkup'][str(kid)]
    ol('boş soru sonuca girmez', cu['n'] == 15 and cu['d'] == 9, str((cu['n'], cu['d']))); ol('ekranda 9 / 15', re.search(r'9\s*/ 15 doğru', t))
    s.click('#kalan'); coz(s, 20, yanlis=2); v = son(s); cu = v['checkup'][str(kid)]; ol('2. tur birleşir', cu['n'] == 35 and cu['d'] == 27, str((cu['n'], cu['d'])))
    s.click('#yenidenUst'); coz(s, 20); v = son(s); cu2 = v['checkup'][str(kid)]; ol('yeniden çöz eski turları silmez', cu2['n'] >= 35 and cu2['d'] >= 27, str((cu2['n'], cu2['d'])))
    s.click('#yOzetAc') if s.query_selector('#yOzetAc') else None; metin(s, 'yanlışlarım'); s.evaluate('merkezGeri()')
    if s.query_selector('#ozetAc'): s.click('#ozetAc'); metin(s, 'bana özel özet'); foto(s, '6-ozet')
    s.click('[data-s="tum"]'); s.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); t = metin(s, 'tüm kanun')
    ol('"Ne demek" açıklamaları görünüyor', s.evaluate("document.querySelectorAll('.ozNd').length") > 5); foto(s, '7-tum')
    s.click('[data-kaydet]'); s.click('[data-s="kayit"]'); ol('kaydedilen kart görünüyor', '1 kayıtlı kart' in metin(s, 'kaydettiklerim'))
    s.evaluate('merkezGeri()'); ol('sekme değişince geri tuşu ekran atlamaz', 'Check-up sonucu'.lower() in s.inner_text('#ekran').lower())
    ol('sayfa hatası yok', not s.hata, str(s.hata[:2]))
    # iki cihaz: sunucudaki YENİ cevap yerel eskiyi geçer, eski sunucu cevabı geçemez
    a, b = [x for x in v['tani'] if v['tani'][x] == 1][:2]; sunucu = json.loads(json.dumps(v)); sunucu['tani'][a] = 0; sunucu['zt'][a] = v['zt'][a] + 9999; sunucu['tani'][b] = 0; sunucu['zt'][b] = v['zt'][b] - 9999; sunucu['ozel'] = ['x']
    s2, _ = ac(dosya, sunucu, ctx=c); s2.click('#bCheckup'); s2.click('#kpSec button >> nth=1'); v2 = son(s2); ol('yeni cevap geçerli', v2['tani'][a] == 0); ol('eski cevap geçersiz', v2['tani'][b] == 1)
    s2.evaluate('merkezGeri()'); s2.evaluate("for(let i=0;i<2;i++)document.querySelector('#sifirlaBtn').click()"); v3 = son(s2); ol('sıfırlama: ilerleme boş, kişisel özellik duruyor', not v3['tani'] and v3['ozel'] == ['x'] and v3['sifir'])
    s3, _ = ac(dosya, sunucu, ctx=c); s3.click('#bCheckup'); s3.click('#kpSec button >> nth=0'); ol('sıfırlanan eski kayıtla dönmez', not son(s3)['tani'])
    s4, _ = ac(dosya, sunucu, ctx=br.new_context()); ol('başka cihazda son röntgen görünür', 'Son röntgenin' in s4.inner_text('#ekran'))
    s5, _ = ac(dosya, {}, uid='u2', ctx=s4.context); ol('hesap değişince önceki kişinin kaydı görünmez', 'Son röntgenin' not in s5.inner_text('#ekran'))
    # bütün kanunların özeti tek tek açılır
    say = 0; s6, _ = ac(dosya, {'checkup': {str(k['id']): {'tarih': '2026-12-01', 'd': 0, 'n': 1, 'kacan': [], 'ids': [k['q'][0]['i']], 'tipler': []} for k in json.loads(s.evaluate("document.getElementById('veri').textContent"))['kanun'] if k['q']}}, ctx=br.new_context(viewport={'width': 360, 'height': 740}))
    for g in (0, 1):
        s6.click('#bCheckup'); s6.click(f'#kpSec button >> nth={g}'); idler = s6.evaluate("[...document.querySelectorAll('.satir.cu')].map(x=>x.dataset.id)")
        for i in idler:
            if not s6.query_selector(f'.satir.cu[data-id="{i}"]'): print(i, s6.inner_text('#ekran')[:300])
            s6.click(f'.satir.cu[data-id="{i}"]', timeout=3000); s6.click('#tumOzet'); s6.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); metin(s6, f'kanun {i} özeti'); say += 1; s6.evaluate('merkezGeri()'); s6.evaluate('merkezGeri()')
        s6.evaluate('merkezGeri()')
    ol('özet gezisinde sayfa hatası yok', not s6.hata, str(s6.hata[:2])); print('  gezilen kanun özeti', say)
    u, _ = ac(f'masa-app-{SLUG}-ucretsiz.html', premium=False, ctx=br.new_context()); u.click('#adim'); ol('üye olmayana ödeme ekranı', any(x['tip'] == 'paywall' for x in u.evaluate('window.__posta')) and not u.query_selector('.sinav'))
    ham = open(os.path.join(D, f'masa-app-{SLUG}-ucretsiz.html'), encoding='utf-8').read(); ol('ücretsiz dosyada soru metni yok', all(not q['k'] for k in json.loads(u.evaluate("document.getElementById('veri').textContent"))['kanun'] for q in k['q']))
    br.close()
print(SLUG, 'geçen', gecen, 'hata', len(hatalar)); sys.exit(1 if hatalar else 0)
