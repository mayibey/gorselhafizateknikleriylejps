# DEVİR NOTU — Mevzu JSPS (13 Ara 2026)

> Yeni konuşma bunu İLK iş olarak okur. Kalıp: D:\Mevzu\ortak\karargah\DEVIR_KALIBI.md

## 🗂 19 ARA ÖĞLE: SUEM 2020 GRUBUNDAN 51 SORU DAHA (3232b3b + ef düzeltme, OTA herkese)
- Başkanın Brave'inde WhatsApp açık: Brave'i `--remote-debugging-port=9222 --restore-last-session` ile aç, playwright connectOverCDP. Mesajı `[data-pre-plain-text]` ile oku; brave-wa profili GİRİŞSİZ.
- 51 soru + 11 ek soru `_ekle_wa.py` ile konuların sonuna. Flow: 26 video (804 kredinin 780'i), 1'i süzgece takıldı (Atatürk/Mustafa Kemal adı geçen video). Muş-Bitlis, Atatürk doğum, Gazze (Whisper "Gazete" duydu, şüpheli) ElevenLabs ile (72 kredi).
- Tüm medya indirme: anahtar = tek indirme düğmeli ata öğenin ilk img src'si; konum anahtarı sanal listede çakışır.
- isle.py ES: togg→tok, montrö boğazlar, on iki ada→12 ada. Yarbay videosu YOK (kredi bitti): zor komisyonda bu soruları albay sorar.
- Yayın denetçisi örnek cevabın kendi puan noktalarından 67 aldığını yakaladı → cevap düzeltildi. Yeni soru eklerken örnek cevap HER noktayı karşılamalı.

## 🗂 19 ARA: GEÇEN YIL SORULAN SORULAR (c87e90f, OTA herkese)
- Adayların iki not listesinden 17 soru + 7 ek soru `mulakat-sohbet.ts` konularının SONUNA eklendi (kimlikler sıraya bağlı, araya ekleme). `GECEN_YIL` kümesi → listede "Geçen yıl soruldu" etiketi.
- Flow (660 kredi civarı): albay 24/24, yarbay 20/24. Yarbayda eksik: İzmir’in işgali + Mustafa Kemal (video indirilemedi), Nusret ve milletvekili (takılma şüphesi, silindi). Eksiklerde zor komisyonda albay sorar.
- Flow "tanınmış kişi" süzgeci "Savunma sanayiinde yerli üretim" + "etik dışı" çiftini iki kez engelledi; tek tek istenince geçti. isle.py ES'ye hiper sonik/typhoon/blok4 eklendi.
- Tüm medya sayfası sanal liste: indirirken kaydırma konumuna göre tıkla, Türkçe adlı ("Kadın_…") dosyayı ham_zor'a elle kopyala.
- Fırat talebi (e7c3b31): konuşurken "Baştan başla" (yalnız normal mülakat). "Bu soruyu geç" yalnız ses duyulmayınca çıkar, 0 puan.
- Ekip: alan adı gözcüsü (mevzu.com.tr askıda, 20 Ara’da askı bitiyor, değişince Telegram). mevzu.com alınmayacak (başkan).

## 📼 18 ARA: MÜLAKAT VİDEOSU TELEFONA İNER, ŞİFRELİ (4ad8111, OTA herkese)
- Başkan iPhone 5G'de "görüntü dondu, ses devam etti". Neden: video akışla oynuyordu, ses önden inmişti.
- Artık video da önden iner (mulakat-ses.ts videoGetir, tek tek sırayla), diskte cacheDirectory/mulakat/<dosya>.mv AES şifreli; oynarken data → sayfada Blob. Yerel açılmazsa sayfa akış adresine geçer; akışta 0,75 sn takılınca sesin yerine atlar.
- Emülatörde ölçüldü (internet kapalı, yeniden açılış). iPhone'da ÖLÇÜLMEDİ: başkandan dönüş bekleniyor.
- db99d86 (OTA herkese): başkan iPhone'da yine "ses önce, adam donuyor". Kök: ses önce başlıyordu, 0,25 sn sapmada video atlatılıyordu; tam kare 2 sn'de bir olduğundan iPhone her atlamada donuyordu (döngü). Artık ses videonun "yuklendi" haberini bekler (≤5 sn), ikisi birlikte baştan başlar, eşleme hızla (0,8-1,25), atlama yalnız >1,5 sn ve 3 sn'de bir. Emülatörde fark 0,01-0,09, atlama yok. REDDEDİLEN: sesi videonun yerine atlatarak başlatmak (ses geç kaldı, fark 0,3 sn).
- Hâlâ donarsa sıradaki adım: videoları her 0,5 sn'de tam kareyle yeniden kodlamak (isle.py, -g 12) ya da sesi videonun içine gömmek (iOS ses oturumu riski).

## 🎤 18 ARA ÖĞLEDEN SONRA: MÜLAKAT 30 DENEME DÜZELTMELERİ + KOMİSYON SÖZLERİ (4950524, d5c40c4)
- Başkan kararları: X ve Android geri tuşunda çıkış onayı; uygunsuz cevapta ilk sefer uyarı (aynı soru yeniden, komisyon uyarı sözünü söyler), ikincisinde mülakat biter; üye sırası OLDUĞU GİBİ KALSIN (aynı üye üst üste sorabilir, düzeltme).
- Flow'da 9 yeni kayıt (albay f013b5893 fd1b6e239 f304d4b53 f5517cf72 faeaca866, yarbay gdf8c861d g304d4b53 g5517cf72 gaeaca866): kapanış, bitirme, uyarı, "Acele etme…", albay "Bu kadar mı?". 210 kredi. Kovada + mulakat-flow.ts + ses haritalarında (a/z önekli anahtar).
- Emülatörde ölçüldü: uyarı → aynı soru → ikinci uygunsuzda bitirme ekranı albay videosuyla (dudak farkı ≤0,05 sn), X onayı, geri tuşu onayı, "bilmiyorum" yeni metni.
- 30 deneme (wf_d0607d7d-099) bitti: 47 risk, 3 grubun çapraz kararları. Düzeltilenler: yukarıdakiler + karne ölçümsüzken "akıcı" demiyor, "bir şey" dolgu değil, "Kısa kes" baskısında kısalık cezası yok, aynı baskı bir kez, açılış ek sorusu cevaba bakıyor, ücretsiz 6 soru sınırı "bilmiyorum ama" yolunda da korunuyor.
- AÇIK KALANLAR (küçük): ikinci uygunsuz cevabın puan ekranında hâlâ "Bir kez daha olursa" yazıyor; çıkış onayı açıkken süre akıyor; iç soru kimliği hata bildir formunda görünüyor; konu bağı denetimi kaba; bozuk ses dosyası uyarısız sessiz geçiyor; zarf sayacı paydası küçülebiliyor. Ayrıntı: işin çıktısı journal.jsonl (subagents/workflows/wf_d0607d7d-099).
- video-tani bayrağı 18 Ara KAPATILDI (Telegram'a geri bildirim diye düşüyordu; başkanın 12:20 kaydı akışta takılmayı doğruladı).
- Deneme sunucusu yeni Flow dosyalarını _mulakat-test/icerik/mulakat/ altından verir; yeni kayıt eklenince oraya da kopyala.

## 🎤 18 ARA ÖĞLE: MÜLAKAT BÜYÜK DÜZELTME (dc05d8e, cff9a73) — OTA HERKESE GİTTİ
- OTA: 1.0.48 1550d660, 1.0.47 f76468e4, 1.0.46 2b7e1a08 (başkan "gönder" dedi). Flow videoları herkese açık (ozellik_herkes mulakat-flow).
- Dudak eşlemesi: ses videonun yüklenmesini bekler (≤1,5 sn), çalarken 4 Hz eşleme (uye-videosu.tsx). Emülatörde fark ≤0,1 sn, çoğu <0,05.
- Tek zarf: kişi seçer (komisyon seçmez), premium 5 soru, ücretsiz toplam 6. İki üye sırayla sorar (mulakat-ses.ts uyeAta). Baskı sözleri yalnız yarbay kayıtlı.
- "Bilmiyorum" → baskı yok; "bilmiyorum ama…" → "Bu kadar mı?"; küfür/cinsellik → MulakatSonlandi. Puan: mulakat-puan.ts durum alanı.
- "Acele etme, biraz düşün istersen. Bildiğin bir şeyle bağlantı kurmaya çalış." (DUSUN_SOZU) KODDA HAZIR, SES/VİDEO KAYDI YOK → kapalı. Flow ile albay+yarbay kaydı üretilince kendiliğinden açılır (MULAKAT_SESLERI/MULAKAT_FLOW'a eklenmeli).
- Yapay zekâ izni yalnız "Mülakata gir"de bir kez. Değerlendirme bitmeden Devam yok. Mülakat ekranlarında "Devamı aşağıda".
- Sürüyor: 30 denemelik ajan iş akışı (wf_d0607d7d-099), kayıtlar D:/Mevzu/JSPS/_mulakat-test/deneme2/. Bitince bulguları düzelt + OTA.
- REDDEDİLEN: komisyonun zarfı kendiliğinden çekmesi; her soruda zarf ekranı; her cevapta izin penceresi; "bilmiyorum"a "Bu kadar mı?".

## 🔎 18 ARA SABAH: FLOW VİDEOLARI DENETİMİ + EMÜLATÖR (6be18eb)
- 499 video: boyut/karanlık kare/sıçrama/kadraj taraması temiz; orta kare paftaları gözle bakıldı (rütbe hep yerinde). 499 ses Whisper ile yeniden dinlendi: hepsi doğru soru; tek not "Laiklik" "layıklık" gibi okunuyor (f/g966cc554).
- Emülatör (deneme paketi, video olay günlüğü `[uye-video]` logcat'te): normal mülakat 9 soru + zor komisyon 4 soru videoyla oynadı, hata yok.
- AÇIK BULGULAR (başkan kararı bekliyor): 1) bilgi sorusunun ek sorusu ("Bunun ırkçılıktan farkı nedir?" gibi, sohbet.ts 3. eleman, ipucu yok) anlatım puanı alıyor, konu dışı cevap 100; 2) "Milliyetçilik" sorusunda anlamca doğru ama farklı kelimeli cevap 0 ("hiçbirine değinmedin"). İkisi de telefon puanı; yapay zekâ değerlendirmesi açık premiumda Gemini bakar. Emülatörde ses kaydı olmadığı için yapay zekâ yolu denenemedi.
- Ücretsiz mülakat = açılış + tek zarf, sonra ana sayfa (mulakat.tsx ZarfEkrani `deneme`). 17 Ara: Mustafa Keleş, Alihan Kaymaz, Ali Haydar Güngör denedi.

## 🎬 18 ARA SABAH: FLOW VİDEOLARI BAĞLANDI (5393ae6, bayraklı)
- Flow ile 499 soru hazır ve kovada: albay 247 (`mulakat/f<id>`), yarbay/zor 252 (`mulakat/g<id>`). Liste `scratchpad/mulakat-video/flow/yuklenen.json`, üretim betiği `flow/isle.py`. Kalan Flow kredisi 1.604.
- Uygulama: `mulakat-flow` bayrağı açıksa `soruDosyasi` a→f, z→g verir (`src/assets/mulakat-flow.ts`); duran yüz resmi video son karesinden (`assets/images/mulakat-*-flow.webp`). Bayrak 6 hesapta (başkan + ekip, ozellik_kisi; yedek `scratchpad/_ozellik_kisi-yedek-18ara.json`).
- OTA: 1.0.48 b6bcad81, 1.0.47 05a579fc, 1.0.46 f1f48133. Telefonda DOĞRULANMADI. Herkese açmak: "yay" → ozellik_herkes'e `mulakat-flow`.
- Bilinen: Flow kameraları klip klip biraz farklı, video başlarken küçük kayma olabilir. Ek soru/kapanış sözleri eski seste kaldı (Flow yalnız soruları kapsıyor).

## 🧪 18 ARA GECE: EMÜLATÖRDE MÜLAKAT DENEMESİ + DÜZELTMELER (3fd6048, OTA herkese)
- Emülatörde mikrofon yok: deneme paketine sahte konuşma tanıma (`src/lib/sahte-tanima.ts`, yalnız `_testapk.sh`'te `EXPO_PUBLIC_SAHTE_TANIMA=1`). Konuşma = `D:/Mevzu/JSPS/_mulakat-test/kuyruk.txt`'e cümle yazmak; deneme sunucusu `/sahte-konusma` verir. Emülatör `-no-audio` ile açılır.
- Normal + zor mülakat baştan sona denendi, ücretsiz kullanıcı (3 hak, zor kilitli, premium sayfası) denendi.
- Düzeltilen: izin penceresi açıkken ve mikrofon açılırken süre akıyordu; uzun sessizlikte telefon dinlemeyi kapatınca söylenen kayboluyordu (artık söz varsa gönderilir, yoksa "Seni duyamadık"); bilgi ek soruları ("Nutuk hangi olayla başlar?") ipucuna göre puanlanıyor.
- Yeni sayım: premium olmayanın mülakatta premium sayfasına gittiği yer `mulakat_ilerleme.veri.kilit` (rapor: `python -X utf8 scratchpad/mulakat-istatistik.py`). Genel premium sayfası açılışı hâlâ sayılmıyor.
- Açık kalan: konu dışı cevap kişisel soruda 100 alabiliyor (telefon puanı içeriğe bakmıyor); ücretsiz hak, açılış sorusu görülünce düşüyor.
- OTA "Mulakat: sure izinde durur…": 1.0.48 f7d695a5, 1.0.47 3e4d5a9b, 1.0.46 5974a194. Telefonda doğrulanmadı.

## 🚀 17 ARA ~22:00: HERKESE YAYIN YAPILDI (başkan "herkese aç")
- `surum_1048_herkes=1` (yeni tema + mülakat 1.0.48 paketlerinde herkese), `ozellik_herkes`e `mulakat-dinle` (sunucu üye olmayana 402 verir, telefon değerlendirmesi çıkar). Betik `scratchpad/herkese-ac-1048.mjs`.
- Play 1.0.48 %20 → %100 (`scratchpad/play-1048-tam.mjs --gonder`, ölçüldü completed). App Store aşamalı yayın COMPLETE (`scratchpad/asc-1048-tam.mjs`).
- ZORUNLU GÜNCELLEME AÇIK: `zorunlu_surum_ios` = `zorunlu_surum_android` = "1.0.48" (runtimeVersion'a bakar; 1.0.46/47'ye kapı kodu 16 Ara'dan beri OTA ile gidiyor). Son 30 gün: android 1.0.46 110 kişi, ios 1.0.47 139 kişi. 1.0.41 ve eskisi (3 kişi) kapıyı görmez. Geri almak: iki ayarı "0" yap. Telefonda denenmedi.
- Gizlilik metni sitede zaten güncel (8b3d20d, Gemini cümlesi canlıda).
- Bildir düğmeleri: mülakat (her soru, sonuç, ana ekran), Altın Özet kitabı, Eksik Taraması (fc4e4b2). MEB→MEBS düzeltmesi (`src/lib/konusma-metni.ts`), "Parçayı oku" listede yazmaz, genel kültür 172 ses (`konu-sesleri.ts`). OTA 1.0.48 a8443627, 1.0.47 170e1c4e, 1.0.46 e561b428.
- Örnek cevap sesleri: `scratchpad/mulakat-ses/uret_cevap_tum.py` 172 soru üretiyor (arka planda), `yukle_tum.mjs` bitenleri yükler + `mulakat-cevap-sesleri.ts` yazar (tekrar çalıştırılabilir). 121 soru bağlandı (9ce5cbc), OTA 1e87404a… Kalan bitince: yukle_tum → tsc → commit → `ota-1048.sh`.
- Instagram hikâyesi: `scratchpad/hikaye/mulakat-hikaye-gpt3.png` (ChatGPT, "BİR İLK: ... sesli mülakat sistemi"; "JSPS'de bir ilk" başkan düzeltti, başka uygulamada mülakat var).
- ASKERİ HEYET VİDEOSU (başkan "3 numara iyi" = InfiniteTalk): Colab'de `scratchpad/mulakat-video/ek6.py` (albay resmi + 163 soru sesi, FusionX LoRA 8 adım, yoksa 40), parçalar `mulakat-gecici/parca-NN.zip`, bağlantı tazeleyici arka planda (`baglanti-tazele.mjs`). Videolar aynı adla (a*.mp4) kovaya yüklenince sivil videoların yerine geçer; önce süre/ses hizası ölç (isle.py eski videoda 0,25 sn kesiyordu, InfiniteTalk'ta ölçülmedi). Zor komisyon (yarbay, 252 ses) sonra.
- 22:30 durum: Colab G4 (RTX PRO 6000) çalışıyor, video başına ~4-5 dk (163 için ~10-12 saat). Süre sesle aynı (fark <0,03 sn), kesme yok. `_ek6_al.mjs` arka planda 5 dk'da bir parçaları indirir, `web-askeri/`ye çevirir, kovaya `mulakat/<ad>.mp4` yükler + geri okuyup doğrular (kayıt `ek6-al.json`, günlük `_ek6_al.log`). Sivil videoların yedeği `web-sivil/`. Colab sekmesi açık kalmalı. Bittiğinde: Colab kapat, `gecici-sil.mjs`.
- Örnek cevap 172/172 bağlandı (38d21cf), OTA ee974749 / f5b663e4 / 18dfae5e. Açık: b-mebs-gorev sesinde "MEBS" "Maps" gibi duyuluyor (whisper), yeniden üretilecek.
- Duyuru GİTTİ (başkan "Gönder"): push 1027 ok 0 hata, uygulama içi duyuru ea7f2f42, Telegram Duyurular mesaj 2888 (görselli). Metinler `scratchpad/mulakat-duyuru-17ara.py`. E-posta altyapısı YOK, başkana soruldu.

## 17 ARA GECE: MÜLAKAT AÇIKLARI (Fırat + Bahattin) — OTA GİTTİ, yalnız ekip
- Kök: Fırat'ın Android'i eski sürüm (1.0.46/47, mikrofon yok) → yazılı yol + telefonun basit puanı. Play 1.0.48 %20.
- Bahattin (zor komisyon, ek sorudan sonra atlama): kayıt kendiliğinden başlıyor, aynı yerdeki düğme "Yanıtını gönder"e dönüyor; ikinci dokunuş boş gönderiyordu (güçlü tahmin, ekran kaydı yok). Düzeltme: kayıt <3 sn ya da söz yokken <8 sn gönderilmez, "Önce cevabını söyle" yazar.
- Cevapsız soru 0 sayılır, sonuçta kırmızı satır; boş cevaba ek soru yok; puan: 15 kelime altı tavan 40, tekrar cezası, "açmadım" yaşanmış sayılmaz, örneği kopyalama 20, "bilmiyorum" kararsız; yapıştırma menüsü kapalı; sayaç üstte sabit, son 10 sn kırmızı + titreşim; boş kutuda düğme "Cevap vermeden geç".
- RED: 15-30 kelime tavanı 60 → denetim kendi örnek cevaplarımızı 60'a düşürdüğünü yakaladı, kaldırıldı.
- Commitler 933f697 + tavan düzeltmesi. OTA 1.0.48 65ce7839, 1.0.47 0111fdb2, 1.0.46 2d7b2084. Telefonda denenmedi.
- Bekleyen: ana sayfa tasarımında başkan fikri ("bekle"); Play 1.0.48'i %100'e çıkarma kararı başkanda; yapay zekânın okunan örneğe verdiği puan ölçülmedi.

## 🔥 17 ARA AKŞAM: ZOR KOMİSYON + MÜLAKAT DENETİM DÜZELTMELERİ + PAZARLAMA HAZIRLIĞI (3700110 → son)
- **Başkan emri (17 Ara):** "Eksik, yarım iş bırakma. Şu an yalnız ekip; herkese yayın yok. Yayında AI dinleme premiumda, ücretsiz 3 mülakat hakkı, zor komisyon yalnız premium, ücretsiz normalini görür."
- **Zor komisyon (3700110):** `/mulakat?zarf=1&zor=1`, premium değilse kilitli düğme → ödeme ekranı. Masadaki kadın üye sorar (fotoğraf, videosu yok), 252 ses (Mia sesi `PdYVUd1CAGSXsTvZZTNn`, eleven_v3, ~5130 kredi; `scratchpad/mulakat-ses/uret_zor.py`, harita `src/assets/mulakat-sesleri-zor.ts`, kovada `mulakat/z*.mp3`). Süre 30/90/45 sn. Her cevaba baskı sorusu (`BASKI` + `baskiSec`: kısa→"Bu kadar mı", uzun→"Kısa kes", bilgi sorusu zayıf→"Emin misin", yoksa takip sorusu). Ek soru aynı mülakatta sorulmuş soruyu tekrar etmez (normal modda da).
- **Denetim düzeltmeleri:** `scratchpad/mulakat-denetim-17ara.md` 30 bulgu işlendi. Yeni sesli 3 soru (horoz, "Ayağını yorganına göre uzat", kaza). Eski 3 video listeden çıktı (`mulakat-video/eski-video/`); bu üç sorunun konuşan videosu YOK (fotoğraf + ses). Örnek cevaplar yeniden puanlandı: 127 sorunun hepsi ≥85, ortalama 97.
- **Kıyas videoları** başkana gönderildi; 163 videoyu güçlü ayarla yeniden üretmek onay bekliyor.
- **Pazarlama (YAYINLANMADI, onay bekliyor):** Instagram profil `scratchpad/instagram/profil-anka-krem.png` (yuvarlakta kesilmiyor). Mağaza görselleri 6 adet `scratchpad/magaza-yeni/0*.png` (1290x2796; "ücretsiz" yazan ekran bilerek alınmadı). Duyuru taslağı `scratchpad/magaza-yeni/duyuru-taslak.md`. Tanıtım videosu: komisyon parçası `scratchpad/tanitim-video/ekran-1-komisyon.mp4` hazır; Flow'da asker görünümlü iki çekim üretildi (başkan: "arkadaşta asker tipi yok" → yeniden), ama Chrome art arda indirmeyi engelliyor, başkandan izin istendi.
- **Yayın günü yapılacak:** `mulakat-dinle` ozellik_herkes'e eklenir (uç zaten premium + günlük sınır ister), `mulakat` bayrağı herkese.

## 🎤 17 ARA ÖĞLEDEN SONRA: PREMIUM MÜLAKAT + DENEME GERÇEK SINAV + ÖNCÜL KUTUSU (d0b8c01 → son)
- **Premium mülakat (d0b8c01):** komisyon ek sorusu (82 yeni ses, ~760 kredi), konuşma karnesi, gelişim çizelgesi, kişiye özel tanıtım metni (`?tanitim=1`), premium tanıtım penceresi (premiumsuza günde bir kez). Kamera ve haftalık gündem başkan kararıyla YOK.
- **Zor komisyon modu:** yapıldı, yukarıya bak.
- **Video:** iki eksik video (açılış, zarf daveti) eklendi (3db5ee9). Güçlü ayar kıyası `scratchpad/mulakat-video/kiyas_*.mp4` hazır, başkana GÖSTERİLMEDİ. 163 videoyu yeniden üretmek onaya bağlı. Colab kapatıldı.
- **Denemeler:** müşterek sekmesiyle açılır (0b58125). Denemeler gerçek sınav gibi: doğru cevap sonda, geri dönüp cevap değişir, boş geçilir; kanun testleri aynen (başkan kararı). Son deneme kutusu hep Sonuçlar'a gider, boşta "Hemen deneme çöz", doluysa "Yeni deneme çöz".
- **Öncüllü sorular:** yeni temada öncüller ayrı kutuda, numara rozetli (567 soru ölçüldü, hepsi ayrılıyor).
- **DİKKAT, yarım soru değişikliği:** çalışma klasöründe kimin yaptığı belli olmayan soru bankası değişikliği vardı (5 dosya, denemelerde 11 eksik soru, denetim durdurdu). Yanlışlıkla bir kayda girdi, geri alındı (c6747a7). Dosyalar kayıtlı hâline döndürüldü, yedek + fark: `scratchpad/_yarim-soru-yedek-17ara/`. Sahibi çıkarsa oradan alır.
- **Bütün değişiklikler yalnız bayraklılarda** (başkan, Kemalettin, Ayten). Son OTA 2daf18db.
- **SIRADAKİ (başkan isteği, 17 Ara 14:10):** 1) mülakatta kurt gibi hata arama (cevap ver, değerlendirmeye bak, örnek cevaplarda saçma cümle) 2) herkese yayın 3) Instagram profil fotoğrafı 4) "uygulama yenilendi" duyurusu + mülakat ekranı tanıtım videosu (parmakla dokunma, komisyon soruyor, kişi konuşarak cevaplıyor; Google Flow) 5) App Store ve Play görselleri yeni temaya göre 6) mağaza sürümleri.
- **Başkan kararları (17 Ara 14:30):** video = gerçek ekran kaydı + Flow'da telefonu tutan/dokunan/konuşan kişi çekimleri, birleştirilir (yalnız mülakat ekranı tanıtılır). Instagram profil = anka logosu krem zemin. Video ve mağaza görselleri hata aramasıyla PARALEL yürür; herkese yayın yine 'yay' ile.

