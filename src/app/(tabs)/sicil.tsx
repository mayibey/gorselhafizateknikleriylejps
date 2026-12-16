import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Easing, Image, Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { SicilBelgesi } from '@/components/sicil/takdir-belgesi';
import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '@/components/ui/app-text';
import { DogumTarihiSecici } from '@/components/auth/dogum-tarihi-secici';
import { EmptyState } from '@/components/ui/empty-state';
import { Loading } from '@/components/ui/loading';
import { Screen } from '@/components/ui/screen';
import { Palette, type PaletteColor, Radius, Spacing } from '@/constants/theme';
import { RESMI_BAGLANTI_YOK } from '@/constants/yasal-metin';
import {
  ekleSicilKaydi,
  getAllCards,
  getCardCount,
  getGeriBesDurum,
  getPerformans,
  getSicilKayitlari,
  getStudyCards,
  sicilSifirla,
} from '@/db/database';
import type { GeriBesDurum, SicilDerece, SicilKaydi } from '@/db/schema';
import { type Cinsiyet, type Profil, profilGetir, profilKaydet } from '@/lib/auth';
import { useAuth } from '@/lib/auth-context';
import {
  type ZayifKanun as ZayifKanunSatir,
  zayifKanunlar as erMeydaniZayifKanunlar,
  zayifMaddeler as erMeydaniZayifMaddeler,
} from '@/lib/er-meydani';
import { oyunKaydiYukle } from '@/lib/oyun-kayit';
import { urunBilgi } from '@/constants/urunler';
import { eslesenKartIdleri } from '@/lib/sinav';
import type { CardWithLaw } from '@/db/schema';
import { DUELLO_KANUNLAR } from '../../assets/duello-kanunlar';

const OYUN_KANUN_AD = new Map(DUELLO_KANUNLAR.map((k) => [k.id, k.ad] as const));
import { calisilabilirZayifMevzi, kartKlasoru } from '@/lib/gorsel-kaynak';
import { maddeEtiket } from '@/lib/madde-etiket';
import { useUyelik } from '@/lib/uyelik-context';
import { type ZayifKart } from '@/lib/performans';
import { type ZayifVeri, zayifVeriYukle } from '@/lib/zayif-veri';
import { ornekKayitlar, TAKDIR_PER_BASARI } from '@/lib/sicil';
import { degerlendirSicil } from '@/lib/sicil-servis';
import { bugunISO } from '@/lib/srs';
import { hesaplaIstatistik, type Istatistik } from '@/lib/stats';
import { UyelikKarti } from '@/components/premium/uyelik-rozeti';
import { useEvsafIstatistik } from '@/components/evsaf/karargah-tasinanlar';
import { EvsafKategori } from '@/components/evsaf/kategori';
import {
  DenemeGecmisi,
  GuvenceNotu,
  KanunHaritasi,
  SinavProjeksiyonu,
} from '@/components/evsaf/analiz';
import { useBrans } from '@/lib/brans-context';
import { useRutbe } from '@/lib/rutbe-context';
import { RUTBELER } from '@/lib/rutbe-store';
import { getBranches } from '@/db/database';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useNewUI } from '@/lib/yeni-ui';
import { R } from '@/components/yeni-ui/ortak';
import { AdDuzenlePenceresi } from '@/components/yeni-ui/pencereler';
import { YeniProfil } from '@/components/yeni-ui/profil';
import { YeniOyunZayif } from '@/components/yeni-ui/zayif';
import { SinavSonucSatiri } from '@/components/profil/sinav-sonuc-satiri';

// liste = ÇALIŞILABİLİR (indirilmiş) zayıflar; kilitli = üyelik gerektiren kanunlarda (indirilemez);
// inebilir = erişilebilir ama henüz indirilmemiş (Mevzuat'tan inince çalışılır).
// ZayifVeri + yükleyici lib/zayif-veri.ts'e taşındı (10 Ağu) — /zayif-mevziler sayfası da kullanıyor.
export type SicilVeri = { kayitlar: SicilKaydi[]; durum: GeriBesDurum };
/** Koyu zemin rengi → krem zemindeki okunur karşılığı (yeni tema). */
const KREM_KARSILIK: Partial<Record<PaletteColor, PaletteColor>> = {
  beyaz: 'anaMetin',
  kartMetinIkincil: 'solukMetin',
  altinParlak: 'altinMetin',
};
type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

const DERECE_BILGI: Record<SicilDerece, { ikon: IconName; renk: PaletteColor }> = {
  takdir: { ikon: 'medal-outline', renk: 'altin' },
  basari: { ikon: 'medal', renk: 'altin' },
  ustun_basari: { ikon: 'trophy', renk: 'altin' },
  yazili_ikaz: { ikon: 'alert-outline', renk: 'amber' },
  uyari: { ikon: 'alert', renk: 'amber' },
  kinama: { ikon: 'gavel', renk: 'kirmizi' },
  ayliktan_kesme: { ikon: 'cash-remove', renk: 'kirmizi' },
};
const KADEME_AD = ['—', 'Yazılı İkaz', 'Uyarı', 'Kınama', 'Aylıktan Kesme'];
const tarihFmt = (iso: string) => (iso ? iso.split('-').reverse().join('.') : '—');

/** Premium CTA üzerinde periyodik ELMAS PARILTISI — diagonal ışık süpürmesi (~2.6s'de bir).
 *  (başkan 19 Ağu: "elmas parlaması gibi parlama efekti".) */
