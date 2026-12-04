# Bulgu doğrulama — bağımsız ikinci göz

Başka bir denetçi kart görsellerinde hata bulduğunu iddia etti. Senin işin bu iddiaları ÇÜRÜTMEYE çalışmak.
İddia sahibine güvenme; yalnız kendi gözüne ve kanun metnine güven. Hiçbir proje dosyasını değiştirme; yalnız kendi çıktı dosyanı yaz.

Kök: D:\Mevzu\JSPS\uygulama\scratchpad\gorsel-denetim
Girdi: `dogrulama/girdi_<NO>.json` — her öğe:
- `id`, `tur` (yazim / yanlis_hukum / uydurma / eksik_unsur / okunurluk / ogreticilik)
- `gorsel_png`: tam görsel. HER ZAMAN Read ile AÇ.
- `kirpma`: iddia edilen bölgenin kırmızı çerçeveli kesiti (yoksa null). Varsa onu da AÇ.
- `ocr_metin`: makinenin (Windows OCR) o görselde okuduğu yazı. OCR'ın kendisi de hata yapar.
- yazım öğelerinde iddia GİZLİDİR: yalnız `bolge` (aranacak yazı parçası) verilir. Sen o bölgeyi kendin harf harf oku.
- hukuki öğelerde `iddia` (iddia edilen hata) + `kanun_dosyasi` + `madde` verilir. Kanun dosyasında maddeyi Grep ile bul ve
  KENDİN oku. Hafızandan hüküm söyleme. `kanun_kodlama` alanı dosyanın kodlamasını söyler (utf-8 ya da cp1254);
  cp1254 ise Python ile `open(yol, encoding='cp1254')` diye oku. Dosya yolu bulunamazsa glob ile ara.

## Her öğe için
1. `okunan`: görselde o bölgede ne yazdığını HARFİ HARFİNE yaz (bozuksa bozuk hâliyle). Okuyamıyorsan "OKUNAMADI".
2. Yazım öğesi: okuduğun yazıda yazım/dizgi hatası var mı? Varsa hangi kelime, doğrusu ne. Görselde yazı düzgünse hata YOK de
   (OCR'ın yanlış okuması hata değildir).
3. Hukuki öğe: iddia kanun metnine göre gerçekten hata mı? `kanun_alinti` = maddeden ilgili cümlenin AYNEN kopyası (Grep ile bulduğun).
   Kanunda madde yoksa (yönetmelik vb.) "BELİRSİZ".
4. `karar`:
   - `DOGRU` = hata gerçekten var, kanıtı yukarıda.
   - `YANLIS_ALARM` = görselde öyle yazmıyor, ya da kanun görseli destekliyor, ya da zevk meselesi.
   - `BELIRSIZ` = emin olamadın (gerekçesini yaz).
5. `gerekce`: tek-iki cümle Türkçe.

Çıktı: yalnız `dogrulama/sonuc_<NO>.json` →
`[{"id": "...", "okunan": "...", "karar": "DOGRU|YANLIS_ALARM|BELIRSIZ", "kanun_alinti": "", "gerekce": "..."}]`
Geçerli UTF-8 JSON yaz. Girdideki HER öğe için bir satır olmalı. Bitince son mesajında yalnız: öğe sayısı, DOGRU/YANLIS_ALARM/BELIRSIZ sayıları.

## Bilinen tuzak: yeniden değerleme
Kabahatler Kanunu ve benzeri kanunlarda idari para cezası tutarları her yıl yeniden değerleme oranıyla artırılır (Kabahatler K. m.17/7).
Kanun metninde ilk tutar (ör. 1.000 TL) yazılı kalır. Görselde yıl damgalı güncel tutar (ör. "2026: 38.246 TL") varsa, yalnız kanundaki tutardan farklı diye DOGRU deme.
Tutar kanundaki tutarın makul bir katıysa ve katlar kart içinde tutarlıysa → BELIRSIZ ("güncel tutar ayrıca doğrulanmalı").
Asıl hata ancak oranlar tutarsızsa (alt/üst sınır oranı kanundakinden farklıysa) ya da tutar yanlış işleme bağlanmışsa DOGRU olur.

## Hafızadan karar yasak
Kanun dosyasında maddeyi/cümleyi bulamadıysan, hükmü bildiğini düşünsen bile DOGRU deme → BELIRSIZ ve gerekçeye "kanun dosyasında yok" yaz. `kanun_alinti` boşsa DOGRU olamaz (yazım öğeleri hariç).
