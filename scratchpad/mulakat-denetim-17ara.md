# Mülakat içerik denetimi (17 Ara 2026)

Yalnız rapor. Kod değiştirilmedi. Okunan: `src/assets/mulakat.ts`, `src/assets/mulakat-sohbet.ts`, `src/app/mulakat.tsx`, `src/components/mulakat/*.tsx`, `src/lib/mulakat-puan.ts`, `src/lib/mulakat-karne.ts`.

Okunan içerik: 173 benzersiz soru ve örnek cevap (20 ortak kart, 8 geçişe özel, 16 branş x 3 = 48 branş kartı, 96 zarf sorusu, 1 açılış). Ayrıca 4 geçiş x 16 branş = 64 kombinasyonun hepsi geçici bir betikle üretilip her örnek cevap kendi anahtar noktalarına karşı gerçek puanlama koduyla (`cevabiPuanla`) puanlandı. Betik proje dışında (geçici klasörde), projeye dokunmadı.

Ölçülen ana sonuç: nokta listesi olan örnek cevapların hepsi 85 ve üstü alıyor, tek istisna açılış sorusu (50 puan). Ayrıntı 1. bulguda.

---

## A. ÖNCELİKLİ (yayından önce düzelt)

### 1. Açılış örnek cevabı kendi anahtar noktalarından 50 puan alıyor
- `mulakat-sohbet.ts:326-332` (ornek + noktalar), aynısı `ozelTanitim` çıktısı için de geçerli (`:340-353`).
- Mevcut: örnek "Komutanım, ben Teğmen Ahmet Yılmaz, branşım X ... astsubay olmak istiyorum." Noktalar: `ad`, `branş`, `görev`, `iste`.
- Sorun: kök eşleşmesi kelime başında aranıyor. "ben Ahmet Yılmaz" içinde "ad" ile başlayan kelime yok. "istiyorum" kelimesi "iste" ile başlamıyor (i-s-t-i). Örnek cevap "Adını söyledin" ve "Neden istediğini söyledin" noktalarını kaçırıyor: ölçülen puan 50, "Temeli var, eksik kalanları tamamla." Aday örneği aynen okusa bile yarım puan alır. Kişiye özel tanıtım metni de aynı (adı "ben Ahmet" diye söylüyor, "istiyorum" diyor).
- Düzeltme: kökleri genişlet: ad noktası `ad|ben |ismim`, neden noktası `iste|isti|amaç|için`. Ya da örneği "Adım Ahmet Yılmaz" diye başlat. Tercihen ikisi birden.
- KESİN (puanlama koduyla ölçüldü).

### 2. Fakülte mezunu meslek branşı + astsubay/uzman geçişi: açılış örneği kendiyle çelişiyor
- `mulakat-sohbet.ts:320-326` ve `GIRIS_BRANS` (`:306-312`). Ekranda her geçiş her branşla seçilebiliyor (`mulakat.tsx` SecimEkrani).
- Mevcut çıktı (uzman-asb + Tabip): "ben Teğmen Ahmet Yılmaz, branşım Tabip. Tıp fakültesini bitirdikten sonra sözleşmeli subay olarak göreve başladım. ... astsubay olmak istiyorum." Aynı çelişki asb-sb ("subay olmak istiyorum"), muv-asb ("muvazzaf astsubay olmak istiyorum") için de var: Teğmen olan kişi astsubay olmak istiyor.
- Sorun: tabip, diş tabibi, eczacı, kimyager, veteriner, mühendis için yalnız "muv-sb" mantıklı. Diğer üç geçişte rütbe ile hedef çelişir. İlgili 5 örnek cevap (x-... kartları dahil) aynı branşta anlamsız kalır.
- Düzeltme: meslek branşı seçilince geçiş listesini yalnız "Sözleşmeliden muvazzaf subaylığa" ile sınırla, ya da bu branşlarda geçiş seçilebiliyorsa rütbe/hedef cümlesini geçişe göre ayrı kur.
- KESİN.

