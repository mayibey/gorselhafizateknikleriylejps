/**
 * KONUŞAN KOMİSYON ÜYESİ (16 Ara 2026, başkan: "karşıda birisi varmış ve konuşuyormuş gibi").
 * Aynı resmin üstünde iki ince katman: açık ağız ve kapalı göz. Hazır seste ağız sesin gerçek yüksekliğini
 * izler (zarf), telefonun sesinde düzensiz aralıklarla açılıp kapanır; her zaman arada göz kırpar ve hafifçe nefes alır. "Hareketi azalt" açıksa durağan kalır.
 */
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';

import { R } from '@/components/yeni-ui/ortak';

const UYELER = [
  { yuz: require('../../../assets/images/mulakat-uye1.webp'), agiz: require('../../../assets/images/mulakat-uye1-acik.webp'), goz: require('../../../assets/images/mulakat-uye1-goz.webp') },
  { yuz: require('../../../assets/images/mulakat-uye2.webp'), agiz: require('../../../assets/images/mulakat-uye2-acik.webp'), goz: require('../../../assets/images/mulakat-uye2-goz.webp') },
  { yuz: require('../../../assets/images/mulakat-uye3.webp'), agiz: require('../../../assets/images/mulakat-uye3-acik.webp'), goz: require('../../../assets/images/mulakat-uye3-goz.webp') },
] as const;

export function KonusanUye({ uye, konusuyor, zarf, kucuk }: { uye: 0 | 1 | 2; konusuyor: boolean; zarf?: string; kucuk?: boolean }) {
  const [agiz] = useState(() => new Animated.Value(0));
  const [goz] = useState(() => new Animated.Value(0));
  const [nefes] = useState(() => new Animated.Value(0));
  const [duragan, setDuragan] = useState(false);
  const konus = useRef(konusuyor);
  useEffect(() => {
    konus.current = konusuyor;
  }, [konusuyor]);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setDuragan);
  }, []);

  useEffect(() => {
    if (duragan) return;
    const n = Animated.loop(
      Animated.sequence([
        Animated.timing(nefes, { toValue: 1, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(nefes, { toValue: 0, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    n.start();
    let z: ReturnType<typeof setTimeout>;
    const kirp = () => {
      Animated.sequence([
        Animated.timing(goz, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.delay(70),
        Animated.timing(goz, { toValue: 0, duration: 90, useNativeDriver: true }),
      ]).start();
      z = setTimeout(kirp, 2400 + Math.random() * 2600);
    };
    z = setTimeout(kirp, 1200);
    return () => {
      n.stop();
      clearTimeout(z);
    };
  }, [duragan, goz, nefes]);

  useEffect(() => {
    if (!konusuyor || duragan) {
      Animated.timing(agiz, { toValue: 0, duration: 90, useNativeDriver: true }).start();
      return;
    }
    if (zarf) {
      const a = Animated.sequence([...zarf].map((x) => Animated.timing(agiz, { toValue: Math.min(1, Number(x) / 7), duration: 80, easing: Easing.linear, useNativeDriver: true })));
      a.start();
      return () => a.stop();
    }
    let dur = false;
    const oynat = () => {
      if (dur || !konus.current) return;
      const ac = Math.random();
      Animated.sequence([
        Animated.timing(agiz, { toValue: ac < 0.2 ? 0.55 : 1, duration: 70 + Math.random() * 40, useNativeDriver: true }),
        Animated.delay(20 + Math.random() * 60),
        Animated.timing(agiz, { toValue: 0, duration: 70 + Math.random() * 40, useNativeDriver: true }),
        // Arada bir kelime arası boşluk.
        Animated.delay(Math.random() < 0.18 ? 180 : 15),
      ]).start(({ finished }) => finished && oynat());
    };
    oynat();
    return () => {
      dur = true;
      agiz.stopAnimation();
    };
  }, [konusuyor, duragan, agiz, zarf]);

  const u = UYELER[uye];
  return (
    <View style={[s.kap, kucuk && s.kucuk]} accessible accessibilityLabel={konusuyor ? 'Komisyon üyesi soruyu soruyor' : 'Komisyon üyesi seni dinliyor'}>
      <Animated.View style={[s.resim, { transform: [{ scale: nefes.interpolate({ inputRange: [0, 1], outputRange: [1, 1.012] }) }] }]}>
        <Animated.Image source={u.yuz} style={s.kat} resizeMode="cover" fadeDuration={0} />
        <Animated.Image source={u.agiz} style={[s.kat, { opacity: agiz }]} resizeMode="cover" fadeDuration={0} />
        <Animated.Image source={u.goz} style={[s.kat, { opacity: goz }]} resizeMode="cover" fadeDuration={0} />
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  kap: { width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: 16 / 10, borderRadius: 20, overflow: 'hidden', backgroundColor: R.sari },
  kucuk: { width: 230 },
  // Resim 4:3; kutu daha basık, fazlası alttan kesilir, yüz hep görünür.
  resim: { position: 'absolute', left: 0, right: 0, top: 0, aspectRatio: 4 / 3 },
  kat: { position: 'absolute', width: '100%', height: '100%' },
});
