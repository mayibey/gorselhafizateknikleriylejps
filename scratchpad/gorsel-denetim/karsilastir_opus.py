# Opus kör örneklemi ile Sonnet bulgularını aynı görsellerde karşılaştırır (yalnız orta+yüksek).
# Eşleşme: alıntı benzerliği >=0.5 ya da aynı tür + aynı görsel. Çıktı: kontrol/opus_kiyas.json
import json, glob, os, sys, re
from difflib import SequenceMatcher
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def n(s): return re.sub(r'\s+', ' ', (s or '').lower()).strip()
OP = json.load(open('kontrol/opus_orneklem.json', encoding='utf-8'))
SON = {}
for f in glob.glob('bulgular/parti_*.json'):
    for g in json.load(open(f, encoding='utf-8')): SON.setdefault(g['gorsel'], g)
for f in glob.glob('bulgular2/*.json'):
    g = json.load(open(f, encoding='utf-8'))
    kl, ad = os.path.basename(f)[:-5].split('__', 1); SON[g.get('gorsel') or f'{kl}/{ad}'] = g
ciddi = lambda bs: [b for b in bs if b.get('agirlik') in ('yuksek', 'orta')]
sonuc, op_top, son_top, ortak = [], 0, 0, 0
for o in OP:
    s = SON.get(o['gorsel'])
    if not s: sonuc.append({'gorsel': o['gorsel'], 'durum': 'sonnet_yok'}); continue
    ob, sb = ciddi(o.get('bulgular', [])), ciddi(s.get('bulgular', []))
    op_top += len(ob); son_top += len(sb)
    eslesen = set()
    for b in ob:
        en = max(((SequenceMatcher(None, n(b['alinti']), n(c['alinti'])).ratio(), j) for j, c in enumerate(sb)), default=(0, None))
        if en[1] is not None and en[0] >= 0.5: eslesen.add(en[1]); b['_eslesti'] = True
    ortak += len(eslesen)
    sonuc.append({'gorsel': o['gorsel'], 'opus_puan': o['puan']['genel'], 'sonnet_puan': s.get('puan', {}).get('genel'),
                  'yalniz_opus': [b for b in ob if not b.get('_eslesti')],
                  'yalniz_sonnet': [c for j, c in enumerate(sb) if j not in eslesen]})
json.dump(sonuc, open('kontrol/opus_kiyas.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('görsel', len(OP), '· sonnet yok', sum(1 for x in sonuc if x.get('durum')))
print('orta+yüksek: opus', op_top, '· sonnet', son_top, '· ortak (alıntı eşleşen)', ortak)
fark = [abs(x['opus_puan'] - x['sonnet_puan']) for x in sonuc if x.get('sonnet_puan') is not None]
print('genel puan ort. mutlak fark', round(sum(fark) / max(1, len(fark)), 2))
