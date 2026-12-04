# Yeniden denetim — ek kurallar (TALIMAT.md'nin ÜSTÜNE)

Önce `TALIMAT.md`'yi baştan sona oku; puanlama, bulgu türleri ve biçim aynen geçerli. Aşağıdakiler onu sıkılaştırır.

## Neden yeniden?
İlk turda yardımcılar 30+ görsel aldı, hafızaları doldu, notları kayboldu ve bir kısmı görseli açmadan OCR'dan "yeniden kurdu".
Bu turda sana en fazla 10 görsel düşüyor. Acele yok.

## Değişmez kurallar
1. **Her görsel için sıra:** (a) görseli Read ile AÇ, kendi gözünle baştan sona oku → (b) ancak SONRA `ocr/` dosyasına bak →
   (c) hukuki şüphede mehazda maddeyi Grep ile bul, oku → (d) **o görselin sonucunu HEMEN kendi dosyasına yaz**, sonra sıradakine geç.
2. **Çıktı: görsel başına ayrı dosya** → `bulgular2/<klasör>__<ad>.json` (iki alt çizgi). İçinde TEK nesne (liste değil),
   TALIMAT.md'deki görsel nesnesiyle aynı biçim + `"acildi": true` alanı. Toplu dosya YAZMA.
3. **Alıntı yalnız görselden.** `alinti` ve `baslik` = görselde gözünle okuduğun yazı. OCR satırını kopyalayıp yapıştırmak YASAK.
   Görsel ile OCR farklıysa görseldekini yaz. Alıntıları birleştirmek (` | ` ile) YASAK: her bulgu tek, bitişik bir yazı parçası.
4. Görseli açamadıysan ya da yazıyı okuyamadıysan uydurma: `"acildi": false` yaz, bulgu üretme.
5. `ozet` o görsele özgü olacak; ortak/kalıp cümle yasak.
6. Hukuki bulguda `mehaz` = kanun dosyasından kopyalanmış cümle. Dosyada bulamadıysan `mehaz: ""` ve `kesinlik: "şüpheli"`.
7. Kanun dosyası bozuk görünürse (anlamsız karakterler) dosya yolunu son mesajında söyle; o görsellerde hukuki bulguyu "şüpheli" yap.

## Bitince
Son mesajında yalnız: yazılan dosya sayısı, açılamayan görsel sayısı, yüksek ağırlıklı bulgu sayısı.
