/**
 * KONUŞMAYI YAZIYA ÇEVİREN KAYIT (16 Ara 2026, başkan: "sistem konuşmaları puanlasın"). 1.0.48 ile gelir.
 * Telefonun kendi konuşma tanımasını kullanır, ücretsizdir. Ses bizim sunucumuza gitmez; tanımayı
 * telefonun üreticisi (Apple ya da Google) yapar, telefon destekliyorsa iPhone'da cihazın içinde.
 * Ses dosyası telefonda kalır, ekrandan çıkınca silinir. Eski sürümde parça yoktur, TANIMA_VAR false olur.
 */
import { requireOptionalNativeModule } from 'expo-modules-core';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { BOS_KONUSMA, kapat, konusmaMetni, sonucEkle, type Konusma } from '@/lib/konusma-metni';
import { ozellikBellekte } from '@/lib/ozellik';
import { sesiOlc, type SesOlcumu } from '@/lib/ses-olcumu';
import type { SesKaydi } from './use-ses-kaydi';

type Modul = typeof import('expo-speech-recognition').ExpoSpeechRecognitionModule;
export const TANIMA_VAR = Platform.OS !== 'web' && requireOptionalNativeModule('ExpoSpeechRecognition') != null;
// Paket, yerel parça yokken içe aktarılınca hata verir; yalnız varsa yüklenir.
const M: Modul | null = TANIMA_VAR ? (require('expo-speech-recognition') as { ExpoSpeechRecognitionModule: Modul }).ExpoSpeechRecognitionModule : null;

export const konusmaIzniIste = async (): Promise<void> => void (await M?.requestPermissionsAsync());
const sil = (l: string[]) => l.forEach((u) => void FileSystem.deleteAsync(u, { idempotent: true }).catch(() => {}));
const normalMod = () => setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true, shouldPlayInBackground: false }).catch(() => {});
/** Bu hatalarda konuşma sürüyor sayılır, tanıma yeniden açılır. */
const OLC_MS = 100;
const GECICI = new Set(['no-speech', 'speech-timeout', 'nomatch', 'aborted']);

/** Telefon seviyeyi düzenli aralıkla göndermeyebilir; eşit adımlara yerleştirilir, boşluk sessiz sayılır. */
function olc(l: { t: number; v: number }[]): SesOlcumu | null {
  if (l.length < 10) return null;
  const bas = l[0].t;
  const dizi = new Array<number>(Math.floor((l[l.length - 1].t - bas) / OLC_MS) + 1).fill(-2);
  for (const x of l) dizi[Math.floor((x.t - bas) / OLC_MS)] = x.v;
  for (let i = 1; i < dizi.length; i++) if (dizi[i] === -2 && dizi[i + 1] !== -2 && dizi[i + 1] !== undefined) dizi[i] = dizi[i - 1];
  return sesiOlc(dizi, OLC_MS / 1000, 2.5);
}

/**
 * MÜLAKAT KELİMELERİ (17 Ara, Fırat: "MEBS diyorum MEB yazıyor, teğmen diyorum teyim yazdı").
 * Ses tanımaya bu kelimelerin geçebileceği söylenir; Android 13+ ve iPhone kullanır, eski Android yok sayar.
 */
const KELIMELER = [
  'Jandarma', 'Sahil Güvenlik', 'MEBS', 'astsubay', 'uzman çavuş', 'uzman erbaş', 'sözleşmeli', 'subay', 'teğmen', 'asteğmen', 'üsteğmen', 'yüzbaşı',
  'binbaşı', 'yarbay', 'albay', 'çavuş', 'onbaşı', 'astsubay çavuş', 'astsubay üstçavuş', 'astsubay başçavuş', 'astsubay kıdemli başçavuş', 'kıdemli',
  'karakol', 'karakol komutanı', 'tim komutanı', 'bölük', 'tabur', 'alay', 'tugay', 'il jandarma komutanlığı', 'ilçe jandarma komutanlığı', 'komutanım',
  'komisyon', 'mülakat', 'personel', 'muhabere', 'elektronik', 'bilgi sistemleri', 'havacılık', 'harita', 'ikmal', 'bakım', 'maliye', 'asayiş', 'terörle mücadele',
  'operasyon', 'nöbet', 'devriye', 'emir komuta', 'disiplin', 'Atatürk', 'Kurtuluş Savaşı', 'Anayasa', 'TSK', 'JASAT', 'JÖAK', 'JAK', 'Çanakkale', 'Sakarya',
];

