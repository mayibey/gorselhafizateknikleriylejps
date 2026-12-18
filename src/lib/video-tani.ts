/**
 * VİDEO TANISI (18 Ara, Kemalettin Android: "kadın üye 5 sorunun 3'ünde resim, hiç hareket etmiyor"; emülatörde
 * çıkmıyor). Yalnız 'video-tani' bayrağı açık kişide (ekip): her sorunun video olayları biriktirilir, soru kapanınca
 * geri_bildirim tablosuna tek satır yazılır (baslik 'video-tani'). Sorun çözülünce bayrak kapatılır.
 */
import { Platform } from 'react-native';

import { ozellikBellekte } from '@/lib/ozellik';
import { supabase } from '@/lib/supabase';

export type Tani = { bas: number; olaylar: string[] };
export const taniAcik = () => ozellikBellekte('video-tani');
export const taniBasla = (): Tani => ({ bas: Date.now(), olaylar: [] });
export const taniEkle = (t: Tani | null, m: string) => {
  if (t && t.olaylar.length < 60) t.olaylar.push(`${((Date.now() - t.bas) / 1000).toFixed(2)} ${m}`);
};
export function taniGonder(t: Tani | null, baslik: string) {
  if (!t || !supabase || !taniAcik()) return;
  void supabase
    .from('geri_bildirim')
    .insert({ tip: 'diger', mesaj: `${Platform.OS} ${String(Platform.Version)} | ${baslik}\n${t.olaylar.join('\n')}`.slice(0, 3900), card_id: null, madde_no: '', baslik: 'video-tani', kanun: 'mulakat' })
    .then(() => {}, () => {});
}
