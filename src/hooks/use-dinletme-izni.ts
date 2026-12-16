/**
 * MÜLAKAT CEVABINI YAPAY ZEKÂYA DİNLETME İZNİ (16 Ara 2026). Ses Google'a gitmeden önce bir kez açıkça
 * sorulur (Apple 5.1.2 ve KVKK açık rıza). "Hayır" diyenin cevabını telefon değerlendirir; sonradan değişebilir.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const ANAHTAR = 'mulakat-dinletme-izni';

/** null = henüz sorulmadı, undefined = telefondan okunuyor. */
export function useDinletmeIzni(): [boolean | null | undefined, (v: boolean) => void] {
  const [izin, setIzin] = useState<boolean | null | undefined>(undefined);
  useEffect(() => {
    let iptal = false;
    AsyncStorage.getItem(ANAHTAR)
      .then((x) => {
        if (!iptal) setIzin((o) => o ?? (x === null ? null : x === '1'));
      })
      .catch(() => !iptal && setIzin((o) => o ?? null));
    return () => {
      iptal = true;
    };
  }, []);
  const yaz = useCallback((v: boolean) => {
    setIzin(v);
    AsyncStorage.setItem(ANAHTAR, v ? '1' : '0').catch(() => {});
  }, []);
  return [izin, yaz];
}
