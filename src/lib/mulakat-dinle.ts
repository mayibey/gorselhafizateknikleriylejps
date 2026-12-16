/**
 * CEVABI YAPAY ZEKÂYA DİNLETME (16 Ara 2026, başkan onayı). `mulakat-dinle` bayrağı açıksa kayıt sunucumuz
 * üzerinden Google'a gider, yazısı ve değerlendirmesi döner. Ses bizde saklanmaz. İnternet yoksa, sınır
 * dolduysa ya da sunucu cevap vermezse null döner ve telefondaki değerlendirme (mulakat-puan) kullanılır.
 */
import * as FileSystem from 'expo-file-system/legacy';

import type { CevapPuani } from './mulakat-puan';
import { supabase } from './supabase';

export type Dinleme = { sessiz: true } | { sessiz: false; metin: string; puan: CevapPuani };
type Soru = { soru: string; ornek: string; noktalar: { ad: string }[] };

const TUR: Record<string, string> = { m4a: 'audio/mp4', mp4: 'audio/mp4', aac: 'audio/aac', wav: 'audio/wav' };
const EN_COK_MS = 50_000;

export async function cevabiDinlet(kart: Soru, dosyalar: string[]): Promise<Dinleme | null> {
  const tur = TUR[dosyalar[0]?.split('.').pop()?.toLowerCase() ?? ''];
  if (!supabase || !tur) return null;
  try {
    const sesler = await Promise.all(dosyalar.map((u) => FileSystem.readAsStringAsync(u, { encoding: 'base64' })));
    const cevap = await Promise.race([
      supabase.functions.invoke<{ sonuc: (Omit<CevapPuani, 'etiket'> & { metin: string }) | null }>('mulakat-degerlendir', {
        body: { soru: kart.soru, ornek: kart.ornek, noktalar: kart.noktalar.map((x) => x.ad), sesler, tur },
      }),
      new Promise<null>((r) => setTimeout(() => r(null), EN_COK_MS)),
    ]);
    if (!cevap || cevap.error || !cevap.data || cevap.data.sonuc === undefined) return null;
    const s = cevap.data.sonuc;
    if (!s) return { sessiz: true };
    return { sessiz: false, metin: s.metin, puan: { toplam: s.toplam, etiket: 'Cevap puanı', soz: s.soz, guclu: s.guclu, eksik: s.eksik, ekle: s.ekle, dinlendi: true } };
  } catch {
    return null;
  }
}