### 3. Seslendirilen soru metinlerinde parantez ve rakam var
Soru metinleri seslendiriliyor, kural rakam ve parantez yok.
- `mulakat.ts:389` `Branşının görevini, bilmeyen birine anlatır gibi anlat. (${ad})` : her branşta sonda "(Jandarma)", "(Tabip)" ... 16 branşın hepsi. Düzeltme: parantezi at: "Branşının görevini bilmeyen birine anlatır gibi anlat." (Branş adı zaten başlıkta yazıyor) ya da "Jandarma branşının görevini ... anlat."
- `mulakat-sohbet.ts:134` `Antalya’daki iklim konferansı (COP31) hakkında ne biliyorsun?` : "(COP31)" at: "Antalya’da yapılan Birleşmiş Milletler iklim konferansı hakkında ne biliyorsun?"
- `mulakat-sohbet.ts:166` `30 Ağustos’ta neyi kutluyoruz?` : rakam. Öneri: "Otuz Ağustos’ta neyi kutluyoruz?"
- `mulakat-sohbet.ts:167` `15 Temmuz 2016’da ne oldu?` : rakam. Öneri: "On beş Temmuz iki bin on altıda ne oldu?" ya da "On beş Temmuz darbe girişiminde ne oldu?" (kültür sorusu olduğu için yılı vermeyen biçim yeter).
- KESİN.

### 4. "Örnek cevap" diye gösterilen şey cevap değil, talimat
- `mulakat.ts:175-178` (`g-secim`): ornek = `Cevabını şu kalıpla kur: "Geçtiğimiz hafta şu gelişme..."`. `mulakat-sohbet.ts:135` (`z-guncel-12`) aynı biçimde. İkisi ekranda "Örnek cevap" başlığıyla duruyor ve yaklaşık aynı soru ("Son bir ayda takip ettiğin bir haberi..." / "Gündemden bir haber seç ve yorumla.").
- Sorun: hem sorulana cevap değil, hem aynı içerik iki kez var (tekrar).
- Düzeltme: birini kaldır. Kalanı gerçek bir örnek haberle yaz (ör. 6 Şubat depremi değil güncel ve doğrulanmış bir haber) ya da "Örnek cevap" yerine "Nasıl kurarsın" başlığına çevir.
- KESİN.

### 5. Karne öğüdü ile puan öğüdü çelişiyor
- `mulakat-karne.ts:90`: "Soruyu kendi sözünle tekrar ederek başlamak zaman kazandırır."
- `mulakat-puan.ts:88`, `mulakat.tsx` BAKILAN ve konu adımları: "İlk cümlede doğrudan cevabı ver." Aynı mülakat sonunda ikisi de görünebilir.
- Düzeltme: karne öğüdünü "Soruyu bir kez içinden tekrar edip ilk cümlede cevabı ver" gibi puan kuralıyla uyumlu yap.
- KESİN (çelişki).

### 6. "bilmiyorum" hem öğüt hem ceza
- `mulakat-puan.ts:27` KARARSIZ listesinde `bilmiyorum` var, -10 puan ve "Kararsız duran söz kullandın" uyarısı.
- Ama `mulakat.ts:408` MULAKAT_GUNU ("Bilmediğin soruda tahmin yürütme. 'Bu konuda bilgim yok, öğrenirim' demek..."), `mulakat.tsx:577` ek soru adımı ("bilmiyorsan bunu dürüstçe söyle") ve kültür adımı ("Bilmiyorsan ... bilmediğini söyle") bilmediğini açıkça söylemeyi öğütlüyor. Aday öğüde uyup "Bu konuda bilmiyorum" derse cezalanıyor.
- Düzeltme: `bilmiyorum` listeden çıksın (ya da yalnız "galiba bilmiyorum" gibi kalıp yakalansın), öğütlerdeki cümle "Bu konuda bilgim yok" biçimine çevrilsin.
- KESİN (çelişki).

---

## B. OLGU ŞÜPHELERİ (doğrulama gerek)

### 7. COP31 sonucu
- `mulakat-sohbet.ts:134` : "...bazı kararlar alındı ama ortak siyasi metinde anlaşma sağlanamadı."
- Konferansın sonucu hakkında kesin hüküm. Bu denetimde doğrulanamadı. Yanlışsa gerçek kullanıcıya yanlış bilgi öğretir. Doğrulanana kadar sonuç cümlesini çıkar ya da genel bırak ("Sonuç metinleri üzerinde uzun müzakere yapıldı").
- ŞÜPHELİ.

