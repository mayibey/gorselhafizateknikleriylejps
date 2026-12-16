# Çapraz denetim raporu (2026-12-17)

`npm run denetim` yazar, elle düzenleme.

**Sonuç:** 1 sorun. 22 denetçinin 22 tanesi, kendisine bilerek sokulan hatayı yakaladı.

| Denetim | Bakılan | Sorun |
|---|---|---|
| Her sorunun şıkları, doğru cevabı, açıklaması sağlam mı | 25010 | yok |
| Soru numaraları tek mi, kanunu var mı, künyesi kanunuyla aynı mı | 15961 | yok |
| Denemedeki her soru doğru kanunun doğru maddesine gidiyor mu | 17474 | yok |
| Ek, geçici ve harfli maddeler aynı numaralı maddeyle karışmıyor | 15 | yok |
| Denemelerde kaybolan ya da tekrar eden soru var mı | 9527 | yok |
| Kişinin denemesinde başka branşın ya da rütbesinin kanunu çıkmıyor | 15774 | yok |
| Ekranda yazan soru sayısı ile açılan soru sayısı aynı mı | 449 | yok |
| Her kartın resmi, sesi ve patikadaki yeri var mı | 1504 | yok |
| Genel kültür kartları, resimleri ve testleri birbirine bağlı mı | 627 | yok |
| Mülakat sorularının örnek cevabı, sesi ve videosu yerinde mi | 7871 | yok |
| Sıfır ve ilerlemeli kullanıcı: telefon koduyla baştan sona | 1177 | yok |
| Uygulama güncellenince eski telefondaki ilerleme duruyor, yeni içerik geliyor | 4 | yok |
| Emirde (Ek-1) branşa yazılı, uygulamada olan kanun o branşta görünüyor | 97 | yok |
| Tekrar aralıkları ve zayıf havuz kuralı değişmemiş | 10 | yok |
| Düğmelerin götürdüğü her ekran gerçekten var mı | 279 | yok |
| Ekran yazılarında yasak ifade ve gizli bilgi yok | 158 | yok |
| Telefon ve tarayıcı veri katmanı aynı işlevleri sunuyor | 27 | yok |
| Aramada her madde kendi adıyla bulunuyor, yanlış karta götürmüyor | 1088 | yok |
| Soru ve açıklama ekrana yazılırken hiçbir kelime kaybolmuyor | 9251 | yok |
| Er Meydanı: iki telefona aynı sorular geliyor, her kanunda yeterli soru var | 210 | 1 |
| Mülakat puanı: kendi örnek cevabımız yüksek, ilgisiz cevap düşük alıyor | 172 | yok |
| Seri, belge, geri sayım, isim, telefon, şifre ve kanun adı hesapları | 1666 | yok |
| Unutulmuş özellik bayrağı (ayrı betik) | 1 | yok |
| Soru yazım standardı (ayrı betik) | 1 | yok |

## Sorunlar
- Er Meydanı: iki telefona aynı sorular geliyor, her kanunda yeterli soru var: Taşınır Kültür ve Tabiat Varlıklarını Bulanlara, Haber Verenlere ve Yakalayan Kamu Görevlilerine Verilecek İkramiye ile İlgili Yönetmelik: düelloda 2 soru var

## Kimsenin bakmadığı yerler

### Hiç gözle bakılmamış ekranlar
- ara
- er-meydani
- index
- mevzuat
- sicil
- tatbikat
- +not-found
- admin
- akis
- altin-ozet
- arama
- ayarlar
- brans-sec
- dereceli-kuyruk
- destek
- duyurular
- egitim-plani
- er-meydani-gecmis
- er-meydani-lig
- er-meydani-lobi
- er-meydani-mac
- er-meydani-oda
- er-meydani-siralama
- geri-bildirim
- giris
- kanun-sec
- kitap
- konu
- masa
- mulakat
- oda/[kod]
- onboarding
- oyun/[kod]
- patika
- paywall
- profil-detay
- promo-kod
- rutbe-sec
- sifre-yenile
- sifremi-unuttum
- sinav
- sonuclar
- tanitim
- telefon-giris
- telegram-baglan
- yasal
- zayif-mevziler
- zor-detay

