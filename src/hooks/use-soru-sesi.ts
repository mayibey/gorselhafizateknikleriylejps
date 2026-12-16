/**
 * KOMİSYON SORUYU SESLİ SORAR (16 Ara 2026, başkan). Şimdilik telefonun kendi Türkçe sesi
 * okur (ücretsiz). Ekrandan çıkınca susar.
 */
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';

import { sesAcikOku, sesAcikYaz } from '@/lib/mulakat-kayit';

export type SoruSesi = {
  konusuyor: boolean;
  /** Soru bir kez soruldu ya da geçildi; süre bundan sonra işler. */
  soruldu: boolean;
  /** Sorular kendiliğinden seslendirilsin mi (telefonda saklanır). */
  acik: boolean;
  sor: () => void;
  sus: () => void;
  acKapa: () => void;
};

export function useSoruSesi(soru: string): SoruSesi {
  const [acik, setAcik] = useState(true);
  const [konusuyor, setKonusuyor] = useState(false);
  const [soruldu, setSoruldu] = useState(false);
  const tur = useRef(0);
  const zaman = useRef<ReturnType<typeof setTimeout> | null>(null);

  const bitti = useCallback((t: number) => {
    if (t !== tur.current) return;
    if (zaman.current) clearTimeout(zaman.current);
    setKonusuyor(false);
    setSoruldu(true);
  }, []);
  const sus = useCallback(() => {
    void Speech.stop();
    bitti(tur.current);
    tur.current += 1;
  }, [bitti]);
  const sor = useCallback(() => {
    void Speech.stop();
    const t = ++tur.current;
    setKonusuyor(true);
    const bit = () => bitti(t);
    // Telefonda Türkçe ses yoksa bitiş haberi gelmeyebilir; süre sayacı beklemesin.
    zaman.current = setTimeout(bit, 4000 + soru.length * 110);
    Speech.speak(soru, { language: 'tr-TR', rate: 0.95, onDone: bit, onError: bit });
  }, [soru, bitti]);

  useEffect(() => {
    let z: ReturnType<typeof setTimeout>;
    let iptal = false;
    void sesAcikOku().then((a) => {
      if (iptal) return;
      setAcik(a);
      if (a) z = setTimeout(sor, 500);
      else setSoruldu(true);
    });
    return () => {
      iptal = true;
      clearTimeout(z);
      tur.current += 1;
      if (zaman.current) clearTimeout(zaman.current);
      void Speech.stop();
    };
  }, [sor]);
  const acKapa = () => {
    void sesAcikYaz(!acik);
    setAcik(!acik);
    if (acik) sus();
    else sor();
  };
  return { konusuyor, soruldu, acik, sor, sus, acKapa };
}