### 8. NATO Ankara Zirvesi sonucu
- `mulakat-sohbet.ts:133` : "Zirve 7-8 Temmuz 2026’da Ankara’da toplandı. Üye ülkeler ... 5. maddeye bağlılıklarını yineledi."
- Tarih planlanan tarihle uyuşuyor, ama "bağlılıklarını yineledi" bildirisi doğrulanmadı. ŞÜPHELİ: resmî bildiriden bak.
- ŞÜPHELİ.

### 9. "Parayı zapt etmek deliyi zapt etmekten zordur"
- `mulakat-sohbet.ts:74` : yerleşik bir atasözü olarak tanınmıyor. Atasözü sözlüklerinde bulamadım. Komisyonda "atasözü" diye sorulmayacak bir söz öğretilmiş olur.
- Düzeltme: "Ak akçe kara gün içindir" (anlamı: biriktirilen para sıkıntılı günde işe yarar) gibi bilinen bir söze çevir. NOKTALAR `z-atasozu-15` satırı (`:194`) da güncellenir.
- ŞÜPHELİ (yüksek).

### 10. "Horozu çok olan köyde sabah geç olur"
- `mulakat-sohbet.ts:65`. Bilinen biçim "Horozu çok olan köyün sabahı geç olur". Soru metni değişmiş biçimde. Anlamı doğru. Düzeltme: bilinen biçime çevir.
- ŞÜPHELİ (düşük).

### 11. Kuyucaklı Yusuf özeti
- `mulakat-sohbet.ts:110` : "Anne ve babası öldürülen Yusuf". Romanda anne babanın ölüm biçimi konusunda emin değilim (kaza olabilir). Yanlışsa kitap soran komisyona yanlış özet öğretilir.
- Düzeltme: "Anne babasını küçük yaşta kaybeden Yusuf" gibi nötr bir ifade.
- ŞÜPHELİ.

### 12. "Uzman Jandarma" rütbesi ile "uzman erbaş olarak göreve başladım"
- `mulakat-sohbet.ts:290` : rütbe "Uzman Jandarma", başlangıç "uzman erbaş olarak göreve başladım". Aynı kişi için iki ayrı sınıf. Geçiş adı "uzman erbaş ya da uzman jandarma" iken örnekte biri öbürüne dönüşmüş gibi duruyor.
- Düzeltme: "uzman jandarma olarak göreve başladım".
- ŞÜPHELİ (orta).

### 13. Birim adları
- `mulakat-sohbet.ts:299` "Van Jandarma Hava Grup Komutanlığında", `:310` "Jandarma Kriminal Daire Başkanlığına bağlı bölge kriminal laboratuvarında", `:311` "Jandarma Köpek Eğitim Merkezi Komutanlığında", `:301` "... İl Jandarma Komutanlığı Maliye Şube Müdürlüğünde", `:304` "Lojistik Şube Müdürlüğüne bağlı bakım onarım atölyesinde", `:298` "Muhabere Elektronik ve Bilgi Sistemleri Şube Müdürlüğünde". Başkanın verdiği "ilçe jandarma komutanlığına bağlı karakol komutanlığı" kalıbı doğru uygulanmış (Kartepe, Uzunçiftlik örneği). Ama yukarıdaki birimlerin tam adlarının ve iller düzeyinde var olup olmadığının kaynakla teyidi yapılmadı.
- Düzeltme: gerçek teşkilat adlarını teyit et ya da yer adını daha genel yaz ("... İl Jandarma Komutanlığında").
- ŞÜPHELİ (orta). Örnek cevaplar "Ahmet Yılmaz" kurgusu, ama gerçek birim adı kullanıldığı için doğru olmalı.

