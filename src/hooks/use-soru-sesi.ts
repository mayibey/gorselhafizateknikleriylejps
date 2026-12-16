/**
 * KOMİSYON SORUYU SESLİ SORAR (16 Ara 2026, başkan). Sorunun hazır sesi (kovada `mulakat/`) çalar;
 * inmezse telefonun kendi Türkçe sesi okur. Ekrandan çıkınca susar.
 */
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';

import { MULAKAT_SESLERI } from '../assets/mulakat-sesleri';
import { MULAKAT_VIDEOLARI } from '../assets/mulakat-videolari';
import { imzaliDinle } from '@/lib/imzali-cache';
import { sesAcikOku, sesAcikYaz } from '@/lib/mulakat-kayit';
import { kovaSesKaynak } from '@/lib/ses-kaynak';

/** Hazır sesin adresi bu sürede gelmezse telefonun sesi okur. */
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
  // Branşa göre değişen soruların sonundaki "(Jandarma)" okunmaz, ses ortaktır.
  const dosya = MULAKAT_SESLERI[soru.replace(/ \([^)]*\)$/, '')];
  const yol = dosya ? `mulakat/${dosya}.mp3` : null;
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
    const telefon = () => {
      if (t !== no.current) return;
      temizle.current?.();
      // Telefonda Türkçe ses yoksa bitiş haberi gelmeyebilir; süre sayacı beklemesin.
      const z = setTimeout(bit, 4000 + soru.length * 110);
      temizle.current = () => clearTimeout(z);
      setYedek(true);
      setTur('telefon');
      Speech.speak(soru, { language: 'tr-TR', rate: 0.95, onDone: bit, onError: bit });
    };
    if (!yol) return telefon();
    setTur('bekle');
    const dene = () => {
      const k = t === no.current ? kovaSesKaynak(yol) : null;
      if (!k) return false;
      temizle.current?.();
      // Ses inmez ya da bitiş haberi gelmezse takılma.
      const z = setTimeout(bit, 6000 + soru.length * 120);
      const bitis = calar.addListener('playbackStatusUpdate', (d) => d.didJustFinish && bit());
      temizle.current = () => {
        clearTimeout(z);
        bitis.remove();
      };
      setYedek(false);
      setTur('hazir');
      calar.replace(k);
      calar.play();
      return true;
    };
    if (dene()) return;
    const birak = imzaliDinle(() => void dene());
    const z = setTimeout(telefon, BEKLE_MS);
    temizle.current = () => {
      birak();
      clearTimeout(z);
    };
  }, [durdur, sus, calar, soru, yol]);

  useEffect(() => {
    let z: ReturnType<typeof setTimeout>;
    let iptal = false;
    if (yol) kovaSesKaynak(yol); // adresi şimdiden istet
    void sesAcikOku().then((a) => {
      if (iptal) return;
      setAcik(a);
      if (a) z = setTimeout(sor, 500);
      else setSoruldu(true);
    });
    return () => {
      iptal = true;
      clearTimeout(z);
      durdur();
    };
  }, [sor, durdur, yol]);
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
