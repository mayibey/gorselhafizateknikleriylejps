/**
 * KENARDAN KAYDIRARAK GERİ (16 Ara 2026, başkan: "hem kaydırarak geri olsun hem de sol üstte olsun,
 * tüm ekranlarda"). iPhone'un kendi hareketi sayfayı doğrudan kapatır; geri düğmesi başka bir iş
 * yapıyorsa (bölümden çıkmak, listeye dönmek, odadan ayrılmak) kaydırma da aynı işi yapsın diye bunu kullanırız.
 * Android'de telefonun geri hareketi zaten çalıştığı için kapalıdır.
 * Yalnız sol kenardan başlayan hareketi dinler; dikey kaydırma ve dokunmalar etkilenmez.
 */
import { useNavigation } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

type Props = {
  acik?: boolean;
  onGeri: () => void;
  /** Açıkken iPhone'un sayfayı kapatan hareketi durur; ikisi birden çalışmasın. */
  sayfa?: boolean;
  /** Sarmalamaz, sol kenara görünmez ince şerit koyar (altında kendi kaydırması olan görsel varsa). */
  serit?: boolean;
  children?: ReactNode;
};

export function KenarGeri({ acik = true, onGeri, sayfa, serit, children }: Props) {
  const hareket = Gesture.Pan()
    .runOnJS(true)
    .enabled(acik && Platform.OS !== 'android')
    .hitSlop({ left: 0, width: 50 })
    .activeOffsetX(15)
    .failOffsetX(-10)
    .failOffsetY([-20, 20])
    .onEnd((e) => {
      if (e.translationX > 60 || e.velocityX > 600) onGeri();
    });
  return (
    <>
      {sayfa && acik ? <SayfaHareketiKapali /> : null}
      <GestureDetector gesture={hareket}>
        <View style={serit ? s.serit : s.kap} collapsable={false}>
          {children}
        </View>
      </GestureDetector>
    </>
  );
}

function SayfaHareketiKapali() {
  const nav = useNavigation();
  useEffect(() => {
    nav.setOptions({ gestureEnabled: false });
    return () => nav.setOptions({ gestureEnabled: true });
  }, [nav]);
  return null;
}

const s = StyleSheet.create({
  kap: { flex: 1 },
  serit: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 24 },
});