### 14. "Üyelerden biri psikolog ya da rehberlik uzmanıdır"
- `mulakat.ts:38` : araştırma dosyasında (`docs/MULAKAT_ARASTIRMA.md` satır 22) yalnız "Psikolog üye" yazıyor. "rehberlik uzmanı" dayanaksız.
- Düzeltme: "Üyelerden biri psikologdur."
- ŞÜPHELİ (orta).

### 15. "JSPS’ye hazırlanırken" örneği
- `mulakat.ts:203` (`k-kendin`) : bütün geçişlerde "Bu yıl JSPS’ye hazırlanırken her gün bir saatimi mevzuata ayırdım." Geçiş sınavı (ASEM, SUEM, sözleşmeliden muvazzaflığa) JSPS olmayabilir. Aday başka sınava hazırlanıyorsa örnek yanlış kalır.
- Düzeltme: "Bu yıl sınava hazırlanırken" gibi genel yaz.
- ŞÜPHELİ.

### 16. Devletçilik cümlesi
- `mulakat-sohbet.ts:90` : "1930’larda kurulan Sümerbank ve Birinci Beş Yıllık Sanayi Planı". Plan "kurulmaz", uygulanır. Düzeltme: "1930’larda kurulan Sümerbank ve uygulanan Birinci Beş Yıllık Sanayi Planı".
- KESİN (dil), olgu doğru.

---

## C. TÜRKÇE / ANLATIM / TUTARSIZLIK

### 17. Anahtar nokta adında yazım hatası
- `mulakat-sohbet.ts:206` : `'eskiyeni değiştirmek:...'` ekranda "Eskiyeni değiştirmek" diye eksik noktalar listesinde görünür. Doğrusu "eskiyi yeniyle değiştirmek".
- KESİN.

### 18. ozelTanitim ek ve büyük harf sorunları
`mulakat-sohbet.ts:340-353`. Betikle denendi:
- Okul "lise" yazılırsa: "lise mezunuyum." cümle küçük harfle başlar (okul satırına `buyuk` uygulanmıyor, `:345`). KESİN.
- Görev "asayiş timinde" yazılırsa: "Burada asayiş timinde olarak görev yapıyorum." (`:348`). Forma "asayiş tim komutanı" gibi unvan yazılması gerekiyor, ama uyarı yok. Öneri: placeholder altına "unvan yaz, örn. asayiş tim komutanı" ipucu, ya da metne "olarak" ekleyen kısım kullanıcı "olarak"/"-de" ile bitirmişse eklemesin.
- Görev yeri "Kocaeli’de" yazılırsa: "Görev yerim Kocaeli’de." bozuk. Forma ipucu: "İl, ilçe ve birim adı, ek koymadan".
- Yıl "0" yazılırsa: "0 yıldır görevdeyim." (`:346`) garip. Öneri: 0 ise cümleyi at.
- Rütbe boş bırakılırsa metin "Komutanım, ben Ahmet Yılmaz." diye düzgün kalır; ad ve rütbe ikisi de boşsa "Komutanım, ben ." çıkar, ama ekran bunu engelliyor (en az rütbe, ad, yer isteniyor). `mulakat.tsx:604` yalnız ad+yer kontrol ediyor; ad doluysa sorun yok. Rütbe boşsa görünen metin yine bozulmuyor.
- Metin başında "Komutanım," yerine eklenti: yok sayılabilir.

### 19. Açılış örneği kendi adımını karşılamıyor, ek soru boşta kalıyor
- `mulakat-sohbet.ts:325` adım: "Seni öne çıkaran bir işini kısaca örnekle." Örnek cevapta (`:326`) böyle bir iş yok, yalnız genel cümle ("ekip içinde sorumluluk almayı ... öğrendim").
- `GIRIS_TAKIP` (`:356-360`): "Anlattığın o işte senin payın tam olarak neydi?" : örnekte "o iş" yok. Ayrıca "Kaç yıldır bu görevdesin?" örnekte süre geçmiyor (kişiye özel metinde yıl varsa geçiyor).
- Düzeltme: örneğe tek cümle somut iş ekle ("Geçen yıl kayıp çocuk aramasında ekibimle köyleri tek tek taradık."), ek soruyla uyumlu olsun.
- KESİN.

