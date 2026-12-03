import json,re,sys,io,html,runpy
sys.path.insert(0,r"D:\Mevzu\ortak\anlatim")
import anlatim_denetci as d
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding="utf-8")
src=open("karne.py",encoding="utf-8").read()
blok=src[src.index("D = ["):]
blok=blok[:blok.index("\n]")+2]
ns={};exec(blok,ns);D=ns["D"]
eski=json.load(open("ses.json",encoding="utf-8"));yeni=json.load(open("kisa.json",encoding="utf-8"));notlar=json.load(open("notlar_kisa.json",encoding="utf-8"))
def anahtar(k):
    for a in (k,"tck_"+k,"tck_"+k+"_1"):
        if a in eski: return a
sira=[];bulunamayan=[]
for row in D:
    a=anahtar(row[0])
    if a: sira.append((a,row[1]))
    else: bulunamayan.append(row[0])
kalan=[k for k in eski if k not in dict(sira)]
print("D",len(D),"eslesen",len(sira),"bulunamayan",bulunamayan,"kalan",kalan)
for k in kalan: sira.append((k,k))
e=html.escape
def olc(m):
    r=d.denetle(m);return r
T={"e":[0,0,0,0,0,0],"y":[0,0,0,0,0,0]}
kart=[]
for i,(k,ad) in enumerate(sira):
    re_,ry=d.denetle(eski[k]),d.denetle(yeni[k])
    for t,r in(("e",re_),("y",ry)):
        T[t][0]+=r["kelime"];T[t][1]+=r["cumle"];T[t][2]+=len(r["uzun20"]);T[t][3]+=len(r["noktali_virgul"]);T[t][4]+=len(r["iki_nokta_tanim"]);T[t][5]+=r["atesman"]
    def satir(r): return f'{r["kelime"]} kelime · {r["cumle"]} cümle · cümle başına {str(r["ort"]).replace(".",",")} kelime · uzun cümle {len(r["uzun20"])} · noktalı virgül {len(r["noktali_virgul"])}'
    nt=f'<p class="not"><b>İçerik notu.</b> {e(notlar[k])}</p>' if k in notlar else ""
    kart.append(f'''<section class="kart{' notlu' if k in notlar else ''}" id="k{i}"><h2>{e(ad)}</h2>{nt}<div class="iki"><div class="yan eski"><h3>Eski hâli</h3><p class="olcu">{satir(re_)}</p><p class="metin">{e(eski[k])}</p></div><div class="yan yeni"><h3>Kısa yeni hâli (örnek)</h3><p class="olcu">{satir(ry)}</p><p class="metin">{e(yeni[k])}</p></div></div></section>''')