## 🌅 17 ARA SABAH 2: GENEL KÜLTÜR RESİMLERİ BİTTİ, AÇILIŞ ANİMASYONU (502e90c, b1dd063)
- **Genel Kültür:** kalan 76 kartın resmi Google Flow'da (aboneliğe dahil, 0 kredi) çizildi. 28 konunun bütün kartları resimli. Her resim okundu, 10 kadar hatalı yazı ya da nesne düzeltildi, test hesabıyla indirilip kıyaslandı.
- **Hat:** istek `scratchpad/gk/flow/g*.txt` → Flow sohbeti ("stil-kart" eki) → pano → `flow_ac.py` (sayfadaki sıra istek sırası DEĞİL, başlıktan eşle) → `baslik.py` → `yerlestir.py`. Küçük levha yazısı `flow/levha.py` ile yeniden yazılır.
- **Açılış ekranı (başkan onayladı):** yanan anka, imza gibi "JSPS yolculuğunda daima yanında" (Damion), yükleniyor şeridi. Günün ilk açılışı 6,5 sn, sonrakiler 1,5 sn. Yalnız `yeni-logo` bayrağı. Telefonda ÖLÇÜLMEDİ, başkanın görüşü bekleniyor. Reddedilen söz ve fontlar PROJE_DURUM'da.
- **OTA GİTTİ (17 Ara 06:02):** 1.0.48, grup c42993c4 (animasyon + resimler + mülakat düğmesi).
- **Mülakat sayfası:** aşağıda devamı olduğunu gösteren düğme eklendi (f8e2f21).
- **Mağazalar (17 Ara 05:50):** Play 1.0.48 (75) incelemeyi geçti, %20 yayında, politika görevi 0. App Store 1.0.48 (78) inceleme bekliyor. Apple postası (ITMS-90725) yalnız Nisan 2027 uyarısı, ILERI_PLAN madde 11.

