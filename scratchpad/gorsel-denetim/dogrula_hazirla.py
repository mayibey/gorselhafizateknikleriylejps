# kanit/kanitlar.json'dan yüksek+orta bulguları bağımsız doğrulama paketlerine böler → dogrulama/girdi_<NO>.json
# Yazım bulgusunda iddia GİZLENİR (yalnız bölge verilir) → doğrulayıcı kör okur.
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ES = json.load(open('mehaz-esleme-v2.json', encoding='utf-8'))
K = json.load(open('kanit/kanitlar.json', encoding='utf-8'))
BOY = int(sys.argv[1]) if len(sys.argv) > 1 else 20
KOK = os.getcwd().replace('\\', '/')
os.makedirs('dogrulama', exist_ok=True)
def ocr_metin(kl, ad, ocrp):
    """öncelik güncel konumlu OCR (ocrkutu); yoksa eski ocr/ (bayat olabilir)"""
    p = f'ocrkutu/{kl}/{ad}.json'
    if os.path.exists(p):
        v = json.load(open(p, encoding='utf-8-sig'))
        if isinstance(v, dict): v = [v]
        return '\n'.join(s.get('t', '') for s in v)[:1500]
    return open(ocrp, encoding='utf-8-sig').read()[:1500] if os.path.exists(ocrp) else ''

sec = [k for k in K if k.get('agirlik') in ('yuksek', 'orta')]
ogeler = []
for k in sec:
    kl, ad = k['gorsel'].split('/')
    m = re.search(r'_m(\d+[a-z]?)', ad)
    ocrp = f'ocr/{kl}/{ad}.txt'
    o = {'id': k['id'], 'tur': k['tur'], 'gorsel_png': f'{KOK}/png/{kl}/{ad}.png',
         'kirpma': f"{KOK}/{k['k_kirpma']}" if k.get('k_kirpma') else None,
         'ocr_metin': ocr_metin(kl, ad, ocrp)}
    if k['tur'] in ('yazim', 'okunurluk'):
        o['bolge'] = k.get('alinti', '')
    else:
        o['bolge'] = k.get('alinti', '')
        o['iddia'] = k.get('aciklama', '')
        o['kanun_dosyasi'] = f"{KOK}/{ES[kl]}" if kl in ES else None
        if kl in ES:
            try: open(ES[kl], 'rb').read().decode('utf-8'); o['kanun_kodlama'] = 'utf-8'
            except UnicodeDecodeError: o['kanun_kodlama'] = 'cp1254'
        o['madde'] = m.group(1) if m else None
    ogeler.append(o)
n = 0
for i in range(0, len(ogeler), BOY):
    json.dump(ogeler[i:i + BOY], open(f'dogrulama/girdi_{n}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    n += 1
print('öğe', len(ogeler), 'paket', n)
