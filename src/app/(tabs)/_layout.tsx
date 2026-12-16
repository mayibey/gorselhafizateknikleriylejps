import { EKRAN_OLCEK, o } from '@/lib/ekran-olcek';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, useWindowDimensions, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { FontFamily, Palette } from '@/constants/theme';
import { useKisiselOzellik } from '@/lib/ozellik';
import { cihaziIsaretle, useNewUI } from '@/lib/yeni-ui';
import { R } from '@/components/yeni-ui/ortak';

/** Kompakt sekme çubuğu yüksekliği; tablette büyüyen simge+yazı sığsın diye biraz daha yüksek. */
const KOMPAKT_H = EKRAN_OLCEK > 1 ? o(52) : 44;

/**
 * SİS PERDESİ (başkan, 11 Ağu: "önce sis çöküyor sonra perde aralanıyor gibi").
 * Sekme değişiminde: yumuşak turkuaz sis ekrana çöker (~220ms), sonra iki yarım
 * perde yanlara kayarak aralanır ve solar (~650ms). Dokunuşları engellemez.
 */
function SisPerdesi({ sinyal, ortada }: { sinyal: number; ortada: () => void }) {
  const { width: W, height: H } = useWindowDimensions();
  const yog = useSharedValue(0); // 0=açık gök, 1=tam sis
  useEffect(() => {
    if (!sinyal) return;
    yog.value = 0;
    yog.value = withSequence(
      withTiming(1, { duration: 380, easing: Easing.in(Easing.quad) }), // sis çöker
      withTiming(1, { duration: 140 }), // tam kapalı — menü bu kör anda değişir
      withTiming(0, { duration: 780, easing: Easing.out(Easing.quad) }), // sis dağılır
    );
    const t = setTimeout(ortada, 430);
    return () => clearTimeout(t);
  }, [sinyal, yog, ortada]);
  // Dört bulut katmanı: farklı hız çarpanları → perde değil SİS hissi (parallax).
  const bulut = (yonX: number, yonY: number, hiz: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useAnimatedStyle(() => ({
      opacity: Math.min(1, yog.value * 1.25),
      transform: [
        { translateX: yonX * W * 0.62 * (1 - yog.value) * hiz },
        { translateY: yonY * H * 0.3 * (1 - yog.value) * hiz },
      ],
    }));
  const solUst = bulut(-1, -0.4, 1);
  const sagUst = bulut(1, -0.3, 0.75);
  const solAlt = bulut(-1, 0.35, 0.85);
  const sagAlt = bulut(1, 0.45, 1.1);
  const ortStil = useAnimatedStyle(() => ({ opacity: yog.value * 0.94 }));
  const katmanlar: [object, object][] = [
    [sisSt.solUst, solUst],
    [sisSt.sagUst, sagUst],
    [sisSt.solAlt, solAlt],
    [sisSt.sagAlt, sagAlt],
  ];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {katmanlar.map(([yer, stil], i) => (
        <Animated.View key={i} style={[sisSt.bulut, yer, stil]}>
          <LinearGradient
            colors={['rgba(96,130,146,0.6)', 'rgba(70,104,122,0.45)', 'rgba(70,104,122,0)']}
            start={{ x: 0.5, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={sisSt.bulutDolgu}
          />
        </Animated.View>
      ))}
      {/* Tepe yoğunlukta ekranı tamamen örten ince tül — geçiş bu örtünün ardında olur. */}
      <Animated.View style={[StyleSheet.absoluteFill, sisSt.tul, ortStil]} />
    </View>
  );
}

/**
 * YENİ TEMA GEÇİŞİ (15 Ara 2026, başkan: bulut efekti "göz yoruyor"). Menü beklemeden hemen değişir;
 * yeni ekran krem zeminden kısa sürede belirir. Alt çubuğun üstüne gelmez, dokunmayı engellemez.
 */
const BELIRME_MS = 170;
function YumusakBelirme({ sinyal, alt }: { sinyal: number; alt: number }) {
  const ortu = useSharedValue(0);
  useEffect(() => {
    if (!sinyal) return;
    ortu.value = 0.9;
    ortu.value = withTiming(0, { duration: BELIRME_MS, easing: Easing.out(Easing.quad) });
  }, [sinyal, ortu]);
  const stil = useAnimatedStyle(() => ({ opacity: ortu.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { bottom: alt, backgroundColor: R.krem }, stil]} />;
}

const sisSt = StyleSheet.create({
  bulut: {
    position: 'absolute',
    width: '85%',
    height: '60%',
    borderRadius: 999,
    overflow: 'hidden',
  },
  bulutDolgu: { flex: 1 },
  solUst: { left: '-20%', top: '-12%' },
  sagUst: { right: '-22%', top: '-8%' },
  solAlt: { left: '-18%', bottom: '-10%' },
  sagAlt: { right: '-20%', bottom: '-14%' },
  tul: {
    backgroundColor: 'rgb(13,44,58)', // gece sisi — koyu petrol, göz almaz
  },
});

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

function icon(name: IconName, cizgisiz = false) {
  // Aktif sekmenin ÜSTÜnde ince altın çizgi (pasifte saydam → ikon konumu kaymaz).
  return ({ focused, color, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <View style={ikonStil.sar}>
      {cizgisiz ? null : <View style={[ikonStil.cizgi, focused && ikonStil.cizgiAktif]} />}
      <MaterialCommunityIcons name={name} color={color} size={cizgisiz ? 23 : size} />
    </View>
  );
}

// OYUNLAR — ORTA sekme, altın vurgulu → göz oraya kayar. Er Meydanı bu bölümün İÇİNDE.
// Dosya adı 'er-meydani' KALDI: 10'dan fazla yerde router.replace('/er-meydani') var,
// derin bağlantı (/oda/KOD) da oraya düşüyor. Yalnız görünen ad ve ikon değişti.
function oyunlarIcon() {
  return ({ focused, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <View style={ikonStil.sar}>
      <View style={[ikonStil.cizgi, focused && ikonStil.cizgiAktif]} />
      <View style={ikonStil.erDaire}>
        <MaterialCommunityIcons name="gamepad-variant" color={Palette.lacivert} size={size - 6} />
      </View>
    </View>
  );
}

const ikonStil = StyleSheet.create({
  sar: { alignItems: 'center' },
  cizgi: {
    height: 3,
    width: 28,
    borderRadius: 2,
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  cizgiAktif: { backgroundColor: Palette.altin },
  erDaire: {
    backgroundColor: Palette.altin,
    borderRadius: 14,
    padding: 3,
  },
});

/** Krom: krem zemin, aktif sekme lacivert, pasif soluk. Er Meydanı ortada, altın vurgulu. */
export default function TabsLayout() {
  // GECE KARARI K4 (kişiye özel deneme): dört sekme — Talim bardan kalkar, Mevzuat'ın
  // içinden ulaşılır. Bayrak yalnız başkanda açık; kapalıyken bugünkü beş sekme aynen.
  const talimMevzuata = useKisiselOzellik('talim-mevzuata');
  // Yeni Ana Sayfa tasarımında (15 Ara) Denemeler alt çubukta: ana sayfadaki kısa yol kareleri kalktı.
  const yeniTema = useNewUI();
  useEffect(() => {
    if (yeniTema) cihaziIsaretle();
  }, [yeniTema]);
  const dar = useWindowDimensions().width < 350; // en dar telefonda "Konu & Test" kesilmesin
  const yeniAd = useKisiselOzellik('sade-adlar') || yeniTema;
  const kutular = useKisiselOzellik('giris-kutular') || yeniTema;
  // KOMPAKT SEKME ÇUBUĞU (bayraklı, 17 Ağu — başkan: "alt taraftan tasarruf").
  // iPhone'da ev çizgisi güvenli alanı çubuğu şişiriyordu; ikon-yazı arası da genişti.
  const kompakt = useKisiselOzellik('gece-er-meydani');
  const kenar = useSafeAreaInsets();
  const [sisSinyal, setSisSinyal] = useState(0);
  const bekleyenGecis = useRef<(() => void) | null>(null);
  const sisOrtada = useCallback(() => {
    bekleyenGecis.current?.();
    bekleyenGecis.current = null;
  }, []);
  const yeniCubuk = o(62) + Math.max(kenar.bottom, 6);
  return (
    <View style={sisSt2.kap}>
    <Tabs
      screenListeners={({ navigation }) =>
        yeniTema
          ? {
              tabPress: (e: { target?: string }) => {
                const d = navigation.getState();
                if (e.target && d.routes[d.index]?.key !== e.target) setSisSinyal((n) => n + 1);
              },
            }
          : talimMevzuata
          ? {
              tabPress: (e: { target?: string; preventDefault: () => void }) => {
                const hedefKey = e.target;
                // Rota adını TAHMİN ETME — navigasyon kaydından birebir bul
                // (anahtar içinde tire olabiliyor; kırpma yöntemi 'sicil'i bozuyordu).
                const rota = hedefKey
                  ? navigation.getState().routes.find((r) => r.key === hedefKey)
                  : undefined;
                if (!rota) return; // çözülemezse sissiz normal geçiş — asla kilitlenme
                e.preventDefault();
                bekleyenGecis.current = () => navigation.navigate(rota.name as never);
                setSisSinyal((n) => n + 1);
              },
            }
          : {}
      }
      screenOptions={{
        headerShown: false,
        // 11 Ağu "%100 aynısı" (bayraklı): sekme çubuğu da gece — koyu petrol zemin,
        // aktif ALTIN, pasif kırık beyaz. Bayraksızda krem krom aynen.
        // Yeni tema (15 Ara): krem çubuk, seçili sekme koyu yeşil kutu (başkanın seçtiği çizimlerdeki gibi).
        tabBarActiveBackgroundColor: yeniTema ? R.yesilKoyu : undefined,
        tabBarItemStyle: yeniTema ? { borderRadius: 14, marginHorizontal: dar ? 0 : 3, overflow: 'hidden' } : undefined,
        tabBarActiveTintColor: yeniTema ? R.beyaz : talimMevzuata ? Palette.altinParlak : Palette.lacivert,
        tabBarInactiveTintColor: yeniTema ? R.metin : talimMevzuata ? 'rgba(226,236,240,0.75)' : Palette.solukMetin,
        tabBarStyle: yeniTema
          ? {
              backgroundColor: R.kart,
              borderTopColor: R.kenar,
              height: yeniCubuk,
              paddingBottom: Math.max(kenar.bottom, 6),
              paddingTop: 4,
              paddingHorizontal: dar ? 1 : 6,
            }
          : talimMevzuata
          ? {
              backgroundColor: '#04283A', // handoff: koyu petrol sekme çubuğu
              borderTopColor: 'rgba(126,205,218,0.2)',
              // Kompakt: çubuk 49 yerine 44, EV ÇİZGİSİ boşluğu yarıya — oyun alanı büyür.
              //
              // 🔴 21 Ağu 2026 DÜZELTME (Bünyamin Ak bildirdi, 1.0.46'yı indirdikten 2 dk sonra):
              // "alttaki butonlar telefonun ana butonlarıyla çakışıyor". Sebep: alt boşluğun
              // %55'ini almak YALNIZCA ince ev çizgisinde (kaydırmalı gezinme, ~20) doğru.
              // ÜÇ TUŞLU gezinmede alt boşluk ~48 olur; %55'i (~26) verince çubuk sistem
              // tuşlarının ALTINA giriyor → dokunulamıyor. Test edenlerin hepsi kaydırmalı
              // gezinme kullandığı için fark edilmemişti (orada fark 9 birim, göze batmıyor).
              // ÇÖZÜM: boşluk büyükse (üç tuşlu) TAMAMINI kullan, küçükse kırpmaya devam et.
              // 🔴 21 Kas 2026 (ekran turu, Android kaydırmalı gezinme): %55 kırpma ev
              // çizgisini "Mevzuat/Oyunlar" yazılarının ÜSTÜNE bindiriyordu → her durumda
              // alt boşluğun TAMAMI kullanılır.
              ...(kompakt
                ? { height: KOMPAKT_H + Math.max(kenar.bottom, 6), paddingBottom: kenar.bottom, paddingTop: 3 }
                : EKRAN_OLCEK > 1
                  ? { height: o(49) + kenar.bottom, paddingBottom: kenar.bottom, paddingTop: 4 } // tablet: büyüyen yazı kesilmesin
                  : null),
            }
          : {
              backgroundColor: Palette.kartKremi,
              borderTopColor: Palette.kenarlik,
            },
        tabBarLabelStyle: yeniTema
          ? { fontFamily: 'Inter_700Bold', fontSize: dar ? 9.5 : o(10.5), lineHeight: o(14) }
          : kompakt
          ? { fontFamily: FontFamily, fontWeight: '700', fontSize: o(11), marginTop: -3 }
          : { fontFamily: FontFamily, fontWeight: '700', fontSize: o(10) },
        // Tablette yazı simgenin YANINA kaçmasın (iPad'de çubuk dağınık görünüyordu).
        // Yeni tema: telefonda yazı büyütülse de sekme adları kesilmesin.
        tabBarAllowFontScaling: yeniTema ? false : undefined,
        tabBarLabelPosition: 'below-icon',
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: yeniAd ? 'Ana Sayfa' : talimMevzuata ? 'Karargâh' : 'Karargah', tabBarIcon: icon('home', yeniTema) }}
      />
      <Tabs.Screen
        name="mevzuat"
        options={{ title: kutular ? 'Konu & Test' : 'Mevzuat', tabBarIcon: icon('book-open-variant', yeniTema) }}
      />
      {/* ORTA — Oyunlar (altın vurgulu). Er Meydanı bu bölümün ilk oyunu. */}
      <Tabs.Screen
        name="er-meydani"
        options={{
          title: 'Oyunlar',
          // Ref v5 (bayraklı): altın daire yok — diğer sekmelerle aynı sade ikon.
          tabBarIcon: talimMevzuata || yeniTema ? icon('gamepad-variant', yeniTema) : oyunlarIcon(),
        }}
      />
      {/* Talim (kanun bazlı deneme/alıştırma) — 25 müşterek kanunun küratörlü soruları.
          Bayrak açıkken bardan gizlenir (href:null) ama rota yaşar → Mevzuat'tan açılır. */}
      <Tabs.Screen
        name="tatbikat"
        options={
          talimMevzuata && !yeniTema
            ? { href: null, title: yeniAd ? 'Denemeler' : 'Talim' }
            : yeniTema
              ? { title: 'Denemeler', tabBarIcon: icon('clipboard-text-outline', true) }
            : { title: yeniAd ? 'Denemeler' : 'Talim', tabBarIcon: icon('target') }
        }
      />
      <Tabs.Screen name="sicil" options={{ title: yeniAd ? 'Profil' : 'Evsaf', tabBarIcon: icon('account', yeniTema) }} />
      {/* Ara — bar'dan gizli (href:null); üstteki büyüteç ikonundan açılır. */}
      <Tabs.Screen name="ara" options={{ href: null, title: 'Ara' }} />
    </Tabs>
    {yeniTema ? (
      <YumusakBelirme sinyal={sisSinyal} alt={yeniCubuk} />
    ) : talimMevzuata ? (
      <SisPerdesi sinyal={sisSinyal} ortada={sisOrtada} />
    ) : null}
    </View>
  );
}

const sisSt2 = StyleSheet.create({ kap: { flex: 1 } });
