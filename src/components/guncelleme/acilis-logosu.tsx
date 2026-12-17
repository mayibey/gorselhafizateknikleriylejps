import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { acilisHazirOlunca } from '@/lib/acilis-durumu';
import { bugunISO } from '@/lib/srs';
import { ANKA_LOGO } from '@/lib/yeni-logo';

/**
 * AÇILIŞ EKRANI (17 Ara 2026, başkan): kıvılcımdan anka doğar, logoya oturur, kanat uçları yanar,
 * altına "JSPS yolculuğunda daima yanında" imza gibi yazılır, en altta yükleniyor şeridi dolar.
 * Günün ilk açılışı UZUN (yaklaşık 6,5 sn), aynı gün sonrakiler KISA (yanan logo, uygulama hazır olunca kalkar).
 * Dosyaların üretimi: scratchpad/acilis/varlik.py. Ölçüler 402x874 noktalık ekrana göre, k ile büyür küçülür.
 */
const DOGUS = require('../../../assets/images/acilis/dogus.webp');
const YANAN = require('../../../assets/images/acilis/yanan.webp');
const MANZARA = require('../../../assets/images/acilis/manzara.webp');
const MANZARA_GENIS = require('../../../assets/images/acilis/manzara-genis.webp'); // tablet
/** x, y (logo merkezine göre), en, boy, yazılmaya başlama ve sürme süresi (ms). */
const YAZILAR = [
  { r: require('../../../assets/images/acilis/yazi-1.webp'), x: 30, y: 139, en: 349, boy: 50, bas: 3100, sure: 1350 },
  { r: require('../../../assets/images/acilis/yazi-2.webp'), x: 72.5, y: 197, en: 262.5, boy: 47, bas: 4450, sure: 1000 },
  { r: require('../../../assets/images/acilis/yazi-3.webp'), x: 121.5, y: 233.5, en: 172, boy: 20, bas: 5450, sure: 450 },
];
const ANAHTAR = 'acilis-uzun-gun';
const DOGUS_MS = 3900; // doğuş dosyasının süresi; son karesi yanan döngünün ilk karesine bağlanır
const UZUN_MS = 6500;
const KISA_MS = 1500;
const EN_COK_MS = 12000; // uygulama hazır haberi gelmese de perde kalkar
const RESIM_BEKLE_MS = 700;

type Bicim = 'uzun' | 'kisa';

