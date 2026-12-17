/**
 * KOMİSYON ÜYESİ (16 Ara 2026). Soru sesli sorulurken karşında oturur, arada göz kırpar ve hafifçe nefes alır.
 * AĞIZ OYNATILMAZ: iki resim arasında açılıp kapanan ağız denendi, başkan "son derece yapay" deyip reddetti.
 * Konuşan videosu hazırsa soru sorulurken resmin üstünde o oynar (uye-videosu.tsx); başkan bu videoyu beğendi.
 * "Hareketi azalt" açıksa tamamen durağandır.
 */
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { UyeVideosu } from '@/components/mulakat/uye-videosu';
import { R } from '@/components/yeni-ui/ortak';
import { zorKomisyon } from '@/lib/mulakat-ses';

const ANA = { yuz: require('../../../assets/images/mulakat-uye3.webp'), goz: require('../../../assets/images/mulakat-uye3-goz.webp') };
const YEDEK = { yuz: require('../../../assets/images/mulakat-uye2.webp'), goz: require('../../../assets/images/mulakat-uye2-goz.webp') };

export function KonusanUye({ yedek, konusuyor, kucuk, video, konum }: { yedek: boolean; konusuyor: boolean; kucuk?: boolean; video: string | null; konum: () => number }) {
  const [goz] = useState(() => new Animated.Value(0));
  const [nefes] = useState(() => new Animated.Value(0));
  const [duragan, setDuragan] = useState(false);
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

  // Zor komisyonda soruyu masadaki kadın üye sorar (videosu yok, nefes ve göz kırpma sürer).
  const kadin = yedek || zorKomisyon.acik();
  const u = kadin ? YEDEK : ANA;
  return (
    <View style={[s.kap, kucuk && s.kucuk]} accessible accessibilityLabel={konusuyor ? 'Komisyon üyesi soruyu soruyor' : 'Komisyon üyesi seni dinliyor'}>
      <Animated.View style={[s.resim, { transform: [{ scale: nefes.interpolate({ inputRange: [0, 1], outputRange: [1, 1.012] }) }] }]}>
        <Animated.Image source={u.yuz} style={s.kat} resizeMode="cover" fadeDuration={0} />
        <Animated.Image source={u.goz} style={[s.kat, { opacity: goz }]} resizeMode="cover" fadeDuration={0} />
      </Animated.View>
      {/* Nefes ve göz kırpma katmanının dışında: video kendi hareketini taşır, büyüyüp küçülmesin. */}
      {video && !kadin && !duragan && Platform.OS !== 'web' ? (
        <View style={s.resim} pointerEvents="none">
          <UyeVideosu key={video} url={video} oynuyor={konusuyor} konum={konum} />
        </View>
      ) : null}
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
