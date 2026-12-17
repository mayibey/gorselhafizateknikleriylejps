import {
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/inter';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { setAudioModeAsync } from 'expo-audio';
import * as Linking from 'expo-linking';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from '@/components/ui/error-boundary';
import { Palette } from '@/constants/theme';
import { initDatabase } from '@/db/database';
import { useAnlikGuncelleme } from '@/lib/anlik-guncelleme';
import { oauthUrlIsle, profilGetir, tanitimSunucudanOku, tanitimSunucuyaYaz } from '@/lib/auth';
import { AuthProvider, useAuth } from '@/lib/auth-context';
import { bildirimTiklamaDinle, getAyar, planla } from '@/lib/bildirim';
import { pushTokenGuncelle } from '@/lib/er-meydani';
import { bayatIcerikTazele } from '@/lib/bayat-icerik';
import { istemciSurumBildir } from '@/lib/istemci-surum';
import { tanitimTamamla, tanitimTamamMi } from '@/lib/ipuclari';
import { UygulamaTuru } from '@/components/tanitim/uygulama-turu';
import { InternetKapisi } from '@/components/guncelleme/internet-kapisi';
import { AcilisLogosu } from '@/components/guncelleme/acilis-logosu';
import { OtaPerdesi } from '@/components/guncelleme/ota-perdesi';
import { OtaYukleniyor } from '@/components/guncelleme/ota-yukleniyor';
import { useYatayKullanim } from '@/lib/yatay';
import { acilisHazirBildir } from '@/lib/acilis-durumu';
import { useAcilistaYeniLogo, useYeniLogo } from '@/lib/yeni-logo';
import { ZorunluGuncelleme } from '@/components/guncelleme/zorunlu-guncelleme';
import { zorunluGuncellemeGerekli } from '@/lib/guncelleme';
import { otaGuncellemeUygula } from '@/lib/ota';
import { useEkranKoruma } from '@/lib/ekran-koruma';
import { useEkranAcikTut } from '@/hooks/use-ekran-acik-tut';
import { kisiselOzellikAcikMi, useKisiselOzellik } from '@/lib/ozellik';
import { useFiligranGizliMi } from '@/lib/filigran-durum';
import { filigranAdi, isimSorunu } from '@/lib/isim-dogrula';
import { IsimTamamla } from '@/components/profil/isim-tamamla';
import { SinavSonucSor } from '@/components/profil/sinav-sonuc-sor';
import { sinavSonucuVarMi } from '@/lib/sinav-sonuc';
import { KisiselFiligran } from '@/components/profil/kisisel-filigran';
import { indirmeDurumYukle, yarimSesleriOnar } from '@/lib/indirme';
import { bekleyenleriGonder } from '@/lib/deneme-servis';
import { senkronKaydet } from '@/lib/senkron';
import { takipIzniVeMetaBaslat } from '@/lib/takip-izni';
import { BransProvider, useBrans } from '@/lib/brans-context';
import { RutbeProvider, useRutbe } from '@/lib/rutbe-context';
import { UyelikProvider, useUyelik } from '@/lib/uyelik-context';

/** Sızdırılırsa izi sürülecek içerik ekranları; menü, liste, profil ve ayar ekranlarında filigran yok. */
const FILIGRANLI_EKRANLAR = new Set([
  'akis', // kart + konu anlatımı
  'konu', // Genel Kültür kartları
  'zor-detay',
  'sinav', // test ve denemeler
  'sonuclar', // yanlış soruların metni
  'kitap', // Altın Özet + PDF
  'masa', // Eksik Taraması
  'er-meydani', // oyunlar
  'er-meydani-mac',
  'oyun',
]);

// Fontlar yüklenene kadar splash açık kalsın (yanıp sönme/FOUT önlenir).
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Anlık OTA denetimi — yalnız başkanın cihazında (bayraklı); herkeste no-op.
  useAnlikGuncelleme();
  const [fontsLoaded, fontError] = useFonts({
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    PlayfairDisplay_700Bold,
  });

  // Ekran görüntüsü + VİDEO KAYDI engeli — GLOBAL (tüm ekranlar; Android FLAG_SECURE).
  // (Önce sadece /akis + sesli-nöbette'ydi; içerik arama/sheet'lerde de görünüyor → app geneli.)
  useEkranKoruma();

  // EKRAN HEP AÇIK (18 Ağu, başkan): uygulamanın HİÇBİR penceresinde (oyunlar dahil) telefon
  // ekranı kararmasın; YouTube/Udemy gibi hep açık kalsın. Kök bileşen önplandayken hiç unmount
  // olmaz → tüm sekmeler/ekranlar. ÖNİZLEME bayrağıyla sınırlı (yalnız başkan+Kemalettin);
  // herkeste eski davranış (yalnız ses çalarken açık). Onaylanınca herkese açılır.
  const onIzlemeEkran = useKisiselOzellik('on-izleme');
  useEkranAcikTut(onIzlemeEkran, 'uygulama-geneli');

  useEffect(() => {
    void initDatabase();
  }, []);

  // OTA: güncelleme varsa AÇILIŞTA indirip uygulamayı yeniden başlat (bkz. lib/ota.ts).
  // Olmazsa yeni içerik ancak İKİNCİ açılışta görünüyordu — yeni indiren kullanıcı oyunları
  // ilk girişte göremiyordu. `otaCalisiyor` true iken bekleme ekranı gösterilir; yeniden
  // başlatma tetiklenirse zaten bu ekran yaşamını orada bitirir.
  // 'yok' → normal açılış · 'iniyor' → indirme sürüyor · 'hazir' → indi, kullanıcı başlatacak
  const [otaDurum, setOtaDurum] = useState<'yok' | 'iniyor' | 'hazir'>('yok');
  const otaPerde = useKisiselOzellik('ota-perde');
  useEffect(() => {
    let iptal = false;
    void otaGuncellemeUygula(
      () => { if (!iptal) setOtaDurum('iniyor'); },
      () => { if (!iptal) setOtaDurum('hazir'); },
    ).then((indi) => {
      // İndirme başarısızsa normal açılışa dön; başarılıysa 'hazir' ekranında kal.
      if (!iptal && !indi) setOtaDurum('yok');
    });
    return () => {
      iptal = true;
    };
  }, []);

  // ATT izni (iOS) + Meta SDK başlatma — izin popup'ı splash kapandıktan sonra görünsün
  // diye kısa gecikmeli. Apple kuralı: takip verisi toplanmadan ÖNCE sorulmalı (bkz. takip-izni.ts).
  useEffect(() => {
    const t = setTimeout(() => void takipIzniVeMetaBaslat(), 1200);
    return () => clearTimeout(t);
  }, []);

  // Açılışta günlük bildirimleri (ayara göre) yeniden planla — kalıcı hatırlatmalar için.
  // (Web'de + google-services.json yoksa no-op; bkz. lib/bildirim.ts.)
  useEffect(() => {
    void getAyar().then(planla);
  }, []);

  // Açılışta uzak push token'ı kaydet (oda dolunca/katılınca bildirim için). Oturum yoksa no-op.
  useEffect(() => {
    void pushTokenGuncelle();
  }, []);

  // Açılışta "hangi sürüm / hangi güncelleme paketi" bildir → OTA'yı kaç kişinin aldığını sayabilelim.
  useEffect(() => {
    void istemciSurumBildir();
  }, []);

  // İndirilmiş kanun listesini belleğe al → görsel çözümleyici yerel dosyaları görsün.
  useEffect(() => {
    void indirmeDurumYukle();
  }, []);

  // Sunucuda DÜZELTİLEN kart görselini, o kanunu zaten indirmiş cihaza da ulaştır
  // (dosya adı aynı kaldığı için indirme "var" deyip atlıyordu). Damga değişmedikçe no-op.
  useEffect(() => {
    // Yarım inmiş sesleri onar (7 Eki 2026) — bayat tazelemeden SONRA (aynı kanunu iki kez başlatmasın).
    void indirmeDurumYukle().then(() => bayatIcerikTazele()).then(() => yarimSesleriOnar());
  }, []);

  // GOOGLE GİRİŞ DÖNÜŞÜ (deep-link): Android'de OAuth redirect app'e `mevzu://?code=...` deep-link
  // olarak düşebilir (WebBrowser oturumu 'dismiss' döner). Burada yakalayıp code'u oturuma çeviririz
  // → giriş tamamlanır (şifre-yenileme HARİÇ; o kendi ekranında). Soğuk açılış için getInitialURL.
  useEffect(() => {
    const sub = Linking.addEventListener('url', ({ url }) => {
      void oauthUrlIsle(url);
    });
    void Linking.getInitialURL().then((url) => {
      if (url) void oauthUrlIsle(url);
    });
    return () => sub.remove();
  }, []);

  // Ses ARKA PLANDA ÇALMASIN — app arka plana/ekran kapanınca anlatım dursun. Böylece
  // foreground-service iznine gerek kalmaz (Play "ön plan hizmeti izinleri" beyanı gerekmez).
  // playsInSilentMode: iOS'ta telefon SESSİZ MODDAYKEN de uygulama sesi çalsın (kullanıcılar
  // "ses yok" sanıyordu; iOS varsayılanı sessiz modda susar). Android'de bu alan etkisiz.
  useEffect(() => {
    void setAudioModeAsync({ shouldPlayInBackground: false, playsInSilentMode: true });
  }, []);

  // İnternet yokken bitirilip sunucuya gidemeyen deneme sonuçlarını gönder (7 Eki 2026; eskiden
  // fonksiyon vardı ama hiç çağrılmıyordu). Açılışı yavaşlatmasın diye biraz sonra; giriş yoksa no-op.
  useEffect(() => {
    const t = setTimeout(() => void bekleyenleriGonder(), 8000);
    return () => clearTimeout(t);
  }, []);

  // Uygulama arka plana alınınca ilerlemeyi buluta yaz (giriş yoksa no-op).
  useEffect(() => {
    const sub = AppState.addEventListener('change', (durum) => {
      if (durum === 'background' || durum === 'inactive') void senkronKaydet();
    });
    return () => sub.remove();
  }, []);

  // YENİ LOGO: açılışta anka. Cihazdaki son değer okunur, sunucu beklenmez.
  useYeniLogo(); // bayrağı sonraki açılış için tazeler
  const acilisLogo = useAcilistaYeniLogo();
  const [logoBitti, setLogoBitti] = useState(false);
  const hazir = (fontsLoaded || !!fontError) && acilisLogo !== null;

  // Fontlar yüklenince (ya da yüklenemezse de) splash'i gizle. Yeni logoda resmin çizilmesi
  // beklenir ki arada boş ekran görünmesin; resim gelmezse 600 ms sonra yine gizlenir.
  useEffect(() => {
    if (!hazir) return;
    if (!acilisLogo) {
      void SplashScreen.hideAsync();
      return;
    }
    const t = setTimeout(() => void SplashScreen.hideAsync(), 600);
    return () => clearTimeout(t);
  }, [hazir, acilisLogo]);

  // Fontlar gelene kadar render etme (splash görünür kalır).
  if (!hazir) return null;

  // OTA indiriliyorken ya da indirilmiş güncelleme uygulanmayı beklerken hiçbir şeye
  // başlanmasın — yarım güncellemeyle gezilmesin. 'hazir' ekranında yeniden başlatma
  // düğmesi var; kullanıcı basmadan devam edilmiyor (başkan isteği: otomatik kapanma yok).
  // YENİ PERDE (3 Ara 2026, bayrak 'ota-perde', önce yalnız başkan): uygulama ağacı sökülmez,
  // perde üstüne örtülür → yeniden başlatma siyah ekranda kalmaz (bkz. ota-perdesi.tsx).
  if (otaDurum !== 'yok' && !otaPerde) {
    return (
      <GestureHandlerRootView style={styles.kok}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <OtaYukleniyor hazir={otaDurum === 'hazir'} />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    // GestureHandlerRootView: gesture-handler jestleri (görsel zoom pinch/pan) için şart.
    <GestureHandlerRootView style={styles.kok}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <AuthProvider>
          <UyelikProvider>
            <BransProvider>
              <RutbeProvider>
                <ErrorBoundary>
                  <RootNavigator />
                  <InternetKapisi />
                </ErrorBoundary>
              </RutbeProvider>
            </BransProvider>
          </UyelikProvider>
        </AuthProvider>
        {acilisLogo && !logoBitti ? (
          <AcilisLogosu onGorundu={() => void SplashScreen.hideAsync()} onBitti={() => setLogoBitti(true)} />
        ) : null}
        {otaPerde && otaDurum !== 'yok' ? (
          <OtaPerdesi hazir={otaDurum === 'hazir'} onKapat={() => setOtaDurum('yok')} />
        ) : null}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  useYatayKullanim();
  const { brans, yukleniyor: bransYukleniyor } = useBrans();
  const { rutbe, yukleniyor: rutbeYukleniyor } = useRutbe();
  const { kullanici, hazir, yukleniyor: authYukleniyor, cikis } = useAuth();
  // AD SOYAD KAPISI + KİŞİSEL FİLİGRAN (9 Eki 2026, başkan): profil adı + iki bayrak (önce kişiye özel
  // test, sonra herkese). Profil okunamazsa (çevrimdışı) kapı AÇILMAZ — kullanıcı içeride kalır.
  const [isim, setIsim] = useState<{ ad: string | null; soyad: string | null } | null>(null);
  const [isimKapisi, setIsimKapisi] = useState(false);
  const [filigranAcik, setFiligranAcik] = useState(false);
  useEffect(() => {
    if (!kullanici) {
      setIsim(null);
      setIsimKapisi(false);
      setFiligranAcik(false);
      return;
    }
    let iptal = false;
    void Promise.all([
      profilGetir(),
      kisiselOzellikAcikMi('isim-zorunlu'),
      kisiselOzellikAcikMi('kisisel-filigran'),
    ]).then(([p, kapi, filigran]) => {
      if (iptal) return;
      setIsim(p ? { ad: p.ad, soyad: p.soyad } : null);
      setIsimKapisi(kapi);
      setFiligranAcik(filigran);
    });
    return () => {
      iptal = true;
    };
  }, [kullanici?.id]);
  // SINAV SONUCU KAPISI (2 Kas 2026, başkan): bayrak açık + bu hesap sonucunu girmemişse açılışta bir
  // kez sorulur. Okunamazsa (çevrimdışı) null → açılmaz.
  const [sonucSor, setSonucSor] = useState(false);
  useEffect(() => {
    if (!kullanici) {
      setSonucSor(false);
      return;
    }
    let iptal = false;
    void kisiselOzellikAcikMi('sinav-sonuc-sor').then(async (acik) => {
      if (!acik || iptal) return;
      const var_ = await sinavSonucuVarMi();
      if (!iptal) setSonucSor(var_ === false);
    });
    return () => {
      iptal = true;
    };
  }, [kullanici?.id]);
  const segments = useSegments();
  // Oyunlar sekmenin içinde oynandığı için o sekme de listede (başkan, 15 Ara: ana sayfada filigran gereksiz).
  const yolParca = segments as string[];
  const filigranGizli = useFiligranGizliMi(); // oyun menüsü, konu listesi gibi içeriksiz anlar
  const filigranEkrani = !filigranGizli && FILIGRANLI_EKRANLAR.has((yolParca[0] === '(tabs)' ? yolParca[1] : yolParca[0]) ?? '');
  const router = useRouter();
  // TUR SONU ÖDEME EKRANI (17 Kas 2026, başkan; bayrak 'odeme-tur-sonu'): yeni hesap uygulama turunu
  // bitirince ödeme ekranı BİR KEZ kendiliğinden açılır (ilk gün indirimi o an geçerli; kapatmak serbest).
  // Yalnız turu ŞİMDİ bitiren hesapta tetiklenir → eski kullanıcı hiç görmez. Üyeliği olan görmez.
  const { premium, yukleniyor: uyelikYukleniyor } = useUyelik();
  const [turSonuOdeme, setTurSonuOdeme] = useState(false);
  // Uygulama turu: HESABA bağlı (sunucu esas) — her hesap bir kez görür; cihaz değişse de takip
  // edilir. Girişsiz/offline durumda cihaz-yerel bayrak geçerli (fail-open). null = henüz okunmadı.
  const [tanitimTamam, setTanitimTamam] = useState<boolean | null>(null);
  // ZORUNLU GÜNCELLEME: sunucu min sürüm > cihaz sürümü → her şeyden önce kapatılamaz güncelle ekranı.
  const [guncelleGerek, setGuncelleGerek] = useState(false);
  useEffect(() => {
    let iptal = false;
    void zorunluGuncellemeGerekli().then((v) => {
      if (!iptal) setGuncelleGerek(v);
    });
    return () => {
      iptal = true;
    };
  }, []);
  useEffect(() => {
    if (authYukleniyor) return;
    let iptal = false;
    void (async () => {
      const yerel = await tanitimTamamMi();
      if (!kullanici) {
        if (!iptal) setTanitimTamam(yerel);
        return;
      }
      const sunucu = await tanitimSunucudanOku();
      if (iptal) return;
      if (sunucu === true) {
        if (!yerel) void tanitimTamamla(); // cihaz bayrağını sunucuya eşitle
        setTanitimTamam(true);
      } else if (sunucu === null) {
        setTanitimTamam(yerel); // sunucu okunamadı (offline) → cihazdaki geçerli
      } else {
        setTanitimTamam(false); // hesap turu görmemiş → göster (cihaz görmüş olsa bile)
      }
    })();
    return () => {
      iptal = true;
    };
  }, [kullanici, authYukleniyor]);

  const yukleniyor = bransYukleniyor || rutbeYukleniyor || authYukleniyor;
  // Açılış ekranı kalkabilir: ilk gösterilecek ekran belli oldu.
  useEffect(() => {
    if (!yukleniyor && tanitimTamam !== null) acilisHazirBildir();
  }, [yukleniyor, tanitimTamam]);
  // Giriş ZORUNLU: Supabase yapılandırıldıysa (hazir) ve oturum yoksa giriş ister.
  // (hazir=false ise — anahtar yok — gate kapanır, uygulama girişsiz çalışır: güvenli fallback.)
  const girisGerek = hazir && !kullanici;
  // Görev bilgisi (branş/rütbe) yalnız CİHAZDA tutuluyor. Uygulama silinip yeniden kurulunca
  // branş/rütbe boş kalır → onboarding'e götürürüz (orada seçilir).
  const gorevEksik = !brans || !rutbe;
  // Onboarding: ZORUNLU giriş + görev (branş/rütbe) seçimi. Kişisel profil alanları Apple gereği
  // OPSİYONEL olduğundan kapı artık sunucu profil tamlığına (profilTamam) bağlı DEĞİL.
  const eksik = girisGerek || (!!kullanici && gorevEksik);

  // Guard: giriş/profil/branş/rütbe eksikse onboarding'e götür. (Tur beklenmez — ÖNCE profil/görev
  // tamamlanır, tur en SONA alındı; bkz. aşağıdaki "EN ÜST KAPI".)
  useEffect(() => {
    if (yukleniyor) return;
    // Girişsiz de erişilebilen hesap-kurtarma/giriş rotaları — guard bunları GERİ ATMASIN
    // (şifremi-unuttum'a basınca onboarding'e fırlatma bulgusu).
    if (['sifre-yenile', 'sifremi-unuttum', 'telefon-giris'].includes(segments[0] ?? '')) return;
    const onboardingDe = segments[0] === 'onboarding';
    if (eksik && !onboardingDe) router.replace('/onboarding');
    else if (!eksik && onboardingDe) router.replace('/');
  }, [eksik, yukleniyor, tanitimTamam, segments, router]);

  // TUR SONU ÖDEME EKRANI: tur bitti + bütün açılış kapıları (görev, sınav sonucu) geçildi + üyelik
  // okundu → bayrak açıksa ve üyelik yoksa ödeme ekranını aç. Tek atımlık (durum hemen söndürülür).
  useEffect(() => {
    if (!turSonuOdeme || tanitimTamam !== true || eksik || yukleniyor || sonucSor || uyelikYukleniyor) return;
    setTurSonuOdeme(false);
    if (!kullanici || premium) return;
    void kisiselOzellikAcikMi('odeme-tur-sonu').then((acik) => {
      if (acik) setTimeout(() => router.push('/paywall'), 350);
    });
  }, [turSonuOdeme, tanitimTamam, eksik, yukleniyor, sonucSor, uyelikYukleniyor, kullanici, premium, router]);

  // Bildirime tıklayınca uygulama açılır. Bildirim bir HEDEF taşıyorsa (data.rota, örn.
  // '/paywall' — kampanya bildirimleri) oraya götürür; taşımıyorsa Karargah'a döner.
  // (22 Ağu 2026: eskiden hedef ne olursa olsun hep Karargah açılıyordu.)
  useEffect(() => {
    return bildirimTiklamaDinle((rota) => {
      router.replace('/');
      if (rota && rota !== '/') setTimeout(() => router.push(rota as never), 350);
    });
  }, [router]);

  // EN ÜST KAPI: zorunlu güncelleme varsa HER ŞEYDEN önce (giriş/tur/profil dahil) kapatılamaz ekran.
  if (guncelleGerek) {
    return <ZorunluGuncelleme />;
  }

  // AD SOYAD KAPISI: ad/soyad boş ya da uydurmaysa uygulamaya girmeden önce bir kez (kapatılamaz,
  // çıkış yapılabilir). Başarı belgesi, ödül-ceza ve kişisel filigran için gerçek ad soyad şart.
  if (kullanici && isimKapisi && isim && !eksik && !yukleniyor && isimSorunu(isim.ad, isim.soyad)) {
    return (
      <IsimTamamla
        ilkAd={isim.ad}
        ilkSoyad={isim.soyad}
        onTamam={(ad, soyad) => setIsim({ ad, soyad })}
        onCikis={() => void cikis()}
      />
    );
  }

  // SON ADIM (uygulamaya girmeden ÖNCE): profil/görev TAMAMLANDIYSA (!eksik) ve tur görülmediyse
  // uygulama turunu göster. Böylece sıra: giriş → profil → görev → TUR → ana ekran. Tamamlanınca
  // kalıcı işaretlenir → bir daha çıkmaz. (Giriş/profil eksikken tur AÇILMAZ; önce onboarding.)
  if (tanitimTamam === false && !eksik && !yukleniyor) {
    return (
      <UygulamaTuru
        onTamam={() => {
          void tanitimTamamla(); // cihaz bayrağı
          void tanitimSunucuyaYaz(); // hesap bayrağı (girişliyse; değilse sessiz no-op)
          setTanitimTamam(true);
          setTurSonuOdeme(true); // tur ŞİMDİ bitti → (bayrak açıksa) ödeme ekranı bir kez
        }}
      />
    );
  }

  // SINAV SONUCU: giriş/görev/isim/tur tamamsa, uygulamaya girmeden önce bir kez.
  if (kullanici && sonucSor && !eksik && !yukleniyor) {
    return <SinavSonucSor ilkBrans={brans} ilkRutbe={rutbe} onTamam={() => setSonucSor(false)} />;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        {/* Harekât Merkezi: kenardan kaydırma sayfanın kendi geçmişinde geri gider (WebView), ekranı kapatmaz. */}
        <Stack.Screen name="masa" options={{ gestureEnabled: false }} />
        <Stack.Screen name="kanun-sec" />
        <Stack.Screen name="zor-detay" />
        <Stack.Screen name="akis" />
        <Stack.Screen name="sinav" />
        <Stack.Screen name="konu" />
        <Stack.Screen name="mulakat" />
        <Stack.Screen name="patika" />
        <Stack.Screen name="geri-bildirim" />
        <Stack.Screen name="egitim-plani" />
        <Stack.Screen name="duyurular" />
        <Stack.Screen name="destek" />
        <Stack.Screen name="promo-kod" />
        <Stack.Screen name="admin" />
        <Stack.Screen name="paywall" />
        <Stack.Screen name="yasal" />
        <Stack.Screen name="ayarlar" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="sifre-yenile" />
        <Stack.Screen name="sifremi-unuttum" />
        <Stack.Screen name="telefon-giris" />
        <Stack.Screen name="tanitim" />
        {/* 11 Ağu başkan: modal sunumda iOS kenar-kaydırma geri ÇALIŞMIYOR → normal sayfa geçişi. */}
        <Stack.Screen name="brans-sec" />
        <Stack.Screen name="rutbe-sec" />
        <Stack.Screen name="telegram-baglan" />
        <Stack.Screen name="giris" />
      </Stack>
      {/* Kişisel filigran: yalnız İÇERİK ekranlarında (WebView/PDF dahil), dokunmayı engellemez. */}
      {kullanici && filigranAcik && filigranEkrani ? (
        <KisiselFiligran
          metin={kullanici.id.slice(0, 8) + (filigranAdi(isim?.ad, isim?.soyad) ? ' · ' + filigranAdi(isim?.ad, isim?.soyad) : '')}
        />
      ) : null}
      {/* Branş okunana kadar krom rengi overlay (flash önleme). */}
      {yukleniyor ? (
        <View style={[StyleSheet.absoluteFill, styles.splash]} />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  kok: {
    flex: 1,
  },
  splash: {
    backgroundColor: Palette.lacivert,
  },
});
