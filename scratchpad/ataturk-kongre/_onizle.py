import json,html
from playwright.sync_api import sync_playwright
K=json.load(open('kartlar.json',encoding='utf8'));k=K[2]
T=[('Millî Mücadele\'nin amacı ve yöntemi','Amasya Genelgesi','Sivas Kongresi'),('Millî egemenliğe giden ilk adım','Amasya Genelgesi','Erzurum Kongresi'),('Manda ve himayenin ilk kez reddi','Erzurum Kongresi','Sivas Kongresi'),('Manda ve himayenin kesin olarak reddi','Sivas Kongresi','Erzurum Kongresi'),('Geçici hükûmetten ilk kez söz edilmesi','Erzurum Kongresi','Amasya Görüşmeleri'),('Cemiyetlerin tek çatıda birleşmesi','Sivas Kongresi','Erzurum Kongresi'),('İstanbul\'un Temsil Heyeti\'ni tanıması','Amasya Görüşmeleri','Amasya Genelgesi')]
css="""*{box-sizing:border-box;margin:0}body{background:#8a8a8a;font-family:Inter,'Segoe UI',Arial;color:#1F2A22;display:flex;gap:20px;width:1290px}
.t{width:416px;height:900px;background:#F8F2E4;padding:22px 16px;overflow:hidden}h1{font:700 25px 'Playfair Display',Georgia,serif;color:#173F2A;margin-bottom:14px}
.k{background:#FFFBF2;border:1px solid #E9DFC6;border-radius:18px;padding:14px;margin-bottom:12px;box-shadow:0 2px 6px rgba(31,42,34,.07)}
img{width:100%;border-radius:14px;display:block}p{font-size:15.5px;line-height:1.5}small{color:#5F5A4C;font-size:13px}.c{background:#FCF1D2;border-color:#E8CF86}.c b{color:#7A5A0A}
.s{display:flex;gap:10px;align-items:center;margin-bottom:9px;padding:11px}.n{width:32px;height:32px;border-radius:50%;background:#F5E3A6;font-weight:800;display:grid;place-items:center;color:#173F2A;flex:none}
.r{padding:9px 0;border-top:1px solid #EFE6D0;font-size:14px}.r b{color:#1E6B43}.r i{font-style:normal;color:#A3281E}"""
e=html.escape
H=f"<style>{css}</style><div class=t><h1>Kongreler ve Misak-ı Millî</h1>"+''.join(f"<div class='k s'><div class=n>{x['no']}</div><div><b>{e(x['baslik'])}</b><br><small>{e(x['tarih'])}</small></div></div>" for x in K)
H+="<div class='k s'><div class=n>7</div><div><b>Karıştırılanlar</b><br><small>Sınavda birbirine karışan olaylar, tek sayfa</small></div></div></div>"
H+=f"<div class=t><h1>{e(k['baslik'])}</h1><div style='height:610px;display:flex;justify-content:center;margin-bottom:12px'><img src='data:image/png;base64,@@' style='height:610px;width:auto'></div><div class='k c'><b>Aklına çivile</b><p>{e(k['civi'])}</p></div></div>"
H+="<div class=t><h1>Karıştırılanlar</h1><div class=k>"+''.join(f"<div class=r>{e(a)}<br><b>✓ {e(d)}</b> &nbsp; <i>✕ {e(y)} değil</i></div>" for a,d,y in T)+"</div><div class=k><small>Örnek soru</small><p style='margin-top:4px'>Aşağıdakilerden hangisi Misak-ı Millî'nin maddeleri arasında <u>yer almaz</u>?</p><p style='margin-top:8px;font-size:14px'>A) Batı Trakya için halk oylaması<br>B) Boğazların ticarete açılması<br><b style='color:#1E6B43'>C) Egemenliğin millete ait olması</b><br>D) Azınlık haklarının karşılıklı tanınması<br>E) Mali ve adli sınırlamaların reddi</p></div></div>"
import base64
H=H.replace('@@',base64.b64encode(open('erzurum-3.png','rb').read()).decode())
with sync_playwright() as p:
  b=p.chromium.launch(channel='msedge');g=b.new_page(viewport={'width':1290,'height':900},device_scale_factor=1.6);g.set_content(H);g.wait_for_timeout(900)
  print(g.evaluate("[...document.querySelectorAll('.t')].map(x=>x.scrollHeight)"));g.screenshot(path='ornek-konu.png');b.close()