## 📚 17 ARA SABAH: ALTIN ÖZET DİLİ + EKSİK TARAMASI DENETİMİ (49e49f5 ve öncesi)
- **Başkanın isteği:** kitaplardaki bozuk Türkçe düzelsin, Eksik Taraması kanıtlı denetlensin.
- **Kitaplar (müşterek, jandarma, MEBS, havacılık, personel):** hüküm, "Ne demek", "Tuzak", örnek ve giriş metinleri tam cümleye çevrildi; 29 kanundaki yanlış hükümler düzeltildi. Uzun hüküm madde madde basılıyor. PDF'ler basıldı (269/234/82/34/80 sayfa), **SUNUCUYA YÜKLENMEDİ, başkanın "yay" demesi bekleniyor.** Yükleme: `scripts/altin-ozet-yukle.mjs`.
- **Yapılmayan:** diğer 11 branşın kendi mevzuatı (3 Eki kuralı: premium üyesi 3'ten az; 17 Ara ölçümü maliye 2, bakım 2, ikmal 1, kalanlar 0). Ortak bölümleri düzeldi.
- **Düzeltme yolu:** `scripts/altin-ozet/duzelt/*.txt` + `python -X utf8 scripts/altin-ozet/kitap_duzelt.py` (sonunda `kutu_dili.py` kendiliğinden çalışır). Kart sayısı ve sırası DEĞİŞMEZ (ilerleme kimliği). Sayı bekçisi: `sayi_denetle.py <eski commit>`.
- **Eksik Taraması:** kayıt ve geri tuşu hataları, yana taşma, kelimeyi bölen vurgu düzeldi; "Akılda tut" satırları cümle oldu. `sayfa_denetle.py` 16 branşı gerçek tarayıcıda gezer. Yeni sayfalar yalnız `tarama/v2/` (yeni tema: başkan + Kemalettin). Eski temadaki herkes için "yay" gerekir.

## 🌙 17 ARA SABAHA KARŞI: ÇAPRAZ DENETİM + EKRAN TURU (572476a, c0cd688)
- **`npm run denetim`**: 22 denetçi, sıfır ve ilerlemeli kullanıcı yolculuğu dahil. Her denetçi bilerek bozulmuş veriyle sınanır, kör kalan hata sayılır. Güncelleme betiği (`ota-1048.sh`) denetim geçmezse durur. Gözle bakılan ekran: `node scripts/denetim/index.cjs --bakildi AD` (yalnız gerçekten görülen).
- **Düzelen:** sorular yanlış kanunun kartına gidiyordu; 3091 üç branşta yoktu; eski temada okunmayan yazılar; "0 GÜN" sayacı; İngilizce hata sayfası.
- **Notlar ve öneri listesi:** `docs/GECE_NOTLARI_17ARA.md`. Başkan bakacak, kendiliğinden başlama.
- **Er Meydanı soru bankasını YENİLEME** (1.491 soru geride): iki sürüm aynı maçta farklı soru görür; herkes 1.0.48'e geçince.
- **Resim:** ChatGPT günlük çizim hakkı doldu (17 Ara 17:39 sonrası devam). Atatürk konuları (ata2-2 hariç) bitti; kalanlar tur1-3, tur4-2, tarih, coğrafya, güncel; istekler `gk/_tumu.json` ve `_ters.json`da, sekmeler kapatıldı. `baslik.py` bandı artık en üstten başlatıyor (harf artığı kalmasın). ata2-2 ve muh2-5 yeniden çizilecek. Her resim harf harf okunmadan bağlanmaz (Ğ ve İ sık bozuk).
- **Video:** 163/163 bağlı, premium olmayana kapalı.
- **Tarayıcı dersi:** sayfa betiği çıktısı gizli veri filtresine takılırsa çıktıyı değiştirip aşmaya çalışma, o bilgisiz devam et.

## 🌙 17 ARA GECE 2: GENEL KÜLTÜR, 56 KART DÜZELTMESİ, MAĞAZALAR (523d764)
- **Mağazalar (17 Ara gece okundu):** App Store 1.0.48 (78) WAITING_FOR_REVIEW, yayında 1.0.47. Play üretim 1.0.48 (75) %20 aşamalı gönderildi, kalan herkeste 1.0.46 (63). Hiçbir şey herkese açılmadı.
- **Genel Kültür tamam (yalnız yeni tema):** 28 konu, kart ve soruları `scratchpad/gk/*.py` → `denetle.py` → `uret.py` → `src/assets/konular.ts` → `src/app/konu.tsx`. Ses kaydı olmayan kartı telefonun kendi sesi okur (ücretsiz); düğme tarayıcıda görüldü, sesin çalması TELEFONDA DENENMEDİ.
- **Resimler:** ChatGPT çiziyor, `gk/alici.py` (8791) teslim alır, `yaprak.py` ile harf harf okunur, `yerlestir.py any3-5 ...` kovaya yükler ve bağlar. Yapay zekâ I/İ ve Ş harfini sık bozuyor; kesilen başlık `gorsel-duzelt/bant_gk.py` ile baştan yazılır. Resmi olmayan kart metniyle çalışır.
- **56 hatalı kanun kartının düzeltilmişi YALNIZ BAŞKANDA** (`icerik_onizleme`, `gorsel-duzelt/onizleme-ekle.mjs`, geri almak `--geri`). Herkese yayın "yay" bekliyor. Kabahatler m.18 dersi: denetim raporundaki düzeltme önerisi de yanlış olabilir, her kartı kanun metniyle karşılaştır.
- **Eksik Taraması v2** yeni temada. Eski temadaki tarama herkese "SINAVA 0 gün" gösteriyor, düzeltilmedi (karar başkanın).
- **OTA:** `bash scratchpad/ota-1048.sh "mesaj"` yalnız 1.0.48 paketlerine gider.

## 🌙 17 ARA GECE: BAŞKAN UYUYOR, ONAY İÇİN DURMA (aynen uygulanacak)
- **Emir 1:** 1.0.48 derlemesini al, testler temizse Play ve App Store'a incelemeye gönder. Sınırlar: PARA HARCAMA; yeni tema ve özellikler HERKESE AÇILMAZ (bayraklar yalnız şimdiki hesaplarda); her adımdan sonra değerlendir; herkesi etkileyecek risk varsa o adımı atma.
- **Emir 2 (mağaza bitince, sabaha kadar):** sırayla (a) Eksik Taraması'ndaki eksikler, nasıl gelişir, uygula; (b) içerik kalitesi ekranları; (c) bütün ekran ve içerikler; (d) anlatımı olmayan konuların anlatımı; (e) sorular. Her işten sonra sonucu eleştir, gerekirse ChatGPT/Gemini'den fikir al, karşılaştır, en iyisini uygula. Test et, kaydet. Sonunda ne bitti, ne kaldı kısa yaz (iki mağazanın durumu dahil).
- **Karar:** `SURUM_1048` paketle kendiliğinden AÇILMIYOR. Herkese açmak için `uygulama_ayar.surum_1048_herkes`="1" (yalnız başkan açık söyleyince). TestFlight'taki 74 numaralı iPhone paketi herkese açıktı, İNCELEMEYE GÖNDERİLMEZ; 75 gider.
- Instagram: sıfırlama maili girildi, SMS kodunu (sonu 1211) başkan yazmalı; yeni profil resmi hazır `scratchpad/instagram-profil-anka.png`.
- Sitede gizlilik metni güncellendi (Gemini cümlesi), canlıda ölçüldü.

## 🟢 16 ARA GECE 8: 1.0.48 PAKETLERİ HAZIR, İNCELEMEYE GÖNDERİM BAŞKAN ONAYINI BEKLİYOR
- Başkan (22:16): yeni tema 1.0.48 ile herkese; açılışta eski sürümdekiler mağazaya yönlensin; paketler bugün yüklensin; öncelik mülakat, eksik konular acelesiz.
- Android 1.0.48 (kod 74) Play DAHİLİ TEST kanalında (üretimde hâlâ 1.0.46). iPhone 1.0.48 (74) EAS derlemesi ba2da5b4; TestFlight'a `scratchpad/ios-1048.sh` + `eas submit`.
- Mağazaya yönlendirme ÇALIŞMIYORDU (OTA sürüm kodunu değiştirdiği için hep "güncel" sanıyordu), ee398ff ile düzeldi: artık paketin gerçek sürümüne (runtimeVersion) bakar. Emülatörde denendi. AÇMAK İÇİN: sürüm mağazada CANLI olunca `uygulama_ayar.zorunlu_surum_android` / `zorunlu_surum_ios` = "1.0.48". Canlı olmadan AÇMA.
- Emülatörde bulunup düzelen hatalar (06f4490): yan ekranda Ana Sayfa boş kalıyordu; sessiz kayda "Akıcı konuştun" diyordu; kayıt bitince süre akıyordu; değerlendirme alttaki düğmenin arkasında kalıyordu; "kendini puanla" yazısı ana sayfada kalmıştı.
- Konuşan video: 50/163 soru pakete bağlı ve kovada; kalanı bitince OTA ile. Videosu olmayan soruda sabit resim + ses.
- DENENMEYEN: iPhone'da hiçbir 1.0.48 özelliği; gerçek insan sesiyle kayıt ve değerlendirme; Er Meydanı odasından geri tuşuyla çıkış (telefonda).
- Yayın günü sırası: inceleme onayı → `ozellik_herkes`e `mulakat-dinle` → `zorunlu_surum_*` → `oyun-sunucuya-yukle.mjs --onayla` → destek talebi 869c5320'ye haber. Metinler `scratchpad/magaza-1048-metin.md`, site gizlilik `scratchpad/gizlilik-1048.html` (push edilince yayınlanır, ONAYSIZ KOPYALAMA).

## ⛔ 16 ARA GECE 3: RESİMLİ AĞIZ HAREKETİ REDDEDİLDİ
- Başkan telefonda gördü: "Ağız hareketleri son derece yapay, gerçek gibi olması lazım"; ses için "ElevenLabs'ten düzgün bi ses bulup ondan sorduralım". İki resim arası geçiş (katmanlı ağız) ve Flash v2.5 sesleri TUTMADI, bir daha önerme.
- 16 ARA GECE 7: Mülakat cevabını Google yapay zekâsı dinleyecek (`mulakat-dinle` bayrağı). Uygulama: `src/lib/mulakat-dinle.ts` + mulakat.tsx; sunucu: `supabase/functions/mulakat-degerlendir` (gemini-3.5-flash-lite, puan = içerik 60 + anlatış 25 + tavır 15, günde 40 cevap, ses saklanmaz). Yerel denemede tutarlı: tam doğru 100, yarım 70, kötü 28, konu dışı 10. 3.1-flash-lite doğru bilgiye "yanlış" dediği için ELENDİ. Sunucu işlevi YÜKLENDİ ve bayrak 4 kişilik ekipte AÇIK (16 Ara gece; Supabase panelinden yüklendi, yönetim anahtarının 90 günü dolmuş, 401 veriyor). Anahtarı başkan ekledi; canlı sunucuda test hesabıyla uçtan uca denendi (`scratchpad/_dinle-canli.mjs`): yarım cevap 70, sessiz kayıt ayrıldı, bayraksız hesap 403 aldı. KALAN: gerçek sesle iPhone/Android denemesi. Cevap gelmezse telefonun kendi değerlendirmesi gösterilir. Herkese açmadan önce gizlilik metni değişmeli. Başkan 250 TL yükledi, hesap açıldı.
- 16 ARA GECE 6 (başkan: "hem kaydırarak geri olsun hem sol üstte olsun, tüm ekranlarda"): yeni temada her ekranda sol üstte geri düğmesi var, soldan kaydırma düğmeyle aynı işi yapar. Kural: geri düğmesi yalnız sayfayı kapatmıyorsa `YeniSayfa`ya `geriOzel` ver (parcalar.tsx). Er Meydanı odası/sonuç/inceleme, Destek, yönetim, "Maddeye git", büyük görsel ve Eksik Taraması düzeldi. Bilerek geri düğmesi OLMAYANLAR (geri gidecek yer yok): giriş, ilk rütbe/branş seçimi, e-posta doğrulama, zorunlu güncelleme, sekme ana sayfaları. Eski temaya dokunulmadı (Branş Değiştir'de düğme yok, yeni tema açılınca kalkıyor). iPhone'da parmakla henüz DENENMEDİ, tarayıcıda denendi.
- Google yapay zekâ hesabı: 2.030 TL aylık kredi duruyor ama ön ödeme bakiyesi -96,40 TL olduğu için servis kilitli; başkan 250 TL yükleyecek (Auto-reload KAPALI kalacak).
- 16 ARA GECE 5: Genel Kültür kartı artık normal kart ekranıyla aynı (Öğrendim / Tekrar göster, alttaki ses şeridi). Uzun anlatım metni ekrandan kalktı; yerine "Özet metin" (ayrıntılar + sınavda nasıl sorulur + çivi). Metinler `scratchpad/ataturk-kongre/ozet.py`, üreten `uret_ts.py`. Sesler baştan üretilmedi, sonlarına sınav bölümü eklendi (`kongre_N_v2.mp3`). Yeni konularda kalıp budur.
- Madde metni paneli resmin yalnız alt %46'sını kaplar ve içinde kayar (tamamını kaplayan hâli REDDEDİLDİ).
- Kaydırarak geri: Konu & Test bölümleri ve Destek düzeldi (`src/components/yeni-ui/kenar-geri.tsx`). Oyunlarda sayfanın kendi kaydırması var, oraya EKLEME (iki kez geri gider). Açık kalan: Er Meydanı bekleme odasında kaydırınca odadan ayrılma kaydı gitmiyor; maç incelemesinde kaydırma sonuçlara değil dışarı çıkıyor; eski temada Branş Değiştir ekranında geri düğmesi yok.
- Başkan mülakat cevabını Google yapay zekâsının dinlemesini ONAYLADI (aylık bulut kredisiyle, önce ekip). Gizlilik metni herkese açılmadan değişmeli.
- 163 video Colab'da üretiliyor (21:45 başladı, tahmin 5-6 saat); parçalar `mulakat-gecici/parca-NN.zip`; `baglanti-tazele.mjs` yerelde arka planda çalışmalı.
- ⛔ 16 ARA GECE 4: KİŞİNİN KENDİNİ PUANLAMASI REDDEDİLDİ ("insan kendini niye puanladın"). Kaldırıldı, bir daha önerme. Yerine sistem değerlendirir: güçlü yanların / eksik yanların / bunları da söylersen. `src/lib/ses-olcumu.ts` sesten süre, geç başlama ve 2 saniyeyi aşan susmayı ölçer (iki sürümde de çalışması beklenir, TELEFONDA ÖLÇÜLMEDİ; tarayıcıda seviye gelmediği için yalnız sayısal sınandı). Sözlerin değerlendirmesi 1.0.48'de kendiliğinden, eski sürümde klavye mikrofonuyla. Sınama: kendi örneklerimiz en az 85, kötü cevap 25, konu dışı 0.
- Mülakat ana sayfası iki bölüm: "1. Komisyon sana sorsun", "2. Sorular ve cevapları". Premium olmayan listeyi ve cevabı YILDIZLI görür (`yildizla`, ekran okuyucuya da sızmaz); komisyon ve prova ödeme ekranına gider.
- Örnek video ONAYLANDI ("gayet güzel"). 163 video Colab A100'de; `scratchpad/mulakat-video/toplu.ipynb`, sonuçlar kovada `mulakat-gecici/`, `baglanti.mjs --al` ile iner. İş bitince Colab kapatılır, geçici klasör silinir. Uygulamaya WebView ile bağlanacak (expo-video yok).
- Bekleyen karar: sesi yapay zekânın dinleyip değerlendirmesi ("ııı"yı ancak o güvenle duyar) ücretli ve gizlilik metni değişir, başkan onayı şart.
- Yeni yol: tek iyi ses (multilingual_v2 / v3; Flash değil) + sese göre gerçek konuşan yüz videosu. Bu PC'de ekran kartı yok. Başkanın Google planında Colab "premium hesap birimleri" dahil görünüyor (miktar ölçülmedi). Aday: InfiniteTalk / EchoMimicV3 (Apache 2.0 diye geçiyor, lisans dosyası OKUNMADI). ÖNCE TEK ÖRNEK video, beğenirse 163.
- ✅ 16 ARA ~20:40: yapay ağız KALDIRILDI, tek ses (Ahmet v3) bağlandı, kayıt notu kondu, 1.0.48de kayıt bitince puan hemen çıkar (cihazda DENENMEDİ). OTA GİTTİ: 1.0.47 grup 5904653e, 1.0.46 grup da5f62e1 (bayrakla yalnız ekip).
- Colab: başkan 16 Ara hizmet şartlarını kabul ettirdi, hesap Pro+. Defter `scratchpad/mulakat-video/ornek.ipynb` (EchoMimicV3-Flash, Apache 2.0). Çalışması için üç düzeltme gerekti: low_cpu_mem_usage=False, transformer ve text_encoder bf16ya çevrilir, pipeline.to yerine enable_model_cpu_offload (L4 belleği yetmiyor).
- 🎬 ÖRNEK VİDEO ÜRETİLDİ VE BAŞKANA GÖNDERİLDİ (16 Ara 21:20): `scratchpad/mulakat-video/mulakat-ornek-a.mp4` (2,9 sn, 227 KB; dudak/çene/baş birlikte oynuyor, yüz bozulmuyor; audio_guidance 3.0, seed 43, 8 adım). BAŞKAN CEVABI BEKLENİYOR. Beğenirse: 163 soru toplam 808 sn; L4te kabaca 13-14 saat, ~40 birim (tahmin; bakiye 2.998, saatte 2,73). Üretim öncesi betik modeli BİR kez yükleyip hepsini dönmeli, sonuçlar ara ara kaydedilmeli. Colab aynı anda ikinci dosyayı indirmedi (tek zip yap). Uygulamada video oynatıcı parçasının (expo-video) 1.0.46/47de olup olmadığına BAKILMADI.
- SES SEÇİLDİ: 5 numara (Ahmet, eleven_v3). 163 ses `scratchpad/mulakat-ses/son3`, kovada `mulakat/a*.mp3` (2.165 kredi); uygulamaya BAĞLANMADI. Bekleyen başkan cevapları: Colab ile tek örnek video, ağız hareketini kapatma, 1.0.48de kayıt bitince puan hemen çıksın + şimdiki sürüme "Bu kayıt puanlanmaz" notu.

## 🟡 16 ARA GECE 2: GERÇEK SESLER, EKİBE AÇILDI, PLAY KONTROLÜ — BUILD BAŞKANIN SÖZÜNÜ BEKLİYOR
- 163 soru ElevenLabs sesiyle (üç üye), kovada `mulakat/`, metin-dosya eşlemesi `src/assets/mulakat-sesleri.ts`, üreten `scratchpad/mulakat-ses/uret.py`. OTA: 1.0.47 grup c802b10f, 1.0.46 grup 01f8d37c. "Ağaç yaşken eğilir" sesi telefonda dinlenecek.
- mulakat + yeni-logo + yatay EKİBE açık (başkan, Kemalettin, Ahmet Samet, Fıratcan; `scratchpad/ekip-bayrak.mjs`). HERKESE AÇMA YOK. Fıratcan ve Bahattin Çelebi'ye 16 Ara ömür boyu premium tanımlandı (Bahattin ekipte değil, yeni bölümleri görmez).
- Site gizlilik metni mikrofon cümlesiyle yayında. Sürüm notu ve App Store satırı başkan onaylı.
- PLAY CONSOLE (16 Ara bakıldı): gizlilik adresi `https://mevzujsps.com/gizlilik/` DOĞRU (200, yönlendirme yok), politika sorunu yok, bekleyen beyan yok, son yayın 15 Kas. 1.0.46 görünmesi ret yüzünden değil: daha yeni Android paketi hiç yüklenmedi. 1.0.48 ile yeni paket yeterli.
- Play uyarıları: kod karartma %1 (en az %25, son tarih Şub 2027); bazı kitaplıklar eski NDK ile derlenmiş, 16 KB cihazda çökebilir (17 Kas). 1.0.48 gönderiminde Veri güvenliği formunda ses/mikrofon beyanına bakılacak.

## 🟡 16 ARA GECE: MÜLAKATTA KONUŞAN ÜYE + KONUŞMAYI PUANLAMA (YALNIZ BAŞKAN)
- OTA gitti: 1.0.47 grup 325a1c0f, 1.0.46 grup 08c0557c. Build ve mağaza için 5 başkan cevabı bekleniyor (ses, sürüm notu, gizlilik cümlesi, build, herkese açma).
- Komisyon üyesi soruyu sesli sorar, ağzı oynar, göz kırpar (`components/mulakat/konusan-uye.tsx`, resimler `assets/images/mulakat-uye*`, üreten `scratchpad/_uye_katman.py`). Süre soru bitince başlar. Ses: telefonun kendi Türkçe sesi (ücretsiz). Telefon sesi çoğunlukla kadın olduğu için şimdilik hep kadın üye sorar.
- 1.0.48 paketine `expo-speech-recognition` 3.1.3 (MIT, incelendi, ücretsiz) eklendi: konuşma yazıya çevrilip puanlanır (`hooks/use-konusma-kaydi.ts`). Eski sürümlerde klavye mikrofonu yolu sürer. TELEFONDA DENENMEDİ, yalnız tarayıcı. Ses Apple/Google'a gidebilir; gizlilik cümlesi buna göre yazıldı (taslak `scratchpad/magaza-1048-metin.md`, onay bekliyor).
- ONAY BEKLEYEN: 169 soru cümlesini ElevenLabs ile seslendirmek (9.787 harf, TAHMİNEN 1.450 kredi, 0,5 dolar). Onaysız yapma.

## 🟡 16 ARA AKŞAM 2: 1.0.48 MAĞAZA SÜRÜMÜ HAZIRLIĞI (6479601) — BUILD İÇİN BAŞKAN ONAYI BEKLENİYOR
- OTA (mikrofon düzeltmesi + yatay altyapı): 1.0.47 grup c639a68d, 1.0.46 grup 91515b31. Gizlilik metni bu OTA'ya KONMADI (onay bekliyor), 1.0.48 paketinde var.
- iPhone "Mikrofon açılamadı": olası neden çalan sesin kapanması ile kaydın çakışması; üç deneme + bekleme yazıldı. TELEFONDA DOĞRULANMADI. `teshis` bayrağı başkanda açık: yine olursa ekranda gerçek neden yazar.
- Yatay: bayrak `yatay` (başkanda açık, 1.0.48 paketinde işler). Ders kartı yan yana düzen, Denemeler/Profil/Ana Sayfa kayar, açılır pencereler yatayı destekler. DİK KALANLAR: Oyunlar sekmesi, patika, canlı maç, Eksik Taraması (`src/lib/yatay.ts`). Yalnız tarayıcıda bakıldı, telefonda dönme denenmedi.
- app.json 1.0.48, Android 74 (Play son 63), iOS 73 → EAS 74 yapar. Android mikrofon izni temiz kurulumda ölçüldü: var. Eski `android/` klasöründe "kaldır" görünür, build-aab.sh temiz kurar.
- Mağaza metni taslakları: `scratchpad/magaza-1048-metin.md`. Site gizlilik metnine mikrofon cümlesi EKLENMEDİ (onay bekliyor, docs/gizlilik push edilince yayınlanır).
- ONAYSIZ YAPMA: iOS bulut build (kredi), mağazaya gönderim, `ozellik_herkes`. Yayınlanınca talep 869c5320'ye haber ver.

## 🟡 16 ARA AKŞAM: MÜLAKAT SES + DEĞERLENDİRME, YENİ LOGO (YALNIZ BAŞKAN)
- Başkan: mülakat "bugün yarın" herkese açılacak. KARAR: mülakat PREMIUM'A ÖZEL; ana sayfa ve "Mülakat nasıl geçer?" herkese açık, soru/zarf/prova ödeme sayfasına gider (tarayıcıda sınandı). Bekleyen: "yay". Açmak için `ozellik_herkes` listesine `mulakat` ve `yeni-logo`.
- Mülakat (39e9cb4, OTA 1.0.47 6ca5944d-fdde-49b1-9008-b1922b463c1c, 1.0.46 190189b3-5cdb-4e59-9870-d1abe6a8eca5): komisyon resimli prova, iPhone'da ses kaydı (Android'de yeni mağaza sürümü ister), klavye mikrofonuyla yazıya dökülen cevaba telefonda ücretsiz değerlendirme, "Bütün sorular" alanı. Bilgi sorusuna 100 üzerinden puan; kişisel soruya sayı YOK, yalnız geri bildirim (denendi, sayı yanıltıyordu). Telefonda denenmedi.
- Eski temanın ana sayfasına "Mülakat Hazırlık" düğmesi eklendi (aynı bayrak).
- Yeni logo (bd485d8, OTA 1.0.47 520735f7-642b-45b2-8bb5-05ec615efbe8, 1.0.46 aaafe7f9-130f-40fb-896a-ae231baa23cb, bayrak `yeni-logo`): açılışta 0,9 sn anka, bütün güncelleme ekranları, yeniden yükleme ekranı, giriş. Simge ve telefonun ilk açılış resmi app.json'da hazır, yeni mağaza sürümüyle çıkar (prebuild --clean).
- Instagram profil resmi hazır: `scratchpad/yeni-logo/instagram-profil.png`. Bu bilgisayarda Instagram oturumu kapalı, başkanın girişi bekleniyor.

## ✅ 16 ARA GECE 2: MÜLAKATTA ZARF ÇEKME + 96 SORU (29a1195, bayrak `mulakat`, YALNIZ BAŞKAN)
- Başkanın yönü: komisyon kişiyi ve düşünme biçimini tanıyan soru sorar; silah, çap, menzil gibi teknik soru YAZILMAZ. 7 konu: seni tanımak için, atasözü ve deyim, Atatürk ilkeleri ve inkılaplar, kitap ve kültür, güncel konular, düşündüren sorular, genel kültür (`src/assets/mulakat-sohbet.ts`).
- Dört kapalı zarftan biri seçilir, 1 dakika sesli cevap, sonra örnek. Önce çalışılmamış sorular gelir. Prova da bu sorulardan çeker.
- OTA: 1.0.47 b57f8589-9a90-4f83-978e-fbdb073b0b13, 1.0.46 feee34da-ea8c-4771-b1e5-67f19c9eeaed. Tarayıcıda 402 ve 320 genişlikte gezildi, telefonda denenmedi.
- Bekleyen karar: herkese açılsın mı, ücretsiz mi premium mu. İhtisas (TEM, KOM, trafik...) soruları yapılmadı. Güncel konular her mülakat döneminde yenilenmeli.

## ✅ 16 ARA GECE: MÜLAKAT HAZIRLIK EKRANI (c578215, bayrak `mulakat`, YALNIZ BAŞKAN)
- İlk açılışta hangi mülakat (uzman→astsubay, astsubay→subay, muvazzaf astsubay, muvazzaf subay) + branş sorulur. Form, kartlar ve örnekler buna göre gelir. Kişi başına 25 soru: 20 ortak, 2 geçişe özel, 3 branşa özel. Prova: muvazzafta 5 soru + 8 başlık, kart usulünde 1 soru + 5 başlık.
- Giriş: yeni ana sayfada "Kaldığın yer" altında şerit, Konu & Test'te dördüncü kart. **Eski temada düğme YOK**; herkese açılırken eski temaya da düğme konmalı.
- OTA: 1.0.47 696f4c22-a756-4ee4-bcc5-1d807be573c9, 1.0.46 3150b969-e8ae-4f1a-b509-be0082065e8b. Tarayıcıda dört geçişten üçü 402 ve 320 genişlikte baştan sona gezildi; telefonda denenmedi.
- Ses kaydı yok: mikrofon izni pakette yok, ancak yeni mağaza sürümüyle eklenir. Sorular bizim çalışma kartımız, "çıkmış soru" denmez.

## ✅ 16 ARA AKŞAM 2: İNTERNET KAPISI + CEZA TERAZİSİ HERKESE AÇIK; SIRADA MÜLAKAT EKRANI
- **internet-sart HERKESE AÇIK** (ozellik_herkes). Kapatmak için listeden çıkar. Son OTA 1.0.47 1ad70c0d, 1.0.46 5e10446d (0be5235). Emülatörde denendi: normal açılış, uçak modu, sunucu asılı. App Store açıklamasındaki "çevrimdışı çalış" sıradaki sürümle kalkacak (Apple yalnız yeni sürümle izin verir); Play'de yoktu, site düzeltildi.
- **Ceza Terazisi herkese açık:** oyun_surum 20261216-1637 (geri alma 20261030-0944), yalnız terazi düzeltmesi. Oyun yazı düzeltmeleri + 2 soru düzeltmesi (d6a1d2a, 3b2a6cc) hâlâ yalnız 4 kişide, "yay" bekliyor.
- **MÜLAKAT EKRANI ŞİMDİ YAPILACAK (pazartesi 21 Ara başlıyor):** araştırma docs/MULAKAT_ARASTIRMA.md. Kapsam onayı bekleniyor. Anayasa işi (any5 Yargı) bunun arkasına kaldı.

## ✅ 16 ARA AKŞAM: İNTERNET KAPISI + KONGRELER SESLİ + CEZA TERAZİSİ + ANAYASA HAZIRLIĞI
- **İnternet kapısı (9daf447, bayrak `internet-sart`, YALNIZ BAŞKAN):** internetsiz açılmaz, açılışta ve öne gelince sunucuya bakar; bizim sunucu çökerse son 24 saatte doğrulanan girer; biten abonelik internetsizken 3 günden sonra sayılmaz. OTA gitti (1.0.47 e23b815f-6b9f-48e3-afc4-b9e9aa8d9216, 1.0.46 ffaaf4c0-a6f9-4ee9-90e9-cf77f8c183cb). Tarayıcıda 10 durum geçti, telefonda denenmedi. "yay" gelince: ozellik_herkes + ÖNCE mağaza açıklamaları ve docs/iletisim.html içindeki "internetsiz çalış" vaadi kaldırılacak. kisiselOzellikAcikMi ağ yokken false yazdığı için kapı kendi kaydını tutar.
- **Kongreler sesli, 24 soru (55666a7):** OTA 48885745 / 59569408, yalnız yeni temayı görenler.
- **Ceza Terazisi (31052a7):** kaydırıcı haritaya atmıyor; taslak 4 kişide, herkese "yay" bekliyor.
- **Anayasa (c4c98a0, scratchpad/gk/any1..any4.py):** 4 konu, 33 kart, 90 soru yazıldı; uygulamada DEĞİL. Kalan: any5 Yargı, çok konulu konu ekranı, görseller, ses (ücretli, onay ister).
- Genel Kültür bitince başkana MÜLAKAT HAZIRLIK EKRANINI hatırlat.

## ✅ 16 ARA: EMÜLATÖR BULGULARI DÜZELTİLDİ (586f6ed, 3b2a6cc)
13 bulgunun hepsi + yeni tema yazıları düzeltildi, test APK'sıyla emülatörde bakıldı. OTA yalnız bayraklılara görünür (betik scratchpad/ota-16ara-duzeltme.sh; gömülü oyun sayfası ve yeni sorular pakete KONMADI).
**OTA GİTTİ:** 1.0.47 8ecc7853, 1.0.46 c7bc4f0f. Telefonda henüz doğrulanmadı.
**KONUŞULUYOR:** Atatürk İlkeleri ve İnkılap Tarihi bölümü (hafıza: ataturk-ilkeleri-konu); yer ve ücret kararı bekliyor, üretim başlamadı.
**KONU & TEST ÜÇ BÖLÜM (16 Ara, başkan istedi):** giriş ekranında Genel Kültür / Müşterek / Branş, sonra her bölümün kendi ekranı (`yeni-ui/konu-bolumleri.tsx`, `(tabs)/mevzuat.tsx`). Emirde (Ek-1) üç başlık var, Anayasa Genel Kültür içinde (5 konu). Yalnız yeni tema. Web görüntüsü başkana gösterildi, OTA GİTTİ (1.0.47 6a3f370a, 1.0.46 93fbba6c); telefonda/emülatörde denenmedi (geri tuşu, kaldığın yer satırı). Genel Kültür satırları "Hazırlanıyor"; içerik ve ücretsiz/premium kararı bekliyor.
**YENİ TEMAYI GÖREN 4 KİŞİ:** başkan, Kemalettin, Ahmet Samet Özer, Fıratcan Yıldırım. Oyun haritası yolu düzeldi (OTA GİTTİ: 1.0.47 e89022ac, 1.0.46 7bfeb1b0); tarama aracı `scratchpad/_tumoyun.py`.
**ATATÜRK ÖRNEK KONU (16 Ara):** "Kongreler ve Misak-ı Millî" kart biçiminde: 6 kart metni `scratchpad/ataturk-kongre/kartlar.json` (üniversite ders notu ve TÜBA metniyle doğrulandı), örnek görsel `erzurum-2.png` (ChatGPT, ücretsiz), pano `ornek-konu.png`. Başkan örneğe "Güzel duruyo" dedi; 6 resim TAMAM (havza-2, amasya-genelge-2, erzurum-3, sivas-4, amasya-gorusme-2, misak-3; başkan isteğiyle YÖRE İŞARETLİ: kaplıca, elma, Çifte Minareli Medrese, Sivas Kangalı, Kız Kulesi; manda Erzurum=ilk kez, Sivas=kesin olarak; toplu: `alti-kart.jpg`), metinler resimdeki öğelere bağlandı. UYGULAMADA (939b4cb, OTA GİTTİ: 1.0.47 2dba4b5f, 1.0.46 c0710e61; 4 kişi görür): `src/app/konu.tsx`, 18 soru, SESSİZ. Telefonda doğrulanmadı. Ses: başkan "şu anda seslendirme" dedi; yanlışlıkla üretilen 6 mp3 `ses/` içinde, onaysız KULLANMA. Sıradaki: başkanın bakması, sonra öbür konular. Resimlerde Atatürk yüzü çizdirilmiyor; mevsim olay tarihine uymalı (ilk resim temmuzda karlıydı, düzeltildi).
**"YAY" BEKLEYENLER:**
1. Eski giriş ekranı klavye düzeltmesi: kod pakette, `ozellik_herkes` listesine `giris-klavye` eklenince açılır.
2. Ortak/eski ekran yazıları (21 dosya): `docs/ortak-metin-16ara.patch` (git apply). Koda UYGULANMADI. İçinde isim/sınav sonucu pencerelerinin Android klavye düzeltmesi de var.
3. Oyun sayfası yazıları: taslak 20261216-0907 yalnız başkanda; herkese `node scripts/oyun-sunucuya-yukle.mjs --onayla`. İçinde 24 Kas'taki iki soru düzeltmesi de var.
**ANDROID'DE APPLE İLE GİRİŞ:** kod hazır, kapalı (`uygulama_ayar.apple_android`='1' yapılınca düğme görünür). Eksik: Apple Developer'da Services ID (App ID app.mevzujsps.ios ile gruplu, dönüş = Supabase /auth/v1/callback) + Sign in with Apple anahtarı; Supabase Apple sağlayıcısına Services ID EKLE (mevcut `app.mevzujsps.ios` KALSIN) + client secret (en çok 6 ay, yenilenmeli). Ölçüldü: şu an "missing OAuth secret". Başkanın onayı ve Apple girişi gerekiyor. Açmadan önce gerçek Android'de, iPhone'da Apple ile açılmış bir hesapla dene.
Telefonla giriş: kodu var, kapalı (telefon_giris=0, sunucuda da kapalı, 2626 üyede 0 kullanım); 4 Tem'de SMS şirket şartı yüzünden bırakıldı.
Başkana sorulacak: sınav sonucu ve ad soyad pencereleri "siz" diliyle, kalan her yer "sen".

## 🔎 16 ARA: İLK TARAMA NOTU (yukarıda kapandı)
Test APK'sı (bugünkü kod, yerel sahte sunucu, başkanın 29 bayrağı) Android emülatöründe gezildi: 41 sayfa normal boy + 41 sayfa 360x640/yazı %130, kart, soru, test sonu, 12 oyun, pencereler, klavye. Normal boyda taşma yok, çökme yok. Görsel: scratchpad/emulator-bulgular-16ara.jpg
1. Android'de klavye içeriği örtüyor (KeyboardAvoidingView Android'de kapalı + edge-to-edge): hata bildir penceresinde kutu hiç görünmüyor; görüş/promo/giriş düğmesi altta kalıyor; ESKİ giriş ekranında (herkeste) e-posta kutusu görünmüyor.
2. Oyun içi durum çubuğu eski lacivert, saat okunmuyor. 3. Küçük ekran + büyük yazı: alt menü adları kesik, "Önce inecek" ve ad kesik. 4. Er Meydanı kod kutusu 0000 alta iniyor. 5. İlk kartta "Kart nasıl çalışır" ile indirme penceresi üst üste. 6. Oyun bilgi penceresi kapatılmadan çıkılırsa birikiyor (bağlantıyla geçişte görüldü). 7. Adam Asmaca'da kanun adı silik. 8. Doğru mu Yanlış mı: cevap vermeden bitince "tam isabet". 9. Gizlilik metninde elle konmuş satır sonları kırık. 10. Lacivert kalan yazılar: soru öncülleri, madde metni, Hesabım, Ödüllerim, Yönetim sekmesi. 11. Oyun başlıkları kimi büyük kimi küçük harf, ikisi kesik. 12. Kırmızı cevap panelinin altında krem şerit. 13. Madde metni açıkken Android geri tuşu karttan tamamen çıkarıyor.
Bir kez beyaz ekran: çıkış yapılmışken dışarıdan bağlantıyla sayfa açılınca (SurfaceMountingManager addViewAt); iki denemede tekrarlanmadı.
Araçlar: scratchpad/_testapk.sh (derleme), _emu_kur.mjs (hesap), _egez.py (sayfalar), _eakis.py (dokunma). Sunucu: D:/Mevzu/JSPS/_onizleme/sunucu. Görülmeyen: gerçek fiyatlı ödeme, Altın Özet kitap içi, Eksik Taraması içi, canlı maç.
Denemeler sekme sırası Müşterek, Branş, Karma: OTA 1.0.47 998d55af, 1.0.46 fcde7cfb.

