/**
 * KENARDAN KAYDIRARAK GERİ (16 Ara 2026, başkan: "Genel Kültür'de soldan sağa kaydırınca önceki sayfaya
 * gelmiyor"). iPhone'un kendi hareketi yalnız ayrı sayfalarda çalışır; sekmenin ya da sayfanın İÇİNDE
 * açılan bölümlerde bunu biz yaparız. Android'de telefonun geri hareketi zaten çalıştığı için kapalıdır.
 * Yalnız sol kenardan başlayan hareketi dinler; dikey kaydırma ve dokunmalar etkilenmez.
 */
import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export function KenarGeri({ acik = true, onGeri, children }: { acik?: boolean; onGeri: () => void; children: ReactNode }) {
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
    <GestureDetector gesture={hareket}>
      <View style={s.kap} collapsable={false}>
        {children}
      </View>
    </GestureDetector>
  );
}

const s = StyleSheet.create({ kap: { flex: 1 } });
