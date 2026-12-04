# Her bulgu için KANIT üretir (yardımcının sözüne güvenmez):
#  1) Görsel kanıtı: alıntıyı konumlu OCR'da (ocrkutu/) bulanık arar, bulduğu bölgeyi kırpar → kanit/img/<id>.png
#     Bulamazsa kırpma yok, bulgu "görsel kanıtsız" kalır (ana oturum gözle bakar).
#  2) Kanun kanıtı: yardımcının "mehaz" alıntısını kanun metninde arar; en iyi eşleşen GERÇEK cümleyi kanun dosyasından
#     kopyalar (mehaz_gercek). Yardımcı cümle uydurduysa skor düşük çıkar.
# Çıktı: kanit/kanitlar.json  (bulgu kimliği = parti-gorsel-sıra)
import json, os, re, sys, glob, unicodedata
from difflib import SequenceMatcher
from PIL import Image, ImageDraw
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ES = json.load(open('mehaz-esleme-v2.json', encoding='utf-8'))
os.makedirs('kanit/img', exist_ok=True)

def norm(s):
    s = unicodedata.normalize('NFKC', s or '').replace('İ', 'i').replace('I', 'ı').lower()
    s = s.translate(str.maketrans('ıiğüşöçâîû', 'iigusocaiu'))
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def kelimeler(kl, ad):
    p = f'ocrkutu/{kl}/{ad}.json'
    if not os.path.exists(p): return None
    v = json.load(open(p, encoding='utf-8-sig'))
    if isinstance(v, dict): v = [v]
    out = []
    for si, sat in enumerate(v):
        w = sat.get('w') or []
        if w and not isinstance(w[0], list): w = [w]
        for k in w:
            out.append((norm(str(k[0])), int(k[1]), int(k[2]), int(k[3]), int(k[4]), si))
    return out

def gorsel_bul(alinti, ws):
    """alıntıyı OCR kelime dizisinde en iyi pencereyle eşle → (skor, kutu)"""
    a = norm(alinti)
    if not a or not ws: return 0.0, None
    n = max(1, len(a.split()))
    en = (0.0, None)
    for L in {max(1, n - 1), n, n + 1}:
        for i in range(0, len(ws) - L + 1):
            parca = ws[i:i + L]
            r = SequenceMatcher(None, a, ' '.join(p[0] for p in parca)).ratio()
            if r > en[0]:
                x0 = min(p[1] for p in parca); y0 = min(p[2] for p in parca)
                x1 = max(p[1] + p[3] for p in parca); y1 = max(p[2] + p[4] for p in parca)
                en = (r, (x0, y0, x1, y1))
    return round(en[0], 2), en[1]

def kirp(kl, ad, kutu, kimlik):
    im = Image.open(f'png/{kl}/{ad}.png').convert('RGB')
    x0, y0, x1, y1 = kutu
    d = ImageDraw.Draw(im)
    d.rectangle((x0 - 6, y0 - 6, x1 + 6, y1 + 6), outline=(255, 0, 0), width=4)
    pad = 120
    c = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))
    yol = f'kanit/img/{kimlik}.png'
    c.save(yol); return yol

def oku(p):
    """kanun dosyaları karışık: bir kısmı UTF-8, bir kısmı cp1254 (5 Ara ölçüldü: 18 dosya cp1254)"""
    b = open(p, 'rb').read()
    try: return b.decode('utf-8')
    except UnicodeDecodeError: return b.decode('cp1254', errors='replace')

HAM = {}
def kanun(kl):
    if kl not in HAM:
        t = ''
        if kl in ES: t = oku(ES[kl])
        if kl == 'kvkk' and 'kvkk_pdf' in ES: t += '\n' + oku(ES['kvkk_pdf'])
        cumleler = [c.strip() for c in re.split(r'(?<=[.;:])\s+|\n+', t) if len(c.strip()) > 15]
        HAM[kl] = [(c, norm(c)) for c in cumleler]
    return HAM[kl]

def mehaz_bul(alinti, kl):
    """yardımcının kanun alıntısına en çok benzeyen GERÇEK kanun cümlesi(leri)"""
    a = norm(alinti)
    if not a: return None, None
    cs = kanun(kl)
    if not cs: return 0.0, '(mehaz dosyası yok)'
    en_r, en_i = 0.0, 0
    for i, (_, n) in enumerate(cs):
        if a in n: return 1.0, cs[i][0][:400]
        r = SequenceMatcher(None, a, n).ratio()
        if r > en_r: en_r, en_i = r, i
    metin = cs[en_i][0]
    # iki-üç cümleye yayılmış alıntı için komşularla birleştirip bir daha dene
    for j in range(max(0, en_i - 2), en_i + 1):
        for L in (2, 3):
            if j + L <= len(cs):
                bn = ' '.join(c[1] for c in cs[j:j + L])
                r = 1.0 if a in bn else SequenceMatcher(None, a, bn).ratio()
                if r > en_r: en_r, metin = r, ' '.join(c[0] for c in cs[j:j + L])
    return round(en_r, 2), metin[:400]

# Kaynaklar: yeni tur (bulgular2/, görsel başına dosya) ÖNCELİKLİ; eski tur yalnız yeni turda olmayan görseller için.
YENI = {}
for f in sorted(glob.glob('bulgular2/*.json')):
    try: g = json.load(open(f, encoding='utf-8'))
    except Exception as e: print('BOZUK JSON', f, e); continue
    if isinstance(g, list): g = g[0] if g else {}
    if not g.get('gorsel'):
        kl, ad = os.path.basename(f)[:-5].split('__', 1); g['gorsel'] = f'{kl}/{ad}'
    if g.get('acildi') is False: print('AÇILMADI', f); continue
    YENI[g['gorsel']] = g
kaynak = [('r', g) for g in YENI.values()]
for f in sorted(glob.glob('bulgular/parti_*.json')):
    parti = re.search(r'parti_(\d+)', f).group(1)
    try: veri = json.load(open(f, encoding='utf-8'))
    except Exception as e: print('BOZUK JSON', f, e); continue
    kaynak += [(f'p{parti}', g) for g in veri if g.get('gorsel') not in YENI]

sonuc = []
for on, g in kaynak:
        kl, ad = g['gorsel'].split('/')
        ws = kelimeler(kl, ad)
        for k, b in enumerate(g.get('bulgular', [])):
            kimlik = f'{on}_{ad}_{k}'
            skor, kutu = gorsel_bul(b.get('alinti', ''), ws)
            yol = kirp(kl, ad, kutu, kimlik) if (kutu and skor >= 0.6) else None
            ms, mg = mehaz_bul(b.get('mehaz', ''), kl) if b.get('mehaz') else (None, None)
            sonuc.append({'id': kimlik, 'gorsel': g['gorsel'], 'baslik': g.get('baslik'), **b,
                          'k_gorsel_skor': skor, 'k_kirpma': yol, 'k_mehaz_skor': ms, 'k_mehaz_gercek': mg,
                          'k_ocr_var': ws is not None})
json.dump(sonuc, open('kanit/kanitlar.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
print('bulgu', len(sonuc))
print('görsel kanıtlı (≥0.6):', sum(1 for s in sonuc if s['k_kirpma']))
print('mehaz alıntılı:', sum(1 for s in sonuc if s['k_mehaz_skor'] is not None),
      '· kanunda bulunan (≥0.7):', sum(1 for s in sonuc if (s['k_mehaz_skor'] or 0) >= .7))
print(Counter(s.get('agirlik') for s in sonuc))
