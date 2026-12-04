import json, os, io, base64, html, collections, sys
from PIL import Image
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R = json.load(open('rapor/rapor.json', encoding='utf-8'))
O = json.load(open('kontrol/opus_kiyas.json', encoding='utf-8'))
E = lambda s: html.escape(str(s or ''))
TUR = {'yanlis_hukum': 'Yanlış hüküm', 'eksik_unsur': 'Eksik unsur', 'yazim': 'Yazım', 'ogreticilik': 'Öğreticilik', 'uydurma': 'Uydurma', 'okunurluk': 'Okunurluk'}
def img(p):
    if not p or not os.path.exists(p): return ''
    im = Image.open(p).convert('RGB'); im.thumbnail((620, 420))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=72)
    return f'<img loading="lazy" alt="görsel kesiti" src="data:image/jpeg;base64,{base64.b64encode(b.getvalue()).decode()}">'
def kart(r, resim):
    return f'''<article class="b"><div class="bh"><span class="tag t-{r['tur']}">{TUR.get(r['tur'], r['tur'])}</span><code>{E(r['gorsel'])}</code></div>
{img(r['kirpma']) if resim else ''}
<p class="al">Görselde: <q>{E(r['alinti'])}</q></p><p>{E(r['aciklama'])}</p>
{f'<p class="kn">Kanun: <q>{E(r["kanun"][:300])}</q></p>' if r['kanun'] and r['tur'] not in ('yazim','okunurluk') else ''}</article>'''
C = R['karar']; KS = R['kesin']
yuk = [r for r in KS if r['agirlik'] == 'yuksek']; ort = [r for r in KS if r['agirlik'] == 'orta']
tc = collections.Counter(r['tur'] for r in KS)
satir = ''.join(f"<tr><td>{E(k['ad'])}<small>{E(k['kl'])}</small></td><td>{k['gorsel']}</td><td class='n {'d' if k.get('genel',10)<7.6 else ''}'>{k.get('genel','–')}</td><td class=n>{k.get('dogruluk','–')}</td><td class=n>{k.get('yazim','–')}</td><td class=n>{k.get('ogreticilik','–')}</td><td class=n>{k['kesin_yuksek'] or ''}</td><td class=n>{k['kesin_orta'] or ''}</td></tr>" for k in R['kanun'])
grp = collections.defaultdict(list)
for r in ort: grp[r['gorsel'].split('/')[0]].append(r)
ortak = ''.join(f"<details><summary>{E(kl)} <b>{len(v)}</b></summary>{''.join(kart(r, False) for r in v)}</details>" for kl, v in sorted(grp.items(), key=lambda x: -len(x[1])))
elle = ''.join(f"<li><code>{E(r['gorsel'])}</code> — {E(r['aciklama'][:140])} <i>({E(r.get('neden'))})</i></li>" for r in R['elle'])
yo = [(x['gorsel'], b) for x in O for b in x['yalniz_opus']]
opus = ''.join(f"<li><code>{E(g)}</code> — {E(b['aciklama'][:170])}</li>" for g, b in yo)
oo = sum(x['opus_puan'] for x in O) / len(O); so = sum(x['sonnet_puan'] for x in O) / len(O)
MEH = ['ailekoruma m.17-18', 'disiplin m.1, m.25 ve (4) sayılı çizelge', 'il idaresi m.8, 13, 66', 'sözleşmeli astsubay m.17-18', 'sözleşmeli subay yön. m.16-19, 23-25', 'toplantı-gösteri m.9, 10, 14, 29', 'ateşli silahlar yön. m.11', 'kum-çakıl yön. m.10', 'kültür-tabiat m.51 sonrası', 'vatandaşlık yön.: yalnız m.3, 5, 10, 12 var', 'tütün satış yön. ve izin yön.: dosya harfleri bozuk', '2559: metin eksik', '2911: m.9-10, 13-21, 28-34 yok']
H = f'''<title>Kart Görseli Denetimi</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Playfair+Display:wght@700&display=swap">
<style>
:root{{--bg:#F7F3EA;--card:#FFFCF5;--line:#E7DCC7;--fg:#1B2A4A;--soft:#6E6047;--navy:#0B1F3A;--gold:#C9A227;--red:#C00000;--goldbg:#F3E7C1;--green:#2E7D32;--amber:#8A5A12}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#0E1726;--card:#16223A;--line:#2A3A58;--fg:#E9E3D6;--soft:#B9AE96;--navy:#E9E3D6;--gold:#D9B847;--red:#FF6B6B;--goldbg:#2C2A1E;--green:#6FCF73;--amber:#E0A84A;color-scheme:dark}}}}
:root[data-theme="dark"]{{--bg:#0E1726;--card:#16223A;--line:#2A3A58;--fg:#E9E3D6;--soft:#B9AE96;--navy:#E9E3D6;--gold:#D9B847;--red:#FF6B6B;--goldbg:#2C2A1E;--green:#6FCF73;--amber:#E0A84A;color-scheme:dark}}
body{{background:var(--bg);color:var(--fg);font:15px/1.55 Inter,system-ui,sans-serif;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:24px 60px}}
main{{max-width:880px;margin:auto}} h1,h2{{font-family:"Playfair Display",Georgia,serif;color:var(--navy);text-wrap:balance}} h1{{font-size:2rem;margin:.2em 0}} h2{{margin-top:2.2em;border-bottom:2px solid var(--gold);padding-bottom:.2em}}
.lead{{color:var(--soft);max-width:65ch}} .grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:18px 0}}
.s{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px}} .s b{{display:block;font-size:1.6rem;font-weight:800}} .s span{{color:var(--soft);font-size:.85rem}}
.tw{{overflow-x:auto}} table{{border-collapse:collapse;width:100%;font-size:.88rem}} th,td{{padding:6px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}} th{{color:var(--soft);font-weight:600;font-size:.78rem;text-transform:uppercase;letter-spacing:.04em}}
td small{{display:block;color:var(--soft);font-size:.75rem}} .n{{text-align:right;font-variant-numeric:tabular-nums}} .d{{color:var(--red);font-weight:800}}
.b{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:12px 0;min-width:0}} .b img{{display:block;border-radius:8px;margin:8px 0;max-width:100%}}
.bh{{display:flex;gap:8px;align-items:center;flex-wrap:wrap}} code{{font-size:.8rem;color:var(--soft);word-break:break-all}} .al q{{font-weight:600}} .kn{{color:var(--soft);font-size:.86rem;border-left:3px solid var(--gold);padding-left:8px}}
.tag{{font-size:.72rem;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--goldbg);color:var(--amber)}} .t-yanlis_hukum,.t-uydurma{{background:var(--red);color:#fff}}
details{{background:var(--card);border:1px solid var(--line);border-radius:10px;margin:8px 0;padding:8px 12px}} summary{{cursor:pointer;font-weight:600}} summary b{{color:var(--red)}} li{{margin:.35em 0}}
.not{{background:var(--goldbg);border-radius:10px;padding:10px 14px}}
</style>
<main>
<h1>Kart Görseli Denetimi</h1>
<p class="lead">Müşterek kanunlar + Jandarma branşı. {R['gorsel_sayisi']} görsel tek tek açıldı, puanlandı. Bulunan her ciddi hata ikinci, bağımsız bir gözle kanun metnine karşı yeniden sınandı. <b>Hiçbir içerik değiştirilmedi</b>; bu yalnız ölçüm.</p>
<div class="grid">
<div class="s"><b>{R['gorsel_sayisi']}</b><span>görsel puanlandı</span></div>
<div class="s"><b>8,0</b><span>ortalama genel puan (10 üzerinden)</span></div>
<div class="s"><b style="color:var(--red)">{len(yuk)}</b><span>ağır hata (sınavda yanlış öğretir)</span></div>
<div class="s"><b>{len(ort)}</b><span>orta hata (eksik / yanıltıcı)</span></div>
<div class="s"><b>%{round(100*C['YANLIS_ALARM']/R['denetlenen'])}</b><span>ilk denetimin yanlış alarmı (ayıklandı)</span></div>
</div>
<p class="not">Doğrulanan 393 hatanın türü: yanlış hüküm {tc['yanlis_hukum']}, eksik unsur {tc['eksik_unsur']}, yazım {tc['yazim']}, öğreticilik {tc['ogreticilik']}, uydurma {tc['uydurma']}, okunurluk {tc['okunurluk']}.</p>

<h2>Nasıl ölçüldü</h2>
<ol>
<li>Her görsel ayrı bir denetçiye verildi (en fazla 10 görsel), görseli açıp kendi gözüyle okudu, şüphede kanun dosyasında maddeyi buldu.</li>
<li>Her bulgu için makine okuması (OCR) ile görselden kırmızı çerçeveli kesit alındı: iddia görselde gerçekten var mı.</li>
<li>Yüksek ve orta {R['denetlenen']} bulgu, iddiayı görmeyen ikinci bir denetçiye "çürütmeye çalış" diye verildi. Yazım iddiaları gizlendi; ikinci göz yazıyı kendisi okudu.</li>
<li>Kanun cümlesi alıntılanmadan "hata var" denemez. Alıntılar kanun metninde kelime kelime arandı; tutmayanlar kesin listeden çıkarıldı.</li>
<li>Sonuç: {C['DOGRU']} doğrulandı, {C['YANLIS_ALARM']} yanlış alarm çıktı, {C['BELIRSIZ']} belirsiz kaldı. Raporda yalnız sağlam kanıtlılar "kesin" sayıldı.</li>
<li>40 görsellik örneklem en güçlü modelle (Opus) baştan denetlendi: ortalama {oo:.1f} / ilk denetim {so:.1f}. İlk denetim biraz sert puanlıyor; Opus 8 bulgu fazla, ilk denetim 20 bulgu fazla buldu.</li>
</ol>

<h2>Kanun kanun puanlar</h2>
<p class="lead">En düşükten yükseğe. Kırmızı = 7,6 altı.</p>
<div class="tw"><table><thead><tr><th>Kanun</th><th>Görsel</th><th>Genel</th><th>Doğruluk</th><th>Yazım</th><th>Öğretici</th><th>Ağır</th><th>Orta</th></tr></thead><tbody>{satir}</tbody></table></div>

<h2>Ağır hatalar ({len(yuk)})</h2>
<p class="lead">Kırmızı çerçeve hatanın görseldeki yerini gösterir.</p>
{''.join(kart(r, True) for r in yuk)}

<h2>Orta hatalar ({len(ort)})</h2>
<p class="lead">Kanuna göre gruplu; açmak için dokunun.</p>
{ortak}

<h2>Elle bakılacaklar ({len(R['elle'])})</h2>
<p class="lead">İkinci göz "hata var" dedi ama kanıt zayıf: kanun cümlesi yok, kanun dosyası bozuk ya da kesit yok.</p><ul>{elle}</ul>

<h2>Örneklemde yalnız Opus'un bulduğu ({len(yo)})</h2>
<p class="lead">İlk denetim bunları kaçırdı; ikinci gözden geçmediler.</p><ul>{opus}</ul>

<h2>Kanun metni eksik ya da bozuk olanlar</h2>
<p class="lead">Bu maddelerin kartlarında hukuki doğruluk ölçülemedi; düzgün metin bulunursa yeniden bakılmalı.</p><ul>{''.join(f'<li>{E(m)}</li>' for m in MEH)}</ul>
</main>'''
os.makedirs('rapor', exist_ok=True)
open('rapor/denetim-raporu.html', 'w', encoding='utf-8').write(H)
print('boyut KB', os.path.getsize('rapor/denetim-raporu.html') // 1024)