function PremiumParilti() {
  const x = useRef(new Animated.Value(0)).current;
  const [w, setW] = useState(0);
  useEffect(() => {
    if (w <= 0) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(x, {
          toValue: 1,
          duration: 1050,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(2600),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [w, x]);
  const tx = x.interpolate({ inputRange: [0, 1], outputRange: [-130, w + 130] });
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <Animated.View style={[styles.parilti, { transform: [{ translateX: tx }, { skewX: '-18deg' }] }]}>
        <LinearGradient
          colors={[
            'transparent',
            'rgba(255,255,255,0.0)',
            'rgba(255,255,255,0.5)',
            'rgba(247,215,116,0.35)',
            'transparent',
          ]}
          locations={[0, 0.35, 0.5, 0.62, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

export default function SicilScreen() {
  // YENİ AÇIK TEMA (15 Ara 2026, başkan B'yi seçti). Kapalıyken eski ekran birebir.
  return useNewUI() ? <YeniProfil /> : <EskiSicil />;
}

function EskiSicil() {
  const router = useRouter();
  const { kanunErisilebilir, premium } = useUyelik();
  const karargahTasindi = useKisiselOzellik('talim-mevzuata');
  const yeniAd = useKisiselOzellik('sade-adlar');
  // ÖNİZLEME (19 Ağu): free (standart) hesapta Evsaf'ta premium yönlendirmesi YOKTU (başkan).
  // Künyenin altına "Tam Erişim'e Geç" çağrısı — yalnız premium OLMAYANDA + önizlemede.
  const onIzleme = useKisiselOzellik('on-izleme');
  // Zayıf Mevziler sekmesi: Denemeler (kart/sınav) · Oyunlar (Er Meydanı yanlışları).
  const [zayifSekme, setZayifSekme] = useState<'denemeler' | 'oyunlar'>('denemeler');
  // Zayıf Mevziler ana kartı: özet + ilk 3 hep açık; tam detay (sekmeler) ok ile açılır.
  const [zayifDetay, setZayifDetay] = useState(false);
  const [ist, setIst] = useState<Istatistik | null>(null);
  const [zayif, setZayif] = useState<ZayifVeri | null>(null);
  const [sicil, setSicil] = useState<SicilVeri | null>(null);
  const [hata, setHata] = useState(false);

  // Odağa her gelindiğinde (çalışmadan dönünce) branş + istatistik + zayıf analizi tazele.
  // İstatistik = ana veri (hata → retry); branş adı + zayıf analizi degrade olur (ayrı catch).
  const yukle = useCallback(() => {
    setHata(false);
    void Promise.all([getStudyCards(), getCardCount()])
      .then(([cards, toplam]) => setIst(hesaplaIstatistik(cards, toplam)))
      .catch(() => setHata(true));
    // Zayıf analizi AYRI: hatası İLERLEME/KUTU DAĞILIMI'nı bozmaz. Liste ÇALIŞILABİLİR (indirilmiş)
    // mevzilere indirgenir → Karargah/akış sayacıyla tutarlı; içeriği inmemiş zayıflar `indirilmemis`
    // olarak ayrı sayılır (kullanıcı "indir de çalış" uyarısı görsün, sessizce kaybolmasın).
    void zayifVeriYukle(kanunErisilebilir)
      .then(setZayif)
      .catch(() => setZayif(null));
    // Ödül/Ceza: önce değerlendir (yeni kayıt/ceza işle), sonra sicil + emir durumunu yükle. AYRI catch.
    void degerlendirSicil()
      .then(() => Promise.all([getSicilKayitlari(), getGeriBesDurum()]))
      .then(([kayitlar, durum]) => setSicil({ kayitlar, durum }))
      .catch(() => setSicil(null));
  }, [kanunErisilebilir]);

  useFocusEffect(yukle);

  // METRİKLER (kutusuz, performans temelli):
  //  Çalışılan = en az 1 kez cevaplanan kart. Hazırlık = (çalışılan − zayıf) ÷ toplam,
  //  yani oturmuş (zayıf havuzda olmayan) kart oranı. Kalan = 100 − hazırlık.
  const zayifN = zayif?.liste.length ?? 0;
  const calisilanN = ist?.calisilanKart ?? 0;
  const toplamN = ist?.toplamKart ?? 0;
  const ogrenilenN = Math.max(0, calisilanN - zayifN); // hazırlık payı (oturmuş kart)
  const hazirlikN = toplamN > 0 ? Math.round((ogrenilenN / toplamN) * 100) : 0;
  const kalanN = toplamN > 0 ? 100 - hazirlikN : 0;

  // GECE KARARI E1 (bayraklı): teknik satırlar başı işgal etmesin — Ayarlar sağ üst
  // dişliye, Hata Bildir + Destek en alttaki "YARDIM" grubuna. Bayraksızda hepsi eski yerinde.
  const yardimSatirlari = (
    <>
      {/* Genel hata/öneri bildirimi (kart-bağımsız) — karttaki bildirimle aynı yere (Supabase
          geri_bildirim tablosu) düşer, sadece kart bilgisi olmadan. */}
      <Pressable
        style={({ pressed }) => [styles.planKart, pressed && styles.pressed]}
        onPress={() => router.push('/geri-bildirim')}>
        <MaterialCommunityIcons name="message-alert-outline" size={20} color={Palette.lacivert} />
        <AppText variant="kucuk" bold style={styles.planAd}>
          Hata / Öneri Bildir
        </AppText>
        <MaterialCommunityIcons name="chevron-right" size={22} color={Palette.solukMetin} />
      </Pressable>

      {/* Çift yönlü destek — talep aç, karşılıklı yazış (biz /admin'den yanıtlarız). */}
      <Pressable
        style={({ pressed }) => [styles.planKart, pressed && styles.pressed]}
        onPress={() => router.push('/destek')}>
        <MaterialCommunityIcons name="lifebuoy" size={20} color={Palette.lacivert} />
        <AppText variant="kucuk" bold style={styles.planAd}>
          Destek / Taleplerim
        </AppText>
        <MaterialCommunityIcons name="chevron-right" size={22} color={Palette.solukMetin} />
      </Pressable>
    </>
  );

  return (
    <Screen
      title={yeniAd ? 'Profil' : 'Evsaf'}
      koyu={karargahTasindi}
      marka={karargahTasindi}
      markaKucukHarf
      kompaktBaslik={karargahTasindi}
      headerSag={
        karargahTasindi ? (
          <Pressable
            onPress={() => router.push('/ayarlar')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Ayarlar">
            <MaterialCommunityIcons name="cog-outline" size={24} color={Palette.altin} />
          </Pressable>
        ) : undefined
      }>
      {/* 10 Ağu REDESIGN (bayraklı): sıra = Profil+Üyelik özeti → istatistikler →
          Zayıf Mevziler (ana odak) → Ödül-Ceza → Yardım → yasal link. */}
      {/* 10 Ağu akşam: ASKERİ KÜNYE BANDI — profil kartı + istatistik kutularının yerine.
          Ardından analiz kategorileri: projeksiyon (kimlikten hemen sonra en can alıcı soru). */}
      {karargahTasindi ? (
        <>
          <KunyeBandi />
          {/* FREE (standart) hesapta TAM ERİŞİM çağrısı — künyenin hemen altında, altın CTA.
              Premium'da GÖRÜNMEZ. (başkan 19 Ağu: standart hesapta yönlendirme yoktu.) */}
          {!premium && onIzleme ? (
            <Pressable
              style={({ pressed }) => [styles.premiumCagri, pressed && styles.premiumCagriBasili]}
              onPress={() => router.push('/paywall')}
              accessibilityRole="button"
              accessibilityLabel="Tam Erişim'e geç">
              {/* Altın parıltı katmanı (köşeden yumuşak ışık) — koyu kart üstünde premium his. */}
              <LinearGradient
                colors={['rgba(243,194,74,0.18)', 'rgba(243,194,74,0.04)', 'transparent']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              />
              <View style={styles.premiumEmblemSar}>
                <View style={styles.premiumGlow} pointerEvents="none" />
                <LinearGradient
                  colors={['#F7D774', '#C9A227']}
                  start={{ x: 0.1, y: 0 }}
                  end={{ x: 0.9, y: 1 }}
                  style={styles.premiumEmblem}>
                  <MaterialCommunityIcons name="shield-star" size={24} color={Palette.lacivert} />
                </LinearGradient>
              </View>
              <View style={styles.premiumCagriMetin}>
                <AppText variant="etiket" bold color="altinParlak" style={styles.premiumEyebrow}>
                  PREMİUM
                </AppText>
                <AppText variant="govde" bold color="beyaz">
                  Tam Erişim&apos;e Geç
                </AppText>
                <AppText variant="etiket" color="kartMetinIkincil" style={styles.premiumCagriAlt}>
                  Tüm kanunlar · tüm oyunlar · sınırsız — kilitsiz.
                </AppText>
              </View>
              <View style={styles.premiumOk}>
                <MaterialCommunityIcons name="chevron-right" size={20} color={Palette.altinParlak} />
              </View>
              {/* Elmas parıltısı — en üst katman, dokunmayı engellemez. */}
              <PremiumParilti />
            </Pressable>
          ) : null}
          {/* 11 Ağu başkan: Ayarlar girişi EN ÜSTTE (künyenin hemen altı). */}
          <Pressable
            style={({ pressed }) => [
              styles.istatistikKart,
              styles.istatistikKartGece,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/ayarlar')}
            accessibilityRole="button"
            accessibilityLabel="Ayarlar">
            <View style={styles.kategoriBaslik}>
              <View style={[styles.kategoriIkon, styles.kategoriIkonGece]}>
                <MaterialCommunityIcons name="cog-outline" size={22} color={Palette.altinParlak} />
              </View>
              <View style={styles.kategoriAd}>
                <AppText variant="govde" bold color="beyaz">
                  Ayarlar
                </AppText>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color={Palette.altinParlak} />
            </View>
          </Pressable>
          <SinavSonucSatiri koyu />
          <SinavProjeksiyonu />
        </>
      ) : null}
      {!karargahTasindi ? (
        <>
          {/* Ayarlar — branş/rütbe/bildirim/yasal girişleri burada toplandı (Evsaf sadeleşti). */}
          <Pressable
            style={({ pressed }) => [styles.planKart, pressed && styles.pressed]}
            onPress={() => router.push('/ayarlar')}>
            <MaterialCommunityIcons name="cog-outline" size={20} color={Palette.lacivert} />
            <AppText variant="kucuk" bold style={styles.planAd}>
              Ayarlar (Branş · Rütbe · Bildirimler · Yasal)
            </AppText>
            <MaterialCommunityIcons name="chevron-right" size={22} color={Palette.solukMetin} />
          </Pressable>
          <SinavSonucSatiri />
          {yardimSatirlari}
          <KisiselBilgiler />
          {/* Premium'sa "Üyeliğim" kartı (aktif paketler) — değilse görünmez. */}
          <UyelikKarti />
        </>
      ) : null}

      {hata ? (
        <EmptyState
          ikon="alert-circle-outline"
          ikonRenk="kirmizi"
          baslik="Yüklenemedi"
          aciklama="İstatistikler yüklenemedi."
          buton={{ etiket: 'Tekrar dene', onPress: yukle }}
        />
      ) : ist === null ? (
        <Loading metin="İstatistikler yükleniyor…" />
      ) : (
        <>
          {/* İlerleme özeti — bayraklıda GİZLİ (başkan, 10 Ağu: "2 farklı ilerleme bölümü
              var"; üstteki kutu satırı tek ilerleme göstergesi olarak kaldı). */}
          {karargahTasindi ? null : (
          <View style={styles.istatistikKart}>
            <BolumBaslik
              baslik="İLERLEME"
              bilgi={`Çalışılan = en az 1 kez gördüğün kart. Hazırlık % = oturmuş (${yeniAd ? 'zorlandığın kartlarda' : 'zayıf mevzilerde'} olmayan) kart ÷ toplam, sınava hazırlık oranın. Kalan % = 100 − hazırlık, daha sağlamlaştırılacak kısım.`}
            />
            <View style={styles.statSatir}>
              <Stat deger={`${calisilanN}/${toplamN}`} etiket="Çalışılan" />
              <Stat deger={`%${hazirlikN}`} etiket="Hazırlık" />
              <Stat deger={`%${kalanN}`} etiket="Kalan" />
            </View>
          </View>
          )}

          {/* Zayıf Mevziler — geri besleme havuzu (son denemede zor/yanlış).
              Başkan (10 Ağu): iki sekme — Denemeler (kart/sınav kaynaklı) · Oyunlar
              (Er Meydanı yanlışları). Bayraklıda KATEGORİ: başlığa dokun → aşağı açılır. */}
          {karargahTasindi ? (
            /* 10 Ağu v2 (başkan: "neye tıkladığım belli değil, ok'la açılan detay kötü"):
               kart TEK işe odaklı — kartın kendisi TAM SAYFAYA götürür (/zayif-mevziler),
               içindeki tek düğme çalışmaya başlatır ve ne olacağını söyler. En zayıf 3
               satır SALT BİLGİ (tıklanmaz) → tıklama hedefi yalnız iki tane, ikisi de net. */
            <Pressable
              style={({ pressed }) => [
                styles.istatistikKart,
                styles.istatistikKartGece,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push('/zayif-mevziler')}
              accessibilityRole="button"
              accessibilityLabel={yeniAd ? 'Zorlandığın kartlar — tümünü gör' : 'Zayıf mevziler — tümünü gör'}>
              <View style={styles.kategoriBaslik}>
                <View style={[styles.kategoriIkon, styles.kategoriIkonGece]}>
                  <MaterialCommunityIcons name="target" size={22} color={Palette.altinParlak} />
                </View>
                <View style={styles.kategoriAd}>
                  <AppText variant="govde" bold color="beyaz">
                    {yeniAd ? 'Zorlandığın Kartlar' : 'Zayıf Mevziler'}
                  </AppText>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={22} color={Palette.altinParlak} />
              </View>
            </Pressable>
          ) : (
          <View style={styles.istatistikKart}>
            <View style={styles.zayifBaslikSatir}>
              <AppText variant="etiket" color="solukMetin" bold>
                {yeniAd ? 'ZORLANDIĞIN KARTLAR' : 'ZAYIF MEVZİLER'}
              </AppText>
            </View>
            <ZayifBolum
              zayif={zayif}
              onCalis={() => router.push({ pathname: '/akis', params: { mod: 'zayif' } })}
            />
          </View>
          )}

          {/* Analiz kategorileri (11 Ağu, başkan): Çalışma Analizi ve Er Meydanı kaldırıldı;
              Ayarlar girişi künyenin altına taşındı. */}
          {karargahTasindi ? (
            <>
              <KanunHaritasi />
              <DenemeGecmisi />
            </>
          ) : null}

          {/* Ödül-Ceza Sicili — takdir/başarı ödülleri + geri-bes ceza merdiveni.
              Bayraklıda kategori (dokun → açılır). */}
          {karargahTasindi ? (
            <EvsafKategori
              ikon="medal-outline"
              baslik={yeniAd ? 'Ödüllerim' : 'Ödül-Ceza Sicili'}
              altYazi={(() => {
                // Sicil notu (10 Ağu): tek bakışta durum — dikkat çeksin, defteri açtırsın.
                // sade-adlar bayrağında (başkan, 11 Ara 2026) ceza yok: yalnız ödül sayısı.
                const o = sicil?.kayitlar.filter((k) => k.tip === 'odul').length ?? 0;
                if (yeniAd) return o === 0 ? 'İlk takdirini kazan' : `${o} ödül`;
                const c = sicil?.kayitlar.filter((k) => k.tip === 'ceza').length ?? 0;
                if (o === 0 && c === 0) return 'Tertemiz — ilk takdirini kazan';
                const not =
                  c === 0 ? 'Pekiyi' : o > c ? 'İyi' : o === c ? 'Orta' : 'Gelişmeye açık';
                return `Sicil notun: ${not} · ${o} ödül · ${c} ceza`;
              })()}>
              <SicilBolum
                sicil={sicil}
                zayifSayisi={zayif?.liste.length ?? 0}
                onGeriBes={() => router.push({ pathname: '/akis', params: { mod: 'zayif' } })}
              />
            </EvsafKategori>
          ) : (
          <View style={styles.istatistikKart}>
            <AppText variant="etiket" color="solukMetin" bold>
              {yeniAd ? 'ÖDÜLLERİM' : 'ÖDÜL-CEZA SİCİLİ'}
            </AppText>
            <SicilBolum
              sicil={sicil}
              zayifSayisi={zayif?.liste.length ?? 0}
              onGeriBes={() => router.push({ pathname: '/akis', params: { mod: 'zayif' } })}
            />
            {/* Test paneli — yalnız geliştirme modunda (expo start). Yayın build'inde gizli. */}
            {__DEV__ ? (
              <View style={styles.demoSatir}>
                <Pressable
                  style={({ pressed }) => [styles.demoBtn, pressed && styles.pressed]}
                  onPress={() => {
                    void (async () => {
                      for (const k of ornekKayitlar(bugunISO())) await ekleSicilKaydi(k);
                      yukle();
                    })();
                  }}>
                  <AppText variant="etiket" color="lacivert" bold>
                    🧪 Örnek kayıt ekle
                  </AppText>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [styles.demoBtn, pressed && styles.pressed]}
                  onPress={() => void sicilSifirla().then(yukle)}>
                  <AppText variant="etiket" color="kirmizi" bold>
                    Temizle
                  </AppText>
                </Pressable>
              </View>
            ) : null}
          </View>
          )}
        </>
      )}

      {/* E1 (bayraklı): yardım satırları en altta kendi KATEGORİSİNDE (dokun → açılır). */}
      {karargahTasindi ? (
        <EvsafKategori ikon="lifebuoy" baslik="Yardım" altYazi="Hata bildir · Destek">
          {yardimSatirlari}
        </EvsafKategori>
      ) : null}

      {/* Resmî kurum bağlantısı reddi — mağaza impersonation riskine karşı görünür ibare.
          10 Ağu redesign (bayraklı): dev paragraf yerine küçük link; metin SİLİNMEDİ,
          dokununca aynen gösteriliyor. Bayraksızda paragraf aynen. */}
      {karargahTasindi ? <GuvenceNotu /> : null}
      {karargahTasindi ? (
        <Pressable
          onPress={() => Alert.alert('Yasal bilgilendirme', RESMI_BAGLANTI_YOK, [{ text: 'Tamam' }])}
          style={({ pressed }) => [styles.yasalLink, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Yasal bilgilendirme">
          <MaterialCommunityIcons name="shield-outline" size={15} color={Palette.solukMetin} />
          <AppText variant="etiket" color="solukMetin" bold>
            Yasal bilgilendirme
          </AppText>
        </Pressable>
      ) : (
        <AppText variant="etiket" color="solukMetin" style={styles.resmiNot}>
          {RESMI_BAGLANTI_YOK}
        </AppText>
      )}
    </Screen>
  );
}

// --- ASKERİ KÜNYE BANDI (10 Ağu akşam; başkan "genel olarak hoşuma gitmedi" → seçilen yön) ---
// Lacivert kimlik bandı: avatar + ad + rütbe/branş + üyelik mührü + altın istatistikler.
// Dokununca altında kişisel bilgi + üyelik detayı (mevcut gomulu bileşenler) açılır.

function KunyeBandi() {
  const yeniAd = useKisiselOzellik('sade-adlar');
  const router = useRouter();
  const { kullanici, hazir } = useAuth();
  const { aktifHaklar } = useUyelik();
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const { hazirlik, streak, bekleyen } = useEvsafIstatistik();
  const [profil, setProfil] = useState<Profil | null | undefined>(undefined);
  const [bransAd, setBransAd] = useState<string | null>(null);
  const [acik, setAcik] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      if (!kullanici) {
        setProfil(null);
        return;
      }
      void profilGetir().then((p) => {
        if (!iptal) setProfil(p);
      });
      void getBranches()
        .then((bs) => {
          if (!iptal) setBransAd(bs.find((b) => b.slug === brans)?.ad ?? null);
        })
        .catch(() => {});
      return () => {
        iptal = true;
      };
    }, [kullanici, brans]),
  );

  if (!hazir || !kullanici) return null;
  const adSoyad = profil ? `${profil.ad ?? ''} ${profil.soyad ?? ''}`.trim() : '';
  const rutbeAd = RUTBELER.find((r) => r.slug === rutbe)?.ad ?? null;
  const gorevSatiri = [rutbeAd, bransAd].filter(Boolean).join(' · ');
  // Mühür: paket adının kısa hâli. Ayırıcı üründe "·" / "–" / "-" olabiliyor —
  // hangisi gelirse gelsin İLK parça alınır ("Tam Erişim · Ömür Boyu" → "Tam Erişim").
  // (10 Ağu: yalnız "–" bölünüyordu, uzun mühür görev satırını eziyordu.)
  const muhur =
    aktifHaklar.length > 0
      ? ((urunBilgi(aktifHaklar[0].urun)?.ad ?? 'Tam Erişim').split(/[·–-]/)[0].trim() ||
        'Tam Erişim')
      : null;

  return (
    <>
      <Pressable
        style={({ pressed }) => [styles.kunye, pressed && styles.pressed]}
        onPress={() => setAcik((v) => !v)}
        accessibilityRole="button"
        accessibilityLabel={yeniAd ? 'Hesap Bilgilerim — kişisel bilgi ve üyelik detayını aç/kapat' : 'Künye — kişisel bilgi ve üyelik detayını aç/kapat'}>
        <View style={styles.kunyeUst}>
          <Image
            source={require('../../../assets/images/mock-arma.webp')}
            style={styles.kunyeAvatarGorsel}
          />
          <View style={styles.kunyeAdBlok}>
            <AppText variant="baslik" bold color="beyaz" numberOfLines={1}>
              {adSoyad || 'Hesabım'}
            </AppText>
            <View style={styles.kunyeGorevSatir}>
              {gorevSatiri ? (
                <AppText variant="etiket" bold color="altinParlak" numberOfLines={1} style={styles.kunyeGorev}>
                  {gorevSatiri}
                </AppText>
              ) : null}
              {muhur ? (
                <View style={[styles.kunyeMuhur, styles.muhurKapsul]}>
                  <MaterialCommunityIcons name="shield-star" size={12} color={Palette.altinParlak} />
                  <AppText variant="etiket" bold color="altinParlak">
                    {muhur}
                  </AppText>
                </View>
              ) : null}
            </View>
          </View>
          <MaterialCommunityIcons
            name={acik ? 'chevron-up' : 'chevron-down'}
            size={22}
            color={Palette.altinAcik2}
          />
        </View>
        <View style={styles.kunyeAyrac} />
        <View style={styles.kunyeIstSatir}>
          <View style={styles.kunyeIst}>
            <AppText variant="dev" bold color="altinParlak">
              %{hazirlik ?? 0}
            </AppText>
            <AppText variant="etiket" bold color="beyaz" style={styles.kunyeIstEtiket}>
              İlerleme
            </AppText>
          </View>
          <View style={styles.kunyeDikey} />
          <View style={styles.kunyeIst}>
            <AppText variant="dev" bold color="altinParlak">
              {streak === null || streak === 0 ? '—' : streak}
            </AppText>
            <AppText variant="etiket" bold color="beyaz" style={styles.kunyeIstEtiket}>
              Çalışma serisi
            </AppText>
          </View>
          <View style={styles.kunyeDikey} />
          <Pressable
            style={styles.kunyeIst}
            onPress={() => router.push('/zayif-mevziler')}
            accessibilityRole="button"
            accessibilityLabel={yeniAd ? 'Zorlandığın kartlar' : 'Zayıf mevziler'}>
            <AppText variant="dev" bold color="altinParlak">
              {bekleyen}
            </AppText>
            <AppText variant="etiket" bold color="beyaz" style={styles.kunyeIstEtiket}>
              {yeniAd ? 'Zorlandığın kart' : 'Zayıf mevzi'}
            </AppText>
          </Pressable>
        </View>
      </Pressable>
      {acik ? (
        <View style={[styles.istatistikKart, styles.istatistikKartGece]}>
          <KisiselBilgiler gomulu onProfil={profil ?? null} onDegisti={(p) => setProfil(p)} />
          <View style={[styles.kisiAyrac, styles.geceYatayAyrac]} />
          <UyelikKarti gomulu />
        </View>
      ) : null}
    </>
  );
}

// --- Profil + Üyelik BİRLEŞİK özet kartı (10 Ağu redesign: iki kart → tek kart) ---
// Veri: ad profiles'tan (profilGetir), üyelik useUyelik.aktifHaklar'dan — hard-code YOK.
// Dokununca mevcut kişisel bilgi (maskeli alanlar + ad düzenleme) ve üyelik detayı açılır.

function ProfilUyelikKarti() {
  const { kullanici, hazir } = useAuth();
  const { aktifHaklar } = useUyelik();
  // Profil EKRAN AÇILIRKEN çekilir (panel açılmadan) → panele hazır verilir,
  // kullanıcı "Yükleniyor" görmez (başkan, 10 Ağu).
  const [profil, setProfil] = useState<Profil | null | undefined>(undefined);
  const [acik, setAcik] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      if (!kullanici) {
        setProfil(null);
        return;
      }
      void profilGetir().then((p) => {
        if (!iptal) setProfil(p);
      });
      return () => {
        iptal = true;
      };
    }, [kullanici]),
  );

  if (!hazir || !kullanici) return null;
  const adSoyad = profil ? `${profil.ad ?? ''} ${profil.soyad ?? ''}`.trim() : '';
  // Ürün adı ("Tam Erişim – Ömür Boyu") süreyi zaten içeriyor — tekrar ekleme
  // ("Ömür Boyu · Ömür Boyu" tekrarını başkan yakaladı, 10 Ağu).
  const uyelikOzet =
    aktifHaklar.length > 0
      ? aktifHaklar.map((h) => urunBilgi(h.urun)?.ad ?? h.urun).join(' · ')
      : 'Ücretsiz hesap';

  return (
    <View style={styles.istatistikKart}>
      <Pressable
        style={styles.kategoriBaslik}
        onPress={() => setAcik((v) => !v)}
        accessibilityRole="button"
        accessibilityLabel="Profil ve üyelik detayını aç/kapat">
        <View style={styles.kategoriIkon}>
          <MaterialCommunityIcons name="account" size={24} color={Palette.lacivert} />
        </View>
        <View style={styles.kategoriAd}>
          <AppText variant="govde" bold color="lacivert" numberOfLines={1}>
            {adSoyad || 'Hesabım'}
          </AppText>
          <AppText variant="etiket" color="solukMetin" numberOfLines={1}>
            {uyelikOzet}
          </AppText>
        </View>
        <MaterialCommunityIcons
          name={acik ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={Palette.solukMetin}
        />
      </Pressable>
      {acik ? (
        <>
          <View style={styles.kisiAyrac} />
          <KisiselBilgiler gomulu onProfil={profil ?? null} onDegisti={(p) => setProfil(p)} />
          <View style={styles.kisiAyrac} />
          <UyelikKarti gomulu />
        </>
      ) : null}
    </View>
  );
}

// EvsafKategori components/evsaf/kategori.tsx'e taşındı (analiz kategorileri de kullanıyor).

// --- Oyun Zayıfları (Er Meydanı + Oyun Merkezi yanlışları — 10 Ağu) ---

/** Oyun künyesinden ("5271 Ceza Muhakemesi Kanunu m.140") kartı bul: önce kanun no ile
 *  kanun süz, sonra madde eşleştir. Yönetmelik/karşılıksız künyede null (kart yok). */
function oyunKaynagindanKart(ref: string, cards: CardWithLaw[]): CardWithLaw | null {
  const no = ref.match(/\b(\d{3,5})\b/);
  if (!no) return null;
  const adaylar = cards.filter((c) => c.law_ad.includes(no[1]));
  // Aynı numarayı taşıyan kanun ve yönetmelik (6284, 1774…) karışmasın: künye hangisini diyorsa o.
  const yon = /yönetmeli|yön\./i.test(ref);
  const havuz = adaylar.filter((c) => /Yönetmeli/.test(c.law_ad) === yon);
  if (havuz.length === 0) return null;
  const ids = eslesenKartIdleri(ref, havuz);
  return ids.length > 0 ? (havuz.find((c) => c.id === ids[0]) ?? null) : null;
}

type ZayifMaddeSatir = { madde: string; yanlis: number; kart: CardWithLaw | null };

export function OyunZayiflari({ karttanCalis }: { karttanCalis: (lawId: number, cardId: number) => void }) {
  const [liste, setListe] = useState<ZayifKanunSatir[] | null>(null);
  // Oyun Merkezi defteri (mevzu_zayif_oyun: künye → yanlış sayısı) + kart eşleşmesi.
  const [merkez, setMerkez] = useState<{ ref: string; yanlis: number; kart: CardWithLaw | null }[]>([]);
  const [hepsi, setHepsi] = useState(false);
  // 24 Kas: Er Meydanı kanununa dokununca maddeler yerinde açılır, maddeye dokununca kart açılır
  // (eskiden yalnız uyarı kutusunda liste vardı, karta gitmiyordu). Önce kişiye özel bayrak.
  const maddeKartAcik = useKisiselOzellik('zayif-madde-kart');
  const [kartlar, setKartlar] = useState<CardWithLaw[]>([]);
  const [acikKanun, setAcikKanun] = useState<number | null>(null);
  const [acikMaddeler, setAcikMaddeler] = useState<ZayifMaddeSatir[] | null>(null);
  const yeniUI = useNewUI();
  const yukle = useCallback(() => {
    void erMeydaniZayifKanunlar()
      .then(setListe)
      .catch(() => setListe([]));
    void Promise.all([oyunKaydiYukle(), getAllCards()])
      .then(([kayit, cards]) => {
        setKartlar(cards);
        const ham = kayit['mevzu_zayif_oyun'];
        if (!ham) {
          setMerkez([]);
          return;
        }
        const m = JSON.parse(ham) as Record<string, number>;
        setMerkez(
          Object.entries(m)
            .map(([ref, yanlis]) => ({ ref, yanlis, kart: oyunKaynagindanKart(ref, cards) }))
            .sort((a, b) => b.yanlis - a.yanlis)
            .slice(0, 8),
        );
      })
      .catch(() => setMerkez([]));
  }, []);
  useFocusEffect(yukle);

  if (yeniUI)
    return (
      <YeniOyunZayif
        yukleniyor={liste === null}
        merkez={merkez.map((z) => ({
          anahtar: z.ref,
          ad: z.kart ? maddeEtiket(z.kart.madde_no, z.kart.baslik).replace(' — ', ', ') : z.ref,
          yanlis: z.yanlis,
          onPress: z.kart ? () => karttanCalis(z.kart!.law_id, z.kart!.id) : undefined,
        }))}
        kanunlar={(liste ?? []).map((z) => ({
          id: z.kanun,
          anahtar: String(z.kanun),
          ad: OYUN_KANUN_AD.get(z.kanun) ?? `Kanun ${z.kanun}`,
          yanlis: z.yanlis,
        }))}
        hepsi={hepsi}
        onHepsi={() => setHepsi((v) => !v)}
        acikKanun={acikKanun}
        acikMaddeler={
          acikMaddeler === null
            ? null
            : acikMaddeler.map((m) => ({
                anahtar: m.madde,
                ad: m.kart ? maddeEtiket(m.kart.madde_no, m.kart.baslik).replace(' — ', ', ') : `Madde ${m.madde}`,
                yanlis: m.yanlis,
                onPress: m.kart ? () => karttanCalis(m.kart!.law_id, m.kart!.id) : undefined,
              }))
        }
        satirIciAcilir={maddeKartAcik}
        onKanun={kanunaDokun}
        sinir={6}
      />
    );

  if (liste === null) {
    return (
      <AppText variant="kucuk" color="kartMetinIkincil">
        Yükleniyor…
      </AppText>
    );
  }
  if (liste.length === 0 && merkez.length === 0) {
    return (
      <AppText variant="kucuk" color="kartMetinIkincil">
        Oyunlarda henüz zorlandığın konu yok — oynadıkça yanlışların burada toplanır.
      </AppText>
    );
  }
  function kanunaDokun(kanun: number) {
    if (!maddeKartAcik) {
      detayGoster(kanun);
      return;
    }
    if (acikKanun === kanun) {
      setAcikKanun(null);
      return;
    }
    setAcikKanun(kanun);
    setAcikMaddeler(null);
    const havuz = kartlar.filter((c) => c.law_id === kanun);
    void erMeydaniZayifMaddeler(kanun)
      .then((maddeler) =>
        setAcikMaddeler(
          maddeler.slice(0, 8).map((m) => {
            const ids = eslesenKartIdleri(`m.${m.madde}`, havuz);
            return { ...m, kart: ids.length > 0 ? (havuz.find((c) => c.id === ids[0]) ?? null) : null };
          }),
        ),
      )
      .catch(() => setAcikMaddeler([]));
  }
  function detayGoster(kanun: number) {
    void erMeydaniZayifMaddeler(kanun)
      .then((maddeler) => {
        const govde =
          maddeler.length > 0
            ? maddeler
                .slice(0, 6)
                .map((m) => `• ${m.madde} — ${m.yanlis} yanlış`)
                .join('\n')
            : 'Bu maçın madde bilgisi kayıtlı değil.';
        Alert.alert(OYUN_KANUN_AD.get(kanun) ?? `Kanun ${kanun}`, govde, [{ text: 'Tamam' }]);
      })
      .catch(() => {});
  }
  return (
    <>
      {merkez.length > 0 ? (
        <>
          <AppText variant="etiket" color="kartMetinIkincil" bold>
            OYUN MERKEZİ
          </AppText>
          <AppText variant="kucuk" color="beyaz">
            Oyunlarda yanlış yaptığın konular (dokun → o maddeyi çalış):
          </AppText>
          {merkez.map((z) => (
            <Pressable
              key={z.ref}
              disabled={!z.kart}
              onPress={() => z.kart && karttanCalis(z.kart.law_id, z.kart.id)}
              style={({ pressed }) => [styles.zayifSatir, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Bu maddeyi çalış">
              <MaterialCommunityIcons
                name="gamepad-variant-outline"
                size={16}
                color={Palette.altinParlak}
              />
              <AppText variant="kucuk" bold color="altinParlak" style={styles.zayifAd} numberOfLines={1}>
                {z.kart ? maddeEtiket(z.kart.madde_no, z.kart.baslik) : z.ref}
              </AppText>
              <AppText variant="etiket" bold color="kartMetinIkincil">
                ×{z.yanlis}
              </AppText>
              {z.kart ? (
                <MaterialCommunityIcons name="chevron-right" size={18} color={Palette.kartMetinIkincil} />
              ) : null}
            </Pressable>
          ))}
        </>
      ) : null}
      {liste.length > 0 ? (
        <>
          <AppText variant="etiket" color="kartMetinIkincil" bold>
            ER MEYDANI
          </AppText>
          <AppText variant="kucuk" color="beyaz">
            Maçlarda en çok bu konularda yanlış yaptın (dokun → maddeler):
          </AppText>
          {(hepsi ? liste : liste.slice(0, 6)).map((z) => (
            <View key={z.kanun}>
              <Pressable
                onPress={() => kanunaDokun(z.kanun)}
                style={({ pressed }) => [styles.zayifSatir, pressed && styles.pressed]}
                accessibilityRole="button">
                <MaterialCommunityIcons name="book-alert-outline" size={16} color={Palette.altinParlak} />
                <AppText variant="kucuk" bold color="altinParlak" style={styles.zayifAd} numberOfLines={1}>
                  {OYUN_KANUN_AD.get(z.kanun) ?? `Kanun ${z.kanun}`}
                </AppText>
                <AppText variant="etiket" bold color="kartMetinIkincil">
                  ×{z.yanlis}
                </AppText>
                <MaterialCommunityIcons
                  name={maddeKartAcik && acikKanun === z.kanun ? 'chevron-down' : 'chevron-right'}
                  size={18}
                  color={Palette.kartMetinIkincil}
                />
              </Pressable>
              {maddeKartAcik && acikKanun === z.kanun ? (
                <View style={styles.zayifMaddeListe}>
                  {acikMaddeler === null ? (
                    <AppText variant="kucuk" color="kartMetinIkincil">
                      Yükleniyor…
                    </AppText>
                  ) : acikMaddeler.length === 0 ? (
                    <AppText variant="kucuk" color="kartMetinIkincil">
                      Bu maçın madde bilgisi kayıtlı değil.
                    </AppText>
                  ) : (
                    acikMaddeler.map((m) => (
                      <Pressable
                        key={m.madde}
                        disabled={!m.kart}
                        onPress={() => m.kart && karttanCalis(m.kart.law_id, m.kart.id)}
                        style={({ pressed }) => [styles.zayifSatir, pressed && styles.pressed]}
                        accessibilityRole="button"
                        accessibilityLabel="Bu maddeyi çalış">
                        <AppText variant="kucuk" bold color="beyaz" style={styles.zayifAd} numberOfLines={1}>
                          {m.kart ? maddeEtiket(m.kart.madde_no, m.kart.baslik) : `Madde ${m.madde}`}
                        </AppText>
                        <AppText variant="etiket" bold color="kartMetinIkincil">
                          ×{m.yanlis}
                        </AppText>
                        {m.kart ? (
                          <MaterialCommunityIcons name="chevron-right" size={18} color={Palette.kartMetinIkincil} />
                        ) : null}
                      </Pressable>
                    ))
                  )}
                </View>
              ) : null}
            </View>
          ))}
          {liste.length > 6 ? (
            <Pressable
              onPress={() => setHepsi((v) => !v)}
              style={({ pressed }) => pressed && styles.pressed}
              accessibilityRole="button"
              accessibilityLabel={hepsi ? 'Daha az göster' : 'Tüm konuları göster'}>
              <AppText variant="etiket" bold color="altinParlak">
                {hepsi ? 'Daha az göster' : `+${liste.length - 6} konu daha — tümünü gör`}
              </AppText>
            </Pressable>
          ) : null}
        </>
      ) : null}
    </>
  );
}

// --- Kişisel Bilgiler (Evsaf) ---

const CINSIYET_AD: Record<Cinsiyet, string> = {
  kadin: 'Kadın',
  erkek: 'Erkek',
  belirtmek_istemiyorum: 'Belirtilmedi',
};

function tarihTR(iso: string | null): string | null {
  if (!iso) return null;
  const [y, a, g] = iso.split('-');
  return y && a && g ? `${g}.${a}.${y}` : iso;
}

/** Date → 'YYYY-MM-DD' (yerel; profilKaydet bu biçimi bekler). */
function isoTarih(d: Date): string {
  const y = d.getFullYear();
  const a = String(d.getMonth() + 1).padStart(2, '0');
  const g = String(d.getDate()).padStart(2, '0');
  return `${y}-${a}-${g}`;
}

/** Evsaf üst kartı: hesap + ad/soyad/telefon/doğum/cinsiyet (profilden çekilir). */
export function KisiselBilgiler({
  gomulu,
  onProfil,
  onDegisti,
}: {
  gomulu?: boolean;
  /** Üst kart profili ZATEN çekmişse buradan gelir → panel ANINDA açılır ("Yükleniyor" yok). */
  onProfil?: Profil | null;
  /** Ad kaydedilince üst karta haber (başlıktaki isim tazelensin). */
  onDegisti?: (p: Profil | null) => void;
} = {}) {
  const { kullanici, hazir } = useAuth();
  // YENİ AÇIK TEMA (15 Ara 2026): aynı bölüm krem ayrıntı sayfasında açılır (app/profil-detay) → koyu zemin
  // renkleri krem karşılığına çevrilir. Eski temada renkler aynen.
  const yeni = useNewUI();
  const rk = (c: PaletteColor): PaletteColor => (yeni ? (KREM_KARSILIK[c] ?? c) : c);
  const [profil, setProfil] = useState<Profil | null>(null);
  const [duzenle, setDuzenle] = useState(false);
  // GECE KARARI E1 (bayraklı): e-posta/telefon gibi kişisel bilgiler VARSAYILAN GİZLİ —
  // omuz üstünden bakan görmesin; "Göster"e basınca açılır.
  const varsayilanGizli = useKisiselOzellik('talim-mevzuata');
  // ÖNİZLEME (18 Ağu): yeni düzenleme penceresi (gece tema + telefon/doğum/cinsiyet) yalnız
  // başkan+Kemalettin'de; herkeste eski "Ad ve Soyad" penceresi. Onaylanınca genele açılır.
  const onIzleme = useKisiselOzellik('on-izleme');
  const gece = onIzleme && !yeni;
  const [bilgiGoster, setBilgiGoster] = useState(false);
  // Başkan (10 Ağu): bilgiler ekranda dizili durmasın — tek "Kişisel Bilgiler" satırı,
  // dokununca AÇILIR (akordeon). Bayraksızda eski açık hâl.
  const [panelAcik, setPanelAcik] = useState(false);
  const [adG, setAdG] = useState('');
  const [soyadG, setSoyadG] = useState('');
  // 18 Ağu (başkan): düzenleme penceresi artık telefon (İSTEĞE BAĞLI) + doğum + cinsiyeti de
  // kapsıyor — "buradaki bilgiler güncellenebilmeli". Telefon zorunlu DEĞİL, boş bırakılabilir.
  const [telG, setTelG] = useState('');
  const [cinsG, setCinsG] = useState<Cinsiyet | null>(null);
  const [dogumG, setDogumG] = useState<Date | null>(null);
  const [dogumAcik, setDogumAcik] = useState(false);
  const [kaydediliyor, setKaydediliyor] = useState(false);

  // Profil gelmeden gövde ÇİZİLMEZ (10 Ağu: "ad-soyad gir" çağrısı bir kare parlayıp
  // sönüyordu). Üst kart ön-yükleme geçtiyse (onProfil) hiç beklenmez; kendi çekimi
  // arkada sessizce tazeler — "Yükleniyor" yalnız hiç veri yokken görünür.
  const [profilHazir, setProfilHazir] = useState(onProfil !== undefined);
  useEffect(() => {
    if (onProfil !== undefined) setProfil(onProfil);
  }, [onProfil]);
  useEffect(() => {
    if (!kullanici) {
      setProfil(null);
      setProfilHazir(false);
      return;
    }
    void profilGetir()
      .then(setProfil)
      .finally(() => setProfilHazir(true));
  }, [kullanici]);

  function duzenleAc() {
    setAdG(profil?.ad ?? '');
    setSoyadG(profil?.soyad ?? '');
    setTelG(profil?.telefon ?? '');
    setCinsG(profil?.cinsiyet ?? null);
    setDogumG(profil?.dogumTarihi ? new Date(profil.dogumTarihi + 'T00:00:00') : null);
    setDuzenle(true);
  }
  async function adKaydet() {
    setKaydediliyor(true);
    try {
      await profilKaydet({
        ad: adG.trim(),
        soyad: soyadG.trim(),
        // Telefon opsiyonel: boşsa profilKaydet dokunmaz (zorunlu değil).
        telefon: telG.trim(),
        cinsiyet: cinsG,
        dogumTarihi: dogumG ? isoTarih(dogumG) : null,
      });
      const yeni = await profilGetir();
      setProfil(yeni);
      onDegisti?.(yeni);
    } catch {
      /* sessiz — kayıt olmazsa pencere kapanır, tekrar denenebilir */
    }
    setKaydediliyor(false);
    setDuzenle(false);
  }

  if (!hazir || !kullanici) return null; // üyelik kapalıysa gösterme

  const adSoyad = `${profil?.ad ?? ''} ${profil?.soyad ?? ''}`.trim();
  const isimYok = !adSoyad;
  const satirlar: { ikon: IconName; etiket: string; deger: string | null }[] = [
    { ikon: 'email-outline', etiket: 'E-posta', deger: kullanici.email },
    { ikon: 'phone-outline', etiket: 'Telefon', deger: profil?.telefon ?? null },
    { ikon: 'calendar-outline', etiket: 'Doğum tarihi', deger: tarihTR(profil?.dogumTarihi ?? null) },
    {
      ikon: 'gender-male-female',
      etiket: 'Cinsiyet',
      deger: profil?.cinsiyet ? CINSIYET_AD[profil.cinsiyet] : null,
    },
  ];

  // Bayraklı: kapalıyken tek satır; başlığa dokununca panel açılır/kapanır.
  // gomulu (10 Ağu redesign): birleşik Profil kartının İÇİNDE — kendi kartı/başlığı yok,
  // hep açık; yalnız "KİŞİSEL BİLGİLER" etiketi + Düzenle + satırlar.
  const kapali = !gomulu && varsayilanGizli && !panelAcik;

  return (
    <View style={gomulu ? styles.gomuluBlok : styles.istatistikKart}>
      {gomulu ? (
        <View style={styles.gomuluBaslik}>
          <AppText variant="etiket" color={rk('kartMetinIkincil')} bold style={styles.gomuluBaslikAd}>
            KİŞİSEL BİLGİLER
          </AppText>
          {!isimYok ? (
            <Pressable hitSlop={10} onPress={duzenleAc} accessibilityRole="button" accessibilityLabel="Adını düzenle">
              <AppText variant="kucuk" color={rk('altinParlak')} bold>
                Düzenle
              </AppText>
            </Pressable>
          ) : null}
        </View>
      ) : (
      <Pressable
        style={styles.kisiUst}
        disabled={!varsayilanGizli}
        onPress={() => setPanelAcik((v) => !v)}
        accessibilityRole={varsayilanGizli ? 'button' : undefined}
        accessibilityLabel="Kişisel bilgileri aç/kapat">
        <View style={styles.kisiAvatar}>
          <MaterialCommunityIcons name="account" size={28} color={Palette[rk('altinParlak')]} />
        </View>
        <View style={styles.kisiAdBlok}>
          <AppText variant="govde" bold color={rk('altinParlak')} numberOfLines={1}>
            {adSoyad || 'Hesabım'}
          </AppText>
          <AppText variant="etiket" color={rk('kartMetinIkincil')}>
            KİŞİSEL BİLGİLER
          </AppText>
        </View>
        {!isimYok && !kapali ? (
          <Pressable hitSlop={10} onPress={duzenleAc} accessibilityRole="button" accessibilityLabel="Adını düzenle">
            <AppText variant="kucuk" color={rk('altinParlak')} bold>
              Düzenle
            </AppText>
          </Pressable>
        ) : null}
        {varsayilanGizli ? (
          <MaterialCommunityIcons
            name={kapali ? 'chevron-down' : 'chevron-up'}
            size={22}
            color={Palette[rk('kartMetinIkincil')]}
          />
        ) : null}
      </Pressable>
      )}
      {kapali ? null : !profilHazir ? (
        <AppText variant="etiket" color={rk('kartMetinIkincil')}>
          Yükleniyor…
        </AppText>
      ) : (
      <>

      {/* İsim yoksa (çoğunlukla Apple ile girenler) belirgin çağrı — belge/sicil/takip için gerekli. */}
      {isimYok ? (
        <Pressable
          onPress={duzenleAc}
          style={({ pressed }) => [styles.adCagri, pressed && styles.adCagriBasili]}
          accessibilityRole="button"
          accessibilityLabel="Ad ve soyadını gir">
          <MaterialCommunityIcons name="account-edit-outline" size={20} color={Palette[rk('altinParlak')]} />
          <AppText variant="kucuk" color={rk('beyaz')} bold style={styles.adCagriMetin}>
            {yeni
              ? 'Ad ve soyadını gir. Takdir ve başarı belgelerinde bu isim yazar.'
              : 'Ad ve soyadını gir — sicilin, takdir/başarı belgelerin ve kişisel takibin için.'}
          </AppText>
          <MaterialCommunityIcons name="chevron-right" size={20} color={Palette[rk('kartMetinIkincil')]} />
        </Pressable>
      ) : null}

      <View style={styles.kisiAyrac} />
      {satirlar.map((s) => (
        <View key={s.etiket} style={styles.kisiSatir}>
          <MaterialCommunityIcons name={s.ikon} size={18} color={Palette[rk('altinParlak')]} />
          <AppText variant="kucuk" color={rk('kartMetinIkincil')} style={styles.kisiEtiket}>
            {s.etiket}
          </AppText>
          <AppText variant="kucuk" bold color={rk('beyaz')} numberOfLines={1} style={styles.kisiDeger}>
            {varsayilanGizli && !bilgiGoster && s.deger ? '••••••••' : (s.deger ?? '—')}
          </AppText>
        </View>
      ))}
      {varsayilanGizli ? (
        <Pressable
          onPress={() => setBilgiGoster((v) => !v)}
          hitSlop={8}
          style={styles.bilgiGosterBtn}
          accessibilityRole="button"
          accessibilityLabel={bilgiGoster ? 'Bilgileri gizle' : 'Bilgileri göster'}>
          <MaterialCommunityIcons
            name={bilgiGoster ? 'eye-off-outline' : 'eye-outline'}
            size={16}
            color={Palette[rk('kartMetinIkincil')]}
          />
          <AppText variant="etiket" color={rk('kartMetinIkincil')} bold>
            {bilgiGoster ? 'Gizle' : 'Göster'}
          </AppText>
        </Pressable>
      ) : null}
      </>
      )}

      {yeni ? (
        <>
          {/* YENİ AÇIK TEMA: ortak pencere; doğum tarihi seçici açılınca bu pencere gizlenir (iki Modal üst üste çıkmasın). */}
          <AdDuzenlePenceresi
            acik={duzenle && !dogumAcik}
            onKapat={() => setDuzenle(false)}
            onizlemeAlanlari={onIzleme}
            ad={adG}
            onAd={setAdG}
            soyad={soyadG}
            onSoyad={setSoyadG}
            tel={telG}
            onTel={setTelG}
            dogumMetni={dogumG ? (tarihTR(isoTarih(dogumG)) ?? 'Doğum tarihi') : 'Doğum tarihi (isteğe bağlı)'}
            onDogum={() => setDogumAcik(true)}
            cinsiyetler={(Object.keys(CINSIYET_AD) as Cinsiyet[]).map((c) => ({ k: c, ad: CINSIYET_AD[c] }))}
            cinsiyet={cinsG}
            onCinsiyet={(k) => setCinsG((k || null) as Cinsiyet | null)}
            kaydediliyor={kaydediliyor}
            onKaydet={() => void adKaydet()}
            baslik={onIzleme ? 'Bilgilerini düzenle' : 'Ad ve soyad'}
            aciklama={
              onIzleme
                ? 'Ad ve soyad belgende ve sicilinde görünür. Telefon isteğe bağlıdır. İstediğin zaman değiştirebilirsin.'
                : 'Belgende ve sicilinde görünecek. İstediğin zaman değiştirebilirsin.'
            }
          />
          <DogumTarihiSecici
            acik={dogumAcik}
            deger={dogumG}
            onSec={(d) => {
              setDogumG(d);
              setDogumAcik(false);
            }}
            onKapat={() => setDogumAcik(false)}
          />
        </>
      ) : (
      <Modal supportedOrientations={['portrait', 'landscape']} visible={duzenle} transparent animationType="fade" onRequestClose={() => setDuzenle(false)}>
        <View style={styles.adPerde}>
          <View style={[styles.adKutu, gece && styles.adKutuGece]}>
            <MaterialCommunityIcons name="account-circle-outline" size={38} color={Palette[rk('altinParlak')]} />
            <AppText variant="baslik" bold color={rk('altinParlak')} style={styles.adOrtali}>
              {onIzleme ? 'Bilgilerini Düzenle' : 'Ad ve Soyad'}
            </AppText>
            <AppText variant="kucuk" color={rk('kartMetinIkincil')} style={styles.adOrtali}>
              {onIzleme
                ? 'Ad ve soyad belgende/sicilinde görünür. Telefon isteğe bağlıdır. İstediğin zaman değiştirebilirsin.'
                : 'Belgende ve sicilinde görünecek. İstediğin zaman değiştirebilirsin.'}
            </AppText>
            <ScrollView
              style={styles.adForm}
              contentContainerStyle={styles.adFormIcerik}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled">
              <TextInput
                style={[styles.adGirdi, gece && styles.adGirdiGece]}
                value={adG}
                onChangeText={setAdG}
                placeholder="Ad"
                placeholderTextColor={gece ? Palette.kartMetinIkincil : Palette.solukMetin}
                autoCapitalize="words"
                maxLength={40}
                editable={!kaydediliyor}
              />
              <TextInput
                style={[styles.adGirdi, gece && styles.adGirdiGece]}
                value={soyadG}
                onChangeText={setSoyadG}
                placeholder="Soyad"
                placeholderTextColor={gece ? Palette.kartMetinIkincil : Palette.solukMetin}
                autoCapitalize="words"
                maxLength={40}
                editable={!kaydediliyor}
              />
              {/* Telefon (opsiyonel) + doğum + cinsiyet — YALNIZ önizlemede (başkan+Kemalettin).
                  Herkeste eski pencere yalnız ad/soyad. Onaylanınca genele açılır. */}
              {onIzleme ? (
                <>
                  <TextInput
                    style={[styles.adGirdi, gece && styles.adGirdiGece]}
                    value={telG}
                    onChangeText={setTelG}
                    placeholder="Telefon (isteğe bağlı)"
                    placeholderTextColor={Palette[rk('kartMetinIkincil')]}
                    keyboardType="phone-pad"
                    maxLength={20}
                    editable={!kaydediliyor}
                  />
                  {/* Doğum tarihi — dokununca TR seçici açılır. */}
                  <Pressable
                    style={[styles.adGirdi, styles.adSecimSatir, gece && styles.adGirdiGece]}
                    onPress={() => setDogumAcik(true)}
                    disabled={kaydediliyor}>
                    <MaterialCommunityIcons name="calendar-outline" size={18} color={Palette[rk('altinParlak')]} />
                    <AppText variant="kucuk" color={rk('beyaz')} style={styles.adSecimMetin}>
                      {dogumG ? (tarihTR(isoTarih(dogumG)) ?? 'Doğum tarihi') : 'Doğum tarihi (isteğe bağlı)'}
                    </AppText>
                    <MaterialCommunityIcons name="chevron-right" size={18} color={Palette[rk('kartMetinIkincil')]} />
                  </Pressable>
                  {/* Cinsiyet — üç seçenek çipi. */}
                  <View style={styles.cinsSatir}>
                    {(Object.keys(CINSIYET_AD) as Cinsiyet[]).map((c) => {
                      const sec = cinsG === c;
                      return (
                        <Pressable
                          key={c}
                          onPress={() => setCinsG(sec ? null : c)}
                          disabled={kaydediliyor}
                          style={[styles.cinsCip, gece && styles.cinsCipGece, sec && (gece ? styles.cinsCipSeciliGece : styles.cinsCipSeciliYeni)]}>
                          <AppText variant="etiket" bold color={sec ? (gece ? 'lacivert' : 'beyaz') : rk('kartMetinIkincil')}>
                            {CINSIYET_AD[c]}
                          </AppText>
                        </Pressable>
                      );
                    })}
                  </View>
                </>
              ) : null}
            </ScrollView>
            <View style={styles.adBtnSatir}>
              <Pressable
                style={({ pressed }) => [
                  styles.adVazgec,
                  gece && styles.adVazgecGece,
                  pressed && styles.adCagriBasili,
                ]}
                onPress={() => setDuzenle(false)}
                disabled={kaydediliyor}>
                <AppText variant="govde" color={rk('kartMetinIkincil')} bold>
                  Vazgeç
                </AppText>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.adKaydet,
                  gece && styles.adKaydetGece,
                  yeni && styles.adKaydetYeni,
                  pressed && styles.adCagriBasili,
                ]}
                onPress={() => void adKaydet()}
                disabled={kaydediliyor}>
                {kaydediliyor ? (
                  <ActivityIndicator color={gece ? Palette.lacivert : Palette.beyaz} />
                ) : (
                  <AppText variant="govde" color={gece ? 'lacivert' : 'beyaz'} bold>
                    Kaydet
                  </AppText>
                )}
              </Pressable>
            </View>
          </View>
        </View>
        <DogumTarihiSecici
          acik={dogumAcik}
          deger={dogumG}
          onSec={(d) => {
            setDogumG(d);
            setDogumAcik(false);
          }}
          onKapat={() => setDogumAcik(false)}
        />
      </Modal>
      )}
    </View>
  );
}

/** Geri-bes emir uyarısı + sicil defteri (ödül/ceza kayıtları; tıkla → temsili metin). */
export function SicilBolum({
  sicil,
  zayifSayisi,
  onGeriBes,
}: {
  sicil: SicilVeri | null;
  zayifSayisi: number;
  onGeriBes: () => void;
}) {
  // YENİ AÇIK TEMA (15 Ara 2026): aynı bölüm krem ayrıntı sayfasında açılır (app/profil-detay) → koyu zemin
  // renkleri krem karşılığına çevrilir. Eski temada renkler aynen.
  const yeni = useNewUI();
  const rk = (c: PaletteColor): PaletteColor => (yeni ? (KREM_KARSILIK[c] ?? c) : c);
  // Bayraklı (başkan 10 Ağu): kırmızı emir kartı Evsaf'tan da kalkar — aynı işi
  // Karargah'taki altın "Bugünün Emri" yapıyor; burada sicil DEFTERİ kalır.
  const sadeEvsaf = useKisiselOzellik('talim-mevzuata') || yeni;
  const yeniAd = useKisiselOzellik('sade-adlar') || yeni;
  const router = useRouter();
  const [secili, setSecili] = useState<SicilKaydi | null>(null);
  if (sicil === null) {
    return (
      <AppText variant="kucuk" color={rk('kartMetinIkincil')}>
        Yükleniyor…
      </AppText>
    );
  }
  // sade-adlar bayrağında ceza yok (başkan, 11 Ara 2026): eski ceza kayıtları da gösterilmez.
  const kayitlar = yeniAd ? sicil.kayitlar.filter((k) => k.tip === 'odul') : sicil.kayitlar;
  const { durum } = sicil;
  // Emri yerine getirmek için KALAN SÜRE (gün) + süre dolunca gelecek ceza kademesi.
  const kalanGun = durum.sonTarih
    ? Math.max(
        0,
        Math.round(
          (Date.parse(`${durum.sonTarih}T00:00:00Z`) - Date.parse(`${bugunISO()}T00:00:00Z`)) /
            86400000,
        ),
      )
    : 0;
  const siradakiCeza = KADEME_AD[Math.min(durum.kademe + 1, KADEME_AD.length - 1)];
  // 10 Ağu SİCİL YENİLEME (sade mod): not + hedef + telafi + gruplanmış zaman çizelgesi.
  const oduller = kayitlar.filter((k) => k.tip === 'odul');
  const cezalar = kayitlar.filter((k) => k.tip === 'ceza');
  // Aynı derece+sebepli cezalar tek satırda toplanır ("Yazılı İkaz ×2") — kopyala-yapıştır hissi biter.
  const cezaGruplari = (() => {
    const m = new Map<string, { kayit: SicilKaydi; adet: number }>();
    for (const k of cezalar) {
      const anahtar = `${k.derece}|${k.sebep}`;
      const g = m.get(anahtar);
      if (!g) m.set(anahtar, { kayit: k, adet: 1 });
      else {
        g.adet += 1;
        if (k.tarih > g.kayit.tarih) g.kayit = k; // en yeni kayıt temsilci
      }
    }
    return [...m.values()];
  })();
  // TELAFİ (görünüm kuralı, kayda dokunmaz): cezalar geri-bes ihmalinden gelir; şu an
  // bekleyen zayıf yoksa görev kapatılmış demektir → cezalara "telafi edildi" damgası.
  const telafiEdildi = zayifSayisi === 0;

  function sicilSatiri(k: SicilKaydi, adet: number, damga: boolean) {
    const b = DERECE_BILGI[k.derece];
    const odulMu = k.tip === 'odul';
    return (
      <Pressable
        key={`${k.id}-${adet}`}
        onPress={() => setSecili(k)}
        accessibilityRole="button"
        accessibilityLabel={`${k.baslik} belgesini aç`}
        style={({ pressed }) => [styles.sicilSatir, pressed && styles.pressed]}>
        <View style={styles.sicilUst}>
          {sadeEvsaf ? (
            <View
              style={[
                styles.sicilNokta,
                yeni ? (odulMu ? styles.sicilNoktaOdul : styles.sicilNoktaCeza) : styles.sicilNoktaGece,
                odulMu && !yeni ? styles.sicilNoktaOdulGece : null,
              ]}>
              <MaterialCommunityIcons
                name={odulMu ? 'medal' : b.ikon}
                size={16}
                color={odulMu ? Palette[rk('altinParlak')] : yeni ? Palette.kirmizi : Palette.kirmiziParlak}
              />
            </View>
          ) : (
            <MaterialCommunityIcons name={b.ikon} size={20} color={Palette[b.renk]} />
          )}
          <AppText
            variant="kucuk"
            bold
            color={sadeEvsaf ? rk('beyaz') : 'anaMetin'}
            style={styles.sicilAd}
            numberOfLines={1}>
            {k.baslik}
            {adet > 1 ? ` ×${adet}` : ''}
          </AppText>
          {damga ? (
            <View style={styles.telafiDamga}>
              <AppText variant="etiket" bold color={rk('altinParlak')}>
                TELAFİ EDİLDİ
              </AppText>
            </View>
          ) : null}
          <AppText variant="etiket" color={rk('kartMetinIkincil')}>
            {tarihFmt(k.tarih)}
          </AppText>
        </View>
        <View style={styles.sicilAltSatir}>
          <AppText variant="etiket" color={rk('kartMetinIkincil')} numberOfLines={1} style={styles.sicilSebep}>
            {k.sebep}
          </AppText>
          <MaterialCommunityIcons name="chevron-right" size={18} color={Palette[rk('kartMetinIkincil')]} />
        </View>
      </Pressable>
    );
  }

  return (
    <>

      {/* SİCİL NOTU + YOL GÖSTERME (sade mod) — defter pasif kalmasın, koçluk yapsın. */}
      {sadeEvsaf ? (
        <>
          {oduller.length === 0 ? (
            <Pressable
              onPress={() => router.push('/tatbikat')}
              style={({ pressed }) => [styles.sicilHedef, !yeni && styles.sicilHedefGece, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Denemelere git">
              <MaterialCommunityIcons name="medal-outline" size={18} color={Palette[rk('altinParlak')]} />
              <AppText variant="etiket" color={rk('beyaz')} style={styles.sicilHedefMetin}>
                {yeni ? '' : '🎖 '}İlk <AppText variant="etiket" bold color={rk('altinParlak')}>Takdir Belgen</AppText> için:
                bir kanunun bütün testlerini tam puanla geç.
              </AppText>
              <MaterialCommunityIcons name="chevron-right" size={16} color={Palette[rk('kartMetinIkincil')]} />
            </Pressable>
          ) : (
            <AppText variant="etiket" color={rk('kartMetinIkincil')}>
              {yeni
                ? `Başarı Belgesi için ${TAKDIR_PER_BASARI - (oduller.length % TAKDIR_PER_BASARI)} takdir daha kazanmalısın.`
                : `${TAKDIR_PER_BASARI - (oduller.length % TAKDIR_PER_BASARI)} takdir daha → Başarı Belgesi.`}
            </AppText>
          )}
          {cezalar.length > 0 && !telafiEdildi ? (
            <AppText variant="etiket" color="amber">
              Zayıflarını kapatırsan cezaların "telafi edildi" sayılır ve daha ağır ceza gelmez.
            </AppText>
          ) : null}
        </>
      ) : null}

      {kayitlar.length === 0 ? (
        <AppText variant="kucuk" color={rk('kartMetinIkincil')}>
          {yeniAd ? 'Henüz ödülün yok. Bir kanunun testlerini tam puanla geçince takdir burada görünür.' : 'Sicilin tertemiz. Mevzileri öğrendikçe takdir, ihmal edince ceza burada işlenir.'}
        </AppText>
      ) : sadeEvsaf ? (
        <>
          {oduller.map((k) => sicilSatiri(k, 1, false))}
          {cezaGruplari.map((g) => sicilSatiri(g.kayit, g.adet, telafiEdildi))}
        </>
      ) : (
        kayitlar.map((k) => sicilSatiri(k, 1, false))
      )}

      {/* Görsel belge modalı — kayda basınca tam sertifika/ceza yazısı. */}
      <Modal supportedOrientations={['portrait', 'landscape']}
        visible={secili !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSecili(null)}>
        <Pressable style={styles.modalKatman} onPress={() => setSecili(null)}>
          <ScrollView
            style={styles.modalScroll}
            contentContainerStyle={styles.modalIcerik}
            showsVerticalScrollIndicator={false}>
            <Pressable onPress={() => {}}>
              {secili ? <SicilBelgesi kayit={secili} /> : null}
              <Pressable
                style={({ pressed }) => [styles.modalKapat, pressed && styles.pressed]}
                onPress={() => setSecili(null)}>
                <AppText variant="govde" bold color="beyaz">
                  Kapat
                </AppText>
              </Pressable>
            </Pressable>
          </ScrollView>
        </Pressable>
      </Modal>
    </>
  );
}

/** Geri besleme havuzu: top-5 zayıf kart + özet + "Zayıfları çalış" (geri-bes oturumu). */
export function ZayifBolum({
  zayif,
  onCalis,
  karttanCalis,
}: {
  zayif: ZayifVeri | null;
  onCalis: () => void;
  /** Bayraklı (10 Ağu, ChatGPT fikri): satıra dokun → YALNIZ o maddeyi çalış (tek kart oturumu). */
  karttanCalis?: (lawId: number, cardId: number) => void;
}) {
  const yeniAd = useKisiselOzellik('sade-adlar');
  const router = useRouter();
  const gece = useKisiselOzellik('talim-mevzuata');
  // Sade mod: kanun grupları katlanır; ilk grup açık başlar (10 Ağu).
  const [acikKanunlar, setAcikKanunlar] = useState<Set<number> | null>(null);
  if (zayif === null) {
    return (
      <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
        Yükleniyor…
      </AppText>
    );
  }
  if (zayif.ozet.toplamDeneme === 0) {
    return (
      <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
        Henüz yeterli veri yok — kart çalış ya da deneme çöz, zorlandığın kartlar burada toplanır.
      </AppText>
    );
  }
  if (zayif.liste.length === 0) {
    // Çalışılabilir zayıf yok — ama çalışılamayan (kilitli/inmemiş) zayıflar varsa DOĞRU yönlendir.
    // Kilitli kanunun mevzisi indirilemez → "indir" değil "üyeliğinle açılır" demeliyiz.
    if (zayif.kilitli > 0 || zayif.inebilir > 0) {
      return (
        <>
          {zayif.kilitli > 0 ? (
            <AppText variant="kucuk" color={gece ? 'altinParlak' : 'amber'}>
              {yeniAd
                ? `${zayif.kilitli} zorlandığın kart, üyelik gerektiren kanunlarda. Üyeliğini aldığında bu kartlar açılır ve burada çalışabilirsin.`
                : `${zayif.kilitli} zayıf mevzin, üyelik gerektiren kanunlarda. Üyeliğini aldığında bu mevziler açılır ve burada çalışabilirsin.`}
            </AppText>
          ) : null}
          {zayif.inebilir > 0 ? (
            <AppText variant="kucuk" color={gece ? 'altinParlak' : 'amber'}>
              {yeniAd
                ? `${zayif.inebilir} zorlandığın kart, henüz indirilmemiş kanunlarda. O kanunları Konu & Test bölümünden indirince burada çalışabilirsin.`
                : `${zayif.inebilir} zayıf mevzin, henüz indirilmemiş kanunlarda. O kanunları Konu & Test bölümünden indirince burada çalışabilirsin.`}
            </AppText>
          ) : null}
        </>
      );
    }
    // (10 Ağu) Boş durum kutlama + yönlendirme: kuru "yok" yerine sıradaki adım.
    if (karttanCalis) {
      return (
        <Pressable
          onPress={() => router.push('/tatbikat')}
          style={({ pressed }) => [styles.sicilHedef, gece && styles.istatistikKartGece, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={yeniAd ? 'Denemelere git' : 'Tatbikata git'}>
          <AppText variant="kucuk" color={gece ? 'beyaz' : 'anaMetin'} style={styles.sicilHedefMetin}>
            {yeniAd ? 'Zorlandığın kart kalmadı 🎖️ — Denemelerde kendini dene.' : 'Tüm mevziler sağlam 🎖️ — Tatbikatta kendini dene.'}
          </AppText>
          <MaterialCommunityIcons name="chevron-right" size={16} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
        </Pressable>
      );
    }
    return (
      <AppText variant="kucuk" color="yesil" bold>
        {yeniAd ? 'Zorlandığın kart yok 🎖️' : 'Zayıf mevzin yok 🎖️'}
      </AppText>
    );
  }

  const ilk5 = zayif.liste.slice(0, 5);
  const kalan = zayif.liste.length - ilk5.length;
  // SADE mod (bayraklı; başkan 10 Ağu "amatör görünüyor"): kırmızı hap duvarı yok
  // (sessiz ×N), tek tip kaynak rozeti tekrarı yok (yalnız KARIŞIKSA gösterilir).
  const sade = !!karttanCalis;
  const karisik =
    ilk5.some((z) => z.kaynaklar.talim) && ilk5.some((z) => z.kaynaklar.tatbikat);

  if (sade) {
    // 10 Ağu Zayıf Mevziler yenilemesi: gelişim cümlesi + kanun bazlı katlanır gruplar +
    // her maddede kurtulma (X/2 ✓) ve bekleme süresi. Veriler zayifKartlar'dan — uydurma yok.
    const bugunMs = Date.parse(`${bugunISO()}T00:00:00Z`);
    const gunFarki = (t: string) =>
      Math.max(0, Math.round((bugunMs - Date.parse(`${t}T00:00:00Z`)) / 86400000));
    // Kanun grupları (liste zaten yanlış sayısına göre sıralı → grup içi sıra korunur).
    const gruplar = (() => {
      const m = new Map<number, { ad: string; liste: ZayifKart[] }>();
      for (const z of zayif.liste) {
        const g = m.get(z.card.law_id);
        if (g) g.liste.push(z);
        else m.set(z.card.law_id, { ad: z.card.law_ad, liste: [z] });
      }
      return [...m.entries()].sort((a, b) => b[1].liste.length - a[1].liste.length);
    })();
    const acik = acikKanunlar ?? new Set(gruplar.length > 0 ? [gruplar[0][0]] : []);
    const kapat = zayif.simdiki < zayif.haftaOnce;
    return (
      <>
        {kapat ? (
          <AppText variant="etiket" color={gece ? 'altinParlak' : 'altinMetin'} bold>
            Geçen hafta {zayif.haftaOnce} zayıftın, bugün {zayif.simdiki} —{' '}
            {zayif.haftaOnce - zayif.simdiki} {yeniAd ? 'kartı listeden çıkardın' : 'mevzi kapattın'} 🎖️
          </AppText>
        ) : zayif.ozet.enZayifKanun ? (
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            En zayıf: {zayif.ozet.enZayifKanun}
          </AppText>
        ) : null}
        {gruplar.map(([lawId, g]) => (
          <View key={lawId} style={styles.zayifGrup}>
            <Pressable
              onPress={() => {
                const yeni = new Set(acik);
                if (yeni.has(lawId)) yeni.delete(lawId);
                else yeni.add(lawId);
                setAcikKanunlar(yeni);
              }}
              style={styles.zayifGrupBaslik}
              accessibilityRole="button"
              accessibilityLabel={`${g.ad} zayıflarını aç/kapat`}>
              <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'lacivert'} style={styles.zayifAd} numberOfLines={1}>
                {g.ad}
              </AppText>
              <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
                {g.liste.length} madde
              </AppText>
              <MaterialCommunityIcons
                name={acik.has(lawId) ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={gece ? Palette.kartMetinIkincil : Palette.solukMetin}
              />
            </Pressable>
            {acik.has(lawId)
              ? g.liste.map((z) => (
                  <Pressable
                    key={z.card.id}
                    onPress={() => karttanCalis?.(z.card.law_id, z.card.id)}
                    style={({ pressed }) => [styles.zayifMadde, pressed && styles.pressed]}
                    accessibilityRole="button"
                    accessibilityLabel="Bu maddeyi çalış">
                    <View style={styles.zayifMaddeUst}>
                      <AppText
                        variant="kucuk"
                        bold
                        color={gece ? 'beyaz' : 'anaMetin'}
                        style={styles.zayifAd}
                        numberOfLines={1}>
                        {maddeEtiket(z.card.madde_no, z.card.baslik)}
                      </AppText>
                      {/* Kurtulma: son 2 deneme iyi olunca havuzdan çıkar — kural aynı, artık GÖRÜNÜR. */}
                      <View style={[styles.kurtulma, z.ardisikIyi > 0 && styles.kurtulmaYakin]}>
                        <AppText
                          variant="etiket"
                          bold
                          color={z.ardisikIyi > 0 ? 'altinMetin' : 'solukMetin'}>
                          {z.ardisikIyi}/2 ✓
                        </AppText>
                      </View>
                    </View>
                    <View style={styles.zayifMaddeAlt}>
                      <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} numberOfLines={1} style={styles.zayifAd}>
                        ×{z.yanlisSayisi}
                        {' · '}
                        {gunFarki(z.sonTarih) === 0
                          ? 'bugün denendi'
                          : gunFarki(z.sonTarih) === 1
                            ? 'dün denendi'
                            : `${gunFarki(z.sonTarih)} gündür bekliyor`}
                        {z.ardisikIyi === 1 ? ' · bir doğru daha yaparsan listeden çıkar' : ''}
                      </AppText>
                      <MaterialCommunityIcons name="chevron-right" size={16} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
                    </View>
                  </Pressable>
                ))
              : null}
          </View>
        ))}
        <Pressable
          style={({ pressed }) => [styles.zayifCalisBtn, pressed && styles.pressed]}
          onPress={onCalis}>
          <MaterialCommunityIcons name="target" size={18} color={Palette.beyaz} />
          <AppText variant="kucuk" color="beyaz" bold>
            Zayıfları güçlendir
          </AppText>
        </Pressable>
      </>
    );
  }

  return (
    <>
      {zayif.ozet.enZayifKanun ? (
        <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
          En zayıf: {zayif.ozet.enZayifKanun}
        </AppText>
      ) : null}
      {/* Eski (bayraksız) görünüm — satırlar tıklanmaz, karttanCalis bu dalda hiç gelmez. */}
      {ilk5.map((z) => (
        <View key={z.card.id} style={styles.zayifSatir}>
          <AppText variant="kucuk" bold style={styles.zayifAd} numberOfLines={1}>
            {maddeEtiket(z.card.madde_no, z.card.baslik)}
          </AppText>
          {/* Nereden zayıf düştü — Talim (çalışma/kanun sınavı) ve/veya Tatbikat (genel deneme).
              Sade modda yalnız kaynaklar KARIŞIKSA gösterilir (beş kez "Talim" tekrarı ucuz). */}
          {(!sade || karisik) && z.kaynaklar.tatbikat ? (
            <View style={[styles.kaynakRozet, styles.kaynakTatbikat]}>
              <AppText variant="etiket" color={gece ? 'altinParlak' : 'amber'} bold>
                {yeniAd ? 'Deneme' : 'Tatbikat'}
              </AppText>
            </View>
          ) : null}
          {(!sade || karisik) && z.kaynaklar.talim ? (
            <View style={[styles.kaynakRozet, styles.kaynakTalim]}>
              <AppText variant="etiket" color={gece ? 'altinParlak' : 'lacivert'} bold>
                {yeniAd ? 'Konu Testi' : 'Talim'}
              </AppText>
            </View>
          ) : null}
          {sade ? (
            <AppText variant="etiket" bold color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
              ×{z.yanlisSayisi}
            </AppText>
          ) : (
            <View style={styles.zayifRozet}>
              <AppText variant="etiket" color="beyaz" bold>
                {z.yanlisSayisi} yanlış
              </AppText>
            </View>
          )}
        </View>
      ))}
      {kalan > 0 ? (
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
          +{kalan} daha
        </AppText>
      ) : null}
      <Pressable
        style={({ pressed }) => [styles.zayifCalisBtn, pressed && styles.pressed]}
        onPress={onCalis}>
        <MaterialCommunityIcons name="target" size={18} color={Palette.beyaz} />
        <AppText variant="kucuk" color="beyaz" bold>
          Zorlandıklarını çalış
        </AppText>
      </Pressable>
    </>
  );
}

/** Bölüm başlığı + ⓘ; dokununca altında sade bilgilendirici metin açılır. */
function BolumBaslik({ baslik, bilgi }: { baslik: string; bilgi: string }) {
  const [acik, setAcik] = useState(false);
  const gece = useKisiselOzellik('talim-mevzuata');
  return (
    <>
      <Pressable
        style={styles.bolumBaslik}
        onPress={() => setAcik((v) => !v)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`${baslik} — bilgi`}>
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>
          {baslik}
        </AppText>
        <MaterialCommunityIcons
          name={acik ? 'information' : 'information-outline'}
          size={15}
          color={gece ? Palette.altinParlak : Palette.lacivert}
        />
      </Pressable>
      {acik ? (
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.bolumBilgi}>
          {bilgi}
        </AppText>
      ) : null}
    </>
  );
}

function Stat({
  deger,
  etiket,
  onPress,
  aktif,
}: {
  deger: string;
  etiket: string;
  onPress?: () => void;
  aktif?: boolean;
}) {
  const gece = useKisiselOzellik('talim-mevzuata');
  const ic = (
    <>
      <AppText variant="baslik" bold>
        {deger}
      </AppText>
      <View style={styles.statEtiket}>
        <AppText variant="etiket" color={onPress ? 'lacivert' : 'solukMetin'} bold={!!onPress}>
          {etiket}
        </AppText>
        {onPress ? (
          <MaterialCommunityIcons
            name={aktif ? 'chevron-up' : 'chevron-down'}
            size={14}
            color={gece ? Palette.altinParlak : Palette.lacivert}
          />
        ) : null}
      </View>
    </>
  );
  return onPress ? (
    <Pressable style={styles.stat} onPress={onPress} accessibilityRole="button">
      {ic}
    </Pressable>
  ) : (
    <View style={styles.stat}>{ic}</View>
  );
}

const styles = StyleSheet.create({
  geceYatayAyrac: {
    backgroundColor: 'rgba(255,246,220,0.15)',
  },
  kunyeAvatarGorsel: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: '#F3C24A',
  },
  kunyeDikey: {
    width: 1,
    alignSelf: 'stretch',
    marginVertical: 4,
    backgroundColor: 'rgba(240,183,51,0.35)',
  },
  kunyeIstEtiket: {
    opacity: 0.9,
  },
  muhurKapsul: {
    borderWidth: 1,
    borderColor: 'rgba(240,183,51,0.8)',
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
  },
  istatistikKartGece: {
    backgroundColor: 'rgba(3,47,69,0.88)',
    borderColor: 'rgba(126,205,218,0.5)',
    borderWidth: 1,
  },
  // FREE hesap için TAM ERİŞİM çağrısı — KOYU premium kart + altın degrade amblem/parıltı/kenar.
  premiumCagri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: 'rgba(7,26,41,0.94)',
    borderWidth: 1,
    borderColor: 'rgba(201,162,39,0.55)',
    borderRadius: Radius.l,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    marginBottom: Spacing.three,
    overflow: 'hidden',
    shadowColor: Palette.altin,
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  premiumCagriBasili: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  premiumEmblemSar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  premiumGlow: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(243,194,74,0.22)',
  },
  premiumEmblem: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumEyebrow: { letterSpacing: 1.6, marginBottom: 1, opacity: 0.95 },
  parilti: { position: 'absolute', top: -24, bottom: -24, width: 92 },
  premiumCagriMetin: { flex: 1 },
  premiumCagriAlt: { marginTop: 2 },
  premiumOk: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(201,162,39,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(201,162,39,0.4)',
  },
  kategoriIkonGece: {
    backgroundColor: 'rgba(3,40,56,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(126,205,218,0.3)',
  },
  geceSolukYazi: {
    opacity: 0.88,
  },
  pressed: {
    opacity: 0.85,
  },
  istatistikKart: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  kisiUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  kisiAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.altinSolukYuzey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kisiAdBlok: {
    flex: 1,
    gap: Spacing.half,
  },
  bilgiGosterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-end',
  },
  kisiAyrac: {
    height: 1,
    backgroundColor: Palette.ayirici,
  },
  adCagri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.altinSolukYuzey,
    borderWidth: 1,
    borderColor: Palette.altinKoyu,
    borderRadius: Radius.m,
    padding: Spacing.two,
  },
  adCagriBasili: { opacity: 0.85 },
  adCagriMetin: { flex: 1, lineHeight: 18 },
  adPerde: {
    flex: 1,
    backgroundColor: 'rgba(11,31,58,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.three,
  },
  adKutu: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Palette.kartKremi,
    borderRadius: Radius.l,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.two,
  },
  // GECE (talim-mevzuata bayrağı): Evsaf koyu olunca krem modal göze batıyordu (başkan,
  // 18 Ağu "renk uyumsuzluğu") → koyu lacivert + turkuaz kenar, oyun/gece kartlarıyla aynı dil.
  adKutuGece: {
    backgroundColor: 'rgba(6,26,43,0.98)',
    borderWidth: 1,
    borderColor: 'rgba(126,205,218,0.5)',
  },
  adOrtali: { textAlign: 'center' },
  adForm: { width: '100%', maxHeight: 340 },
  adFormIcerik: { gap: Spacing.two, paddingVertical: Spacing.one },
  adGirdi: {
    width: '100%',
    backgroundColor: Palette.kremZemin,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    color: Palette.anaMetin,
    fontSize: 16,
  },
  adGirdiGece: {
    backgroundColor: 'rgba(3,20,34,0.9)',
    borderColor: 'rgba(126,205,218,0.35)',
    color: Palette.beyaz,
  },
  adSecimSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  adSecimMetin: { flex: 1 },
  cinsSatir: {
    flexDirection: 'row',
    gap: Spacing.two,
    width: '100%',
  },
  cinsCip: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Radius.m,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
    backgroundColor: Palette.kremZemin,
  },
  cinsCipGece: {
    borderColor: 'rgba(126,205,218,0.35)',
    backgroundColor: 'rgba(3,20,34,0.9)',
  },
  cinsCipSecili: {
    borderColor: Palette.lacivert,
    backgroundColor: Palette.lacivert,
  },
  cinsCipSeciliGece: {
    borderColor: Palette.altinParlak,
    backgroundColor: Palette.altinParlak,
  },
  adBtnSatir: {
    flexDirection: 'row',
    gap: Spacing.two,
    width: '100%',
    marginTop: Spacing.one,
  },
  adVazgec: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Radius.m,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  adVazgecGece: { borderColor: 'rgba(126,205,218,0.4)' },
  adKaydet: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Radius.m,
    backgroundColor: Palette.lacivert,
  },
  adKaydetYeni: { backgroundColor: R.yesilKoyu },
  cinsCipSeciliYeni: { borderColor: R.yesilKoyu, backgroundColor: R.yesilKoyu },
  adKaydetGece: { backgroundColor: Palette.altinParlak },
  kisiSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kisiEtiket: {
    width: 96,
  },
  kisiDeger: {
    flex: 1,
    textAlign: 'right',
  },
  statSatir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bolumBaslik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  bolumBilgi: {
    lineHeight: 17,
    backgroundColor: Palette.kremZemin,
    borderRadius: Radius.s,
    padding: Spacing.two,
  },
  zayifSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  // ASKERİ KÜNYE BANDI — lacivert kimlik kartı (Karargah geri sayımıyla aynı aile).
  kunye: {
    backgroundColor: 'rgba(3,40,56,0.5)',
    borderColor: 'rgba(240,183,51,0.7)',
    borderWidth: 1,
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  kunyeUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kunyeAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: Palette.altin,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kunyeAdBlok: {
    flex: 1,
    gap: 2,
  },
  kunyeGorevSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kunyeGorev: {
    flexShrink: 1,
    flex: 1,
  },
  kunyeMuhur: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flexShrink: 0,
    borderWidth: 1,
    borderColor: Palette.altinKoyu,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.one,
    paddingVertical: 1,
  },
  kunyeAyrac: {
    height: 1,
    backgroundColor: Palette.altinKoyu,
    opacity: 0.5,
  },
  kunyeIstSatir: {
    flexDirection: 'row',
  },
  kunyeIst: {
    flex: 1,
    alignItems: 'center',
    gap: 1,
  },
  gomuluBlok: {
    gap: Spacing.two,
  },
  gomuluBaslik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  gomuluBaslikAd: {
    flex: 1,
  },
  kategoriBaslik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kategoriIkon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.altinSolukYuzey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kategoriAd: {
    flex: 1,
    gap: 1,
  },
  zayifSekmelerSag: {
    alignItems: 'flex-end',
  },
  // 10 Ağu zayıf yenileme: kanun grupları + kurtulma rozeti + iki satırlı madde.
  zayifGrup: {
    borderColor: Palette.ayirici,
    borderWidth: 1,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    gap: Spacing.one,
  },
  zayifGrupBaslik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  zayifMadde: {
    gap: 2,
    paddingVertical: Spacing.one,
    borderTopColor: Palette.ayirici,
    borderTopWidth: 1,
  },
  zayifMaddeUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  zayifMaddeAlt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  kurtulma: {
    borderWidth: 1,
    borderColor: Palette.kenarlik,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.one,
    paddingVertical: 1,
  },
  kurtulmaYakin: {
    borderColor: Palette.altinKoyu,
    backgroundColor: Palette.altinSolukYuzey,
  },
  // 10 Ağu sicil yenileme: zaman çizelgesi noktaları + telafi damgası + hedef satırı.
  sicilNokta: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sicilNoktaOdul: {
    backgroundColor: Palette.altinSolukYuzey,
    borderWidth: 1,
    borderColor: Palette.altin,
  },
  sicilNoktaCeza: {
    backgroundColor: Palette.kremZemin,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  telafiDamga: {
    borderWidth: 1,
    borderColor: Palette.altinKoyu,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.one,
    paddingVertical: 1,
  },
  sicilHedef: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    backgroundColor: Palette.altinSolukYuzey,
    borderColor: Palette.altin,
    borderWidth: 1,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
  },
  sicilHedefMetin: {
    flex: 1,
    flexShrink: 1,
  },
  // Gece dili: takdir hedef kapsülü koyu zemin + altın çerçeve (krem üstüne beyaz yazı okunmuyordu).
  sicilHedefGece: {
    backgroundColor: 'rgba(3,40,56,0.55)',
    borderColor: 'rgba(240,183,51,0.8)',
  },
  sicilNoktaGece: {
    backgroundColor: 'rgba(3,40,56,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(126,205,218,0.35)',
  },
  sicilNoktaOdulGece: {
    borderColor: 'rgba(240,183,51,0.8)',
  },
  // 10 Ağu redesign: altın CTA (Zayıf Konuları Çalış) + küçük yasal link.
  zayifCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    backgroundColor: Palette.altin,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
  },
  yasalLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.two,
  },
  zayifBaslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  zayifSekmeler: {
    flexDirection: 'row',
    backgroundColor: Palette.kremZemin,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: 2,
    gap: 2,
  },
  zayifSekme: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 4,
    borderRadius: Radius.s,
  },
  zayifSekmeAktif: {
    backgroundColor: Palette.lacivert,
  },
  zayifAd: {
    flex: 1,
  },
  zayifMaddeListe: {
    paddingLeft: Spacing.four,
    paddingTop: Spacing.one,
    gap: Spacing.one,
  },
  zayifRozet: {
    backgroundColor: Palette.kirmizi,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Radius.s,
  },
  kaynakRozet: {
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.half,
    borderRadius: Radius.s,
    borderWidth: 1,
  },
  kaynakTatbikat: {
    backgroundColor: Palette.altinSolukYuzey,
    borderColor: Palette.altin,
  },
  kaynakTalim: {
    backgroundColor: Palette.kremZemin,
    borderColor: Palette.kenarlik,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statEtiket: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  emirKart: {
    backgroundColor: Palette.kirmizi,
    borderRadius: Radius.s,
    padding: Spacing.two,
    gap: Spacing.one,
  },
  emirUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  emirSure: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    alignSelf: 'flex-start',
  },
  emirButon: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.beyaz,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Radius.s,
    marginTop: Spacing.half,
  },
  sicilSatir: {
    borderTopWidth: 1,
    borderTopColor: Palette.kenarlik,
    paddingTop: Spacing.two,
    gap: Spacing.half,
  },
  sicilUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  sicilAd: {
    flex: 1,
  },
  sicilAltSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  sicilSebep: {
    flex: 1,
  },
  modalKatman: {
    flex: 1,
    backgroundColor: 'rgba(11,31,58,0.55)',
    justifyContent: 'center',
  },
  modalScroll: {
    flexGrow: 0,
    maxHeight: '90%',
  },
  modalIcerik: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  modalKapat: {
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    marginTop: Spacing.three,
  },
  zayifCalisBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.s,
    paddingVertical: Spacing.two,
    marginTop: Spacing.one,
  },
  planKart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
  },
  planAd: {
    flex: 1,
  },
  demoSatir: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: Palette.kenarlik,
    paddingTop: Spacing.two,
  },
  demoBtn: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Palette.kremZemin,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.s,
    paddingVertical: Spacing.two,
  },
  resmiNot: {
    textAlign: 'center',
    marginTop: Spacing.two,
    lineHeight: 16,
  },
});
