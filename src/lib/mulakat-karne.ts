/**
 * KONUŞMA KARNESİ (17 Ara 2026, başkan: premium mülakata değer katan özellik). Ne dediğini değil NASIL
 * konuştuğunu sayılarla gösterir: süre, dakikada kelime, dolgu sözleri ("şey", "yani", "ııı"), uzun susma,
 * söze başlama süresi. Resmî formda "görünüş, tavır ve kendini tanıtma" 20 puandır; bu karne oraya hazırlar.
 * Cihazda çalışır, saf fonksiyon. Hız aralıkları bizim alıştırma ölçümüzdür, yönetmelikte yazmaz.
 */
import type { SesOlcumu } from './ses-olcumu';

export type KonusmaKarnesi = {
  /** Sözün başıyla sonu arası, saniye (ses ölçümü yoksa null). */
  sure: number | null;
  kelime: number;
  /** Dakikada kelime (süre ya da söz yoksa null). */
  hiz: number | null;
  /** En çok tekrarlanan dolgu sözleri, çoktan aza. */
  dolgu: { soz: string; sayi: number }[];
  dolguToplam: number;
  uzunSusma: number | null;
  enUzunSusma: number | null;
  baslama: number | null;
};

const DOLGU: Record<string, string> = {
  şey: 'şey', yani: 'yani', işte: 'işte', hani: 'hani', falan: 'falan', filan: 'falan',
  ııı: 'ııı', ıı: 'ııı', ıııı: 'ııı', eee: 'eee', ee: 'eee', eeee: 'eee', ımm: 'ımm', hmm: 'ımm', aaa: 'aaa',
};
/** Bu aralıkta konuşan rahat anlaşılır (bizim ölçümüz). */
export const HIZ_ALT = 80;
export const HIZ_UST = 135;

const kelimeler = (m: string) =>
  m.toLocaleLowerCase('tr').replace(/[’'`]/g, '').replace(/[^a-zçğıöşüâîû0-9\s]/g, ' ').split(/\s+/).filter(Boolean);

export function konusmaKarnesi(metin: string, olcum: SesOlcumu | null): KonusmaKarnesi | null {
  const l = kelimeler(metin);
  if (l.length < 3 && !olcum) return null;
  const say = new Map<string, number>();
  for (let i = 0; i < l.length; i++) {
    const k = l[i];
    if (k === 'şey' && /^(bir|her|hiçbir|başka|o|bu|şu|tek|aynı)$/.test(l[i - 1] ?? '')) continue; // "bir şey" dolgu değil
    const d = DOLGU[k];
    if (d) say.set(d, (say.get(d) ?? 0) + 1);
  }
  const dolgu = [...say.entries()].map(([soz, sayi]) => ({ soz, sayi })).sort((a, b) => b.sayi - a.sayi);
  const sure = olcum && olcum.konusma >= 3 ? olcum.konusma : null;
  return {
    sure,
    kelime: l.length,
    hiz: sure && l.length >= 5 ? Math.round((l.length / sure) * 60) : null,
    dolgu,
    dolguToplam: dolgu.reduce((t, x) => t + x.sayi, 0),
    uzunSusma: olcum ? olcum.duraklama : null,
    enUzunSusma: olcum ? olcum.enUzun : null,
    baslama: olcum ? olcum.baslama : null,
  };
}

/** Birden çok cevabın karnesini birleştirir (mülakat sonu). */
export function karneTopla(l: (KonusmaKarnesi | null | undefined)[]): KonusmaKarnesi | null {
  const k = l.filter((x): x is KonusmaKarnesi => !!x);
  if (!k.length) return null;
  const sureli = k.filter((x) => x.sure !== null && x.hiz !== null);
  const sure = sureli.reduce((t, x) => t + (x.sure ?? 0), 0);
  const kelimeSureli = sureli.reduce((t, x) => t + x.kelime, 0);
  const say = new Map<string, number>();
  for (const x of k) for (const d of x.dolgu) say.set(d.soz, (say.get(d.soz) ?? 0) + d.sayi);
  const dolgu = [...say.entries()].map(([soz, sayi]) => ({ soz, sayi })).sort((a, b) => b.sayi - a.sayi);
  const olculu = k.filter((x) => x.uzunSusma !== null);
  const baslayan = k.filter((x) => x.baslama !== null);
  return {
    sure: k.some((x) => x.sure !== null) ? k.reduce((t, x) => t + (x.sure ?? 0), 0) : null,
    kelime: k.reduce((t, x) => t + x.kelime, 0),
    hiz: sure >= 3 ? Math.round((kelimeSureli / sure) * 60) : null,
    dolgu,
    dolguToplam: dolgu.reduce((t, x) => t + x.sayi, 0),
    uzunSusma: olculu.length ? olculu.reduce((t, x) => t + (x.uzunSusma ?? 0), 0) : null,
    enUzunSusma: olculu.length ? Math.max(...olculu.map((x) => x.enUzunSusma ?? 0)) : null,
    baslama: baslayan.length ? baslayan.reduce((t, x) => t + (x.baslama ?? 0), 0) / baslayan.length : null,
  };
}

const virgul = (n: number) => n.toFixed(1).replace('.', ',').replace(',0', '');
export const saniye = (n: number) => (n >= 60 ? `${Math.floor(n / 60)} dk ${Math.round(n % 60)} sn` : `${virgul(n)} sn`);

/** Karneden tek cümlelik öğütler (iyi ise boş). */
export function karneOgut(k: KonusmaKarnesi): string[] {
  const o: string[] = [];
  if (k.hiz !== null && k.hiz > HIZ_UST) o.push(`Dakikada ${k.hiz} kelimeyle hızlı konuştun. Heyecan konuşmayı hızlandırır; cümle aralarında kısa nefes al.`);
  if (k.hiz !== null && k.hiz < HIZ_ALT) o.push(`Dakikada ${k.hiz} kelimeyle yavaş konuştun. Cevabı önceden iki üç maddeye bölersen akış hızlanır.`);
  if (k.dolguToplam >= 3) o.push(`${k.dolguToplam} kez dolgu sözü kullandın (en çok "${k.dolgu[0].soz}"). Duraksadığında söz yerine kısa bir sessizlik daha iyi durur.`);
  if (k.uzunSusma !== null && k.uzunSusma >= 2) o.push(`${k.uzunSusma} kez iki saniyeden uzun sustun. Cevabın ana fikrini ilk cümlede söylersen arkası kolay gelir.`);
  if (k.baslama !== null && k.baslama >= 5) o.push(`Söze başlaman ortalama ${virgul(k.baslama)} saniye sürdü. Soruyu içinden bir kez tekrar et, sonra ilk cümlede doğrudan cevabı ver.`);
  return o;
}