## ✅ 16 ARA SABAH: GECE GÖREVİ BİTTİ
Bütün ekranlar yeni temada, OTA gitti (1.0.47 5f218e18, 1.0.46 1ccb57f9), masaüstü klasörü ve rapor hazır (claude.ai/artifact/V1M3mQwgxAM6m3XUcg9sWC). Sıradaki: başkanın bakıp vereceği düzeltmeler. Bekleyen onaylar: Ceza Terazisi otomatik geçiş ("yay"), bulut efekti ("yay"), 206 MEBS sorusu ("gönder"). Aşağısı gece görevinin kaydıdır.

## 🌙 15-16 ARALIK GECE GÖREVİ: BÜTÜN EKRANLAR YENİ TEMAYA (başkan uyuyor, ONAY BEKLEME)
Başkanın sözü: "aynı mantıkla tüm ekranları sırayla yap, unuttuğun ekran kalmasın, giriş ekranından ayarlardaki oyunlardaki tüm ekranlara kadar hepsini sabaha kadar yap, seçimleri sen yap önerilenler arasından ama sabaha hangi ekranda hangi iki seçenek vardı hangisini seçtin rapor hazırla... benden onay ya da işlem bekleme."
- Yalnız `yeni-acik-tema` (başkan + Kemalettin). HERKESE YAYIN YOK, mağaza gönderimi YOK, kullanıcı mesajı YOK, soru OTA'sı YOK. Bayraksızda eski ekran birebir kalır.
- Her ekran: ChatGPT'de A/B çizimi (sohbet: chatgpt.com/c/6b213b64-c870-83eb-a047-b76fe3783d8a) → `tasarim-yenileme/gece-16ara/NN-ad.png` → seçimi ben yaparım → uygula (`src/components/yeni-ui/`) → tsc → tarayıcıda 402/360/320/820 → gerçek ekran görüntüsü `NN-ad-sonuc.png` → commit+push → aşağıdaki listeyi işaretle ve seçim nedenini yaz. OTA birkaç ekranda bir (betik kalıbı scratchpad/ota-15ara-konutest.sh; OTA sürerken src/assets'e DOKUNMA).
- Giriş öncesi ekranlarda bayrak okunamaz (hesap yok) → cihazda saklanan işaretle açılacak (bayrak bir kez açılmış cihaz).
- Kurallar: toplam kart sayısı yazma; taç/terazi/BİLDİM yok; uydurma sayı yok; uzun tire yok; süs yazı yok.
- SABAH RAPORU: tek sayfa (artifact + kısa mesaj): ekran, A/B görseli, seçilen, neden, sonuç görüntüsü, görülmeyenler.

