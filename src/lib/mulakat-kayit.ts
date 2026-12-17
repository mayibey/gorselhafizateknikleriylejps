/**
 * MÜLAKAT HAZIRLIK KAYDI (16 Ara 2026): hangi mülakat + branş, çalışılan kartlar, prova puanları.
 * Telefonda durur; çalışma sayıları `mulakat-istatistik.ts` ile hesaba yazılır. SRS, puan ve sicil etkilenmez.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { GECISLER, type Gecis } from '../assets/mulakat';

const SECIM = 'jsps.mulakat.secim';
const CALISILAN = 'jsps.mulakat.calisilan';
/** `prova` (eski ad) kişinin kendine verdiği puandı, artık okunmaz. */
const PROVA = 'jsps.mulakat.prova2';
const SES = 'jsps.mulakat.ses';
const DENEME = 'jsps.mulakat.deneme';

export type Secim = { gecis: Gecis; brans: string };
export type Prova = {
  tarih: string;
  gecis: Gecis;
  puan: number;
  /** 17 Ara: konu başına ortalama puan (gelişim çizelgesi, en zayıf başlık). */
  konular?: Record<string, number>;
  /** Dakikada kelime ve dolgu sözü sayısı (konuşma karnesi). */
  hiz?: number | null;
  dolgu?: number;
  /** Zor komisyonla yapıldı (premium). */
  zor?: boolean;
};

async function oku<T>(anahtar: string, gecerli: (x: unknown) => x is T, yedek: T): Promise<T> {
  try {
    const x: unknown = JSON.parse((await AsyncStorage.getItem(anahtar)) ?? 'null');
    return gecerli(x) ? x : yedek;
  } catch {
    return yedek;
  }
}
const yaz = (anahtar: string, deger: unknown) => AsyncStorage.setItem(anahtar, JSON.stringify(deger)).catch(() => {});

const secimMi = (x: unknown): x is Secim | null =>
  x === null ||
  (typeof x === 'object' && 'gecis' in x && 'brans' in x && typeof x.brans === 'string' && GECISLER.some((g) => g.k === x.gecis));

export const secimOku = () => oku<Secim | null>(SECIM, secimMi, null);
export const secimYaz = (s: Secim) => yaz(SECIM, s);

export const calisilanOku = () => oku<string[]>(CALISILAN, (x): x is string[] => Array.isArray(x), []);
export async function calisildiYaz(id: string): Promise<void> {
  const eski = await calisilanOku();
  if (!eski.includes(id)) await yaz(CALISILAN, [...eski, id]);
}

export const provalarOku = () => oku<Prova[]>(PROVA, (x): x is Prova[] => Array.isArray(x), []);
export async function provaYaz(p: Prova): Promise<void> {
  await yaz(PROVA, [p, ...(await provalarOku())].slice(0, 40));
}

/** Sorular kendiliğinden sesli sorulsun mu? */
export const sesAcikOku = () => oku<boolean>(SES, (x): x is boolean => typeof x === 'boolean', true);
export const sesAcikYaz = (acik: boolean) => yaz(SES, acik);

/** ÜCRETSİZ PROVA (17 Ara, başkan): premium olmayan en çok 3 kez zarf ya da prova açabilir. Yalnız cihazda sayılır. */
export const UCRETSIZ_PROVA = 3;
export const denemeSayisiOku = () => oku<number>(DENEME, (x): x is number => typeof x === 'number', 0);
export async function denemeKullan(): Promise<void> {
  await yaz(DENEME, (await denemeSayisiOku()) + 1);
}

/** KİŞİYE ÖZEL TANITIM (17 Ara, premium): kişinin kendi bilgileri; açılış sorusunun örneği bunlardan kurulur. Yalnız cihazda. */
const TANITIM = 'jsps.mulakat.tanitim';
export type Tanitim = { ad: string; rutbe: string; okul: string; yil: string; yer: string; gorev: string; ozel: string; neden: string };
export const BOS_TANITIM: Tanitim = { ad: '', rutbe: '', okul: '', yil: '', yer: '', gorev: '', ozel: '', neden: '' };
export const tanitimOku = () => oku<Tanitim | null>(TANITIM, (x): x is Tanitim | null => x === null || (typeof x === 'object' && 'ad' in x), null);
export const tanitimYaz = (t: Tanitim) => yaz(TANITIM, t);
