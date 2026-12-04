# Denetim sonuçlarını toplar → rapor/rapor.json
import json, os, glob, re, collections, statistics as st
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ES = json.load(open('mehaz-esleme-v2.json', encoding='utf-8'))
K = {k['id']: k for k in json.load(open('kanit/kanitlar.json', encoding='utf-8'))}
# görsel puanları (yeni tur öncelikli)
G = {}
for f in glob.glob('bulgular2/*.json'):
    g = json.load(open(f, encoding='utf-8'))
    if isinstance(g, list): g = g[0]
    if g.get('gorsel'): G[g['gorsel']] = g
for f in glob.glob('bulgular/parti_*.json'):
    for g in json.load(open(f, encoding='utf-8')): G.setdefault(g['gorsel'], g)
# ikinci göz
S = {}; GIR = {}
for n in range(47):
    for o in json.load(open(f'dogrulama/girdi_{n}.json', encoding='utf-8')): GIR[o['id']] = (n, o)
    for s in json.load(open(f'dogrulama/sonuc_{n}.json', encoding='utf-8')): S[s['id']] = s
# elle kesinden düşürülenler (gerekçeli)
DUS = {
 'r_kabahatler_m29_1_0': 'ikinci göz hafızadan karar verdi',
 'r_izinyon_m5_1_0': 'kanun dosyası bozuk, alıntı elle düzeltildi',
 'r_yontutunsatis_ozet_ozet_1': 'kanun dosyası bozuk harfli',
 'r_kabahatler_m43_1_0': '6136 ile birlikte okunmalı',
 'p44_yoncocukusul_m16_2_0': 'kanun cümlesi kartı tam karşılamıyor',
 'p44_ailekoruma_m5_1_1': 'kanun cümlesi kartı tam karşılamıyor',
 'p45_yardimtoplama_ozet_ozet_0': 'kanun cümlesi kartı tam karşılamıyor',
}
YAZ = ('yazim', 'okunurluk')
KAP = json.load(open('rapor/alinti_kapsama.json', encoding='utf-8')) if os.path.exists('rapor/alinti_kapsama.json') else {}
kesin, elle, tum = [], [], []
for i, s in S.items():
    n, o = GIR[i]; k = K[i]
    r = {'id': i, 'paket': n, 'gorsel': k['gorsel'], 'baslik': k.get('baslik'), 'tur': k['tur'], 'agirlik': k['agirlik'],
         'alinti': k.get('alinti', ''), 'aciklama': k.get('aciklama', ''), 'karar': s['karar'], 'okunan': s.get('okunan', ''),
         'kanun': s.get('kanun_alinti', ''), 'gerekce': s.get('gerekce', ''), 'kirpma': k.get('k_kirpma')}
    tum.append(r)
    if s['karar'] != 'DOGRU': continue
    if i in DUS: r['neden'] = DUS[i]; elle.append(r); continue
    if k['tur'] in YAZ:
        (kesin if k.get('k_kirpma') else elle).append(r)
        if not k.get('k_kirpma'): r['neden'] = 'kırpma yok, gözle bakılmalı'
    elif (s.get('kanun_alinti') or '').strip():
        kap = KAP.get(i, 1.0)
        if kap < 0.6: r['neden'] = f'kanun alıntısı metinde bulunamadı (%{int(kap*100)})'; elle.append(r)
        else: kesin.append(r)
    else:
        r['neden'] = 'kanun cümlesi yok'; elle.append(r)
# kanun başına
ad = {}
for kl, p in ES.items():
    b = os.path.basename(p); b = re.sub(r'\.(txt|md|pdf|htm|html)$', '', b, flags=re.I)
    ad[kl] = re.sub(r'^\d+\.\s*', '', b).strip()
kan = collections.defaultdict(lambda: {'gorsel': 0, 'p': collections.defaultdict(list), 'kesin_yuksek': 0, 'kesin_orta': 0, 'elle': 0})
for g, v in G.items():
    kl = g.split('/')[0]; d = kan[kl]; d['gorsel'] += 1
    for a, x in (v.get('puan') or {}).items():
        try: d['p'][a].append(float(x))
        except: pass
for r in kesin: kan[r['gorsel'].split('/')[0]]['kesin_' + r['agirlik']] += 1
for r in elle: kan[r['gorsel'].split('/')[0]]['elle'] += 1
KAN = []
for kl, d in kan.items():
    KAN.append({'kl': kl, 'ad': ad.get(kl, kl), 'gorsel': d['gorsel'],
                **{a: round(st.mean(x), 2) for a, x in d['p'].items() if x},
                'kesin_yuksek': d['kesin_yuksek'], 'kesin_orta': d['kesin_orta'], 'elle': d['elle']})
KAN.sort(key=lambda x: x.get('genel', 0))
C = collections.Counter(r['karar'] for r in tum)
CA = collections.Counter((r['agirlik'], r['karar']) for r in tum)
out = {'gorsel_sayisi': len(G), 'bulgu_tum': len(K), 'denetlenen': len(tum), 'karar': C,
       'karar_agirlik': {f'{a}/{b}': v for (a, b), v in CA.items()},
       'kesin': sorted(kesin, key=lambda r: (r['agirlik'] != 'yuksek', r['gorsel'])), 'elle': elle, 'kanun': KAN}
json.dump(out, open('rapor/rapor.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('görsel', len(G), 'denetlenen', len(tum), dict(C))
print('kesin', len(kesin), collections.Counter(r['agirlik'] for r in kesin), collections.Counter(r['tur'] for r in kesin))
print('elle', len(elle))
print('ortalama genel', round(st.mean(x.get('genel', 0) for x in KAN), 2))
for x in KAN[:12]: print(x['kl'], x['gorsel'], x.get('genel'), x.get('dogruluk'), x['kesin_yuksek'], x['kesin_orta'])
