/**
 * İlk açılış uygulama turu — TÜM kullanıcılara (yeni + mevcut) en az bir kez gösterilir,
 * tamamlanınca `tanitimTamamla()` ile kalıcı işaretlenir (kök gate `_layout`'ta çağrılır).
 * SPOTLIGHT tasarımı: koyu lacivert sahne + merkezde parlayan altın ışık halkası içinde
 * o bölümün simgesi vurgulanır (karart-ve-parlat). Kapak (değer önermesi) + 4 tur slaytı.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { MaxContentWidth, Palette, Radius, Spacing } from '@/constants/theme';
import { RESMI_BAGLANTI_YOK } from '@/constants/yasal-metin';
import { YeniTur, type TurAdim } from '@/components/yeni-ui/tur';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useNewUI } from '@/lib/yeni-ui';

type Ikon = keyof typeof MaterialCommunityIcons.glyphMap;

const DEGERLER: { ikon: Ikon; baslik: string; metin: string }[] = [
  { ikon: 'image-multiple', baslik: 'Her madde bir görsel', metin: 'Kanun maddesini ezberlemek yerine akılda kalan tek bir sahneyle hatırlarsın.' },
  { ikon: 'clipboard-check', baslik: 'Denemelerle yoklama', metin: 'Bir kanunu eksiksiz çözünce Takdir Belgesi senin olur.' },
  { ikon: 'medal', baslik: 'Sicil ve ödül', metin: 'İlerlemeni görür, takdir toplar, eksik kaldığın konuları kapatırsın.' },
];

// Uygulama turu slaytları (kapaktan sonra) — her bölümü + kartların nasıl çalıştığını tanıtır.
// `ekran` = spotlight'ın vurguladığı bölümün adı (üst rozet).
const TUR_YENI: { ikon: Ikon; ekran: string; baslik: string; metin: string }[] = [
  {
    ikon: 'home-variant-outline',
    ekran: 'ANA SAYFA',
    baslik: 'Ana Sayfa — her şeyin başladığı yer',
    metin: 'Günlük görevin, tekrar zamanın ve eksik konuların hep burada. Güne buradan başlarsın.',
  },
  {
    ikon: 'card-text-outline',
    ekran: 'KARTLAR',
    baslik: 'Kartlar — her madde bir sahne',
    metin: 'Kartı aç; görseli incele, sesli anlatımı dinle, istersen madde metnini oku. Kaydırıp sıradakine geç, "Öğrendim" ya da "Tekrar göster" de.',
  },
  {
    ikon: 'clipboard-check-outline',
    ekran: 'KONU TESTLERİ',
    baslik: 'Konu Testleri — kendini dene',
    metin: 'Denemelerle ne kadar hazır olduğunu gör. Bir kanunun bütün testlerini eksiksiz çözersen Takdir Belgesi kazanırsın.',
  },
  {
    ikon: 'target',
    ekran: 'ZORLANDIĞIN KARTLAR',
    baslik: 'Zorlandığın kartlar — açığını kapat',
    metin: 'Yanlış yaptığın maddeler burada toplanır. Üzerine çalış, sonra o maddenin sorusunu doğru çöz; kart listeden çıkar.',
  },
];
// sade-adlar bayrağı kapalıyken (herkes) eski askerî adlar.
const TUR_ESKI: { ikon: Ikon; ekran: string; baslik: string; metin: string }[] = [
  {
    ikon: 'home-variant-outline',
    ekran: 'KARARGÂH',
    baslik: 'Karargâh — her şeyin başladığı yer',
    metin: 'Günlük görevin, tekrar zamanın ve eksik konuların hep burada. Güne buradan başlarsın.',
  },
  {
    ikon: 'card-text-outline',
    ekran: 'KARTLAR',
    baslik: 'Kartlar — her madde bir sahne',
    metin: 'Kartı aç; görseli incele, sesli anlatımı dinle, istersen madde metnini oku. Kaydırıp sıradakine geç, "Öğrendim" ya da "Tekrar göster" de.',
  },
  {
    ikon: 'clipboard-check-outline',
    ekran: 'TALİM',
    baslik: 'Talim — kendini dene',
    metin: 'Denemelerle ne kadar hazır olduğunu gör. Bir kanunun bütün testlerini eksiksiz çözersen Takdir Belgesi kazanırsın.',
  },
  {
    ikon: 'target',
    ekran: 'ZAYIF MEVZİ',
    baslik: 'Zayıf mevzi — açığını kapat',
    metin: 'Yanlış yaptığın maddeler burada toplanır. Üzerine çalış, sonra o maddenin sorusunu doğru çöz; mevzi kapanır.',
  },
];

// Yeni tema turu: yalnız gerçekten var olan özellikler; menü adları sekme çubuğundakiyle aynı.
const YENI_TUR: TurAdim[] = [
  {
    baslik: 'Kanunları gözünde canlandır',
    metin: 'Her maddeyi akılda kalan bir sahneyle, denemelerle ve ödül-sicil düzeniyle çalışırsın.',
    not: RESMI_BAGLANTI_YOK,
    gorsel: require('../../../assets/ui/tur/kart.webp'),
    gorselAd: 'Kart ekranı örneği',
  },
  {
    baslik: 'Ana Sayfa: her şeyin başladığı yer',
    metin: 'Günlük görevin, tekrar zamanın ve eksik konuların hep burada. Güne buradan başlarsın.',
    gorsel: require('../../../assets/ui/tur/ana.webp'),
    gorselAd: 'Ana Sayfa ekranı',
  },
  {
    baslik: 'Kartlar: her madde bir sahne',
    metin: 'Konu & Test sekmesinden kanunu seç, kartı aç. Görseli incele, sesli anlatımı dinle, istersen madde metnini oku. Kaydırıp sıradakine geç, "Öğrendim" ya da "Tekrar göster" de.',
    gorsel: require('../../../assets/ui/tur/kanunlar.webp'),
    gorselAd: 'Konu & Test ekranı',
  },
  {
    baslik: 'Konu & Test: kendini dene',
    metin: 'Denemelerle ne kadar hazır olduğunu gör. Bir kanunun bütün testlerini eksiksiz çözersen Takdir Belgesi kazanırsın.',
    gorsel: require('../../../assets/ui/tur/test.webp'),
    gorselAd: 'Test ekranı',
  },
  {
    baslik: 'Zorlandığın kartlar: açığını kapat',
    metin: 'Yanlış yaptığın maddeler burada toplanır. Üzerine çalış, sonra o maddenin sorusunu doğru çöz; kart listeden çıkar.',
    gorsel: require('../../../assets/ui/tur/zayif.webp'),
    gorselAd: 'Zorlandığın kartlar ekranı',
  },
];

/** Merkezde parlayan ışık halkası içinde bir simge (karart-ve-parlat spotlight çekirdeği). */
function Spot({ ikon, gece }: { ikon: Ikon; gece?: boolean }) {
  return (
    <View style={styles.spotSahne}>
      <View style={styles.glowDis} />
      <View style={styles.glowOrta} />
      <View style={[styles.spotDaire, gece && styles.spotDaireGece]}>
        <MaterialCommunityIcons name={ikon} size={60} color={gece ? Palette.altinParlak : Palette.altin} />
      </View>
    </View>
  );
}

