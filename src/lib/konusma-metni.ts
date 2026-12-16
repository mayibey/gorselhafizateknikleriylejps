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
export const konusmaMetni = (k: Konusma) => ekle(k.tam, k.ara);