### 20. Bakım branşı örneği: "gece de olsa" ama soru sabah
- `mulakat.ts:313-315`: soru "Sabah göreve çıkacak araçta fren sorunu buldun". Örnek: "Bunu gece de olsa amirime bildiririm". Sabah bulunan sorun için "gece de olsa" tutarsız.
- Düzeltme: "Bunu hemen amirime bildiririm ki plan değiştirilebilsin."
- KESİN.

### 21. Gelişim çizelgesinde başlık adı cümleye uymuyor
- `premium-parcalar.tsx:144` : "En zayıf başlığın Seni tanımak için, ortalaman 70." / "... Branşın, ..." Konu adları cümle içinde bozuk okunuyor.
- Düzeltme: `uzun` adı yerine ya da "En zayıf başlığın: Seni tanımak için (ortalama 70)." biçimi.
- KESİN (okunuş).

### 22. Kontrol ekranında ek soruların sonundaki ipucu açık görünüyor
- `mulakat-sohbet.ts:91`, `:95`, `:103` : "Laiklik ilkesi Anayasa’ya ne zaman girdi? (1937)", "... atıldı? (Halifelik kaldırıldı)", "Nutuk hangi olayla başlar? (19 Mayıs 1919, Samsun’a çıkış)".
- Seslendirmede `ekTemiz` parantezi atıyor (iyi). Ama `mulakat.tsx:1210` "Arkasından bu gelebilir" listesi ve kilitli görünüm takip soruyu parantezli ham haliyle gösteriyor: cevap soruyla yan yana yazılı. Ek soru olarak sorulunca doğru ("Beklenen bilgi: ...") ama listede ipucu kalıntısı gibi duruyor.
- Düzeltme: listede de `ekTemiz` uygula, ya da ipucunu ayrı alana al.
- KESİN (kalıntı), ŞÜPHELİ (kasıt olabilir).

### 23. "Bir cümleni 'çünkü' ile sürdür"
- `mulakat-puan.ts:73` : "Neden böyle düşündüğünü söyle. Bir cümleni "çünkü" ile sürdür." Anlatım bozuk ("bir cümleni sürdür" doğal değil).
- Düzeltme: "Bir cümleni "çünkü" ile bitir ya da "Cümlene çünkü diyerek devam et."
- KESİN.

### 24. "kendi yaşadığınla değiştir"
- `mulakat.tsx:1200` : "Örneği ezberleme, kendi yaşadığınla değiştir." Anlam eksik ("yaşadığın şeyle"). Düzeltme: "kendi yaşadığın bir olayla değiştir."
- KESİN (düşük).

### 25. Konu alt başlıkları
- `mulakat-sohbet.ts:139` : `alt: 'Doğru cevap tek değil, yolun önemli'` : "yol önemli" / "yolu önemli" olmalı. KESİN.
- `mulakat-sohbet.ts:45` : `alt: 'Ne iş yaparsın, ne değişiyor'` : "ne değişiyor" neyi kastettiği belirsiz (gelişme sorusuna gönderme). Öneri: "Ne iş yaparsın, hangi gelişmeler var". ŞÜPHELİ.

### 26. l-kaza sorusunda belirsiz cümle (seslendirilen soru)
- `mulakat.ts:157` : "Ekibin küçük ve kalabalık toplanıyor." İlk okuyuşta "ekibin küçük ve kalabalık" gibi okunur. Öneri: "Ekibin küçük, çevrede ise kalabalık toplanıyor."
- KESİN (okunuş).

### 27. MEBS örneği
- `mulakat.ts:269` : "en güçlü sistem bile yanında yazılı bırakılan bir şifreyle açılabilir" : "yanında" neyin? Öneri: "cihazın yanında yazılı bırakılan bir şifreyle".
- ŞÜPHELİ (düşük).

### 28. Mülakatın son sorusuna örnek
- `mulakat-sohbet.ts:153` : "beni dinlediğiniz için memnun oldum" : çeviri kokan kalıp ("thank you for listening"). Öneri: "Beni dinlediğiniz için teşekkür ederim."
- ŞÜPHELİ (düşük).

