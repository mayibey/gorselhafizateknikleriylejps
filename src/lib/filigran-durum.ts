/**
 * Kişisel filigranı ekranın kendi durumuna göre susturur (16 Ara 2026, başkan: "gereksiz yerlerde var").
 * Filigranlı ekranların listesi `app/_layout.tsx`te; o ekranlar da menü ya da liste gösterirken buradan gizler.
 */
import { useFocusEffect } from 'expo-router';
import { useCallback, useSyncExternalStore } from 'react';

let gizleyen = 0;
const dinleyenler = new Set<() => void>();
const degistir = (n: number) => {
  gizleyen += n;
  dinleyenler.forEach((f) => f());
};
const abone = (f: () => void) => {
  dinleyenler.add(f);
  return () => void dinleyenler.delete(f);
};

/** Ekran öndeyken ve `gizle` doğruyken filigran çizilmez. */
export function useFiligranGizle(gizle: boolean): void {
  useFocusEffect(
    useCallback(() => {
      if (!gizle) return;
      degistir(1);
      return () => degistir(-1);
    }, [gizle]),
  );
}

export const useFiligranGizliMi = () => useSyncExternalStore(abone, () => gizleyen > 0, () => false);
