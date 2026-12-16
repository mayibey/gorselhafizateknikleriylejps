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
  baslat: () => Promise<void>;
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
  const seviye = useRef<number[]>([]);
  const dosya = useRef<string | null>(null);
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
      calar.replace({ uri: dosya.current });
      setOlcum(sesiOlc(seviye.current, OLC_MS / 1000, OLC_ARALIK));
      setDurum('hazir');
    } catch {
      void normalMod();
      setDurum('bos');
      setHata('Kayıt alınamadı. Bir daha dene.');
    }
  }, [kaydedici, calar]);

  const baslat = useCallback(async () => {
    if (mesgul.current || suruyor.current) return;
    mesgul.current = true;
    setHata(null);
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
      sil(dosya.current);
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
      seviye.current = [];
      setOlcum(null);
      setSaniye(0);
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
    const bas = Date.now();
    const z = setInterval(() => setSaniye(Math.floor((Date.now() - bas) / 1000)), 250);
    const o = setInterval(() => {
      if (!suruyor.current) return;
      try {
        const m = kaydedici.getStatus().metering;
        if (typeof m === 'number' && Number.isFinite(m)) seviye.current.push(Math.max(-80, m));
      } catch {
        // ölçüm alınamazsa kayıt sürer
      }
    }, OLC_MS);
    // Uygulama arkaya giderse kayıt yarım kalmasın, o ana kadarki dinlenebilsin.
    const a = AppState.addEventListener('change', (x) => {
      if (x === 'background') void bitir();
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
    };
  }, []);

  const oynat = () => {
    if (calma.playing) return calar.pause();
    if (calma.didJustFinish || (calma.duration > 0 && calma.currentTime >= calma.duration - 0.1)) {
      void calar.seekTo(0).then(() => calar.play());
      return;
    }
    calar.play();
  };
  return { durum, saniye, caliyor: calma.playing, hata, metin: null, olcum, dinlenir: durum === 'hazir', dosyalar: () => (dosya.current ? [dosya.current] : []), baslat, bitir, oynat };
}

/** Konuşma tanıma parçası varsa (1.0.48) kayıt yazıya da çevrilir. Seçim uygulama açılırken bir kez yapılır. */
export const useSesKaydi: () => SesKaydi = TANIMA_VAR ? useKonusmaKaydi : useYalnizKayit;

/** Bölüm açılırken telefonun mikrofon iznini ister; sonuç kayda basınca yeniden okunur. */
export const mikrofonIzniIste = (): Promise<unknown> => (TANIMA_VAR ? konusmaIzniIste() : requestRecordingPermissionsAsync()).catch(() => {});
