/**
 * KANUN İLERLEMESİ — kişinin branşı ve rütbesine görünen kanunların kart ilerlemesi (15 Ara 2026).
 * Konu & Test ile AYNI payda: yalnız bölüme bağlı kartlar, rütbeye kapalı kanunlar hariç.
 * `yeniKart14`: son 14 günde İLK KEZ çalışılan kart sayısı (tekrarlar sayılmaz) → hız hesabı.
 */
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getAllCards, getBolumKartIds, getLaws, getPerformans, getStudyCards } from '@/db/database';
import { useBrans } from '@/lib/brans-context';
import { useRutbe } from '@/lib/rutbe-context';
import { rutbeGorur } from '@/lib/rutbe-kapsam';
import { bugunISO } from '@/lib/srs';

export type KanunIlerleme = { id: number; ad: string; musterek: boolean; calisilan: number; toplam: number };
export type IlerlemeOzet = { liste: KanunIlerleme[]; calisilan: number; toplam: number; yuzde: number; yeniKart14: number };

export function useKanunIlerleme(): IlerlemeOzet | null {
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const [ozet, setOzet] = useState<IlerlemeOzet | null>(null);
  useFocusEffect(
    useCallback(() => {
      if (!brans) return;
      let iptal = false;
      void Promise.all([getLaws(brans), getStudyCards(), getAllCards(), getBolumKartIds(), getPerformans()])
        .then(([laws, studied, kartlar, bolum, perf]) => {
          if (iptal) return;
          const bagli = new Set(bolum);
          const gorunen = new Set(laws.filter((l) => rutbeGorur(l.id, rutbe)).map((l) => l.id));
          const sayilan = new Set<number>();
          const toplam = new Map<number, number>();
          for (const c of kartlar) {
            if (!bagli.has(c.id) || !gorunen.has(c.law_id)) continue;
            sayilan.add(c.id);
            toplam.set(c.law_id, (toplam.get(c.law_id) ?? 0) + 1);
          }
          const calisilan = new Map<number, number>();
          for (const c of studied)
            if (c.kutu >= 1 && sayilan.has(c.id)) calisilan.set(c.law_id, (calisilan.get(c.law_id) ?? 0) + 1);
          const liste = laws
            .filter((l) => (toplam.get(l.id) ?? 0) > 0)
            .map((l) => ({
              id: l.id,
              ad: l.ad,
              musterek: l.blok === 'müşterek',
              calisilan: calisilan.get(l.id) ?? 0,
              toplam: toplam.get(l.id) ?? 0,
            }));
          const ilk = new Map<number, string>();
          for (const p of perf) {
            if (p.kaynak !== 'calisma' || !sayilan.has(p.card_id)) continue;
            const eski = ilk.get(p.card_id);
            if (!eski || p.tarih < eski) ilk.set(p.card_id, p.tarih);
          }
          const esik = new Date(Date.parse(`${bugunISO()}T00:00:00Z`) - 14 * 86400000).toISOString().slice(0, 10);
          const c = liste.reduce((a, l) => a + l.calisilan, 0);
          const t = liste.reduce((a, l) => a + l.toplam, 0);
          setOzet({
            liste,
            calisilan: c,
            toplam: t,
            yuzde: t > 0 ? Math.floor((c / t) * 100) : 0,
            yeniKart14: [...ilk.values()].filter((x) => x.slice(0, 10) > esik).length,
          });
        })
        .catch(() => {
          if (!iptal) setOzet(null);
        });
      return () => {
        iptal = true;
      };
    }, [brans, rutbe]),
  );
  return ozet;
}