export function AcilisLogosu({ onGorundu, onBitti }: { onGorundu: () => void; onBitti: () => void }) {
  const { width, height } = useWindowDimensions();
  const kenar = useSafeAreaInsets();
  const k = Math.min(width / 402, height / 874, 1.6);
  const sol = (width - 402 * k) / 2;
  const merkez = height * 0.4;
  const genis = width / height > 0.62;

  const son = useRef({ onGorundu, onBitti });
  const gorunum = useRef(new Animated.Value(1)).current;
  const nefes = useRef(new Animated.Value(0)).current;
  const [bicim, setBicim] = useState<Bicim | null>(null);
  const [sade, setSade] = useState(false); // hareket azaltma açıksa ya da resim açılmazsa duran logo
  const [basladi, setBasladi] = useState(false);
  const [yaniyor, setYaniyor] = useState(false);
  const [hazir, setHazir] = useState(false);

  useEffect(() => acilisHazirOlunca(() => setHazir(true)), []);

  // Günün ilk açılışı mı? Depo takılırsa kısa hâl.
  useEffect(() => {
    const sec = (b: Bicim) => setBicim((o) => o ?? b);
    AsyncStorage.getItem(ANAHTAR).then((g) => sec(g === bugunISO() ? 'kisa' : 'uzun'), () => sec('kisa'));
    AccessibilityInfo.isReduceMotionEnabled().then((v) => v && setSade(true), () => {});
    const t = setTimeout(() => sec('kisa'), 500);
    return () => clearTimeout(t);
  }, []);

  // Süre resmin yüklenmesine bağlı kalmaz.
  useEffect(() => {
    if (!bicim || basladi) return;
    const t = setTimeout(() => setBasladi(true), RESIM_BEKLE_MS);
    return () => clearTimeout(t);
  }, [bicim, basladi]);

  const enAz = bicim === 'uzun' && !sade ? UZUN_MS : KISA_MS;
  const [doldu, setDoldu] = useState(false);
  useEffect(() => {
    if (!basladi) return;
    const t = setTimeout(() => setDoldu(true), enAz);
    return () => clearTimeout(t);
  }, [basladi, enAz]);
  const [sureBitti, setSureBitti] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSureBitti(true), EN_COK_MS);
    return () => clearTimeout(t);
  }, []);
  const kalk = (doldu && hazir) || sureBitti;
  useEffect(() => {
    if (!kalk) return;
    if (bicim === 'uzun') AsyncStorage.setItem(ANAHTAR, bugunISO()).catch(() => {});
    // 200 ms: şeridin dolduğu görülsün.
    Animated.timing(gorunum, { toValue: 0, delay: 200, duration: 300, useNativeDriver: true }).start(() => son.current.onBitti());
  }, [kalk, bicim, gorunum]);

  // Uzun hâlde doğuş bitince yanan döngü üstüne gelir; kısa hâl doğrudan yananla başlar.
  useEffect(() => {
    if (!basladi || sade) return;
    const t = setTimeout(() => setYaniyor(true), bicim === 'uzun' ? DOGUS_MS : 0);
    return () => clearTimeout(t);
  }, [basladi, bicim, sade]);
  useEffect(() => {
    if (!yaniyor || sade) return;
    const git = (toValue: number, duration: number) =>
      Animated.timing(nefes, { toValue, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true });
    const d = Animated.sequence([git(1, 600), Animated.loop(Animated.sequence([git(-1, 1200), git(1, 1200)]))]);
    d.start();
    return () => d.stop();
  }, [yaniyor, sade, nefes]);

  const gorundu = () => {
    setBasladi(true);
    son.current.onGorundu();
  };
  const tuval = { left: sol + 12 * k, top: merkez - 304.5 * k, width: 378 * k, height: 434.5 * k };
  const nefesStil = {
    transform: [
      { translateY: nefes.interpolate({ inputRange: [-1, 1], outputRange: [-2.4 * k, 2.4 * k] }) },
      { scale: nefes.interpolate({ inputRange: [-1, 1], outputRange: [0.976, 1.024] }) },
    ],
  };

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, s.kok, { opacity: gorunum }]}
      accessible
      accessibilityLabel="Mevzu JSPS. JSPS yolculuğunda daima yanında. Yükleniyor.">
      <Image
        source={genis ? MANZARA_GENIS : MANZARA}
        style={[s.manzara, { height: Math.min(genis ? width / 2 : (width * 862) / 804, height * (width > height ? 0.36 : 0.493)) }]}
        contentFit="cover"
        contentPosition="top"
        transition={400}
      />
      {sade ? (
        <Animated.Image
          source={ANKA_LOGO}
          style={[s.mutlak, { left: width / 2 - 140 * k, top: merkez - 140 * k, width: 280 * k, height: 280 * k }]}
          resizeMode="contain"
          fadeDuration={0}
          onLoad={gorundu}
        />
      ) : (
        <Animated.View style={[s.mutlak, tuval, nefesStil]}>
          {bicim === 'uzun' ? (
            <Image source={DOGUS} style={StyleSheet.absoluteFill} contentFit="fill" cachePolicy="none" onLoad={gorundu} onError={() => setSade(true)} />
          ) : null}
          {bicim === 'kisa' || yaniyor ? (
            <Image source={YANAN} style={StyleSheet.absoluteFill} contentFit="fill" cachePolicy="none" onLoad={gorundu} onError={() => setSade(true)} />
          ) : null}
        </Animated.View>
      )}
      {basladi
        ? YAZILAR.map((y) => (
            <ImzaSatiri key={y.x} y={y} k={k} sol={sol} merkez={merkez} aninda={sade || bicim === 'kisa'} />
          ))
        : null}
      {basladi ? <Serit enAz={enAz} hazir={hazir} k={k} alt={Math.max(kenar.bottom, 12) + 16} /> : null}
    </Animated.View>
  );
}