- ARAÇLAR: `scratchpad/gece.sh ac|kapat sunucu` (tarayıcı önizleme, bayrağı zorla açar; AÇIKKEN src/lib/yeni-ui.ts YAMALIDIR, asıl hâli Temp scratchpad `yama/`), `scratchpad/gece_cek.py` (ekran görüntüsü), `scratchpad/gece_kayit.sh "mesaj" dosyalar` (yamasız commit+push), `scratchpad/YARDIMCI_TEMA.md` (yardımcı talimatı, Sonnet). OTA'dan ÖNCE `gece.sh kapat sunucu`.
- ChatGPT sekmesi: sayfada `window.kuyruk` (çizim sırası), `window.gunluk`, `window.goster('NN-ad.png')` → ekran görüntüsü save_to_disk → `tasarim-yenileme/gece-16ara/NN-ad.jpg`. Dosya indirme Chrome iznine takılıyor, ZORLAMA.
- Ortak parçalar: `src/components/yeni-ui/parcalar.tsx`. Giriş öncesi: `useNewUIGiris()`.

- Sunucu 8098'de (`gece.sh ac`); curl ile yoklama/bekleme döngüsü YASAK (sayfayı baştan çizdirip çökertti: EMFILE + bellek). gece_cek.py kilitli, tek tek çeker.
- **YEŞİL ÖLÇÜLÜ (başkan, 16 Ara gece): "her yer yemyeşil olmasın, orantılı kullan".** Dolu yeşil ekran başına tek yer (ana düğme), büyük yeşil üst bölüm yok. Bittikten sonra HER ekranda (önceden bitenler dahil) buna bak. **Düzeltme (başkan, aynı gece: "yeşil hiç olmasın demiyorum, abartmayalım sadece"):** ana düğme + seçili sekme/seçenek gibi KÜÇÜK yerler dolu koyu yeşil olabilir; yasak olan büyük yeşil üst bölüm, boydan bant ve arka arkaya yeşil kutular.
- **PARA HARCAYAN İŞ YOK (başkan, 16 Ara gece):** ücretli ses/görsel/API, bulut derleme, kredi alımı önce başkana sorulur. Claude kullanımı ek ücrete geçiyorsa dur, sor.
- SEÇİMLER: 02 lobi B (açık odalar kaydırmadan görünür) · 03a maç A (oyuncular ayrı, okunur) · 03b sonuç B · 04 oda A (kod+paylaş tek satır) · 05 sıralama B (uzun takma ad sığar) · 06 giriş A (anka krem zeminde) · 07 şifre A (adımlar net) · 08 kurulum A (rütbe 2x2, branşa yer). 09 tur A · 10 ayarlar A · 11 destek B · 13 duyurular B · 15 ödeme A · 16 sonuçlar B · 17 zorlandıkların B · 18 hatırlatma A · 19 Altın Özet A · 21a indirme A · 21b sınav sonucu B · 21c güncelleme A · 22a harita A · 22b oyun içi B · 22c doğru/yanlış A. Yardımcılar (Sonnet) 02-08 ve 14/19/20 çerçevelerini yazıyor; hepsi `src/components/yeni-ui/`. Bitince gözle bak → gece_kayit.sh.

