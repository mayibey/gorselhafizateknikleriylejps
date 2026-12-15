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

/**
 * Düğüm etiketi: madde_no zaten kanun etiketini taşır ("TCK m.38", "4733 m.8") →
 * başına bir de "Madde" eklenince "Madde TCK m.38" gibi ÇİFT yazı çıkıyordu.
 * Buradan kısa ve tek biçim döner: "Madde 38" · "Madde Ek 1" · "Özet".
 */
export function kisaMaddeEtiket(maddeNo: string): string {
  const m = maddeNo.match(/m\.\s*((?:Ek|Geçici)\s+)?(\d+(?:\/[A-Za-zÇĞİÖŞÜçğıöşü])?)/i);
  if (m) return `Madde ${(m[1] ?? '').trim()} ${m[2]}`.replace(/\s+/g, ' ').trim();
  // Madde numarası olmayanlar ("TCK özet") — kanun etiketini at, kalanı büyük harfle başlat.
  const kalan = maddeNo.split(' ').slice(1).join(' ').trim();
  if (!kalan) return maddeNo;
  return kalan.charAt(0).toLocaleUpperCase('tr') + kalan.slice(1);
}