/** Yazıyı kalemle yazılıyormuş gibi soldan sağa açar; ucunda kıvılcım yürür. */
function ImzaSatiri({ y, k, sol, merkez, aninda }: { y: (typeof YAZILAR)[number]; k: number; sol: number; merkez: number; aninda: boolean }) {
  const p = useRef(new Animated.Value(aninda ? 1 : 0)).current;
  useEffect(() => {
    if (aninda) return;
    const a = Animated.timing(p, { toValue: 1, delay: y.bas, duration: y.sure, easing: Easing.inOut(Easing.quad), useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [aninda, p, y]);
  const en = y.en * k;
  const boy = y.boy * k;
  return (
    <View style={[s.mutlak, { left: sol + y.x * k, top: merkez + y.y * k, width: en, height: boy }]}>
      <Animated.View style={[StyleSheet.absoluteFill, s.kirp, { transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [-en, 0] }) }] }]}>
        <Animated.View style={{ transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [en, 0] }) }] }}>
          <Image source={y.r} style={{ width: en, height: boy }} contentFit="fill" />
        </Animated.View>
      </Animated.View>
      {aninda ? null : (
        <Animated.View
          style={[
            s.kivilcim,
            {
              top: boy / 2 - 15,
              opacity: p.interpolate({ inputRange: [0, 0.02, 0.96, 1], outputRange: [0, 1, 1, 0] }),
              transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [0, en] }) }],
            },
          ]}>
          <View style={[s.kivilcimIc, { width: 18, height: 18 }]} />
          <View style={[s.kivilcimIc, { width: 8, height: 8, opacity: 0.95 }]} />
        </Animated.View>
      )}
    </View>
  );
}

/** Uygulama hazır olana kadar %90'da bekler; hazırsa en az sürenin sonunda %100 olur. */
function Serit({ enAz, hazir, k, alt }: { enAz: number; hazir: boolean; k: number; alt: number }) {
  const bas = useMemo(() => Date.now(), []);
  const [u, setU] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      const v = Math.min((Date.now() - bas) / enAz, hazir ? 1 : 0.9);
      setU((o) => Math.max(o, v));
      if (v >= 1) clearInterval(t);
    }, 80);
    return () => clearInterval(t);
  }, [bas, enAz, hazir]);
  return (
    <View style={[s.serit, { bottom: alt, width: 296 * Math.max(k, 0.9) }]}>
      <View style={s.seritUst}>
        <AppText variant="etiket" maxFontSizeMultiplier={1.2} style={s.seritYazi}>Yükleniyor</AppText>
        <AppText variant="etiket" maxFontSizeMultiplier={1.2} style={s.seritYazi}>%{Math.floor(u * 100)}</AppText>
      </View>
      <View style={s.yol}>
        <View style={[s.dolu, { width: `${u * 100}%` }]} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  // Krem zeminin webp'ye basılmış hâli (1 ton fark): logonun çevresinde çerçeve izi kalmaz.
  kok: { backgroundColor: '#F8F3E9', overflow: 'hidden', zIndex: 99, elevation: 99 },
  mutlak: { position: 'absolute' },
  manzara: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  kirp: { overflow: 'hidden' },
  kivilcim: { position: 'absolute', left: -15, width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,160,40,0.16)', alignItems: 'center', justifyContent: 'center' },
  kivilcimIc: { position: 'absolute', borderRadius: 9, backgroundColor: '#FFB12E', opacity: 0.4 },
  serit: { position: 'absolute', alignSelf: 'center', borderRadius: 15, paddingHorizontal: 13, paddingTop: 9, paddingBottom: 13, backgroundColor: 'rgba(255,252,245,0.9)' },
  seritUst: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  seritYazi: { color: '#1B2A4A', fontSize: 13.5, fontVariant: ['tabular-nums'] },
  yol: { height: 7, borderRadius: 4, backgroundColor: '#EDE3CF', overflow: 'hidden' },
  dolu: { height: 7, borderRadius: 4, backgroundColor: '#C9A227' },
});
