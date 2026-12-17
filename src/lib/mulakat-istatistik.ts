/**
 * MÜLAKAT İSTATİSTİĞİ (17 Ara 2026, başkan: "kim soruları incelemiş, kim mülakatı, kim zoru denemiş, ne kadar çalışmış").
 * Yalnız sayılar ve soru numaraları gider; söylenen cevap, ses ve kişinin yazdığı tanıtım metni GİTMEZ.
 * Kişi başına tek satır: `mulakat_ilerleme.veri`. Gönderirken sunucudakiyle birleştirilir, telefon değişince sayı düşmez.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { AppState, Platform } from 'react-native';

import { calisilanOku, denemeSayisiOku, provalarOku, secimOku, type Prova } from '@/lib/mulakat-kayit';
import { supabase } from '@/lib/supabase';

const ANAHTAR = 'jsps.mulakat.istatistik';
/** kilit: premium olmayanın mülakatta premium sayfasına gönderildiği yer ve sayısı (18 Ara, başkan). */
type Sayac = { acilan: string[]; normal: number; zor: number; cevap: number; sn: number; kilit: Record<string, number> };
type Veri = Sayac & { calisilan: string[]; provalar: Prova[]; deneme: number; gecis?: string; brans?: string };
const BOS: Sayac = { acilan: [], normal: 0, zor: 0, cevap: 0, sn: 0, kilit: {} };

let sayac: Promise<Sayac> | null = null;
const sayacOku = () =>
  (sayac ??= AsyncStorage.getItem(ANAHTAR)
    .then((x) => ({ ...BOS, ...(JSON.parse(x ?? '{}') as Partial<Sayac>) }))
    .catch(() => ({ ...BOS })));

async function degistir(f: (s: Sayac) => void): Promise<void> {
  const s = await sayacOku();
  f(s);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(s)).catch(() => {});
}

/** Sorunun örnek cevabı açıldı. */
export const soruAcildi = (id: string) =>
  degistir((s) => {
    if (!s.acilan.includes(id)) s.acilan = [...s.acilan, id];
  });
export const mulakatBasladi = (zor: boolean) => degistir((s) => void (zor ? (s.zor += 1) : (s.normal += 1)));
/** Mülakatta bir soru cevaplandı (yarım bırakanların nereye kadar geldiği de görünsün). */
export const cevapVerildi = () => degistir((s) => void (s.cevap += 1));

/** Premium sayfasına gönderir ve nereden gidildiğini sayar. */
export function premiumaGit(neden: string): void {
  void degistir((s) => void (s.kilit = { ...s.kilit, [neden]: (s.kilit?.[neden] ?? 0) + 1 })).then(gonder);
  router.push('/paywall');
}

const birlesim = (a: string[] | undefined, b: string[]) => [...new Set([...(a ?? []), ...b])];

async function gonder(): Promise<void> {
  if (!supabase || Platform.OS === 'web') return;
  try {
    const uid = (await supabase.auth.getSession()).data.session?.user.id;
    if (!uid) return;
    const [s, calisilan, provalar, deneme, secim] = await Promise.all([sayacOku(), calisilanOku(), provalarOku(), denemeSayisiOku(), secimOku()]);
    const { data, error } = await supabase.from('mulakat_ilerleme').select('veri').eq('user_id', uid).maybeSingle();
    if (error) return;
    const e = (data?.veri ?? {}) as Partial<Veri>;
    const tek = new Map([...provalar, ...(e.provalar ?? [])].map((p) => [JSON.stringify([p.tarih, p.puan, p.zor ?? false, p.hiz ?? null, p.dolgu ?? 0]), p]));
    const veri: Veri = {
      acilan: birlesim(e.acilan, s.acilan),
      calisilan: birlesim(e.calisilan, calisilan),
      normal: Math.max(e.normal ?? 0, s.normal),
      zor: Math.max(e.zor ?? 0, s.zor),
      cevap: Math.max(e.cevap ?? 0, s.cevap),
      sn: Math.max(e.sn ?? 0, Math.round(s.sn)),
      kilit: Object.fromEntries([...new Set([...Object.keys(e.kilit ?? {}), ...Object.keys(s.kilit ?? {})])].map((k) => [k, Math.max(e.kilit?.[k] ?? 0, s.kilit?.[k] ?? 0)])),
      deneme: Math.max(e.deneme ?? 0, deneme),
      provalar: [...tek.values()].slice(0, 60),
      gecis: secim?.gecis ?? e.gecis,
      brans: secim?.brans ?? e.brans,
    };
    await supabase.from('mulakat_ilerleme').upsert({ user_id: uid, veri, guncelleme: new Date().toISOString() });
  } catch {
    // istatistik kullanıcının işini asla bozmaz
  }
}

/** Mülakat ekranı açıkken geçen süreyi sayar; ekrandan çıkınca (ve ilk açılışta) gönderir. */
export function useMulakatIstatistigi(): void {
  useFocusEffect(
    useCallback(() => {
      let bas = Date.now();
      const isle = () => {
        const gecen = (Date.now() - bas) / 1000;
        bas = Date.now();
        // Yarım saatten uzun tek parça, açık unutulmuş ekrandır; sayılmaz.
        return degistir((s) => void (gecen > 0 && gecen < 1800 && (s.sn += gecen)));
      };
      const ilk = setTimeout(() => void gonder(), 3000);
      const a = AppState.addEventListener('change', (x) => {
        if (x === 'active') bas = Date.now();
        else if (x === 'background') void isle().then(gonder);
      });
      return () => {
        clearTimeout(ilk);
        a.remove();
        void isle().then(gonder);
      };
    }, []),
  );
}