n=len(sira)
def v(x): return str(x).replace(".",",")
oz=[("Toplam kelime",T["e"][0],T["y"][0]),("Toplam cümle",T["e"][1],T["y"][1]),("Cümle başına kelime",v(round(T["e"][0]/T["e"][1],1)),v(round(T["y"][0]/T["y"][1],1))),("Yirmi kelimeyi aşan cümle",T["e"][2],T["y"][2]),("Noktalı virgülle zincirleme",T["e"][3],T["y"][3]),("İki noktayla tanım",T["e"][4],T["y"][4]),("Okunabilirlik puanı (Ateşman, yüksek olan kolay)",v(round(T["e"][5]/n,1)),v(round(T["y"][5]/n,1)))]
print(oz)
ozet="".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>" for a,b,c in oz)
sec="".join(f'<option value="k{i}">{e(ad)}</option>' for i,(k,ad) in enumerate(sira))
css='''
:root{--bg:#F7F3EA;--kart:#FFFCF5;--fg:#1B2A4A;--sol:#6E6047;--cizgi:#E7DCC7;--altin:#B88917;--altinyuz:#F3E7C1;--lac:#0B1F3A;--eskiyuz:#F4EDE0;--yesil:#2E7D32;--amber:#8A5A12}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0E1626;--kart:#16223A;--fg:#EDE6D6;--sol:#B9AD93;--cizgi:#2B3A58;--altin:#D9B64A;--altinyuz:#2E2A1A;--lac:#F3E7C1;--eskiyuz:#121C30;--yesil:#7CC481;--amber:#E0B46A;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0E1626;--kart:#16223A;--fg:#EDE6D6;--sol:#B9AD93;--cizgi:#2B3A58;--altin:#D9B64A;--altinyuz:#2E2A1A;--lac:#F3E7C1;--eskiyuz:#121C30;--yesil:#7CC481;--amber:#E0B46A;color-scheme:dark}
body{background:var(--bg);color:var(--fg);font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.6;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:24px 64px}
.sar{max-width:1100px;margin:0 auto}
h1{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:clamp(28px,5vw,40px);line-height:1.15;margin:0 0 8px;color:var(--lac);text-wrap:balance}
.alt{color:var(--sol);max-width:65ch;margin:0 0 20px}
table{border-collapse:collapse;width:100%;background:var(--kart);border:1px solid var(--cizgi);border-radius:12px;overflow:hidden;font-size:15px}
th,td{padding:10px 12px;text-align:left;border-bottom:1px solid var(--cizgi)}
th{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--sol)}
td:nth-child(2),td:nth-child(3),th:nth-child(2),th:nth-child(3){text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
td:nth-child(3){font-weight:700;color:var(--yesil)}
tr:last-child td{border-bottom:0}
.tablo{overflow-x:auto}
.uyari{background:var(--altinyuz);border:1px solid var(--cizgi);border-radius:12px;padding:12px 14px;margin:16px 0;font-size:15px}
.uyari ul{margin:6px 0 0;padding-left:20px}
.arac{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0;align-items:center}
select,button{font:inherit;font-size:15px;padding:10px 12px;border-radius:10px;border:1px solid var(--cizgi);background:var(--kart);color:var(--fg);max-width:100%;min-width:0}
button[aria-pressed="true"]{background:var(--lac);color:var(--bg);border-color:var(--lac)}
.kart{background:var(--kart);border:1px solid var(--cizgi);border-radius:14px;padding:16px;margin:16px 0;scroll-margin-top:12px}
.kart h2{font-size:18px;font-weight:800;margin:0 0 10px;color:var(--lac)}
.iki{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.yan{min-width:0;border-radius:10px;padding:12px}
.eski{background:var(--eskiyuz)}
.yeni{border:1px solid var(--altin)}
.yan h3{font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin:0 0 4px;color:var(--sol)}
.yeni h3{color:var(--altin)}
.olcu{font-size:12.5px;color:var(--sol);margin:0 0 10px;font-variant-numeric:tabular-nums}
.metin{margin:0;max-width:65ch}
.not{background:var(--altinyuz);border-left:3px solid var(--amber);border-radius:6px;padding:8px 12px;margin:0 0 12px;font-size:14.5px}
@media (max-width:760px){.iki{grid-template-columns:1fr}}
'''
js='''
const s=document.getElementById('git');s.addEventListener('change',()=>{const el=document.getElementById(s.value);if(el)el.scrollIntoView({behavior:'smooth'})});
const b=document.getElementById('notlu');b.addEventListener('click',()=>{const a=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',a);document.querySelectorAll('.kart').forEach(k=>{k.hidden=a&&!k.classList.contains('notlu')})});
'''
sayfa=f'''<title>TCK Anlatım Karşılaştırma</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap">
<style>{css}</style>
<div class="sar">
<h1>Türk Ceza Kanunu anlatımları, eski ve yeni yan yana</h1>
<p class="alt">Elli dört kartın ses metni kısa ölçüyle örnek olarak yeniden yazıldı. Uygulamadaki metne ve sese dokunulmadı. Solda bugünkü hâli, sağda kısa yeni hâli var.</p>
<div class="tablo"><table><thead><tr><th>Ölçüm</th><th>Eski</th><th>Yeni</th></tr></thead><tbody>{ozet}</tbody></table></div>
<div class="uyari"><b>Bilmeniz gerekenler</b><ul>
<li>Yeni metinler kısa tutuldu. Görsel anlatılmıyor, yalnız son cümlede hatırlatılıyor. Aynı bilgi iki kez söylenmiyor.</li>
<li>Sayılar denetçi programıyla ölçüldü. Okunabilirlik puanı yalnız kısalığı ölçer, anlatımın iyi olduğunu tek başına kanıtlamaz.</li>
<li>{len(notlar)} kartta içerikle ilgili şüphe var. Bunlar sarı notla işaretlendi ve kanun metniyle karşılaştırılmadı.</li>
<li>Yeni metinlerdeki yasal bilgi eskisinden alındı. Kanun metniyle ayrıca karşılaştırılmadı.</li></ul></div>
<div class="arac"><select id="git" aria-label="Karta git"><option value="">Karta git…</option>{sec}</select><button id="notlu" aria-pressed="false">Yalnız içerik notu olanlar</button></div>
{"".join(kart)}
</div><script>{js}</script>'''
open("tck-anlatim-karsilastirma.html","w",encoding="utf-8").write(sayfa)
print(len(sayfa))
