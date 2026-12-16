exec(open('scratchpad/_duzelt16.py',encoding='utf8').read().split("KA=")[0])
_y={}
def d(f,*ikili):
    t=_y.get(f) or open(f,encoding='utf8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
    for a,b,*n in ikili:
        c=t.count(a); w=n[0] if n else 1
        if c!=w: print('SAYI',f,c,a[:60])
        t=t.replace(a,b)
    _y[f]=t.replace('\n','\r\n') if crlf else t
A='src/app/';T=A+'(tabs)/'
d(A+'paywall.tsx',('Önce "Satın alımlarımı geri yükle"yi dene.','Önce satın alımlarını geri yüklemeyi dene.'),("yüklenmiş gerçek uygulamada çalışır (Expo Go'da değil).","yüklenmiş uygulamada çalışır."))
d(A+'egitim-plani.tsx',("telefonda (development build) çalışır","telefonda çalışır"),("Uzak bildirimler kapalı: telefon ayarlarından","Bildirimler kapalı. Telefonunun ayarlarından"),("Uzak bildirimler yalnız gerçek","Bildirimler yalnız gerçek"),("`Uzak bildirimler bu cihazda kurulamadı (${tani.asama}${tani.hata ? ': ' + tani.hata : ''}).`","'Bildirimler bu telefonda açılamadı. Biraz sonra tekrar dene.'"))
d(A+'sifre-yenile.tsx',("Yeni şifreni belirle (en az 6 karakter).","En az 8 karakter olsun; içinde en az bir harf ve bir rakam bulunsun."))
d(A+'telegram-baglan.tsx',("botta hesabını doğrula: premium isen Soru-Cevap'ta sınırsız soru\n        sorabilir, rütbene özel gruba katılabilirsin.","botta hesabını doğrula. Premium üyeysen Soru-Cevap'ta sınırsız\n        soru sorarsın ve rütbene özel gruba katılırsın."))
d(A+'destek.tsx',("Bir sorun veya sorun için","Bir sorun yaşarsan ya da önerin olursa"))
d(A+'er-meydani-lig.tsx',("zirveye kur!","zirveye çık!"))
d(A+'dereceli-kuyruk.tsx',("rakip bulunmuyor; talebin sıraya alındı ve etkin kaldı. Seviyene yakın\n            bir oyuncu dereceli maç aradığında otomatik olarak eşleşeceksiniz. Maçın hazır olduğunda\n            sana bildirim gönderilir — uygulamayı kapatabilirsin, sıradaki yerin korunur.","rakip yok, seni sıraya aldık. Seviyene yakın biri dereceli maç\n            aradığında otomatik eşleşirsin ve sana bildirim gelir. Uygulamayı kapatabilirsin,\n            sıradaki yerin korunur."))
d(A+'geri-bildirim.tsx',("Değerlendirmeniz bize","Değerlendirmen bize"),("Görüşünüzü yazın…","Görüşünü yaz…"))
d(A+'rutbe-sec.tsx',("Yardım gerekiyorsa destek ile iletişime geç.","Yardım gerekiyorsa Destek bölümünden bize yaz."))
d(A+'er-meydani-lobi.tsx',("Zirveye kim oynuyor?","Haftanın en iyileri"))
d(T+'index.tsx',("Sınav günü geldi 🎖️ Başarılar!","Yeni sınav tarihi açıklanınca burada göreceksin."),("KALAN · 19 EYLÜL 14.00","KALAN · {SINAV_GUN_AY} {SINAV_SAAT}"),("Mevzuat'tan konu çalış\"","Konu & Test bölümünden konu çalış\""),("Mevzuat'tan bir kanun aç","Konu & Test bölümünden bir kanun aç"),("Mevzuat'tan yeni konu çalış","Konu & Test bölümünden yeni konu çalış",2),("Röntgen · Check-up","Eksik konularını bul",2))
d(T+'sicil.tsx',("bir kanunun deneme sınavını tam puanla geç.","bir kanunun bütün testlerini tam puanla geç."),("çalış veya quiz çöz, zayıf konuların burada toplanır","kart çalış ya da deneme çöz, zorlandığın kartlar burada toplanır"),("Mevzuat'tan o kanunları indirince","O kanunları Konu & Test bölümünden indirince",2),("Zayıfları çalış (geri-bes)","Zorlandıklarını çalış"),("bir iyi deneme kaldı","bir doğru daha yaparsan listeden çıkar"),("Madde detayı yok (eski maçlar madde kaydetmiyordu).","Bu maçın madde bilgisi kayıtlı değil.",2))
d('src/components/er-meydani/kanun-secici.tsx',("değil — Sicil’den branşını seçersen","değil. Profil bölümünden branşını seçersen"))
d('src/components/guncelleme/zorunlu-guncelleme.tsx',("Devam edebilmek için {MAGAZA_AD}'dan güncelle.","Devam edebilmek için uygulamayı güncelle."),("Düğme çalışmazsa {MAGAZA_AD}'da\n            \"Mevzu JSPS\" araması yapabilirsin.","Düğme çalışmazsa {MAGAZA_AD}\n            uygulamasını açıp \"Mevzu JSPS\" diye arat."))
d('src/components/tanitim/uygulama-turu.tsx',('"Öğrendim" ya da "Tekrar" de.','"Öğrendim" ya da "Tekrar göster" de.',3))
d('src/components/sinav/hata-bildir.tsx',("Bu soruda ne var?","Bu soruda ne sorun var?"))
d('src/lib/auth.ts',("Google yapılandırma hatası (kod 10 — imza/istemci uyuşmazlığı). Uygulamanın bu sürümü Google tarafında henüz tanınmıyor olabilir; birkaç saat sonra tekrar dene, sürerse bildir.","Google ile giriş şu an yapılamadı. Birkaç saat sonra tekrar dene; düzelmezse bize yaz (hata 10)."),("Google kimlik bilgisi (idToken) alınamadı — tekrar dene.","Google ile giriş tamamlanamadı, tekrar dene."))
d('src/lib/sicil.ts',("'Geri besleme eğitim emrine süresi içinde icabet etmediniz.","'Zorlandığınız kartları süresi içinde çalışmadınız."),("zayıf mevzilerinizin ivedi takviyesi tembih olunur","bu kartları en kısa sürede çalışmanız tembih olunur"),("'Geri besleme eğitimindeki devamsızlığınız tekerrür etmiştir.","'Zorlandığınız kartları çalışmamanız tekerrür etmiştir."),("Zayıf mevzilerinizi derhal toparlamanız beklenmektedir","Bu kartları derhal çalışmanız beklenmektedir"),("ikaz ve uyarıya rağmen geri besleme eğitimine icabet etmediniz","ikaz ve uyarıya rağmen zorlandığınız kartları çalışmadınız"),("Zayıf mevzileriniz kapatılmadan siciliniz","Zorlandığınız kartlar bitmeden siciliniz"),("'Geri besleme eğitimine süresinde icabet etmediniz'","'Zorlandığınız kartları süresinde çalışmadınız'"))
d(A+'akis.tsx',('Tüm mevziler sağlam — geri besleme eğitimi gerekmiyor. 🎖️','Zorlandığın kart kalmadı 🎖️'))
KA="behavior={Platform.OS === 'ios' ? 'padding' : undefined}"
for f in ('isim-tamamla','sinav-sonuc-sor'):
    p=f'src/components/profil/{f}.tsx'; t=open(p,encoding='utf8').read()
    i="import { AppText }"
    d(p,("<KeyboardAvoidingView style={styles.kok} "+KA,"<KlavyeKap style={styles.kok}"),("</KeyboardAvoidingView>","</KlavyeKap>"),("  KeyboardAvoidingView,\n",""),("  Platform,\n",""),(i,"import { KlavyeKap } from '@/components/ui/klavye-kap';\n"+i))

for f,x in _y.items(): open(f,'w',encoding='utf8',newline='').write(x)
