import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';
import { ANKA_LOGO } from '@/lib/yeni-logo';

/** Kıvılcım ankaya dönüşür, kanat çırpar, gerçek logoya oturur (17 Ara 2026, Flow; üretim scratchpad/acilis/yap.py). */
const HAREKETLI = require('../../../assets/images/anka-acilis-hareketli.webp');
const HAREKET_MS = 2700;
const DURMA_MS = 900;

/** Açılış logosu: uygulama altta kurulurken üstünde kısa süre durur, sonra solarak kalkar. */
export function AcilisLogosu({ onGorundu, onBitti }: { onGorundu: () => void; onBitti: () => void }) {
  const gorunum = useRef(new Animated.Value(1)).current;
  const son = useRef({ onGorundu, onBitti });
  const [basladi, setBasladi] = useState(false);
  const [sade, setSade] = useState(false); // hareket azaltma açıksa ya da resim açılmazsa duran logo
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((v) => v && setSade(true), () => {});
  }, []);
  useEffect(() => {
    // Süre resmin yüklenmesine bağlı değil: resim açılmasa da perde kalkar.
    const t = setTimeout(
      () => Animated.timing(gorunum, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => son.current.onBitti()),
      basladi && !sade ? HAREKET_MS : DURMA_MS,
    );
    return () => clearTimeout(t);
  }, [gorunum, basladi, sade]);
  const gorundu = () => son.current.onGorundu();
  return (
    <Animated.View style={[StyleSheet.absoluteFill, s.kok, { opacity: gorunum }]}>
      {sade ? (
        <Animated.Image source={ANKA_LOGO} style={s.logo} resizeMode="contain" fadeDuration={0} onLoad={gorundu} accessibilityLabel="Mevzu JSPS" />
      ) : (
        <Image
          source={HAREKETLI}
          style={s.hareketli}
          contentFit="contain"
          cachePolicy="memory"
          onLoad={() => {
            setBasladi(true);
            gorundu();
          }}
          onError={() => setSade(true)}
          accessibilityLabel="Mevzu JSPS"
        />
      )}
    </Animated.View>
  );
}

const s = StyleSheet.create({
  kok: { backgroundColor: Palette.kremZemin, alignItems: 'center', justifyContent: 'center', zIndex: 99, elevation: 99 },
  logo: { width: 280, height: 280 },
  hareketli: { width: 378, height: 378 },
});
