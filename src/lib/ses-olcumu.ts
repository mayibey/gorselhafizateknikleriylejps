/**
 * SESTEN KONUŞMA ÖLÇÜMÜ (16 Ara 2026, başkan: "ııı dedi mi, sistem anlasın"). Ne dediğini DEĞİL nasıl
 * konuştuğunu ölçer: kayıt sırasında alınan ses seviyelerinden konuşma ve susma sürelerini çıkarır.
 * Cihazda çalışır. Seviye birimi önemli değil (dB ya da -2..10), eşik kaydın kendi içinden bulunur.
 */
export type SesOlcumu = {
  /** Sözün başıyla sonu arası, saniye. */
  konusma: number;
  /** Söze başlayana kadar geçen süre, saniye. */
  baslama: number;
  /** Söz arasında 2 saniyeyi aşan susmalar. */
  duraklama: number;
  enUzun: number;
};

const UZUN_SUSMA = 2;

/** `aralik`: en sessiz ve en yüksek yer arasında en az bu kadar fark yoksa konuşma ayırt edilemez, null döner. */
export function sesiOlc(seviye: number[], adimSn: number, aralik: number): SesOlcumu | null {
  if (seviye.length * adimSn < 1.5) return null;
  const s = [...seviye].sort((a, b) => a - b);
  const alt = s[Math.floor(s.length * 0.05)];
  const ust = s[Math.floor(s.length * 0.95)];
  if (ust - alt < aralik) return null;
  const esik = alt + (ust - alt) * 0.4;
  const sesli = seviye.map((x) => x >= esik);
  const ilk = sesli.indexOf(true);
  const son = sesli.lastIndexOf(true);
  let duraklama = 0;
  let enUzun = 0;
  let sus = 0;
  for (let i = ilk; i <= son; i++) {
    if (!sesli[i]) {
      sus += adimSn;
      continue;
    }
    if (sus >= UZUN_SUSMA) duraklama += 1;
    enUzun = Math.max(enUzun, sus);
    sus = 0;
  }
  return { konusma: (son - ilk + 1) * adimSn, baslama: ilk * adimSn, duraklama, enUzun };
}
