/**
 * Paywall + satın alma akışı (expo-iap — Android: Google Play Billing, iOS: StoreKit 2).
 * Platform ayrımı `satinAl`'da: Android teklif/indirim (offerToken); iOS base ürün (appAccountToken=UUID,
 * ilk sürüm indirimsiz). İndirim fonksiyonları iOS'ta zaten no-op (platform!=='android'). Yıllık→ömür
 * boyu: Android farkla yükseltme (URUN_YUKSELTME), iOS tam fiyat (URUN_OMURBOYU — fark ürünü yok).
 *
 * TEK KAPSAM modeli (4 Tem): uygulamanın TAMAMI tek pakettir → YILLIK (abonelik) ya da
 * ÖMÜR BOYU (tek seferlik) satın alınır; aktif yıllık sahibi FARK fiyatıyla ömür boyuna yükselir.
 * Akış: useIAP.fetchProducts → kullanıcı plana basar → requestPurchase → onPurchaseSuccess
 * → acknowledge → satinAlmaDogrula (Supabase Edge → Google doğrular, hakkı SUNUCUDA yazar)
 * → useUyelik.yenile(). İstemci ASLA kendini "premium" ilan etmez.
 *
 * Web/Expo Go: expo-iap native modül → yalnız gerçek Android derlemesinde çalışır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getAvailablePurchases, presentCodeRedemptionSheetIOS, type Purchase, useIAP } from 'expo-iap';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Arma } from '@/components/auth/arma';
import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { YeniPaywall, type YeniPlan } from '@/components/yeni-ui/paywall';
import { BosDurum, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { Palette, Radius, Spacing } from '@/constants/theme';
import {
  ABONELIK_URUNLERI,
  TEK_SEFERLIK_URUNLERI,
  INDIRIMLI_OMURBOYU_URUNLERI,
  URUN_AYLIK,
  URUN_OMURBOYU,
  URUN_YILLIK,
  URUN_YUKSELTME,
} from '@/constants/urunler';
import { useAuth } from '@/lib/auth-context';
import { kalanMetin } from '@/lib/geri-sayim';
import { type IndirimDurumu, indirimDurumuOku } from '@/lib/indirim';
import { DogrulamaReddi, satinAlmaDogrula } from '@/lib/satinalma';
import { useUyelik } from '@/lib/uyelik-context';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useNewUI } from '@/lib/yeni-ui';

/** Google Play abonelik yönetimi (yükseltme sonrası yıllığı iptal için). */
const PLAY_ABONELIKLER = 'https://play.google.com/store/account/subscriptions';

/** Paket kapsamı (tek kart üstünde madde madde gösterilir). */
const KAPSAM = [
  'Tüm kanunların görsel hafıza kartları',
  'Sesli anlatımlar ve madde metinleri',
  'Konu testleri + genel denemeler',
  'Zorlandığın kart takibi ve kişisel gelişim sicili',
];
// sade-adlar bayrağı kapalıyken (herkes) eski askerî adlar.
const KAPSAM_ESKI = [
  'Tüm kanunların görsel hafıza kartları',
  'Sesli anlatımlar ve madde metinleri',
  'Talim deneme sınavları + genel denemeler',
  'Zayıf mevzi takibi ve kişisel gelişim sicili',
];

// Yeni açık tema: aynı kapsam, sade cümlelerle.
const KAPSAM_YENI = [
  'Bütün kanunların görsel kartları',
  'Sesli anlatımlar ve madde metinleri',
  'Konu testleri ve denemeler',
  'Mülakat hazırlığı: sesli sorular ve cevabına değerlendirme',
  'Altın Özet kitapları',
  'Zorlandığın kartların takibi',
];

export default function PaywallScreen() {
  const router = useRouter();
  // GECE KARARI S2 (bayraklı): "MEVZU Premium" değil "Tam Erişim" — satış sakin, değer önce.
  const tamErisim = useKisiselOzellik('talim-mevzuata');
  // YENİ AÇIK TEMA: sayfanın tamamını içerik bileşeni çizer (ana düğme altta sabit).
  const yeniUI = useNewUI();
  if (yeniUI) {
    return Platform.OS === 'web' ? (
      <YeniSayfa baslik="Premium" onGeri={() => router.back()} geriIkon="close" ortala>
        <BosDurum
          ikon="cellphone-arrow-down"
          baslik="Satın alma telefonda yapılır"
          metin="Premium üyeliği App Store ya da Google Play uygulamasından alabilirsin."
        />
      </YeniSayfa>
    ) : (
      <PaywallIcerik />
    );
  }
  return (
    <Screen title={tamErisim ? 'Tam Erişim' : 'Premium'} onGeri={() => router.back()} headerAltinCizgi>
      <View style={styles.marka}>
        <Arma />
        <AppText variant="baslik" bold color="lacivert" style={styles.ortali}>
          {tamErisim ? 'Tam Erişim' : 'MEVZU Premium'}
        </AppText>
        <AppText variant="kucuk" color="solukMetin" style={styles.ortali}>
          TCK ve denemesi herkese ücretsiz. Uygulamanın TAMAMINA erişim için bir plan seç —
          tek paket, her şey dahil.
        </AppText>
      </View>

      {Platform.OS === 'web' ? <WebNot /> : <PaywallIcerik />}
    </Screen>
  );
}

/** Web'de (dev) satın alma yok — bilgi notu. */
function WebNot() {
  return (
    <View style={styles.bilgiKart}>
      <MaterialCommunityIcons name="cellphone-arrow-down" size={22} color={Palette.amber} />
      <AppText variant="kucuk" color="solukMetin" style={styles.esnek}>
        Satın alma yalnızca telefon uygulamasında (App Store / Google Play) yapılabilir. Web
        sürümünde önizleme amaçlıdır.
      </AppText>
    </View>
  );
}

