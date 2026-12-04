# Yardımcı bulgularını makineyle süzer: alıntı OCR'da var mı, mehaz alıntısı kanun metninde var mı.
import json, os, re, sys, glob, unicodedata
from difflib import SequenceMatcher
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ES = json.load(open('mehaz-esleme.json', encoding='utf-8'))

def norm(s):
    s = unicodedata.normalize('NFKC', s or '').replace('İ', 'i').replace('I', 'ı').lower()
    s = s.translate(str.maketrans('ıiğüşöçâîû', 'iigusocaiu'))
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def kismi(igne, saman):
    """iğnenin samanda en iyi bulanık eşleşme oranı (0-1)."""
    a, b = norm(igne), norm(saman)
    if not a: return 0.0
    if a in b: return 1.0
    n = len(a); best = 0.0
    adim = max(1, n // 4)
    for i in range(0, max(1, len(b) - n + 1), adim):
        r = SequenceMatcher(None, a, b[i:i + n + 10]).ratio()
        if r > best: best = r
    return best

MEHAZ = {}
def mehaz(kl):
    if kl not in MEHAZ:
        t = open(ES[kl], encoding='utf-8', errors='replace').read() if kl in ES else ''
        if kl == 'kvkk': t += open(ES['kvkk_pdf'], encoding='utf-8', errors='replace').read()
        MEHAZ[kl] = norm(t)
    return MEHAZ[kl]

def mehaz_var(alinti, kl):
    a = norm(alinti); m = mehaz(kl)
    if not a: return None
    if a in m: return 1.0
    # kelime dizisi parçaları: alıntının 6'şar kelimelik pencerelerinin kaçı metinde geçiyor
    k = a.split();
    if len(k) < 6: return 1.0 if a in m else 0.0
    p = [' '.join(k[i:i + 6]) for i in range(0, len(k) - 5, 3)]
    return sum(x in m for x in p) / len(p)

satirlar = []
for f in sorted(glob.glob('bulgular/parti_*.json')):
    try: veri = json.load(open(f, encoding='utf-8'))
    except Exception as e: print('BOZUK JSON', f, e); continue
    for g in veri:
        kl = g['gorsel'].split('/')[0]
        ocrp = f"ocr/{g['gorsel']}.txt"
        ocr = open(ocrp, encoding='utf-8-sig').read() if os.path.exists(ocrp) else ''
        for b in g.get('bulgular', []):
            b['_ocr'] = round(kismi(b.get('alinti', ''), ocr), 2)
            b['_mehaz'] = None if not b.get('mehaz') else round(mehaz_var(b['mehaz'], kl), 2)
            satirlar.append((f, g['gorsel'], b))
    json.dump(veri, open(f.replace('bulgular/', 'bulgular/teyitli_'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1) if '/teyitli_' not in f else None

if __name__ == '__main__':
    for f, gor, b in satirlar:
        if 'teyitli_' in f: continue
        isaret = 'OCR✓' if b['_ocr'] >= .8 else ('OCR~' if b['_ocr'] >= .6 else 'OCR✗')
        mh = '' if b['_mehaz'] is None else ('MEHAZ✓' if b['_mehaz'] >= .7 else 'MEHAZ✗')
        print(f"{gor} | {b.get('agirlik')} {b.get('kesinlik')} {b.get('tur')} | {isaret} {mh} | {b.get('alinti','')[:70]}")
