/**
 * ANLIK SES KAYDI (16 Ara 2026, mülakat): kaydet, dinle, ekrandan çıkınca sil. Sunucuya gitmez, saklanmaz.
 * iPhone paketinde mikrofon izni eskiden beri var. Android'de izin 1.0.48 ile geldi; daha eski
 * Android sürümlerinde kayıt kartı gizlenir.
 */
import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus, useAudioRecorder } from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { ozellikBellekte, useKisiselOzellik } from '@/lib/ozellik';
import { sesiOlc, type SesOlcumu } from '@/lib/ses-olcumu';
import { surumEnAz } from '@/lib/surum-en-az';

import { konusmaIzniIste, TANIMA_VAR, useKonusmaKaydi } from './use-konusma-kaydi';

export const KAYIT_VAR = Platform.OS !== 'android' || surumEnAz('1.0.48');

const bekle = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** Mikrofon ilk denemede açılmazsa son denemede en sade ayar (tek kanal) kullanılır. */
const AYAR = { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true };
const SADE = { ...AYAR, numberOfChannels: 1, bitRate: 64000 };
const OLC_MS = 100;
/** Kısık ortamda bile konuşma ile sessizlik arasında en az bu kadar dB fark olur. */
const OLC_ARALIK = 12;

const sil = (uri: string | null) => {
  if (uri && Platform.OS !== 'web') void FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => {});
};
/** Uygulamanın olağan ses ayarı (_layout ile aynı): kayıt kapalı, sessiz modda da çalar. */
const normalMod = () => setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true, shouldPlayInBackground: false }).catch(() => {});

export type SesKaydi = {
  durum: 'bos' | 'kayit' | 'hazir';
  saniye: number;
  caliyor: boolean;
  hata: string | null;
  /** Konuşmanın yazısı; yazıya çevirme yoksa null. */
  metin: string | null;
  /** Duraklama ve süre ölçümü; ses seviyesi alınamadıysa null. */
  olcum: SesOlcumu | null;
  /** Ses dosyası var mı (Kendini dinle). */
  dinlenir: boolean;
  /** Kaydın telefondaki dosyaları (yapay zekâya dinletmek için). */
  dosyalar: () => string[];
  /** Kayıt, uygulama arkaya gittiği için (telefon çaldı, başka uygulama açıldı) kesildi. */
  kesildi: boolean;
  /** `devam`: önceki kayıt silinmez, yeni konuşma arkasına eklenir. */
  baslat: (devam?: boolean) => Promise<void>;
  bitir: () => Promise<void>;
  oynat: () => void;
};

