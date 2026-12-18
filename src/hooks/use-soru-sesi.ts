/**
 * KOMİSYON SORUYU SESLİ SORAR (16 Ara 2026, başkan). Sorunun hazır sesi (kovada `mulakat/`) çalar;
 * inmezse telefonun kendi Türkçe sesi okur. Ekrandan çıkınca susar.
 */
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { imzaliDinle } from '@/lib/imzali-cache';
import { sesAcikOku, sesAcikYaz } from '@/lib/mulakat-kayit';
import { soruDosyasi, soruSesiGetir, soruSesiHazirMi, videoGetir, videoHazirMi, videoVarMi, yarbayDosyasi } from '@/lib/mulakat-ses';
import { kovaSesKaynak } from '@/lib/ses-kaynak';

/** Hazır ses bu sürede inmezse telefonun sesi okur. */
const BEKLE_MS = 6000; // kayıtlı ses bu kadar beklenir, gelmezse soru yazılı kalır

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
  /** Video oynamaya hazır olunca çağrılır (KonusanUye); ses videoyu bekler ki dudaklar sese uysun. */
  videoHazir: (sn?: number) => void;
  /** Soruyu yarbay (kadın üye) soruyor; yüz buna göre seçilir. */
  yarbay: boolean;
};

/** Ses, videonun yüklenmesini en çok bu kadar bekler; video sonra gelirse sese yetişir. */
const VIDEO_BEKLE_MS = 5000;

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
  const videoYol = dosya && videoVarMi(dosya) ? `mulakat/${dosya}.mp4` : null;
  // Önce telefona inmiş video (ağsız oynar); 3 sn'de inmezse imzalı adresten akış yedeği.
  const [yerel, setYerel] = useState<string | null>(() => (dosya && videoYol ? videoHazirMi(dosya) : null));
  const [akisa, setAkisa] = useState(false);
  useEffect(() => {
    setAkisa(false);
    if (!dosya || !videoYol) return setYerel(null);
    const h = videoHazirMi(dosya);
    setYerel(h);
    if (h) return;
    let iptal = false;
    let akista = false;
    const z = setTimeout(() => {
      akista = true;
      if (!iptal) setAkisa(true);
    }, 3000);
    void videoGetir(dosya).then((v) => {
      if (iptal || akista) return; // akış başladıysa sonradan inen kopyaya geçilmez (video baştan başlardı)
      clearTimeout(z);
      if (v) setYerel(v);
      else setAkisa(true);
    });
    return () => {
      iptal = true;
      clearTimeout(z);
    };
  }, [dosya, videoYol]);
  const akisAdresi = useKovaAdresi(videoYol && akisa && !yerel ? videoYol : null);
  // Yerel videonun yanında akış adresi de gider: sayfa yerel kopyayı açamazsa (ör. eski iPhone) akışa geçer.
  // Adres sonradan gelse de değer değişmez (değişse video baştan yüklenirdi).
  const yerelVideo = useMemo(() => {
    if (!yerel || !videoYol) return null;
    const k = kovaSesKaynak(videoYol);
    return `${yerel}\n${k && typeof k !== 'number' ? k.uri : ''}`;
  }, [yerel, videoYol]);
  const video = yerelVideo ?? akisAdresi;
  const calar = useAudioPlayer(null);
  const calma = useAudioPlayerStatus(calar);
  const [acik, setAcik] = useState(true);
  const [tur, setTur] = useState<'yok' | 'bekle' | 'hazir' | 'telefon'>('yok');
  const [yedek, setYedek] = useState(false);
  const [soruldu, setSoruldu] = useState(false);
  const no = useRef(0);
  const temizle = useRef<(() => void) | null>(null);
  const videoYuklu = useRef(!videoYol);
  const videoBekleyen = useRef<((sn?: number) => void) | null>(null);
  useEffect(() => {
    videoYuklu.current = !videoYol;
  }, [videoYol]);
  const videoHazir = useCallback((sn?: number) => {
    videoYuklu.current = true;
    const f = videoBekleyen.current;
    videoBekleyen.current = null;
    f?.(sn);
  }, []);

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
    // ROBOT SES YOK (17 Ara, başkan: "kadın sesi robot olmuş, adam başladı kadına döndü"): kayıtlı ses gelmezse
    // telefonun sesi ve yedek resim KULLANILMAZ; soru yazılı kalır, süre başlar.
    const telefon = () => {
      if (t !== no.current || telefonda) return;
      telefonda = true;
      temizle.current?.();
      sus();
    };
    if (!dosya) return telefon();
    const cal = (u: string) => {
      if (t !== no.current) return;
      temizle.current?.();
      // Ses çalmaz ya da bitiş haberi gelmezse takılma.
      const z = setTimeout(bit, 6000 + soru.length * 120 + VIDEO_BEKLE_MS);
      const bitis = calar.addListener('playbackStatusUpdate', (d) => d.didJustFinish && bit());
      let bekle: ReturnType<typeof setTimeout> | undefined;
      temizle.current = () => {
        clearTimeout(z);
        clearTimeout(bekle);
        videoBekleyen.current = null;
        bitis.remove();
      };
      setYedek(false);
      calar.replace({ uri: u }); // ses şimdiden yüklensin, video hazır olunca hemen başlasın
      const oynat = () => {
        if (t !== no.current) return;
        clearTimeout(bekle);
        videoBekleyen.current = null;
        setTur('hazir');
        calar.play();
      };
      // HAZIR OLMADAN BAŞLAMAZ (18 Ara, başkan iPhone: "ses önce geliyor, görüntü sonra, donuyor"): video telefonda
      // oynamaya hazır olana kadar (UyeVideosu 'yuklendi') ses de başlamaz, en çok 5 sn beklenir. Hazır olunca ses çalar,
      // video aynı anda baştan oynar (atlamadan); küçük fark hızla kapanır. Videosu olmayan soruda ses hemen çalar.
      if (!videoYol || videoYuklu.current) return oynat();
      videoBekleyen.current = oynat;
      bekle = setTimeout(oynat, VIDEO_BEKLE_MS);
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
    // Ses henüz çalmıyorsa -1: video sese göre ayarlanmaz.
    konum: () => (calar.playing ? calar.currentTime : -1),
    videoHazir,
    yarbay: yarbayDosyasi(dosya),
  };
}
