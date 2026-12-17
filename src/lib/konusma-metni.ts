/** Konuşma tanımadan parça parça gelen sonuçları tek metinde toplar. Saf fonksiyon. */
export type Konusma = { tam: string; ara: string };
export const BOS_KONUSMA: Konusma = { tam: '', ara: '' };

const ekle = (a: string, b: string) => [a.trim(), b.trim()].filter(Boolean).join(' ');

export function sonucEkle(k: Konusma, metin: string, kesin: boolean): Konusma {
  if (!kesin) {
    // Bazı iPhone'lar uzun duraklamadan sonra ara metni sıfırdan başlatıyor; önceki cümle yitmesin.
    const eski = k.ara.trim().split(/\s+/);
    const yeni = metin.trim().split(/\s+/);
    const sifirlandi = eski.length >= 3 && yeni.length * 2 < eski.length && eski[0].toLocaleLowerCase('tr') !== yeni[0].toLocaleLowerCase('tr');
    return { tam: sifirlandi ? ekle(k.tam, k.ara) : k.tam, ara: metin };
  }
  return { tam: ekle(k.tam, metin), ara: '' };
}
/** Tanıma yarıda kapanınca (sessizlik, süre sınırı) elde kalan ara söz kaybolmaz. */
export const kapat = (k: Konusma): Konusma => ({ tam: ekle(k.tam, k.ara), ara: '' });
/**
 * SES TANIMA DÜZELTMESİ (17 Ara, Fırat: "MEBS diyorum MEB yazıyor"). Kelime listesi yetmedi.
 * Mülakatta Millî Eğitim Bakanlığı geçmez; tek başına "MEB" (ekiyle birlikte) MEBS'tir.
 */
const EK = "(?:['’]?(e|i|in|de|te|den|ten|le|li|ci|çi|ye|yi|nin|deyim|teyim|liyim|ciyim|çiyim|dir|tir|deki|teki))?";
const DUZELT: [RegExp, (...a: string[]) => string][] = [[new RegExp(`(?<!\\p{L})mebs?${EK}(?!\\p{L})`, 'giu'), (_x, ek) => (ek ? `MEBS'${ek}` : 'MEBS')]];
export const tanimaDuzelt = (m: string) => DUZELT.reduce((x, [a, b]) => x.replace(a, b as (s: string, ...r: string[]) => string), m);
export const konusmaMetni = (k: Konusma) => tanimaDuzelt(ekle(k.tam, k.ara));