function PaywallIcerik() {
  const yeniUI = useNewUI();
  // GECE KARARLARI S2+S3 (bayraklı): taç → kalkan-yıldız; saniyeli geri sayım yasak.
  const sakinSatis = useKisiselOzellik('talim-mevzuata');
  const yeniAd = useKisiselOzellik('sade-adlar');
  // AYLIK→YILLIK GEÇİŞ V2 (21 Kas 2026, başkan; bayrak 'yillik-gecis-v2'): Android'de tek geçiş
  // modu (CHARGE_FULL_PRICE) + düğme üstünde iade/ek gün açıklaması. Kapalıyken eski davranış.
  const yeniGecis = useKisiselOzellik('yillik-gecis-v2');
  const router = useRouter();
  const { hazir, kullanici } = useAuth();
  const { aktifHaklar, cihazKilit, yenile } = useUyelik();
  const [islemUrun, setIslemUrun] = useState<string | null>(null); // hangi ürün işleniyor (buton kilidi)
  const [durum, setDurum] = useState<'dogrulaniyor' | null>(null);
  const [mesaj, setMesaj] = useState<{ tip: 'basari' | 'hata'; metin: string } | null>(null);
  const [indirim, setIndirim] = useState<IndirimDurumu | null>(null); // güncel indirim (kod %30 / ilk giriş %20)

  // Kullanıcının güncel indirim durumunu oku (sunucu tek/en yüksek indirimi verir; üst üste binmez).
  useEffect(() => {
    if (!kullanici) {
      setIndirim(null);
      return;
    }
    let iptal = false;
    void indirimDurumuOku().then((d) => {
      if (!iptal) setIndirim(d);
    });
    return () => {
      iptal = true;
    };
  }, [kullanici]);

  // Süreli indirimler için CANLI geri sayım — bitiş sunucudan gelir; yalnız gerekince saniyede bir tikler.
  // İlk giriş (yeni hesap) ve kampanya (herkese süreli) indirimlerinin bitişi vardır.
  const [simdi, setSimdi] = useState(() => Date.now());
  const geriSayimVar =
    indirim != null &&
    (indirim.kaynak === 'ilk_giris' || indirim.kaynak === 'kampanya') &&
    !!indirim.bitis;
  useEffect(() => {
    if (!geriSayimVar) return;
    const t = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(t);
  }, [geriSayimVar]);

  // Sahiplik TİPE göre: ömür boyu → tam; abonelik → yükseltme teklif edilir.
  const sahipOmur = aktifHaklar.some((h) => h.tip === 'omurboyu');
  // ÖNCE YILLIK ARA (22 Eyl 2026): aylıktan yıllığa geçince iki hak satırı bir süre YAN YANA
  // durur (aylığın bitişi gelene kadar). Sıradaki ilk satır alınırsa yıllığa geçmiş kişiye hâlâ
  // "aylık" muamelesi yapılır: boşuna "Yıllığa geç" gösterilir VE ömür boyu yükseltmesi fark
  // fiyatı yerine TAM fiyattan çıkar — yani adam fazla öder. Yıllık varsa o kazanır.
  const aboneHak = sahipOmur
    ? undefined
    : (aktifHaklar.find((h) => h.tip === 'abonelik' && h.urun === URUN_YILLIK) ??
       aktifHaklar.find((h) => h.tip === 'abonelik'));
  const sahipAbone = !!aboneHak;
  // AYLIK / YILLIK AYRIMI ŞART (22 Eyl 2026): önce her abonelik "yıllık" sayılıyordu; aylık abone
  // yıllığa özel FARK ürününü görüyor, satın alıyor, sunucu "aktif yıllık gerekli" deyip reddediyordu
  // → parası alınmış müşteri erişim alamıyordu. Aylık abonenin fark ürününde hakkı yok: TAM fiyat.
  const sahipYillik = !!aboneHak && aboneHak.urun === URUN_YILLIK;
  const sahipAylik = !!aboneHak && !sahipYillik;
  // iOS FARK ÜRÜNÜ (21 Kas 2026, başkan): App Store'da URUN_YUKSELTME açıldı (479,99, Apple onayında).
  // Bayrak 'ios-yukseltme' AÇIK değilse eski davranış: iOS yıllık sahibi TAM fiyatla geçer. Bayrak,
  // ürün Apple'dan onay ALDIKTAN sonra açılır — onaysız SKU'yu çekmek StoreKit'i bozuyordu (2.1 reddi).
  // Abonelik yönetimi de platforma göre (Apple / Google).
  const ios = Platform.OS === 'ios';
  const iosYukseltmeAcik = useKisiselOzellik('ios-yukseltme');
  const farkliYukseltme = sahipYillik && (!ios || iosYukseltmeAcik);
  const yukseltUrun = farkliYukseltme ? URUN_YUKSELTME : URUN_OMURBOYU;
  const ABONELIK_YONETIM = ios
    ? 'https://apps.apple.com/account/subscriptions'
    : PLAY_ABONELIKLER;

  const { connected, products, subscriptions, fetchProducts, requestPurchase, finishTransaction } =
    useIAP({
      onPurchaseSuccess: (purchase) => {
        void tamamla(purchase);
      },
      onPurchaseError: (e) => {
        setIslemUrun(null);
        setDurum(null);
        if (e.code === 'user-cancelled') return; // kullanıcı vazgeçti → sessiz
        setMesaj({ tip: 'hata', metin: __DEV__ ? `Satın alma hatası: ${e.message}` : 'Satın alma tamamlanamadı.' });
      },
      onError: () => {
        // fetchProducts vb. genel hatalar — sessiz (connected=false zaten uyarı gösteriyor).
      },
    });

  // Mağazaya bağlanınca ürünleri çek (abonelik + tek-seferlik AYRI API).
  useEffect(() => {
    if (!connected) return;
    // Tek-seferlik ürünler. iOS'ta YALNIZ App Store'da var olan ürünü çek: URUN_YUKSELTME (fark
    // ürünü) sadece Google'da tanımlı → iOS'ta geçersiz SKU StoreKit fetch'ini bozup "ürünler
    // yüklenemedi" (Apple 2.1 ret) yapıyordu. Android'de tümü (ömür boyu + yükseltme).
    // iOS'ta İNDİRİMLİ ÖMÜR BOYU ürünü de çekilir (musterek_omurboyu_i20). Apple tek seferlik
    // üründe kişiye özel indirim desteklemiyor → indirim AYRI, ucuz ürünle uygulanıyor. Sunucu
    // (indirim_durumu.omurboyu_urun) hangi SKU olduğunu söyler; App Store'da yoksa StoreKit onu
    // yok sayar, fiyat/satın alma temel ürüne düşer (güvenli).
    const iosIndirimliSku =
      Platform.OS === 'ios' && indirim?.omurboyu_urun &&
      INDIRIMLI_OMURBOYU_URUNLERI.includes(indirim.omurboyu_urun)
        ? [indirim.omurboyu_urun]
        : [];
    const tekSeferlikSkus =
      Platform.OS === 'ios'
        ? [URUN_OMURBOYU, ...iosIndirimliSku, ...(iosYukseltmeAcik ? [URUN_YUKSELTME] : [])]
        : TEK_SEFERLIK_URUNLERI;
    void fetchProducts({ skus: tekSeferlikSkus, type: 'in-app' });
    void fetchProducts({ skus: ABONELIK_URUNLERI, type: 'subs' });
  }, [connected, indirim?.omurboyu_urun, iosYukseltmeAcik]);

  // Satın alma başarılı → ÖNCE acknowledge (iade önle) → sunucuda doğrula → hakları yenile.
  async function tamamla(purchase: Purchase) {
    setDurum('dogrulaniyor');
    const token = purchase.purchaseToken ?? '';
    // ACKNOWLEDGE (isConsumable:false → sahiplik kalır). Doğrulama sonucundan BAĞIMSIZ hemen
    // onaylanır → Google'ın 3-gün "onaylanmadı → iade" kuralı devreye girmez; hak yine SUNUCUDA yazılır.
    await finishTransaction({ purchase, isConsumable: false }).catch(() => {});
    try {
      const sonuc = await satinAlmaDogrula(purchase.productId, token);
      if (!sonuc.ok) throw new Error('Sunucu doğrulaması başarısız.');
      await yenile();
      setMesaj({ tip: 'basari', metin: 'Satın alma tamamlandı. Erişimin açıldı.' });
    } catch (e) {
      // Sunucunun NET reddi (başka hesaba bağlı / yükseltme şartı) → mesajı olduğu gibi göster.
      if (e instanceof DogrulamaReddi) {
        setMesaj({ tip: 'hata', metin: e.message });
        return;
      }
      setMesaj({
        tip: 'hata',
        metin: __DEV__
          ? `Doğrulama hatası: ${e instanceof Error ? e.message : e}`
          : 'Ödemen alındı ve kaydedildi. Doğrulama şu an tamamlanamadı. Birkaç dakika sonra "Satın alımları geri yükle" ile erişimin açılır.',
      });
    } finally {
      setIslemUrun(null);
      setDurum(null);
    }
  }

  // Bir ürünün Play fiyatını göster (yoksa '—').
  function fiyat(urun: string): string {
    const p = products.find((x) => x.id === urun) ?? subscriptions.find((x) => x.id === urun);
    return p?.displayPrice ?? '—';
  }

  // Aylık aboneliği yalnızca mağazadan GELMİŞSE göster. Abonelikler yüklendiği halde aylık
  // ürün yoksa (ör. iOS'ta Apple aboneliği henüz onaylanmadı) butonu gizle → "Aylık —" bozuk
  // buton/başarısız satın alma olmaz. Yüklenmeden önce (length 0) yıllıkla aynı şekilde gösterilir.
  const aylikGizle =
    subscriptions.length > 0 && !subscriptions.some((x) => x.id === URUN_AYLIK);

  // Yıllık için indirimli teklif (durum + Play'de o offerId varsa). Yoksa undefined.
  function yillikIndirimliTeklif() {
    if (!indirimGecerli) return undefined;
    const s = subscriptions.find((x) => x.id === URUN_YILLIK);
    if (!s || s.platform !== 'android') return undefined;
    const hedef = indirim.yillik_offer;
    return s.subscriptionOfferDetailsAndroid?.find((o) => o.offerId === hedef);
  }
  // Ömür boyu için indirimli TEKLİF: musterek_omurboyu ürününe eklenmiş tek-seferlik teklif (offerId
  // = indirim20/indirim30, yıllıkla AYNI). Ayrı ürün YOK; teklif token'ıyla base ürün indirimli alınır.
  function omurboyuIndirimliTeklif() {
    if (!indirimGecerli) return undefined;
    const p = products.find((x) => x.id === URUN_OMURBOYU);
    if (!p || p.platform !== 'android') return undefined;
    return p.oneTimePurchaseOfferDetailsAndroid?.find((o) => o.offerId === indirim.yillik_offer);
  }
  // İndirim GERÇEKTEN uygulanabilir mi (Play tarafı hazır)? Banner/etiket yalnız buna göre gösterilir
  // → "indirim vaat edip tam fiyat çekme" olmaz.
  // ⏱️ SÜRE DOLDU MU — ekran AÇIKKEN de kontrol edilir. `indirim` ekran açılışında bir kez okunuyor;
  // kullanıcı paywall'ı açık bırakıp 24 saati doldurursa indirimli SKU seçili kalır ve süresi geçmiş
  // indirimden satın alırdı. `simdi` saniyede bir tiktiği için bu kontrol canlı çalışır.
  const indirimSuresiGecti =
    !!indirim?.bitis && new Date(indirim.bitis).getTime() <= simdi;
  const indirimGecerli = !!indirim && !indirimSuresiGecti;

  const yillikInd = !!yillikIndirimliTeklif();
  // iOS: indirimli ÖMÜR BOYU ürünü App Store'dan gerçekten geldiyse indirim uygulanabilir.
  // (Ürün onaylanmadıysa StoreKit onu döndürmez → otomatik olarak temel fiyata düşeriz; yani
  //  "indirim vaat edip tam fiyat çekme" durumu oluşamaz. Bayrak koda gömülü DEĞİL, mağazadan gelir.)
  function iosIndirimliOmurUrun() {
    if (!indirimGecerli || Platform.OS !== 'ios' || !indirim?.omurboyu_urun) return undefined;
    if (!INDIRIMLI_OMURBOYU_URUNLERI.includes(indirim.omurboyu_urun)) return undefined;
    return products.find((x) => x.id === indirim.omurboyu_urun);
  }
  const omurInd = !!omurboyuIndirimliTeklif() || !!iosIndirimliOmurUrun();
  const indirimUygulanabilir = yillikInd || omurInd;
  /** Ömür boyu satın almada KULLANILACAK SKU — iOS'ta indirim varsa ucuz ürün, yoksa temel. */
  function omurboyuSku(): string {
    return iosIndirimliOmurUrun()?.id ?? URUN_OMURBOYU;
  }
  // Banner kapsamı GERÇEK duruma göre: yalnız Play'de hazır olan plan(lar) için "geçerli" de
  // → sadece biri hazırken "yıllık ve ömür boyunda geçerli" diye fazla vaat etme (denetim F4).
  const indirimKapsam =
    yillikInd && omurInd ? 'yıllık ve ömür boyunda' : yillikInd ? 'yıllıkta' : 'ömür boyunda';
  // İlk giriş indiriminin kalan süresi (varsa). Süre bitince null → sayaç gizlenir.
  const geriSayim = geriSayimVar && indirim?.bitis ? kalanMetin(indirim.bitis, simdi) : null;

  // Yıllık gösterilecek fiyat: indirimli teklif varsa onun fiyatı, yoksa temel fiyat.
  function yillikGosterFiyat(): string {
    const ph = yillikIndirimliTeklif()?.pricingPhases?.pricingPhaseList?.[0]?.formattedPrice;
    return ph ?? fiyat(URUN_YILLIK);
  }
  // Ömür boyu gösterilecek fiyat: indirimli teklif varsa onun (indirimli) fiyatı, yoksa temel fiyat.
  function omurboyuGosterFiyat(): string {
    return (
      omurboyuIndirimliTeklif()?.formattedPrice ??      // Android: temel ürüne eklenmiş indirim teklifi
      iosIndirimliOmurUrun()?.displayPrice ??           // iOS: ayrı indirimli ürünün kendi fiyatı
      fiyat(URUN_OMURBOYU)
    );
  }

  // Android abonelik için offerToken (requestPurchase subs bunu ister).
  // İndirim hakkı olan kullanıcıya (YALNIZ yıllık) indirimli teklif; yoksa TEMEL teklif seçilir.
  // (Eskiden hep [0] seçiliyordu — teklif eklenince yanlışlıkla herkese indirim gidebilirdi.)
  function offerToken(urun: string): string | undefined {
    const s = subscriptions.find((x) => x.id === urun);
    if (!s || s.platform !== 'android') return undefined;
    const teklifler = s.subscriptionOfferDetailsAndroid ?? [];
    if (urun === URUN_YILLIK) {
      const indirimli = yillikIndirimliTeklif();
      if (indirimli) return indirimli.offerToken;
    }
    const temel = teklifler.find((o) => !o.offerId) ?? teklifler[0];
    return temel?.offerToken;
  }

  /**
   * @param degistirilecekJeton Android'de mevcut aboneliğin jetonu. Verilirse Google satın almayı
   *   YENİ abonelik değil DEĞİŞTİRME sayar (kalan süre yeni plana aktarılır, çift abonelik olmaz).
   *   iOS'ta gerekmez: aynı abonelik grubundaki plan değişimini StoreKit kendisi yönetir.
   */
  async function satinAl(urun: string, abonelik: boolean, degistirilecekJeton?: string) {
    if (!connected || islemUrun) return;
    setMesaj(null);
    setIslemUrun(urun);
    try {
      // Hesap kimliği (UUID) → satın alma mağaza tarafında da hesaba bağlanır (sunucu sahiplik kontrolü).
      const hesapId = kullanici?.id;
      if (Platform.OS === 'ios') {
        // iOS/StoreKit: indirim/teklif YOK (ilk sürüm base ürün — Android'deki offerToken sistemi
        // iOS'ta yok). appAccountToken = kullanıcı UUID (Apple tarafı hesaba bağlar). subs/in-app ayrı
        // çağrı — requestPurchase args `type` ile ayrışır (tek ternary TS'i daraltmaz).
        if (abonelik) {
          await requestPurchase({
            type: 'subs',
            request: { apple: { sku: urun, appAccountToken: hesapId } },
          });
        } else {
          await requestPurchase({
            type: 'in-app',
            request: { apple: { sku: urun, appAccountToken: hesapId } },
          });
        }
      } else if (abonelik) {
        const token = offerToken(urun);
        await requestPurchase({
          type: 'subs',
          request: {
            google: {
              skus: [urun],
              subscriptionOffers: token ? [{ sku: urun, offerToken: token }] : [],
              obfuscatedAccountId: hesapId,
              // CHARGE_FULL_PRICE (21 Kas 2026, başkan onayı): yıllığın tamamı hemen alınır,
              // aylıktan kalan günler yıllığın sonuna eklenir. Çift abonelik OLUŞMAZ.
              // İKİ BİÇİM BİRDEN gönderiliyor ve İKİSİ DE AYNI MOD olmalı: sayısal
              // `replacementMode` (eski yol, 5 = CHARGE_FULL_PRICE) + yeni
              // `subscriptionProductReplacementParams`. Kütüphane ikisini de Google'a iletiyor.
              // (Önceki sürümde 2 = CHARGE_PRORATED_PRICE ile 'with-time-proration' çelişiyordu.)
              ...(degistirilecekJeton
                ? {
                    purchaseToken: degistirilecekJeton,
                    replacementMode: yeniGecis ? 5 : 2,
                    subscriptionProductReplacementParams: {
                      oldProductId: URUN_AYLIK,
                      replacementMode: yeniGecis
                        ? ('charge-full-price' as const)
                        : ('with-time-proration' as const),
                    },
                  }
                : {}),
            },
          },
        });
      } else {
        // Ömür boyu indirimi: base ürünü indirimli TEKLİF token'ıyla al (ayrı ürün yok). Token yoksa temel fiyat.
        const tekToken = urun === URUN_OMURBOYU ? omurboyuIndirimliTeklif()?.offerToken : undefined;
        await requestPurchase({
          type: 'in-app',
          request: { google: { skus: [urun], obfuscatedAccountId: hesapId, offerToken: tekToken } },
        });
      }
      // Başarı/başarısızlık native listener'a (onPurchaseSuccess/onPurchaseError) düşer.
    } catch (e) {
      setIslemUrun(null);
      setMesaj({ tip: 'hata', metin: __DEV__ ? `İstek hatası: ${e instanceof Error ? e.message : e}` : 'İşlem başlatılamadı.' });
    }
  }

  /**
   * AYLIKTAN YILLIĞA GEÇİŞ (22 Eyl 2026 — başkan: "aylıktan yıllığa seçeneği var mı?" → yoktu).
   * Android'de Google'a "bu abonelik DEĞİŞİYOR" demek için mevcut aboneliğin jetonu şart. Jeton
   * bulunamazsa satın alma BAŞLATILMAZ — yoksa Google bunu ikinci bir abonelik sayar ve kullanıcı
   * aynı anda iki abonelik öder. iOS'ta jeton gerekmez, StoreKit plan değişimini kendi yönetir.
   */
  async function yilligaGec() {
    if (ios) {
      await satinAl(URUN_YILLIK, true);
      return;
    }
    setIslemUrun(URUN_YILLIK);
    let jeton: string | undefined;
    try {
      const alinmis = await getAvailablePurchases();
      jeton = alinmis.find((x) => x.productId === URUN_AYLIK)?.purchaseToken ?? undefined;
    } catch {
      jeton = undefined;
    }
    setIslemUrun(null);
    if (!jeton) {
      setMesaj({
        tip: 'hata',
        metin: 'Mevcut aboneliğin bulunamadı. Önce satın alımlarını geri yüklemeyi dene.',
      });
      return;
    }
    await satinAl(URUN_YILLIK, true, jeton);
  }

  // iOS: Apple'ın NATIVE indirim/teklif kodu ekranını uygulama içinden açar (App Store offer code).
  // Bu Apple'ın kendi mekanizması → 3.1.1 uyumlu (kendi promo-kod ekranımız /promo-kod iOS'ta gizli).
  // Yalnız gerçek cihazda çalışır (simülatörde no-op). Kullanıcı kodu girip indirimli satın alır.
  async function iosIndirimKodu() {
    try {
      await presentCodeRedemptionSheetIOS();
    } catch {
      setMesaj({ tip: 'hata', metin: 'İndirim kodu ekranı açılamadı. Lütfen tekrar dene.' });
    }
  }

  async function geriYukle() {
    setMesaj(null);
    setDurum('dogrulaniyor');
    try {
      // Play'deki mevcut satın almaları çek → HER BİRİNİ SUNUCUDA yeniden doğrula (hak yaz).
      const alinmis = await getAvailablePurchases();
      let dogrulandi = 0;
      let reddi: string | null = null; // sunucunun NET reddi (örn. "başka hesaba bağlı")
      for (const p of alinmis) {
        const token = p.purchaseToken ?? '';
        if (!token) continue;
        // ACKNOWLEDGE her durumda → iade/iptal önlenir; sahiplik kalır.
        await finishTransaction({ purchase: p, isConsumable: false }).catch(() => {});
        try {
          const sonuc = await satinAlmaDogrula(p.productId, token);
          if (sonuc.ok) dogrulandi++;
        } catch (e) {
          if (e instanceof DogrulamaReddi) reddi = e.message;
        }
      }
      await yenile();
      setMesaj(
        dogrulandi > 0
          ? { tip: 'basari', metin: 'Satın alımların doğrulandı. Erişimin açıldı.' }
          : {
              tip: 'hata',
              metin:
                reddi ??
                'Aktif satın alma bulunamadı. Ödeme yaptıysan birkaç dakika sonra tekrar dene.',
            },
      );
    } catch {
      setMesaj({ tip: 'hata', metin: 'Yenileme başarısız. İnternetini kontrol et.' });
    } finally {
      setDurum(null);
    }
  }

  if (yeniUI) {
    const pasif = (urun: string) => !connected || (!!islemUrun && islemUrun !== urun);
    // Fiyat mağazadan gelmeden satın alma düğmesi açılmaz.
    const plan = (id: string, ad: string, f: string, alt: string, dugme: string, onAl: () => void, eski?: string): YeniPlan => ({
      id,
      ad,
      fiyat: f === '—' ? '' : f,
      eski,
      alt,
      dugme,
      mesgul: islemUrun === id,
      pasif: pasif(id) || f === '—',
      onAl,
    });
    const planlar: YeniPlan[] = [];
    const aciklama: string[] = [];
    let sahip: string | null = null;
    if (sahipOmur) {
      sahip = 'Ömür boyu tam erişimin var. Her şey açık.';
    } else if (sahipAbone) {
      sahip = sahipAylik ? 'Aylık planın aktif.' : 'Yıllık planın aktif.';
      if (sahipAylik) {
        planlar.push(
          plan(
            URUN_YILLIK,
            'Yıllık',
            fiyat(URUN_YILLIK),
            !yeniGecis ? 'Kalan süren yıllığa aktarılır' : ios ? 'Kullanmadığın günler iade edilir' : 'Kalan günlerin yıllığa eklenir',
            'Yıllığa geç',
            () => void yilligaGec(),
          ),
        );
        if (yeniGecis) {
          aciklama.push(
            ios
              ? 'Yıllığa geçince yıllık ücretin tamamı alınır. Aylık planında kullanmadığın günlerin ücreti Apple tarafından kartına iade edilir. Yıllık planın hemen başlar.'
              : 'Yıllığa geçince yıllık ücretin tamamı alınır. Aylık planında kullanmadığın günler yıllığın sonuna eklenir, hiçbir günün boşa gitmez.',
          );
        }
      }
      planlar.push(
        plan(
          yukseltUrun,
          'Ömür boyu',
          fiyat(yukseltUrun),
          farkliYukseltme ? 'Yalnız aradaki farkı bir kez ödersin' : 'Tek ödeme, yenilenmez',
          farkliYukseltme ? 'Ömür boyuna yükselt' : 'Ömür boyuna geç',
          () => void satinAl(yukseltUrun, false),
        ),
      );
      aciklama.push(
        ios
          ? 'Ömür boyuna geçince aboneliğin kendiliğinden durmaz. Çift ödeme olmaması için Ayarlar, Abonelikler bölümünden aboneliğini iptal et. Kalan süren zaten ömür boyu erişimin içinde.'
          : 'Ömür boyuna geçtiğinde aboneliğinin yenilenmesini biz durdururuz, bir daha ücret alınmaz. Kalan süren zaten ömür boyu erişiminin içinde.',
      );
    } else {
      if (!aylikGizle) {
        planlar.push(plan(URUN_AYLIK, 'Aylık', fiyat(URUN_AYLIK), 'Her ay yenilenir', 'Aylık planla devam et', () => void satinAl(URUN_AYLIK, true)));
      }
      const yi = !!yillikIndirimliTeklif();
      planlar.push(
        plan(
          URUN_YILLIK,
          'Yıllık',
          yillikGosterFiyat(),
          yi ? `Her yıl yenilenir, %${indirim?.yuzde} indirimli` : 'Her yıl yenilenir',
          'Yıllık planla devam et',
          () => void satinAl(URUN_YILLIK, true),
          yi ? fiyat(URUN_YILLIK) : undefined,
        ),
      );
      const oi = !!omurboyuIndirimliTeklif();
      planlar.push({
        ...plan(
          omurboyuSku(),
          'Ömür boyu',
          omurboyuGosterFiyat(),
          oi ? `Tek ödeme, %${indirim?.yuzde} indirimli` : 'Tek ödeme, yenilenmez',
          'Ömür boyu planla devam et',
          () => void satinAl(omurboyuSku(), false),
          oi ? fiyat(URUN_OMURBOYU) : undefined,
        ),
        // Seçim kimliği SABİT: indirimli ürün (iOS) sonradan yüklenince seçim başka plana kaymasın.
        id: URUN_OMURBOYU,
      });
    }
    const uyarilar: { ikon: 'clock-outline' | 'store-off-outline' | 'shield-alert-outline'; metin: string; eylem?: string; onPress?: () => void }[] = [];
    if (!hazir) uyarilar.push({ ikon: 'clock-outline', metin: 'Üyelik altyapısı yakında açılacak. Şu an tüm içerik girişsiz de kullanılabilir.' });
    if (hazir && !connected) {
      uyarilar.push({
        ikon: 'store-off-outline',
        metin: `${ios ? 'App Store' : 'Google Play'} bağlantısı kurulamadı. İnternetini kontrol et; fiyatlar bağlantı kurulunca görünür.`,
      });
    }
    if (cihazKilit) {
      uyarilar.push({
        ikon: 'shield-alert-outline',
        metin: 'Hesabın kısa sürede çok fazla farklı cihazda kullanıldığı için güvenlik amacıyla geçici olarak kilitlendi. Üyeliğin geçerli. Açmak için bize yaz.',
        eylem: 'iletisim@mevzujsps.com',
        onPress: () => void Linking.openURL('mailto:iletisim@mevzujsps.com?subject=Hesap%20kilidi'),
      });
    }
    return (
      <YeniPaywall
        kapsam={KAPSAM_YENI}
        planlar={planlar}
        ilkSecili={sahipAbone && !sahipAylik ? yukseltUrun : URUN_YILLIK}
        sahip={sahip}
        uyarilar={uyarilar}
        indirim={
          !sahip && indirimUygulanabilir && indirim
            ? `%${indirim.yuzde} indirimin uygulanıyor, ${indirimKapsam} geçerli.${
                indirim.kaynak === 'kampanya' ? ' Kampanya indirimi.' : indirim.kaynak === 'ilk_giris' ? ' İlk gün indirimi.' : ''
              }`
            : null
        }
        aciklama={aciklama}
        mesaj={mesaj}
        dogrulaniyor={durum === 'dogrulaniyor'}
        abonelikBaglantisi={sahipAbone ? (ios ? 'Aboneliklerimi aç' : 'Google Play aboneliklerimi aç') : null}
        yasal={`Aylık ve yıllık planlar abonelik olarak otomatik yenilenir; dilediğin zaman ${
          ios ? 'Ayarlar, Abonelikler' : 'Google Play, Abonelikler'
        } bölümünden iptal edebilirsin. Ömür boyu plan tek seferlik ödemedir. Ödemeler ${ios ? 'App Store' : 'Google Play'} üzerinden alınır.`}
        onAbonelik={() => void Linking.openURL(ABONELIK_YONETIM)}
        onGeriYukle={() => void geriYukle()}
        onKod={() => (ios ? void iosIndirimKodu() : router.push('/promo-kod'))}
        onSartlar={() => router.push({ pathname: '/yasal', params: { tip: 'sartlar' } })}
        onGizlilik={() => router.push({ pathname: '/yasal', params: { tip: 'gizlilik' } })}
        onGeri={() => router.back()}
      />
    );
  }

  return (
    <>
      {!hazir ? (
        <View style={styles.bilgiKart}>
          <MaterialCommunityIcons name="clock-outline" size={22} color={Palette.amber} />
          <AppText variant="kucuk" color="solukMetin" style={styles.esnek}>
            Üyelik altyapısı yakında açılacak. Şu an tüm içerik girişsiz de kullanılabilir.
          </AppText>
        </View>
      ) : null}

      {hazir && !connected ? (
        <View style={styles.bilgiKart}>
          <MaterialCommunityIcons name="store-off-outline" size={22} color={Palette.amber} />
          <AppText variant="kucuk" color="solukMetin" style={styles.esnek}>
            Mağaza bağlantısı kurulamadı. Satın alma yalnızca mağazadan ({ios ? 'App Store' : 'Google Play'})
            yüklenmiş uygulamada çalışır.
          </AppText>
        </View>
      ) : null}

      {cihazKilit ? (
        <View style={[styles.bilgiKart, styles.kilitKart]}>
          <MaterialCommunityIcons name="shield-alert-outline" size={22} color={Palette.kirmizi} />
          <AppText variant="kucuk" color="anaMetin" style={styles.esnek}>
            Hesabın kısa sürede çok fazla farklı cihazda kullanıldığı için güvenlik amacıyla geçici
            olarak kilitlendi. Üyeliğin geçerli — açmak için{' '}
            <AppText
              variant="kucuk"
              color="lacivert"
              bold
              onPress={() => void Linking.openURL('mailto:iletisim@mevzujsps.com?subject=Hesap%20kilidi')}>
              iletisim@mevzujsps.com
            </AppText>
            {' '}adresine yaz.
          </AppText>
        </View>
      ) : null}

      {/* TEK PAKET kartı — kapsam listesi + duruma göre planlar / yükseltme / tam-erişim */}
      <View style={styles.kart}>
        <View style={styles.kartUst}>
          <View style={styles.kartIkon}>
            <MaterialCommunityIcons
              name={sakinSatis ? 'shield-star-outline' : 'crown-outline'}
              size={24}
              color={Palette.altinKoyu}
            />
          </View>
          <View style={styles.esnek}>
            <AppText variant="govde" bold>
              Tam Erişim
            </AppText>
            <AppText variant="etiket" color="solukMetin">
              Tek paket — uygulamadaki her şey dahil.
            </AppText>
          </View>
          {sahipOmur || sahipAbone ? (
            <View style={styles.sahipRozet}>
              <MaterialCommunityIcons name="check-decagram" size={16} color={Palette.yesil} />
              <AppText variant="etiket" color="yesil" bold>
                {sahipOmur ? 'Aktif' : sahipAylik ? 'Aylık aktif' : 'Yıllık aktif'}
              </AppText>
            </View>
          ) : null}
        </View>

        <View style={styles.kapsam}>
          {(yeniAd ? KAPSAM : KAPSAM_ESKI).map((k) => (
            <View key={k} style={styles.kapsamSatir}>
              <MaterialCommunityIcons name="check" size={16} color={Palette.yesil} />
              <AppText variant="etiket" color="anaMetin" style={styles.esnek}>
                {k}
              </AppText>
            </View>
          ))}
        </View>

        {sahipOmur ? (
          <AppText variant="kucuk" color="yesil" bold style={styles.sahipMetin}>
            Ömür boyu tam erişimin var — her şey açık.
          </AppText>
        ) : sahipAbone ? (
          // Abone → ömür boyuna geçiş. Android + YILLIK: FARK fiyatıyla (URUN_YUKSELTME).
          // iOS ya da AYLIK abone: fark ürünü yok/hak yok → TAM fiyatla ömür boyu (URUN_OMURBOYU).
          <View style={styles.yukseltmeSar}>
            <AppText variant="kucuk" color="yesil" bold style={styles.sahipMetin}>
              {sahipAylik
                ? 'Aylık planın aktif. İstersen yıllığa ya da ömür boyu tam erişime geçebilirsin.'
                : !farkliYukseltme
                  ? 'Yıllık planın aktif. İstersen ömür boyu tam erişime geçebilirsin.'
                  : 'Yıllık planın aktif. İstersen aradaki farkı ödeyerek ömür boyuna geçebilirsin.'}
            </AppText>
            {/* Aylık aboneye YILLIĞA geçiş de sunulur (22 Eyl 2026'da eklendi — daha önce aylık
                abonenin tek çıkışı aboneliği iptal edip süresinin dolmasını beklemekti). */}
            {sahipAylik ? (
              <>
              {yeniGecis ? (
              <AppText variant="etiket" color="solukMetin" style={styles.yukseltmeNot}>
                {/* 21 Kas 2026 başkan: "açık bir şekilde bilsin bir kısmının geri iade edileceği" */}
                {ios
                  ? 'Yıllığa geçince yıllık ücretin tamamı alınır. Aylık planında kullanmadığın günlerin ücreti Apple tarafından kartına iade edilir. Yıllık planın hemen başlar.'
                  : 'Yıllığa geçince yıllık ücretin tamamı alınır. Aylık planında kullanmadığın günler yıllığın sonuna eklenir, hiçbir günün boşa gitmez.'}
              </AppText>
              ) : null}
              <PlanButon
                baslik="Yıllığa geç"
                fiyat={fiyat(URUN_YILLIK)}
                altYazi={
                  !yeniGecis
                    ? 'kalan süren yıllığa aktarılır'
                    : ios
                    ? 'aylığın kullanılmayan günleri iade edilir'
                    : 'aylıktan kalan günlerin yıllığa eklenir'
                }
                mesgul={islemUrun === URUN_YILLIK}
                pasif={!connected || (!!islemUrun && islemUrun !== URUN_YILLIK)}
                onPress={() => void yilligaGec()}
              />
              </>
            ) : null}
            <PlanButon
              baslik={farkliYukseltme ? 'Ömür boyuna yükselt' : 'Ömür boyuna geç'}
              fiyat={fiyat(yukseltUrun)}
              altYazi={farkliYukseltme ? 'tek seferlik fark ödemesi' : 'tek seferlik — tam erişim'}
              vurgu
              mesgul={islemUrun === yukseltUrun}
              pasif={!connected || (!!islemUrun && islemUrun !== yukseltUrun)}
              onPress={() => void satinAl(yukseltUrun, false)}
            />
            <AppText variant="etiket" color="solukMetin" style={styles.yukseltmeNot}>
              {/* Android'de aboneliğin yenilenmesini ömür boyu satın alma doğrulanır doğrulanmaz
                  SUNUCU durduruyor (22 Eyl 2026) — kullanıcıya iş bırakmıyoruz. iOS'ta bunu
                  yapabileceğimiz bir yol yok, orada elle iptal şart. */}
              {ios ? (
                <>
                  Geçtikten sonra aboneliğin kendiliğinden durmaz — çift ödeme olmaması için{' '}
                  <AppText
                    variant="etiket"
                    color="lacivert"
                    bold
                    onPress={() => void Linking.openURL(ABONELIK_YONETIM)}>
                    Ayarlar → Abonelikler
                  </AppText>
                  'den aboneliğini iptal et (kalan süren zaten ömür boyu erişimin içinde).
                </>
              ) : (
                <>
                  Ömür boyuna geçtiğinde aboneliğinin yenilenmesini biz durdururuz, bir daha
                  ücret alınmaz. Kalan süren zaten ömür boyu erişiminin içinde.{' '}
                  <AppText
                    variant="etiket"
                    color="lacivert"
                    bold
                    onPress={() => void Linking.openURL(ABONELIK_YONETIM)}>
                    Google Play → Abonelikler
                  </AppText>
                  'den kontrol edebilirsin.
                </>
              )}
            </AppText>
          </View>
        ) : (
          <>
            {indirimUygulanabilir && indirim ? (
              <View style={styles.indirimSerit}>
                <MaterialCommunityIcons
                  name={geriSayim ? 'clock-fast' : 'ticket-percent'}
                  size={18}
                  color={Palette.yesil}
                />
                {/* S3 (bayraklı): "SON X SAAT!" tık-tık geri sayımı yok — sakin kampanya adı. */}
                <AppText variant="kucuk" color="yesil" bold style={styles.esnek}>
                  %{indirim.yuzde} indirimin uygulanıyor — {indirimKapsam} geçerli.
                  {sakinSatis
                    ? indirim.kaynak === 'kampanya'
                      ? ' (kampanya)'
                      : indirim.kaynak === 'ilk_giris'
                        ? ' (ilk gün fırsatı)'
                        : ''
                    : geriSayim
                      ? indirim.kaynak === 'kampanya'
                        ? ` Kampanya bitişine ${geriSayim} kaldı!`
                        : ` İlk gün fırsatı: ${geriSayim} kaldı!`
                      : indirim.kaynak === 'ilk_giris'
                        ? ' (ilk gün fırsatı)'
                        : ''}
                </AppText>
              </View>
            ) : null}
            <View style={styles.planlar}>
              {aylikGizle ? null : (
                <PlanButon
                  baslik="Aylık"
                  fiyat={fiyat(URUN_AYLIK)}
                  altYazi="/ay · yenilenir"
                  mesgul={islemUrun === URUN_AYLIK}
                  pasif={!connected || (!!islemUrun && islemUrun !== URUN_AYLIK)}
                  onPress={() => void satinAl(URUN_AYLIK, true)}
                />
              )}
              <PlanButon
                baslik="Yıllık"
                fiyat={yillikGosterFiyat()}
                // İndirimliyken ANA fiyatı üstü çizili göster → indirim base fiyat üzerinden belli olsun.
                eskiFiyat={yillikIndirimliTeklif() ? fiyat(URUN_YILLIK) : undefined}
                altYazi={
                  yillikIndirimliTeklif() ? `/yıl · %${indirim?.yuzde} indirimli` : '/yıl · yenilenir'
                }
                mesgul={islemUrun === URUN_YILLIK}
                pasif={!connected || (!!islemUrun && islemUrun !== URUN_YILLIK)}
                onPress={() => void satinAl(URUN_YILLIK, true)}
              />
              <PlanButon
                baslik="Ömür boyu"
                fiyat={omurboyuGosterFiyat()}
                eskiFiyat={omurboyuIndirimliTeklif() ? fiyat(URUN_OMURBOYU) : undefined}
                altYazi={
                  omurboyuIndirimliTeklif()
                    ? `tek seferlik · %${indirim?.yuzde} indirimli`
                    : 'tek seferlik · hep senin'
                }
                vurgu
                mesgul={islemUrun === omurboyuSku()}
                pasif={!connected || (!!islemUrun && islemUrun !== URUN_OMURBOYU)}
                onPress={() => void satinAl(omurboyuSku(), false)}
              />
            </View>
          </>
        )}
      </View>

      {durum === 'dogrulaniyor' ? (
        <View style={styles.durumSatir}>
          <ActivityIndicator color={Palette.lacivert} />
          <AppText variant="kucuk" color="solukMetin">
            Doğrulanıyor…
          </AppText>
        </View>
      ) : null}

      {mesaj ? (
        <View style={[styles.mesajKart, mesaj.tip === 'basari' ? styles.mesajBasari : styles.mesajHata]}>
          <MaterialCommunityIcons
            name={mesaj.tip === 'basari' ? 'check-circle' : 'alert-circle-outline'}
            size={20}
            color={mesaj.tip === 'basari' ? Palette.yesil : Palette.kirmizi}
          />
          <AppText variant="kucuk" color={mesaj.tip === 'basari' ? 'yesil' : 'kirmizi'} bold style={styles.esnek}>
            {mesaj.metin}
          </AppText>
        </View>
      ) : null}

      <Pressable
        style={({ pressed }) => [styles.geriYukleBtn, pressed && styles.pressed]}
        onPress={() => void geriYukle()}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Satın alımları geri yükle">
        <MaterialCommunityIcons name="restore" size={18} color={Palette.lacivert} />
        <AppText variant="kucuk" color="lacivert" bold>
          Satın alımları geri yükle
        </AppText>
      </Pressable>

      {/* İndirim/promosyon kodu — platforma göre DOĞRU mekanizma:
          • iOS: Apple'ın NATIVE offer-code ekranı (presentCodeRedemptionSheetIOS) → 3.1.1 uyumlu.
            (Kendi /promo-kod ekranımız iOS'ta gizli; App Store dışı içerik açma yasak.)
          • Android: kendi /promo-kod ekranımız (Google izin verir). */}
      <Pressable
        style={({ pressed }) => [styles.geriYukleBtn, pressed && styles.pressed]}
        onPress={() => (ios ? void iosIndirimKodu() : router.push('/promo-kod'))}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="İndirim kodu kullan">
        <MaterialCommunityIcons name="ticket-percent-outline" size={18} color={Palette.lacivert} />
        <AppText variant="kucuk" color="lacivert" bold>
          İndirim kodum var
        </AppText>
      </Pressable>

      <AppText variant="etiket" color="solukMetin" style={styles.yasal}>
        Yıllık plan bir aboneliktir ve iptal edilmezse her yıl otomatik yenilenir; dilediğin zaman{' '}
        {ios ? 'Ayarlar → Abonelikler' : 'Google Play → Abonelikler'}'den iptal edebilirsin. Ömür boyu
        plan tek seferlik ödemedir. Ödemeler {ios ? 'App Store' : 'Google Play'} üzerinden alınır.
      </AppText>

      {/* Apple 3.1.2 (ve Google): otomatik yenilenen abonelikte ödeme ekranında işlevsel
          Kullanım Şartları (EULA) + Gizlilik Politikası linki ZORUNLU. */}
      <View style={styles.yasalLinkler}>
        <AppText
          variant="etiket"
          color="lacivert"
          bold
          onPress={() => router.push({ pathname: '/yasal', params: { tip: 'sartlar' } })}>
          Kullanım Şartları
        </AppText>
        <AppText variant="etiket" color="solukMetin">
          {'   ·   '}
        </AppText>
        <AppText
          variant="etiket"
          color="lacivert"
          bold
          onPress={() => router.push({ pathname: '/yasal', params: { tip: 'gizlilik' } })}>
          Gizlilik Politikası
        </AppText>
      </View>
    </>
  );
}

