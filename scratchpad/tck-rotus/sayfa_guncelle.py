import re
from PIL import Image
H=open('sayfa/tck-rotus.html',encoding='utf-8').read()
H=re.sub(r'<div class="zoom">.*?</div>\n?','',H,flags=re.S)
H=H.replace('<details><summary>Kartın tamamını yan yana gör</summary>','').replace('</div></details>','</div>')
H=H.replace('loading="lazy" src','loading="lazy" decoding="async" src')
yeni=[
("tck_m1_1","Madde 1","Kanunun amacı","Eksik ifade","“TÜRLERİ DÜZENLER” neyin türü olduğunu söylemiyordu, “CEZA TÜRLERİNİ DÜZENLER” oldu."),
("tck_m38_1","Madde 38","Azmettirme","Anlaşılmaz ifade","“BOŞ BALONA SUÇ FİKRİ EKMEK” anlaşılmıyordu, “BAŞKASINDA SUÇ KARARI DOĞURMAK” oldu. Azmettirme tam olarak budur."),
("tck_m39_1","Madde 39","Yardım etme","Anlaşılmaz ifade","“SÜRER (BÜYÜK)” ve “İTER (KÜÇÜK)” bir şey anlatmıyordu. “ASİL FAİL: İŞLER (TAM CEZA)” ve “YARDIM EDEN: DESTEKLER (İNDİRİMLİ)” oldu. Alttaki “YARISI İNER” de “CEZA YARIYA İNER” oldu."),
("tck_m251_1","Madde 251","Denetim görevinin ihmali","Yanıltıcı ifade","Sağ kutuda “İHMALDEN GÖZ YUMAR” yazıyordu; soldaki kasten göz yummayla karışıyordu. “DENETİMİ İHMAL EDER” oldu."),
("tck_m253_1","Madde 253","Tüzel kişiler hakkında güvenlik tedbiri","Eksik ifade","“rüşvetten yarar → tedbir” yarımdı, “tüzel kişiye güvenlik tedbiri” oldu."),
("tck_m254_1","Madde 254","Etkin pişmanlık","Eksik ifade","“MAKAM ÖĞRENMEDEN TESLİM” sonucu söylemiyordu, “MAKAM ÖĞRENMEDEN TESLİM EDENE CEZA YOK” oldu."),
("tck_m259_1","Madde 259","Kamu görevlisinin ticareti","Telgraf üslubu","Alt satırdaki “mal-hizmet” ve “veya para” yarımdı. “mal veya hizmet” ve “ya da adli para cezası” oldu."),
("tck_m262_1","Madde 262","Kamu görevinin usulsüz üstlenilmesi","Yanlış terim","İki yerde “TERK ET EMRİ” yazıyordu, doğru terim olan “TERK EMRİ” oldu."),
("tck_m318_1","Madde 318","Halkı askerlikten soğutma","Eksik ifade","“MEGAFON: SOĞUTMA” neyden soğutulduğunu söylemiyordu, “ASKERLİKTEN SOĞUTMA” oldu. Alt satırdaki “6 ay-2 yıl” da “6 aydan 2 yıla kadar hapis” oldu."),
("tck_m319_1","Madde 319","Askerleri itaatsizliğe teşvik","Anlaşılmaz ifade","“İSYAN DÜDÜĞÜ: TAHRİK” yerine “İTAATSİZLİĞE TAHRİK” yazıldı. Alt satırdaki “Askeri” de “Askerî” oldu."),
("tck_m321_1","Madde 321","Savaş zamanında emirlere uymama","Eksik ifade","“BİLEREK AYKIRI” yarımdı, “BİLEREK UYMAMA” oldu."),
]
def kaydet(src,dst):
    im=Image.open(src).convert('RGB'); w=620; im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); im.save(dst,'WEBP',quality=82)
parcalar=[]
for i,(k,no,ad,tur,acik) in enumerate(yeni,start=11):
    kaydet(f'../../assets/kartlar/tck/{k}.webp',f'sayfa/g/{k}_once.webp'); kaydet(f'cikti/{k}.png',f'sayfa/g/{k}_sonra.webp')
    parcalar.append(f'<article class="kart"><header><p class="no">{i:02d} · {no}</p><h2>{ad}</h2><span class="tur">{tur}</span></header>\n<p class="acik">{acik}</p><div class="tam"><figure><figcaption>Uygulamadaki</figcaption><img loading="lazy" decoding="async" src="g/{k}_once.webp" alt="{no} kart, uygulamadaki"></figure><figure class="s"><figcaption>Düzeltilmiş</figcaption><img loading="lazy" decoding="async" src="g/{k}_sonra.webp" alt="{no} kart, düzeltilmiş"></figure></div></article>')
H=H.replace('<section class="yok">','\n'.join(parcalar)+'\n<section class="yok">')
H=re.sub(r'<p class="giris">.*?</p>','<p class="giris">21 kartta yazı hatası, eksik ya da anlaşılmayan ifade düzeltildi. Görselin geri kalanına dokunulmadı; yalnız o yazı silindi ve yerine benzer harfle doğrusu yazıldı. Uygulamada hiçbir şey değişmedi.</p>',H,flags=re.S)
H=re.sub(r'<p class="ozet">.*?</p>','<p class="ozet">Her kartta solda uygulamadaki hâli, sağda düzeltilmiş hâli tam boy duruyor. Telefonda alt alta görünür.</p>',H,flags=re.S)
H=H.replace('<li>Terazi bulunan kartlar ayrı karar bekliyor.</li>','<li>Madde 2’deki “İDARE İŞLEMİ” ve “GÜVENLİK TEDBİRİ” tabelaları eğik ve zincirli; rötuş iz bırakır. “Güvenlik tedbiri yok” gibi okunması yanıltıcı, yeniden üretilmeli.</li>\n<li>Madde 39’daki “AĞ. MÜEBBET” kısaltması kutuya tam yazılınca sığmıyor; kısaltma kaldı.</li>\n<li>Madde 5 “AYNI KÖK AYNI SU” bir benzetme, Madde 43’teki suç listesi de karışık; rötuşla düzelmez.</li>\n<li>Terazi bulunan kartlar ayrı karar bekliyor.</li>')
open('sayfa/tck-rotus.html','w',encoding='utf-8').write(H)
print(H.count('<article'), H.count('zoom'), H.count('details'))
