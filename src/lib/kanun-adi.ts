import { DUELLO_KANUNLAR } from '@/lib/er-meydani-mantik';

/** "5237 sayılı Türk Ceza Kanunu" → "Türk Ceza Kanunu". */
export function kisaAd(ad: string): string {
  return ad.replace(/^\d+\s+sayılı\s+/i, '');
}

/** Dar satırlar için kısa ad: müşterekte "Disiplin (7068)", branşta parantezsiz tam ad. */
const KISA_AD = new Map(DUELLO_KANUNLAR.filter((k) => k.blok === 'müşterek').map((k) => [k.id, k.ad]));
export function darAd(lawId: number, ad: string): string {
  return kisaAd(KISA_AD.get(lawId) ?? ad.replace(/\s*\(.*$/, ''));
}
