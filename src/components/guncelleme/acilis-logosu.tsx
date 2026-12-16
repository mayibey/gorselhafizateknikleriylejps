import { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';
import { ANKA_LOGO } from '@/lib/yeni-logo';

const DURMA_MS = 900;

/** Açılış logosu: uygulama altta kurulurken üstünde kısa süre durur, sonra solarak kalkar. */
export function AcilisLogosu({ onGorundu, onBitti }: { onGorundu: () => void; onBitti: () => void }) {
  const gorunum = useRef(new Animated.Value(1)).current;
  const son = useRef({ onGorundu, onBitti });
  useEffect(() => {
    // Süre resmin yüklenmesine bağlı değil: resim açılmasa da perde kalkar.
    const t = setTimeout(() => {
      Animated.timing(gorunum, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => son.current.onBitti());
    }, DURMA_MS);
    return () => clearTimeout(t);
  }, [gorunum]);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, s.kok, { opacity: gorunum }]}>
      <Animated.Image source={ANKA_LOGO} style={s.logo} resizeMode="contain" fadeDuration={0} onLoad={() => son.current.onGorundu()} accessibilityLabel="Mevzu JSPS" />
    </Animated.View>
  );
}

const s = StyleSheet.create({
  kok: { backgroundColor: Palette.kremZemin, alignItems: 'center', justifyContent: 'center', zIndex: 99, elevation: 99 },
  logo: { width: 280, height: 280 },
});
