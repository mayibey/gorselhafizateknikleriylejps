/**
 * YENİ LOGO (anka, 16 Ara 2026): açılışta, güncelleme ekranlarında ve girişte görünür.
 * Bayrak `yeni-logo`: önce yalnız başkan, onayla herkese (ozellik_herkes). Telefonun açılışta
 * gösterdiği ilk resim ve uygulama simgesi pakettedir; onlar yeni mağaza sürümüyle değişir.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { ozellikBellekte, useKisiselOzellik, yayindaAcik } from '@/lib/ozellik';

const BAYRAK = 'yeni-logo';
/** Saydam zeminli, 320 nokta kare tuval. */
export const ANKA_LOGO = require('../../assets/images/anka-acilis.png');
const ESKI_LOGO = require('../../assets/images/mevzu-icon-512.png');

export const useYeniLogo = () => useKisiselOzellik(BAYRAK);
/** Yeniden yükleme ekranının resmi (bileşen dışından çağrılır). */
export const yuklemeLogosu = () => (ozellikBellekte(BAYRAK) ? ANKA_LOGO : ESKI_LOGO);

/** Açılışta cihazdaki son değer; null = henüz okunmadı. Sunucuyu beklemez. */
export function useAcilistaYeniLogo(): boolean | null {
  const [v, setV] = useState<boolean | null>(yayindaAcik(BAYRAK) ? true : null);
  useEffect(() => {
    if (yayindaAcik(BAYRAK)) return;
    let iptal = false;
    const yaz = (x: boolean) => {
      if (!iptal) setV((o) => o ?? x);
    };
    AsyncStorage.getItem(`ozellik-kisi:${BAYRAK}`).then((x) => yaz(x === '1'), () => yaz(false));
    const t = setTimeout(() => yaz(false), 1000); // depo takılırsa açılış beklemesin
    return () => {
      iptal = true;
      clearTimeout(t);
    };
  }, []);
  return v;
}