function PlanButon({
  baslik,
  fiyat,
  eskiFiyat,
  altYazi,
  vurgu,
  mesgul,
  pasif,
  onPress,
}: {
  baslik: string;
  fiyat: string;
  eskiFiyat?: string;
  altYazi: string;
  vurgu?: boolean;
  mesgul?: boolean;
  pasif?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      disabled={pasif || mesgul}
      onPress={onPress}
      style={({ pressed }) => [
        styles.plan,
        vurgu && styles.planVurgu,
        pressed && styles.pressed,
        (pasif || mesgul) && styles.planPasif,
      ]}>
      {vurgu ? (
        <View style={styles.planRozet}>
          {/* 21 Kas 2026: dar kartta iki satıra bölünüp "Ömür boyu" başlığının üstüne biniyordu → tek satır, sığmazsa küçülür. */}
          <AppText variant="etiket" color="lacivert" bold numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            EN AVANTAJLI
          </AppText>
        </View>
      ) : null}
      <AppText variant="kucuk" bold color={vurgu ? 'beyaz' : 'lacivert'}>
        {baslik}
      </AppText>
      {mesgul ? (
        <ActivityIndicator color={vurgu ? Palette.beyaz : Palette.lacivert} style={styles.planSpinner} />
      ) : (
        <>
          {eskiFiyat ? (
            <AppText
              variant="etiket"
              color={vurgu ? 'beyaz' : 'solukMetin'}
              style={styles.eskiFiyat}>
              {eskiFiyat}
            </AppText>
          ) : null}
          <AppText variant="altBaslik" bold color={vurgu ? 'beyaz' : 'anaMetin'}>
            {fiyat}
          </AppText>
          <AppText variant="etiket" color={vurgu ? 'beyaz' : 'solukMetin'}>
            {altYazi}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  marka: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
  },
  ortali: {
    textAlign: 'center',
  },
  esnek: {
    flex: 1,
  },
  bilgiKart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.altinSolukYuzey,
    borderColor: Palette.altin,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
  },
  kilitKart: {
    backgroundColor: 'rgba(192,0,0,0.06)',
    borderColor: Palette.kirmizi,
  },
  kart: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.l,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  kartUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kartIkon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.altinSolukYuzey,
    borderWidth: 1,
    borderColor: Palette.altin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kapsam: {
    gap: Spacing.one,
  },
  kapsamSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  sahipRozet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  sahipMetin: {
    paddingBottom: Spacing.one,
  },
  yukseltmeSar: {
    gap: Spacing.two,
  },
  yukseltmeNot: {
    lineHeight: 16,
  },
  planlar: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  indirimSerit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.altinSolukYuzey,
    borderRadius: Radius.s,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.two,
  },
  plan: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.half,
    minHeight: 108,
    borderRadius: Radius.m,
    borderWidth: 1.5,
    borderColor: Palette.kenarlik,
    backgroundColor: Palette.kremZemin,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
  },
  planVurgu: {
    backgroundColor: Palette.lacivert,
    borderColor: Palette.lacivert,
  },
  planPasif: {
    opacity: 0.5,
  },
  planRozet: {
    position: 'absolute',
    top: -10,
    left: 6,
    right: 6,
    alignItems: 'center',
    backgroundColor: Palette.altin,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.two,
    paddingVertical: 1,
  },
  planSpinner: {
    marginVertical: Spacing.two,
  },
  eskiFiyat: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  durumSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  mesajKart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: Radius.m,
    borderWidth: 1,
    padding: Spacing.three,
  },
  mesajBasari: {
    backgroundColor: 'rgba(46,125,50,0.08)',
    borderColor: Palette.yesil,
  },
  mesajHata: {
    backgroundColor: 'rgba(192,0,0,0.06)',
    borderColor: Palette.kirmizi,
  },
  geriYukleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.two,
  },
  yasal: {
    textAlign: 'center',
    lineHeight: 18,
  },
  yasalLinkler: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  pressed: {
    opacity: 0.85,
  },
});
