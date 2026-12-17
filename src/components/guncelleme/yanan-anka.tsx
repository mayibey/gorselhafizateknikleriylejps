/**
 * AÇILIŞTAKİ YANAN ANKA (17 Ara, başkan: "açılıştaki ile güncelleme yüklenirken çıkan logo birebir aynı olsun").
 * Güncelleme indirme/hazır ekranları da açılış ekranının hareketli ankasını ve zeminini kullanır.
 */
import { Image } from 'expo-image';
import type { ImageStyle, StyleProp } from 'react-native';

const YANAN = require('../../../assets/images/acilis/yanan.webp');
/** Açılış ekranının kök zemini (acilis-logosu.tsx ile aynı; webp bu krem üstüne basıldı). */
export const ACILIS_ZEMIN = '#F8F3E9';

export function YananAnka({ genislik, style }: { genislik: number; style?: StyleProp<ImageStyle> }) {
  return (
    <Image
      source={YANAN}
      style={[{ width: genislik, height: (genislik * 621) / 540, alignSelf: 'center' }, style]}
      contentFit="contain"
      autoplay
      accessibilityLabel="Mevzu JSPS logosu"
    />
  );
}