export function useKonusmaKaydi(): SesKaydi {
  const calar = useAudioPlayer(null);
  const calma = useAudioPlayerStatus(calar);
  const [durum, setDurum] = useState<SesKaydi['durum']>('bos');
  const [saniye, setSaniye] = useState(0);
  const [hata, setHata] = useState<string | null>(null);
  const [metin, setMetin] = useState('');
  const [olcum, setOlcum] = useState<SesOlcumu | null>(null);
  const seviye = useRef<{ t: number; v: number }[]>([]);
  const konusma = useRef<Konusma>(BOS_KONUSMA);
  const dosyalar = useRef<string[]>([]);
  const [parca, setParca] = useState(-1);
  const [kesildi, setKesildi] = useState(false);
  /** Devam edilince aradaki boşluk duraklama sayılmasın diye zaman kaydırılır. */
  const kayma = useRef(0);
  const sure0 = useRef(0);
  const sonSaniye = useRef(0);
  const istenen = useRef(false);
  const cihazda = useRef(Platform.OS === 'ios');
  const ustUste = useRef(0);
  const mesgul = useRef(false);
  const zaman = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ac = useCallback(() => {
    if (!M) return;
    M.start({
      lang: 'tr-TR',
      interimResults: true,
      continuous: true,
      addsPunctuation: false,
      volumeChangeEventOptions: { enabled: true, intervalMillis: OLC_MS },
      maxAlternatives: 1,
      contextualStrings: KELIMELER,
      requiresOnDeviceRecognition: cihazda.current && M.supportsOnDeviceRecognition(),
      recordingOptions: M.supportsRecording() ? { persist: true, outputSampleRate: 16000, outputEncoding: 'pcmFormatInt16' } : undefined,
    });
  }, []);

  const tamamla = useCallback(() => {
    istenen.current = false;
    if (zaman.current) clearTimeout(zaman.current);
    konusma.current = kapat(konusma.current);
    setMetin(konusmaMetni(konusma.current));
    void normalMod();
    setOlcum(olc(seviye.current));
    setDurum('hazir');
  }, []);

  useEffect(() => {
    if (!M) return;
    const yaz = () => setMetin(konusmaMetni(konusma.current));
    const abone = [
      M.addListener('result', (e) => {
        const t = e.results[0]?.transcript ?? '';
        if (!t) return;
        ustUste.current = 0;
        konusma.current = sonucEkle(konusma.current, t, e.isFinal);
        yaz();
      }),
      M.addListener('volumechange', (e) => {
        seviye.current.push({ t: Date.now() - kayma.current, v: e.value });
      }),
      M.addListener('audioend', (e) => {
        if (e.uri) dosyalar.current = [...dosyalar.current, e.uri];
      }),
      M.addListener('error', (e) => {
        if (!istenen.current || GECICI.has(e.error)) return;
        // Telefonda Türkçe tanıma yüklü değilse aynı iş internet üzerinden denenir.
        if (cihazda.current) {
          cihazda.current = false;
          return;
        }
        istenen.current = false;
        const neden = ozellikBellekte('teshis') ? ` (${e.error}: ${e.message.slice(0, 120)})` : '';
        setHata(
          e.error === 'network'
            ? `İnternet olmadan konuşman yazıya çevrilemiyor. Bağlanınca bir daha dene.${neden}`
            : `Konuşman yazıya çevrilemedi. Bir daha dene ya da cevabını aşağıya yaz.${neden}`,
        );
      }),
      M.addListener('end', () => {
        konusma.current = kapat(konusma.current);
        yaz();
        if (istenen.current && ustUste.current < 5) {
          // Sessizlikte ya da süre sınırında telefon tanımayı kapatır; sen bitirene dek sürer.
          ustUste.current += 1;
          zaman.current = setTimeout(() => istenen.current && ac(), 250);
        } else tamamla();
      }),
    ];
    return () => {
      istenen.current = false;
      if (zaman.current) clearTimeout(zaman.current);
      abone.forEach((a) => a.remove());
      M.abort();
      void normalMod();
      sil(dosyalar.current);
    };
  }, [ac, tamamla]);

  const bitir = useCallback(async () => {
    if (!M || !istenen.current) return;
    istenen.current = false;
    if (zaman.current) clearTimeout(zaman.current);
    M.stop();
    // Bazı telefonlarda kapanış haberi gelmiyor; ekran kayıtta takılı kalmasın.
    zaman.current = setTimeout(tamamla, 1500);
  }, [tamamla]);

  const baslat = useCallback(async (devam = false) => {
    if (!M || mesgul.current || istenen.current) return;
    mesgul.current = true;
    setHata(null);
    setKesildi(false);
    try {
      const izin = await M.requestPermissionsAsync();
      if (!izin.granted) {
        setHata('Mikrofon ya da konuşma tanıma izni kapalı. Telefonunun Ayarlar bölümünden uygulamaya izin verebilirsin.');
        return;
      }
      if (zaman.current) clearTimeout(zaman.current);
      calar.pause();
      await new Promise((r) => setTimeout(r, 350));
      if (!devam) {
        sil(dosyalar.current);
        dosyalar.current = [];
        konusma.current = BOS_KONUSMA;
        setMetin('');
        seviye.current = [];
        kayma.current = 0;
        sure0.current = 0;
      } else {
        const son = seviye.current[seviye.current.length - 1];
        kayma.current = son ? Date.now() - son.t - OLC_MS : 0;
        sure0.current = sonSaniye.current;
      }
      setOlcum(null);
      setParca(-1);
      ustUste.current = 0;
      istenen.current = true;
      setSaniye(sure0.current);
      setDurum('kayit');
      ac();
    } catch {
      istenen.current = false;
      setDurum('bos');
      setHata('Mikrofon açılamadı. Bir daha dene.');
    } finally {
      mesgul.current = false;
    }
  }, [calar, ac]);

  useEffect(() => {
    if (durum !== 'kayit') return;
    const bas = Date.now() - sure0.current * 1000;
    const z = setInterval(() => {
      sonSaniye.current = Math.floor((Date.now() - bas) / 1000);
      setSaniye(sonSaniye.current);
    }, 250);
    // Telefon çalar ya da başka uygulama açılırsa o ana kadarki konuşma kalır; dönünce devam edilebilir.
    const a = AppState.addEventListener('change', (x) => {
      if (x !== 'background' || !istenen.current) return;
      setKesildi(true);
      void bitir();
    });
    return () => {
      clearInterval(z);
      a.remove();
    };
  }, [durum, bitir]);

  // Tanıma arada yeniden açıldıysa kayıt birkaç dosyadır; sırayla çalınır.
  const cal = useCallback(
    (i: number) => {
      const u = dosyalar.current[i];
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
  // Android 12 ve öncesinde yazıya çevirirken ses dosyası tutulamaz; o durumda dinleme düğmesi çıkmaz.
  const dinlenir = durum === 'hazir' && !!M?.supportsRecording();
  return { durum, saniye, caliyor: calma.playing, hata, metin, olcum, dinlenir, dosyalar: () => dosyalar.current, kesildi, baslat, bitir, oynat };
}