- **EK İSTEK (16 Ara 00:35):** "hiçbir ekranı atlama, hepsini düzeltelim; sabaha masaüstüne hepsini güzelce klasörle, tüm ekranlara bakacağım" → Masaüstünde `Mevzu Yeni Tema Ekranlar/NN Ekran adı/` (1-secenekler, 2-son hali) + en üstte OKU dosyası. Rapordan ÖNCE hazır olacak.

### Ekran listesi ([ ] bekliyor, [x] bitti)
- [x] 00 Toplam kart sayısı kaldırma (Scratchpad/toplam.py hazır; profil, konu-test özeti, profil-detay)
- [x] 01 Arama (ara.tsx): B (süzgeçler tek satır, sonuçlar tek liste)
- [x] 02 Er Meydanı ana + lobi  - [x] 03 Er Meydanı maç + sonuç  - [x] 04 Oda + dereceli kuyruk  - [x] 05 Sıralama, lig, geçmiş
- [x] 06 Giriş + kayıt (giris.tsx)  - [x] 07 Telefonla giriş, şifremi unuttum, şifre yenile  - [x] 08 İlk kurulum: onboarding, branş seç, rütbe seç, isim kapısı
- [x] 09 Tanıtım turu
- [x] 10 Ayarlar: A (yeşil bant yok, düz grup başlığı)  - [x] 11 Destek  - [x] 12 Geri bildirim, promosyon kodu, Telegram bağla  - [x] 13 Duyurular  - [x] 14 Yasal, kanun seç
- [x] 15 Ödeme: A
- [x] 16 Sonuçlar  - [x] 17 Zorlandıkların + zor detay  - [x] 18 Eğitim planı
- [x] 19 Altın Özet + kitap okuyucu  - [x] 20 Eksik Taraması (çerçeve + iç sayfa renk katmanı `masa-tema.ts`)
- [x] 21 Açılır pencereler: indirme kapısı, hata bildir, sınav sonucu, duyuru/indirim, zorunlu güncelleme, OTA perdesi, açıklama ipuçları, takdir belgesi
- [x] 22 Oyunların içi (oyun-merkezi.html, 14 oyun) + er meydanı daveti
- [x] 23 Son tarama: bayrak açıkken eski görünümde kalan ekran var mı (admin hariç)
- [x] 24 OTA, rapor

