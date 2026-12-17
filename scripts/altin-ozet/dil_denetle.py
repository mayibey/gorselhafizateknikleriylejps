# Altın Özet dil denetçisi: bozuk, kesik, telgraf, yarım sayfalık kartları bulur.  python dil_denetle.py [kitap ...] [--dok KANUN]
import re, sys, glob, os, json, collections
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ozet_ortak import *
YUKLEM = re.compile(r"(?:[ıiuü]r|[ae]r|[ae]z|m[ae]z|[dt][ıiuü]r(?:ler|lar)?|[dt][ıiuü]|l[ae]r|y[ae]k|y[ou]r|ır|m[ıiuü]ş(?:t[ıiuü]r)?|bilir|şart(?:tır)?|gerekir|yok(?:tur)?|var(?:dır)?|değil(?:dir)?|olur|sayılır|edilir|s[ıiuü]n)(?:lar|ler)?$", re.I)
def temiz(t): return re.sub(r'\s+', ' ', re.sub(r'[*`]', '', re.sub(r'\((?:[^()]|\([^)]*\))*\)', '', t))).strip()
def sorun(b, h, n='', tz=''):
    o = []; H = temiz(h)
    cs = [c.strip(' .;:"”') for c in re.split(r'(?<=[a-zçğıöşü0-9)"”])[.!?]\s+(?=[A-ZÇĞİÖŞÜ"“0-9])|;\s', H) if c.strip()]
    if cs:
        u = max(len(c.split()) for c in cs)
        if u > 45: o.append(f'uzun{u}')
        kopuk = [c for c in cs if len(c.split()) >= 2 and not YUKLEM.search(c.split(':')[0].strip() if False else c)]
        if kopuk: o.append('yüklemsiz')
    if H.count(';') >= 3: o.append('noktalı virgül')
    if re.search(r'[→⇒=≠+]|(?<!\d)/(?!\d)\s|\s/\s', H): o.append('simge')
    if re.search(r'—|–(?!\d)', H): o.append('uzun tire')
    if re.search(r'…|\.\.\.', H): o.append('kesik')
    if re.search(r'\b(?:İPC|APC|AKK|vb|vs|örn|bkz|md|fık|müt|hk|Gn|Bşk|Yrd|Müd|Komsn|Kur\.)\b', H): o.append('kısaltma')
    return o
if __name__ == '__main__':
    arg = [a for a in sys.argv[1:] if not a.startswith('--')]
    gor = {}; top = collections.Counter(); kit = {}
    for f in sorted(glob.glob(IC + 'ozet_*.md')):
        ad = os.path.basename(f)[5:-3]
        if ad in 'ABCD' or (arg and ad not in arg): continue
        n_ = k_ = 0; tur = collections.Counter(); kan = collections.Counter()
        for bolum in re.split(r'(?m)^(?=## )', oku(f))[1:]:
            for x in noktalar(bolum):
                z = bol(x[1]); s = sorun(z['b'], z['h'], z['n']); n_ += 1
                if s: k_ += 1; kan[bolum_ad(bolum)[:40]] += 1
                for t in s: tur[re.sub(r'\d+$', '', t)] += 1
                if '--dok' in sys.argv and s: print(ad, '|', bolum_ad(bolum)[:30], '|', ','.join(s), '|', z['b'], '—', temiz(z['h'])[:220])
        print(f'{ad:14} kart {n_:5} sorunlu {k_:5} %{100*k_//max(1,n_)}', dict(tur))
        if '--kanun' in sys.argv: print('    ', dict(kan))
