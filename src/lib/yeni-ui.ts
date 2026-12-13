/**
 * YENİ AÇIK TEMA BAYRAĞI (13 Ara 2026, başkan): yeni arayüz YALNIZ geliştiricide görünür.
 *
 * Açık sayılır: geliştirme derlemesi (__DEV__) YA DA cihazda `jsps_new_ui_unlocked = "1"`.
 * Cihaz bayrağı Ayarlar'daki sürüm satırına 3 sn içinde 7 dokunuşla açılıp kapanır.
 * Mağaza kullanıcısı (bayrak yok, __DEV__ false) eski koyu tasarımı görür.
 *
 * Değişince bütün açık ekranlar ANINDA haber alır (dinleyici kümesi) — uygulamayı
 * yeniden başlatmak gerekmez.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export const YENI_UI_ANAHTAR = 'jsps_new_ui_unlocked';

let bellek: boolean | null = null;
const dinleyiciler = new Set<(v: boolean) => void>();

function yay(v: boolean) {
  bellek = v;
  for (const d of dinleyiciler) d(v);
}

/** Cihaz bayrağını oku (önbellekli). __DEV__ burada sayılmaz. */
export async function yeniUiCihazBayragi(): Promise<boolean> {
  if (bellek !== null) return bellek;
  try {
    const v = await AsyncStorage.getItem(YENI_UI_ANAHTAR);
    bellek = v === '1';
  } catch {
    bellek = false;
  }
  return bellek;
}

/** Cihaz bayrağını çevir; yeni değeri döndürür. */
export async function yeniUiCevir(): Promise<boolean> {
  const simdi = await yeniUiCihazBayragi();
  const yeni = !simdi;
  try {
    if (yeni) await AsyncStorage.setItem(YENI_UI_ANAHTAR, '1');
    else await AsyncStorage.removeItem(YENI_UI_ANAHTAR);
  } catch {
    // yazılamadıysa bellekteki değer yine de bu oturumda geçerli olur
  }
  yay(yeni);
  return yeni;
}

/** Yeni arayüz açık mı? (__DEV__ ya da cihaz bayrağı) */
export function useNewUI(): boolean {
  const [acik, setAcik] = useState<boolean>(() => bellek ?? false);
  useEffect(() => {
    let yasiyor = true;
    const d = (v: boolean) => {
      if (yasiyor) setAcik(v);
    };
    dinleyiciler.add(d);
    void yeniUiCihazBayragi().then((v) => {
      if (yasiyor) setAcik(v);
    });
    return () => {
      yasiyor = false;
      dinleyiciler.delete(d);
    };
  }, []);
  return __DEV__ || acik;
}