function useYalnizKayit(): SesKaydi {
  const kaydedici = useAudioRecorder(AYAR);
  const calar = useAudioPlayer(null);
  const calma = useAudioPlayerStatus(calar);
  useKisiselOzellik('teshis');
  const [durum, setDurum] = useState<SesKaydi['durum']>('bos');
  const [saniye, setSaniye] = useState(0);
  const [hata, setHata] = useState<string | null>(null);
  const [olcum, setOlcum] = useState<SesOlcumu | null>(null);
  const [kesildi, setKesildi] = useState(false);
  const [parca, setParca] = useState(-1);
  const seviye = useRef<number[]>([]);
  /** Bitmiş kayıt parçaları (devam edilince birden çok olur) ve şu an yazılan dosya. */
  const parcalar = useRef<string[]>([]);
  const dosya = useRef<string | null>(null);
  const sure0 = useRef(0);
  const sonSaniye = useRef(0);
  const suruyor = useRef(false);
  const mesgul = useRef(false);
  const kapandi = useRef(false);

  const bitir = useCallback(async () => {
    if (!suruyor.current) return;
    suruyor.current = false;
    try {
      await kaydedici.stop();
      dosya.current = kaydedici.uri ?? dosya.current;
      await normalMod();
      if (!dosya.current) throw new Error('dosya yok');
      if (!parcalar.current.includes(dosya.current)) parcalar.current = [...parcalar.current, dosya.current];
      dosya.current = null;
      setParca(-1);
      setOlcum(sesiOlc(seviye.current, OLC_MS / 1000, OLC_ARALIK));
      setDurum('hazir');
    } catch {
      void normalMod();
      setDurum('bos');
      setHata('Kayıt alınamadı. Bir daha dene.');
    }
  }, [kaydedici, calar]);

  const baslat = useCallback(async (devam = false) => {
    if (mesgul.current || suruyor.current) return;
    mesgul.current = true;
    setHata(null);
    setKesildi(false);
    try {
      const izin = await requestRecordingPermissionsAsync();
      if (!izin.granted) {
        setHata('Mikrofon izni kapalı. Telefonunun Ayarlar bölümünden uygulamaya mikrofon izni verebilirsin.');
        return;
      }
      if (kapandi.current) return;
      // expo-audio iPhone'da duraklatmadan 0,1 sn sonra ses oturumunu kapatıyor; kayıt o ana denk
      // gelirse açılamıyor. Çalan yoksa duraklatma, varsa oturumun kapanmasını bekle.
      if (calar.playing) {
        calar.pause();
        await bekle(350);
      }
      if (!devam || parcalar.current.length === 0) {
        parcalar.current.forEach(sil);
        parcalar.current = [];
        seviye.current = [];
        sure0.current = 0;
      } else sure0.current = sonSaniye.current;
      setParca(-1);
      dosya.current = null;
      for (let deneme = 1; ; deneme++) {
        try {
          await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: 'doNotMix', interruptionModeAndroid: 'doNotMix' });
          // Ayar burada yeniden verilir: kaydedici, mikrofon açıldıktan sonra temiz dosyayla kurulur.
          await kaydedici.prepareToRecordAsync(deneme < 3 ? AYAR : SADE);
          if (kapandi.current) break;
          kaydedici.record();
          break;
        } catch (e) {
          if (deneme >= 3 || kapandi.current) throw e;
          await bekle(400);
        }
      }
      dosya.current = kaydedici.uri;
      if (kapandi.current) {
        void normalMod();
        sil(dosya.current);
        return;
      }
      suruyor.current = true;
      setOlcum(null);
      setSaniye(sure0.current);
      setDurum('kayit');
    } catch (e) {
      void normalMod();
      setDurum('bos');
      // `teshis` bayrağı (yalnız başkan): telefonun verdiği gerçek neden de yazılır.
      const neden = ozellikBellekte('teshis') ? ` (${String((e as Error)?.message ?? e).slice(0, 160)})` : '';
      setHata(`Mikrofon açılamadı. Görüşmedeysen ya da başka bir uygulama mikrofonu kullanıyorsa kapat, bir daha dene.${neden}`);
    } finally {
      mesgul.current = false;
    }
  }, [kaydedici, calar]);

  useEffect(() => {
    if (durum !== 'kayit') return;
    const bas = Date.now() - sure0.current * 1000;
    const z = setInterval(() => {
      sonSaniye.current = Math.floor((Date.now() - bas) / 1000);
      setSaniye(sonSaniye.current);
    }, 250);
    const o = setInterval(() => {
      if (!suruyor.current) return;
      try {
        const m = kaydedici.getStatus().metering;
        if (typeof m === 'number' && Number.isFinite(m)) seviye.current.push(Math.max(-80, m));
      } catch {
        // ölçüm alınamazsa kayıt sürer
      }
    }, OLC_MS);
    // Uygulama arkaya giderse kayıt yarım kalmasın, o ana kadarki dinlenebilsin; dönünce devam edilebilir.
    const a = AppState.addEventListener('change', (x) => {
      if (x !== 'background' || !suruyor.current) return;
      setKesildi(true);
      void bitir();
    });
    return () => {
      clearInterval(z);
      clearInterval(o);
      a.remove();
    };
  }, [durum, bitir, kaydedici]);

  useEffect(() => {
    kapandi.current = false;
    return () => {
      kapandi.current = true;
      if (suruyor.current) {
        suruyor.current = false;
        void normalMod();
      }
      sil(dosya.current);
      parcalar.current.forEach(sil);
    };
  }, []);

  // Devam edilen kayıt birkaç dosyadır; sırayla çalınır.
  const cal = useCallback(
    (i: number) => {
      const u = parcalar.current[i];
      setParca(u ? i : -1);
      if (!u) return;
      calar.replace({ uri: u });
      calar.play();
    },
    [calar],
  );
  useEffect(() => {
    if (calma.didJustFinish && parca >= 0) cal(parca + 1);
  }, [calma.didJustFinish, parca, cal]);

  const oynat = () => {
    if (calma.playing) return calar.pause();
    if (parca >= 0) return calar.play();
    cal(0);
  };
  return { durum, saniye, caliyor: calma.playing, hata, metin: null, olcum, dinlenir: durum === 'hazir', dosyalar: () => parcalar.current, kesildi, baslat, bitir, oynat };
}

/** Konuşma tanıma parçası varsa (1.0.48) kayıt yazıya da çevrilir. Seçim uygulama açılırken bir kez yapılır. */
export const useSesKaydi: () => SesKaydi = TANIMA_VAR ? useKonusmaKaydi : useYalnizKayit;

/** Bölüm açılırken telefonun mikrofon iznini ister; sonuç kayda basınca yeniden okunur. */
export const mikrofonIzniIste = (): Promise<unknown> => (TANIMA_VAR ? konusmaIzniIste() : requestRecordingPermissionsAsync()).catch(() => {});
