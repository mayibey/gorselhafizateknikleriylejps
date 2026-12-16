/**
 * ANLIK SES KAYDI (16 Ara 2026, mülakat): kaydet, dinle, ekrandan çıkınca sil. Sunucuya gitmez, saklanmaz.
 * iPhone paketinde mikrofon izni var. Android paketinde RECORD_AUDIO çıkarılmış durumda
 * (plugins/withRemovedPermissions.js), o yüzden orada kapalı; açmak yeni mağaza sürümü ister.
 */
import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus, useAudioRecorder } from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

export const KAYIT_VAR = Platform.OS !== 'android';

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
  baslat: () => Promise<void>;
  bitir: () => Promise<void>;
  oynat: () => void;
};

export function useSesKaydi(): SesKaydi {
  const kaydedici = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const calar = useAudioPlayer(null);
  const calma = useAudioPlayerStatus(calar);
  const [durum, setDurum] = useState<SesKaydi['durum']>('bos');
  const [saniye, setSaniye] = useState(0);
  const [hata, setHata] = useState<string | null>(null);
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
      calar.pause();
      sil(dosya.current);
      dosya.current = null;
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true, shouldPlayInBackground: false });
      await kaydedici.prepareToRecordAsync();
      dosya.current = kaydedici.uri;
      if (kapandi.current) {
        void normalMod();
        sil(dosya.current);
        return;
      }
      kaydedici.record();
      suruyor.current = true;
      setSaniye(0);
      setDurum('kayit');
    } catch {
      void normalMod();
      setDurum('bos');
      setHata('Mikrofon açılamadı. Bir daha dene.');
    } finally {
      mesgul.current = false;
    }
  }, [kaydedici, calar]);

  useEffect(() => {
    if (durum !== 'kayit') return;
    const bas = Date.now();
    const z = setInterval(() => setSaniye(Math.floor((Date.now() - bas) / 1000)), 250);
    // Uygulama arkaya giderse kayıt yarım kalmasın, o ana kadarki dinlenebilsin.
    const a = AppState.addEventListener('change', (x) => {
      if (x === 'background') void bitir();
    });
    return () => {
      clearInterval(z);
      a.remove();
    };
  }, [durum, bitir]);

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
  return { durum, saniye, caliyor: calma.playing, hata, baslat, bitir, oynat };
}