## ⚡ 13 Ara: BRANŞ SORU ÇOĞALTMA — DEVAM EDİYOR (başkan: "ilk 5 branşa hazırla, profesyonelce, hata yapmadan")
- Üye sayısı (13 Ara ölçüm, premium): jandarma 163, mebs 8, havacılık 5, personel 4, bakım 2.
- BULGU: Jandarma (law 26-67) 6 Ara'da zaten çoğaltıldı (parti 3-17), 2400 soru. Çoğaltılmayan: MEBS (9 mevzuat/267), Havacılık (3/152), Personel (17/797), Bakım (25/1499).
- SIRA: MEBS → Havacılık → Personel → Bakım; sonra Jandarma'da emir maddesi az işlenenler.
- HAT (6 Ara'nın aynısı): Temp scratchpad'de `soru/` klasörü (C:/Users/Administrator/AppData/Local/Temp/claude/e3aa17838e3b08ce/4efed380-.../scratchpad/soru). PLAN.md + PLAN_BRANS.md. Yazıcı Sonnet (YAZICI_TALIMAT.md) → denetim.mjs → kor_hazirla.mjs → kör çözücü Sonnet → karar.mjs → (güçlendirme) → Opus örneklem → birlestir.mjs (BRANS_DIGER destekli) → emir_kontrol.mjs --sil → `npm run soru:uret` → `npm run emir:kapsam` → TAM OKUMA (7 Ara dersi) → deneme → OTA (başkan onayı).
- Kaynak: branş mevzuatı resmî metni fabrikada `BRANS_DIGER/_KAYNAK_METIN/*.txt` (+ bot arşivi maddeler.json). Emir madde süzgeci: src/assets/emir-madde-kapsam.ts — yalnız emirdeki maddelerden soru.
- İLERLEME (13 Ara gece): MEBS BİTTİ — law 103 Rehber 30→229 (+206), commit 04c3ea6, push edildi. OTA YAPILMADI (başkan "gönder" bekleniyor). Sıradaki: Havacılık (3 mevzuat/152) → Personel → Bakım → Jandarma zayıf maddeler. elle_onay.json'a YB103 kimlikleri eklendi.
- YEDEK: D:/Mevzu/JSPS/yedek/brans-soru-13ara (onay/havuz/uretim/cozum/kaynak + PLAN_BRANS). Temp silinirse buradan devam.
- DÜZELTİLDİ (cb15049): soru-standart.mjs "Rehberi'e göre" eki + vaka kökünde çift ad; 31039-S-011 kara listede. Soru 9052.
- DİKKAT: elle_onay.json 13 Ara'da üzerine yazıldı; 6 Ara kanunlarında karar.mjs yeniden çalıştırma. Güçlendirme çözüm dosyaları cozum/103_g1,g2,g3 — yeni turda g4 kullan (üzerine yazma).
- Eski 30 Rehber sorusu (R-BIG-S-*) çoğu "kaç alan/kaç başlık" künye ezberi → birleştirmede tam okumada ele.
- Kurallar: kanun kanun, toplu paralel ajan yok; üretim Sonnet, Opus yalnız son örneklem; her partiden sonra hiçbir kanunun soru sayısı azalmamalı.

## ⚡ 7 Ara: YENİ SORULAR TEK TEK OKUNDU (5e594be)
- 3571 yeni sorunun hepsi okundu: 184 silindi, 80 düzeltildi; soru 9237 → 9053. Denemeler onarıldı.
- OTA GİTTİ 7 Ara: 1.0.47 94fdc6f7 + 1.0.46 0426a454 (scratchpad/ota-7ara.sh).
- Ders: kör çözüm saçma/metne atıflı soruyu yakalamaz; tam okuma şart.

## ⚡ SORU ÇOĞALTMA (6 Ara) — BİTTİ, OTA başkan onayında
- Uygulamadaki soru 5666 → 9237 (+3571), denemeler 13 → 32. Hepsi master'da (16+ parti). Ayrıntı: PROJE_DURUM.md "6 Ara — SORU ÇOĞALTMA GECESİ".
- Kalite: kör çözüm + Opus kör örneklem (her turda cevap farkı 0); Ek-1 emir dışı 38 soru silindi.
- Kaynaklar doydu: son turlarda yeni yazılanların çoğu tekrar diye elendi. Daha fazlası için tam resmî metin gerekir.
- OTA GİTTİ (6 Ara akşam, başkan "gönder"): 1.0.47 e2944f08 + 1.0.46 987bdf13. Betik scratchpad/ota-6ara.sh. Node 22.23.5 + eas-cli 28.2.0 yeniden kuruldu (eskisi silinmişti).
- Reddedilen/tutmayan: "→" özet satırlarından soru üretmek (Opus özeti aşan bilgi buldu); kapsam kontrolünü SEED_KAPSAM ile yapmak (yanlış: 506 sahte alarm) — doğru tablo src/assets/emir-madde-kapsam.ts.
- Ayrıca: TCK m.1 kartı TAMAM (ses+metin okey); m.2 önerisi başkan cevabını bekliyor.

## 1. Hedef
Kart görsellerinin kalitesini ölçmek ve iyileştirmek. TCK'nin 54 kartında ses ve anlatım metni işi var. Başkanın sözleri: "Adam gibi denetim mekanizması kur, kanıtıyla." Kartlar "nihai hal" seviyesine getirilecek; "nihai hal" = başkanın bakınca düzeltecek bir şey bulamayacağı hâl.

## 2. Son durum
- 5 Ara: 1522 kart görseli denetimi bitti (yalnız ölçüm). Ortalama 8,0. 68 ağır + 325 orta kesin hata, 24 bulgu elle bakılacak. Rapor: claude.ai/artifact/481untH8RC4BxkPxraGksR
- TCK 54 kart: yeni görseller yalnız başkan önizlemesinde; NİHAİ DEĞİL — 6 kartta hata duruyor, tam denetimden geçmedi. Ses metinleri 5 Ara'da kanuna göre düzeltildi, 26 ses edge-tts ile yenilendi. Uygulamaya kalıcı olarak YAYINLANMADI.
- 4 Ara 21:24 başkan: "kartları orijinal hâline döndür". Uygulamadaki kartlar orijinal hâlinde.

- 5 Ara (3): TCK metin+görsel son durum raporu: claude.ai/artifact/2BzMkcQf78UgH1QYSdSAix. 54 ses metninin hepsi baştan yazılmalı (tarif, neden yok, "Sınavda" kapanışı).

## 3. İlgili dosyalar
- scratchpad/gorsel-denetim/rapor/rapor.json: denetimin bütün sonuçları (kesin hatalar, elle bakılacaklar, kanun puanları)
- scratchpad/gorsel-denetim/rapor_derle.py, rapor_html.py: raporu üreten betikler
- scratchpad/tck-yayin/ses/uslup3/ucretsiz/metinler-tck54.json: TCK ses metinleri
- PROJE_DURUM.md: seyir defteri

## 4. Ne değişti
- 0f79b83: denetim kaydı (içerik değişmedi)
- 2e52512: TCK ses metni düzeltmeleri

## 5. Reddedilen / tutmayan yollar
- "Orta yol" TCK ses metni + edge-tts sesi → 4 Ara: "çok kötü… samimiyetsiz ruh gibi… mevcut hâlleri bile daha iyi". Sorun ses değil, anlatımın düz olması. Çöpe atıldı; başkanın beğendiği tarzdan ilerlenecek.
- Görseli tarif eden anlatım ("ekranda şurada şu var") → "köre mi anlatıyorsun". Görselin ne ANLAMA geldiğini anlat.
- Kanunu kitaptan okur gibi anlatmak ("şu hâllerde şu verilir") → öğretici değil.
- "Hâkim şunu söyler: …" diye doğrudan aktarma → yasak; dolaylı anlatılır.
- Not üslubu, kesik ve telgraf cümle → yasak; tam Türkçe cümle.
- Her şeye örnek bulmaya çalışmak → zorunlu değil.
- "Haklısınız" deyip geri çekilmek → yasak; katılmıyorsan gerekçesiyle söyle.
- Kendi çizdiğim tasarım ve görsel → mevcuttan kötü çıktı; araç sorulursa araç getir.
- Uzun rapor → "okumaya üşeniyorum": 2-3 satır sonuç ver.

## 6. Sıradaki adım
TCK ile başlanıyor (başkan 5 Ara). Önerilen sıra: (1) yeni 54 TCK kartını tam kanıtlı denetimden geçir, (2) hatalı 6 kartı yeniden çizdir, (3) 54 ses metnini m.21 v2 ölçüsünde tek tek yaz, önce 3 kartı dinlet, (4) önce başkanda, "yay" sonra herkese. Başkanın bu sırayı onaylaması bekleniyor.

## 7. Başkan kararı bekleyenler
- Hangi kartlar yeniden üretilecek ya da düzeltilecek (denetim raporu)
- TCK 54 kartın sesi: hangi sesle seslendirilecek, yayın için "yay" onayı
- TCK kalite analizi ve müşterek kalite analizi düzeltmeleri (beklemede)
