/**
 * YATAY KULLANIM (başkan, 3 ve 16 Ara 2026; kullanıcı önerisi). Bayrak `yatay`: açıksa telefon yan
 * çevrilince uygulama da döner, kapalıysa dik kilitli kalır. Yerel parça 1.0.48 ile geldi; eski
 * sürümlerde bu dosya hiçbir şey yapmaz (paket zaten dik kilitli).
 */
import { usePathname } from 'expo-router';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { useEffect } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { useKisiselOzellik } from '@/lib/ozellik';

/** Dik kalan ekranlar: çizimi dik ekrana göre kurulu oyunlar, harita ve Eksik Taraması. */
const DIK_YOLLAR = ['/patika', '/er-meydani', '/oyun', '/er-meydani-mac', '/masa'];

const VAR = Platform.OS !== 'web' && requireOptionalNativeModule('ExpoScreenOrientation') != null;

/** Ekran şu an yan mı duruyor (telefon ya da tablet)? Düzeni yana göre kuran ekranlar kullanır. */
export function useYatayEkran(): boolean {
  const { width, height } = useWindowDimensions();
  return width > height;
}

export function useYatayKullanim(): void {
  const acik = useKisiselOzellik('yatay');
  const yol = usePathname();
  const donsun = acik && !DIK_YOLLAR.some((x) => yol === x || yol.startsWith(`${x}/`));
  useEffect(() => {
    if (!VAR) return;
    void import('expo-screen-orientation')
      .then((S) => (donsun ? S.unlockAsync() : S.lockAsync(S.OrientationLock.PORTRAIT_UP)))
      .catch(() => {});
  }, [donsun]);
}
