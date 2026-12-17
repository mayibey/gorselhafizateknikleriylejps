/**
 * YALNIZ DENEME PAKETİ (EXPO_PUBLIC_SAHTE_TANIMA=1). Mikrofonu olmayan bilgisayardaki emülatörde mülakatı denemek için
 * telefonun konuşma tanımasını taklit eder: deneme sunucusundaki sıradaki cümleyi kelime kelime "duyar".
 * Android'deki gibi: konuşma bitince kesin sonuç gelir, 5 sn sessizlikte tanıma kendiliğinden kapanır ("end").
 * Mağaza paketinde bu dosya hiç çalışmaz.
 */
import { SUPABASE_URL } from '@/constants/config';

type Dinleyici = (e: any) => void;
const D = new Map<string, Set<Dinleyici>>();
const yay = (ad: string, e: unknown = {}) => D.get(ad)?.forEach((f) => f(e));
let calisiyor = false;
let zaman: ReturnType<typeof setInterval> | null = null;
let ara = '';
let sessiz = 0;
let kelimeler: string[] = [];

function kapat(ad: 'end' | 'stop') {
  if (!calisiyor) return;
  if (ara) yay('result', { results: [{ transcript: ara }], isFinal: true });
  ara = '';
  calisiyor = false;
  if (zaman) clearInterval(zaman);
  zaman = null;
  setTimeout(() => yay('end'), ad === 'stop' ? 300 : 50);
}

export const SahteTanima = {
  requestPermissionsAsync: async () => ({ granted: true }),
  supportsRecording: () => false,
  supportsOnDeviceRecognition: () => false,
  addListener: (ad: string, f: Dinleyici) => {
    if (!D.has(ad)) D.set(ad, new Set());
    D.get(ad)!.add(f);
    return { remove: () => D.get(ad)?.delete(f) };
  },
  start: () => {
    calisiyor = true;
    ara = '';
    sessiz = 0;
    kelimeler = [];
    yay('start');
    let adim = 0;
    zaman = setInterval(() => {
      if (!calisiyor) return;
      adim += 1;
      if (kelimeler.length) {
        const k = kelimeler.shift()!;
        ara = ara ? `${ara} ${k}` : k;
        sessiz = 0;
        yay('volumechange', { value: 6 });
        yay('result', { results: [{ transcript: ara }], isFinal: false });
        if (!kelimeler.length) {
          yay('result', { results: [{ transcript: ara }], isFinal: true });
          ara = '';
        }
        return;
      }
      sessiz += 1;
      yay('volumechange', { value: -2 });
      if (adim % 2 === 0)
        void fetch(`${SUPABASE_URL}/sahte-konusma`)
          .then((r) => r.json())
          .then((j: { metin?: string }) => {
            if (j.metin && calisiyor) kelimeler = j.metin.trim().split(/\s+/);
          })
          .catch(() => {});
      if (sessiz * 300 >= 5000) kapat('end');
    }, 300);
  },
  stop: () => kapat('stop'),
  abort: () => kapat('end'),
};