export function UygulamaTuru({ onTamam }: { onTamam: () => void }) {
  // Gece dili (bayraklı): sahne lacivertten petrol geceye döner, vurgular parlak altın.
  const gece = useKisiselOzellik('talim-mevzuata');
  const yeniAd = useKisiselOzellik('sade-adlar');
  const TUR = yeniAd ? TUR_YENI : TUR_ESKI;
  const insets = useSafeAreaInsets();
  const yeniUI = useNewUI();
  const [adim, setAdim] = useState(0);
  const toplam = 1 + TUR.length; // 0 = kapak, 1..TUR.length = tur slaytları
  const sonMu = adim >= TUR.length;

  if (yeniUI) return <YeniTur adimlar={YENI_TUR} onTamam={onTamam} />;

  return (
    <SafeAreaView style={[styles.safe, gece && styles.safeGece]} edges={['top', 'left', 'right', 'bottom']}>
      {/* Sahne zemini: koyu dikey gradient (üstte biraz açık → derinlik). */}
      <LinearGradient
        colors={gece ? ['#0A4258', '#04283A'] : [Palette.lacivert2, Palette.lacivert]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Sağ üst: Geç (turu atla). Durum çubuğu/pil ikonuna binmesin diye güvenli alanın altı. */}
      <Pressable
        style={[styles.gecLink, { top: insets.top + Spacing.two }]}
        onPress={onTamam}
        hitSlop={10}
        accessibilityRole="button">
        <AppText variant="kucuk" color="beyaz" bold style={styles.gecMetin}>
          Geç
        </AppText>
      </Pressable>

      {adim === 0 ? (
        <ScrollView contentContainerStyle={styles.icerik}>
          <View style={styles.markaArma}>
            <Image
              source={require('../../../assets/images/mock-arma.webp')}
              style={styles.armaGorsel}
            />
            <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'altinMetin'} style={styles.markaAd}>
              MEVZU · JSPS
            </AppText>
          </View>
          <AppText variant="baslik" bold color="beyaz" style={styles.ortali}>
            Kanunları gözünde canlandır, kalıcı öğren
          </AppText>
          <AppText variant="kucuk" color="beyaz" style={[styles.ortali, styles.altyazi, styles.solukBeyaz]}>
            Maddeleri kuru kuruya ezberlemeye çalışma. Her birini akılda kalan bir sahneyle,
            denemelerle ve ödül-sicil düzeniyle çalış.
          </AppText>
          <AppText variant="etiket" color="beyaz" style={[styles.ortali, styles.disclaimer, styles.solukBeyaz]}>
            {RESMI_BAGLANTI_YOK}
          </AppText>
          <View style={styles.degerler}>
            {DEGERLER.map((d) => (
              <View key={d.baslik} style={styles.degerSatir}>
                <View style={styles.degerIkon}>
                  <MaterialCommunityIcons
                    name={d.ikon}
                    size={22}
                    color={gece ? Palette.altinParlak : Palette.altin}
                  />
                </View>
                <View style={styles.degerMetin}>
                  <AppText variant="govde" bold color="beyaz">
                    {d.baslik}
                  </AppText>
                  <AppText variant="kucuk" color="beyaz" style={styles.solukBeyaz}>
                    {d.metin}
                  </AppText>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={[styles.icerik, styles.turIcerik]}>
          <Spot ikon={TUR[adim - 1].ikon} gece={gece} />
          <View style={styles.ekranRozet}>
            <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'altinMetin'} style={styles.ekranRozetMetin}>
              {adim}/{TUR.length} · {TUR[adim - 1].ekran}
            </AppText>
          </View>
          <AppText variant="baslik" bold color="beyaz" style={styles.ortali}>
            {TUR[adim - 1].baslik}
          </AppText>
          <AppText variant="govde" color="beyaz" style={[styles.ortali, styles.turMetin, styles.solukBeyaz]}>
            {TUR[adim - 1].metin}
          </AppText>
        </ScrollView>
      )}

      <View style={styles.altBlok}>
        <View style={styles.noktalar}>
          {Array.from({ length: toplam }).map((_, i) => (
            <View key={i} style={[styles.nokta, i === adim && styles.noktaAktif]} />
          ))}
        </View>
        <Pressable
          style={({ pressed }) => [styles.ileriBtn, pressed && styles.pressed]}
          onPress={sonMu ? onTamam : () => setAdim((a) => a + 1)}
          accessibilityRole="button">
          <AppText variant="govde" bold color="lacivert">
            {sonMu ? 'Başla' : 'İleri'}
          </AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.lacivert,
  },
  icerik: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.two,
    gap: Spacing.two,
  },
  markaArma: {
    alignItems: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
  armaGorsel: {
    width: 88,
    height: 88,
  },
  markaAd: {
    letterSpacing: 1,
  },
  ortali: {
    textAlign: 'center',
  },
  solukBeyaz: {
    opacity: 0.78,
  },
  altyazi: {
    lineHeight: 20,
    marginTop: Spacing.one,
  },
  disclaimer: {
    lineHeight: 15,
    marginTop: Spacing.two,
  },
  degerler: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  degerSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(201,162,39,0.35)',
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
  },
  degerIkon: {
    width: 44,
    height: 44,
    borderRadius: Radius.m,
    backgroundColor: 'rgba(201,162,39,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  degerMetin: {
    flex: 1,
    gap: Spacing.half,
  },
  altBlok: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.four,
  },
  gecLink: {
    position: 'absolute',
    right: Spacing.four,
    zIndex: 2,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
  },
  gecMetin: {
    opacity: 0.85,
  },
  turIcerik: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  // --- Spotlight çekirdeği: iç içe parlayan altın halkalar (karart-ve-parlat) ---
  spotSahne: {
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  glowDis: {
    position: 'absolute',
    width: 232,
    height: 232,
    borderRadius: 116,
    backgroundColor: 'rgba(201,162,39,0.06)',
  },
  glowOrta: {
    position: 'absolute',
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: 'rgba(201,162,39,0.12)',
  },
  spotDaire: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: 'rgba(201,162,39,0.20)',
    borderWidth: 1,
    borderColor: Palette.altin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ekranRozet: {
    alignSelf: 'center',
    backgroundColor: 'rgba(201,162,39,0.16)',
    borderColor: 'rgba(201,162,39,0.5)',
    borderWidth: 1,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
  },
  ekranRozetMetin: {
    letterSpacing: 1,
  },
  turMetin: {
    lineHeight: 24,
    maxWidth: 380,
    alignSelf: 'center',
  },
  noktalar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  nokta: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  noktaAktif: {
    backgroundColor: Palette.altin,
    width: 20,
  },
  ileriBtn: {
    backgroundColor: Palette.altin,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  // Gece dili (bayraklı)
  safeGece: {
    backgroundColor: '#04283A',
  },
  spotDaireGece: {
    borderColor: '#F3C24A',
  },
});
