/**
 * YENİ AÇIK TEMA — Zor Detay Kartları görünümü (16 Ara 2026). Kart görselleri, yatay kaydırma ve
 * büyütme davranışı eski ekranla aynı; görsel kabını `ZorGorsel` (eski dosyada) çizer.
 */
import { useState, type ReactNode } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { CardFlowMaxWidth } from '@/constants/theme';

import { BosDurum, YeniSayfa } from './parcalar';
import { R, Yazi } from './ortak';

export function YeniZorDetay({
  ad,
  anahtarlar,
  onGeri,
  gorsel,
}: {
  ad: string;
  anahtarlar: string[];
  onGeri: () => void;
  gorsel: (anahtar: string) => ReactNode;
}) {
  const [aktif, setAktif] = useState(0);
  // Sayfa genişliği = listenin gerçek genişliği (gövdenin kenar boşluğu çıkmış hâli), kart taşmasın.
  const [kap, setKap] = useState(0);
  const sayfaGenislik = Math.max(1, Math.min(kap, CardFlowMaxWidth));

  if (anahtarlar.length === 0)
    return (
      <YeniSayfa baslik={ad} onGeri={onGeri}>
        <BosDurum
          ikon="lightbulb-on-outline"
          baslik="Zor detay kartları hazırlanıyor"
          metin="Bu kanunun kritik ayrıntı kartları henüz eklenmedi. O zamana kadar Görsel Konu Anlatımı'ndan çalışabilirsin."
        />
      </YeniSayfa>
    );

  return (
    <YeniSayfa baslik={ad} alt="Kaydırarak gez, dokununca büyüt." onGeri={onGeri} kaydir={false}>
      <FlatList
        data={anahtarlar}
        keyExtractor={(k) => k}
        horizontal
        snapToInterval={sayfaGenislik}
        snapToAlignment="start"
        disableIntervalMomentum
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setAktif(Math.round(e.nativeEvent.contentOffset.x / sayfaGenislik))}
        getItemLayout={(_, i) => ({ length: sayfaGenislik, offset: sayfaGenislik * i, index: i })}
        renderItem={({ item }) => <View style={[z.sayfa, { width: sayfaGenislik }]}>{gorsel(item)}</View>}
        style={z.liste}
        onLayout={(e) => setKap(e.nativeEvent.layout.width)}
      />
      <View style={z.gosterge} accessibilityLabel={`${aktif + 1} / ${anahtarlar.length}`}>
        <Yazi boyut={14} agirlik="kalin" renk={R.soluk}>
          {aktif + 1} / {anahtarlar.length}
        </Yazi>
      </View>
    </YeniSayfa>
  );
}

const z = StyleSheet.create({
  liste: { flexGrow: 0 },
  sayfa: { paddingHorizontal: 0, justifyContent: 'center' },
  gosterge: { alignItems: 'center', paddingVertical: 10 },
});
