/**
 * MÜLAKAT CEVABINI YAPAY ZEKÂYA DİNLETME İZNİ (16 Ara 2026). Ses Google'a gitmeden önce bir kez açıkça
 * sorulur (Apple 5.1.2 ve KVKK açık rıza). "Hayır" diyenin cevabını telefon değerlendirir; sonradan değişebilir.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const ANAHTAR = 'mulakat-dinletme-izni';
/** 18 Ara: okunan değer bellekte tutulur; her soruda telefondan yeniden okunurken izin penceresi bir an yanıp sönüyordu. */
let bellek: boolean | null | undefined;

/** null = henüz sorulmadı, undefined = telefondan okunuyor. */
export function useDinletmeIzni(): [boolean | null | undefined, (v: boolean) => void] {
  const [izin, setIzin] = useState<boolean | null | undefined>(bellek);
  useEffect(() => {
    let iptal = false;
    AsyncStorage.getItem(ANAHTAR)
      .then((x) => {
        const v = x === null ? null : x === '1';
        if (bellek === undefined) bellek = v;
        if (!iptal) setIzin((o) => o ?? v);
      })
      .catch(() => !iptal && setIzin((o) => o ?? null));
    return () => {
      iptal = true;
    };
  }, []);
  const yaz = useCallback((v: boolean) => {
    bellek = v;
    setIzin(v);
    AsyncStorage.setItem(ANAHTAR, v ? '1' : '0').catch(() => {});
  }, []);
  return [izin, yaz];
}