### 29. Tekrar eden içerik
- `g-secim` (`mulakat.ts:175`) ile `z-guncel-12` (`mulakat-sohbet.ts:135`): aynı soru (bkz. 4).
- Halkçılık iki kez: `m-halk` (`mulakat.ts:150`) ve `z-inkilap-3` (`mulakat-sohbet.ts:89`). Cumhuriyetin nitelikleri: `m-ay2` ve `z-kultur-10` (`:169`). NATO: `z-guncel-10` ve `z-kultur-13`. Konu farklı açıdan işleniyor, zararsız ama aynı oturumda ikisi arka arkaya çıkabilir.
- "Kazanamazsan ne yaparsın?" hem `x-ua-neden` takip sorusu (`mulakat.ts:213`) hem `z-kisi-4`. Uzman geçişte iki kez sorulabilir.
- ŞÜPHELİ (kasıtlı olabilir). Düşük öncelik.

### 30. Karne metinleri
- `mulakat-karne.ts` öğütleri (hız, dolgu, susma) dilbilgisi ve anlam açısından temiz. Hız aralığı 80-135 "bizim ölçümüz" diye dürüstçe etiketli.
- `premium-parcalar.tsx`: "Akıcı ve anlaşılır bir hızla konuştun." yalnız öğüt boşsa çıkıyor, yani dolgu ve susma da yoksa. İyi.

---

## D. TEMİZ ÇIKANLAR (kontrol edildi, sorun yok)
- Anayasa madde 2, 5, 10 (kısaltılmış, `(...)` belirtilmiş), 137 parça metinleri resmî metne uyuyor. Madde 4 atfı doğru.
- Erzurum (23 Temmuz 1919) ve Sivas (4 Eylül 1919) kongre tarihleri, Müdafaa-i Hukuk birleşmesi doğru. Aşar vergisi 1925, kadınlara milletvekili seçme ve seçilme 1934 doğru.
- İnkılap tarihleri: 29 Ekim 1923, Harf İnkılabı 1 Kasım 1928, Tevhid-i Tedrisat 3 Mart 1924, Medeni Kanun 1926, Soyadı Kanunu 1934, Lozan 24 Temmuz 1923, Misak-ı Millî 28 Ocak 1920, Laiklik Anayasa 1937, Nutuk 15-20 Ekim 1927, İstiklal Marşı 12 Mart 1921, Ankara başkent 13 Ekim 1923, Çanakkale 18 Mart 1915, 30 Ağustos 1922, Kıbrıs 20 Temmuz 1974, NATO 1949 ve Türkiye 1952, Göbeklitepe UNESCO 2018, Ağrı Dağı 5.137 m, sekiz kara komşu ve Suriye'nin en uzun sınır olması, 6 Şubat 2023 depremleri: doğru.
- Atasözü anlamları (parayı zapt etmek ve horoz dışında) ve "Ateşten Gömlek" (Halide Edib, Millî Mücadele) doğru.
- 6284 sayılı Kanun atfı (aile içi şiddet) doğru.
- Puan formu başlıkları ve puanları: muvazzaf 8 başlık toplam 100 (geçme 70), kart 5 başlık toplam 100 (geçme 60); araştırma dosyasıyla uyumlu.
- Başkanın "ilçe jandarma komutanlığına bağlı karakol komutanlığı" düzeltmesi `GIRIS_BRANS.jandarma` ve form placeholder'ında doğru uygulanmış. "İlçe komutanlığı" biçimi hiçbir yerde kalmamış. Üniversite ifadesi (MYO değil) uygulanmış.
- Soru metinlerinde (takip soruları dahil, `ekTemiz` sonrası) 3. bulgudaki 20 soru dışında rakam/parantez yok.
- Ek soruların ipucu parantezleri seslendirmeye sızmıyor (`ekTemiz`).
- Nokta eşleşmesi: 96 zarf sorusu, 20 ortak kart, 8 geçiş kartı, 48 branş kartı örneği kendi noktalarından 85 ve üstü alıyor (noktası olmayanlar "Anlatım puanı" ile 85 alıyor; birkaçı "çünkü/örnek" eksiği yüzünden 85'te kalıyor, sorun değil). Tek sapma 1. bulgu.
