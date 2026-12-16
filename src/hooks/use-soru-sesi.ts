/**
 * KOMİSYON SORUYU SESLİ SORAR (16 Ara 2026, başkan). Sorunun hazır sesi (kovada `mulakat/`) çalar;
 * inmezse telefonun kendi Türkçe sesi okur. Ekrandan çıkınca susar.
 */
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';

import { MULAKAT_VIDEOLARI } from '../assets/mulakat-videolari';
import { imzaliDinle } from '@/lib/imzali-cache';
import { sesAcikOku, sesAcikYaz } from '@/lib/mulakat-kayit';
import { soruDosyasi, soruSesiGetir, soruSesiHazirMi } from '@/lib/mulakat-ses';
import { kovaSesKaynak } from '@/lib/ses-kaynak';

/** Hazır ses bu sürede inmezse telefonun sesi okur. */
const BEKLE_MS = 3000;

export type SoruSesi = {
  konusuyor: boolean;
  /** Telefonun sesi okuyor; o ses çoğunlukla kadın sesi olduğu için soruyu kadın üye sorar. */
  yedek: boolean;
  /** Soru bir kez soruldu ya da geçildi; süre bundan sonra işler. */
  soruldu: boolean;
  /** Sorular kendiliğinden seslendirilsin mi (telefonda saklanır). */
  acik: boolean;
  sor: () => void;
  sus: () => void;
  acKapa: () => void;
  /** Bu sorunun konuşan videosu hazırsa adresi; sesle aynı anda başlar. */
  video: string | null;
  /** Çalan sesin yeri, saniye. */
  konum: () => number;
};

/** Kovadaki dosyanın adresi; imzalı adres gelince dolar. */
function useKovaAdresi(yol: string | null): string | null {
  const [adres, setAdres] = useState<string | null>(null);
  useEffect(() => {
    if (!yol) return;
    const bak = () => {
      const k = kovaSesKaynak(yol);
      if (!k || typeof k === 'number') return false;
      setAdres((o) => o ?? k.uri);
      return true;
    };
    const birak = bak() ? undefined : imzaliDinle(() => void bak());
    return () => {
      birak?.();
      setAdres(null);
    };
  }, [yol]);
  return adres;
}

export function useSoruSesi(soru: string): SoruSesi {
  const dosya = soruDosyasi(soru);
  const videoYol = dosya && MULAKAT_VIDEOLARI.has(dosya) ? `mulakat/${dosya}.mp4` : null;
  const video = useKovaAdresi(videoYol);
  const calar = useAudioPlayer(null);
  const calma = useAudioPlayerStatus(calar);
  const [acik, setAcik] = useState(true);
  const [tur, setTur] = useState<'yok' | 'bekle' | 'hazir' | 'telefon'>('yok');
  const [yedek, setYedek] = useState(false);
  const [soruldu, setSoruldu] = useState(false);
  const no = useRef(0);
  const temizle = useRef<(() => void) | null>(null);

  const durdur = useCallback(() => {
    no.current += 1;
    temizle.current?.();
    temizle.current = null;
    void Speech.stop();
    try {
      calar.pause();
    } catch {
      // ekran kapanırken oynatıcı bırakılmış olabilir
    }
  }, [calar]);
  const sus = useCallback(() => {
    durdur();
    setTur('yok');
    setSoruldu(true);
  }, [durdur]);

  const sor = useCallback(() => {
    durdur();
    const t = no.current;
    const bit = () => {
      if (t === no.current) sus();
    };
    let telefonda = false;
    const telefon = () => {
      if (t !== no.current || telefonda) return;
      telefonda = true;
      temizle.current?.();
      // Telefonda Türkçe ses yoksa bitiş haberi gelmeyebilir; süre sayacı beklemesin.
      const z = setTimeout(bit, 4000 + soru.length * 110);
      temizle.current = () => clearTimeout(z);
      setYedek(true);
      setTur('telefon');
      Speech.speak(soru, { language: 'tr-TR', rate: 0.95, onDone: bit, onError: bit });
    };
    if (!dosya) return telefon();
    const cal = (u: string) => {
      if (t !== no.current) return;
      temizle.current?.();
      // Ses çalmaz ya da bitiş haberi gelmezse takılma.
      const z = setTimeout(bit, 6000 + soru.length * 120);
      const bitis = calar.addListener('playbackStatusUpdate', (d) => d.didJustFinish && bit());
      temizle.current = () => {
        clearTimeout(z);
        bitis.remove();
      };
      setYedek(false);
      setTur('hazir');
      calar.replace({ uri: u });
      calar.play();
    };
    const hazir = soruSesiHazirMi(dosya);
    if (hazir) return cal(hazir);
    setTur('bekle');
    const z = setTimeout(telefon, BEKLE_MS);
    temizle.current = () => clearTimeout(z);
    void soruSesiGetir(dosya).then((u) => {
      if (t !== no.current || telefonda) return;
      if (u) cal(u);
      else telefon();
    });
  }, [durdur, sus, calar, soru, dosya]);

  useEffect(() => {
    let z: ReturnType<typeof setTimeout>;
    let iptal = false;
    if (dosya) void soruSesiGetir(dosya); // ses şimdiden insin
    void sesAcikOku().then((a) => {
      if (iptal) return;
      setAcik(a);
      if (a) z = setTimeout(sor, 60); // ekran çizilsin, soru hemen başlasın
      else setSoruldu(true);
    });
    return () => {
      iptal = true;
      clearTimeout(z);
      durdur();
    };
  }, [sor, durdur, dosya]);
  const acKapa = () => {
    void sesAcikYaz(!acik);
    setAcik(!acik);
    if (acik) sus();
    else sor();
  };
  return {
    konusuyor: tur === 'telefon' || (tur === 'hazir' && calma.playing),
    yedek,
    soruldu,
    acik,
    sor,
    sus,
    acKapa,
    video,
    konum: () => calar.currentTime,
  };
}
