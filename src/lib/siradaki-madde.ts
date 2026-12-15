import { getBolumler, getCardsByBolum } from '@/db/database';

/** Kanunun sıradaki maddesi: çalışılmamış kartı olan ilk bölümün adı (hepsi bittiyse null). */
export async function siradakiMadde(lawId: number): Promise<string | null> {
  const bolumler = await getBolumler(lawId);
  for (const b of bolumler.slice(0, 250)) {
    const kartlar = await getCardsByBolum(b.id);
    if (kartlar.some((k) => k.kutu < 1)) return b.ad;
  }
  return null;
}