### Bakıldıktan sonra değişmiş ekranlar
- yok

### Otomatik ekran taramasında olmayan ekranlar
- arama
- dereceli-kuyruk
- er-meydani-mac
- er-meydani-oda
- mulakat
- oda/[kod]
- onboarding
- oyun/[kod]

### Hiçbir denetçinin çalıştırmadığı dosyalar
- src/lib/admin.ts
- src/lib/bayat-icerik.ts
- src/lib/belge-isim.ts
- src/lib/brans-context.tsx
- src/lib/brans-kitap.ts
- src/lib/brans-store.ts
- src/lib/deneme-servis.ts
- src/lib/devamet.ts
- src/lib/er-meydani.ts
- src/lib/favori.ts
- src/lib/geri-bildirim.ts
- src/lib/gorev-sahip.ts
- src/lib/gorsel-coz.ts
- src/lib/icerik-kilidi.ts
- src/lib/indirim-hatirlatma.ts
- src/lib/indirim.ts
- src/lib/internet-kapisi.ts
- src/lib/ipuclari.ts
- src/lib/kanun-bolumleri.ts
- src/lib/kanun-ilerleme.ts
- src/lib/madde-etiket.ts
- src/lib/mesgul.ts
- src/lib/modal-erteleme.ts
- src/lib/olcek-yama.ts
- src/lib/olcek.ts
- src/lib/oturum-kilidi.ts
- src/lib/oturum-koruma.ts
- src/lib/ozellik.ts
- src/lib/patika.ts
- src/lib/rutbe-context.tsx
- src/lib/rutbe-store.ts
- src/lib/senkron.ts
- src/lib/sicil-servis.ts
- src/lib/sifre-guvenlik.ts
- src/lib/sinav-ilerleme.ts
- src/lib/sinav-sonuc.ts
- src/lib/siradaki-madde.ts
- src/lib/son-aramalar.ts
- src/lib/surum-en-az.ts
- src/lib/surum.ts
- src/lib/uyelik-context.tsx
- src/lib/uyelik-tazele.ts
- src/lib/yeni-logo.ts
- src/lib/yeni-ui.ts
- src/lib/zayif-veri.ts
- src/db/types.ts
- src/assets/auth-gorselleri.ts
- src/assets/kart-boyutlari.ts
- src/assets/kart-ses-metinleri.ts
- src/assets/oyun-merkezi-html.ts
- src/assets/patika-yolculuk.ts
- src/assets/pdf-viewer.ts

### Yalnız telefonda denenebilenler
- src/lib/anlik-guncelleme.ts
- src/lib/auth-context.tsx
- src/lib/auth.ts
- src/lib/bildirim.ts
- src/lib/cihaz-anahtar.ts
- src/lib/cihaz-kimlik.ts
- src/lib/destek-okundu.ts
- src/lib/destek.ts
- src/lib/dokunus.ts
- src/lib/duyuru.ts
- src/lib/ekran-koruma.ts
- src/lib/ekran-olcek.ts
- src/lib/filigran-durum.ts
- src/lib/gorsel-kaynak.ts
- src/lib/guncelleme.ts
- src/lib/imzali-cache.ts
- src/lib/imzali-url.ts
- src/lib/indirme.ts
- src/lib/istemci-surum.ts
- src/lib/mulakat-dinle.ts
- src/lib/mulakat-kayit.ts
- src/lib/mulakat-ses.ts
- src/lib/ota.ts
- src/lib/oyun-kayit.ts
- src/lib/oyun-kaynak.ts
- src/lib/promo.ts
- src/lib/satinalma.ts
- src/lib/ses-hiz.ts
- src/lib/ses-kaynak.ts
- src/lib/ses-metni.ts
- src/lib/ses-olcumu.ts
- src/lib/ses-onbellek.ts
- src/lib/ses-tercih.ts
- src/lib/sifreleme.ts
- src/lib/skia-var.ts
- src/lib/supabase.ts
- src/lib/takip-izni.ts
- src/lib/telegram-kod.ts
- src/lib/uzak-ayar.ts
- src/lib/yatay.ts
