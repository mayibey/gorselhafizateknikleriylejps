/**
 * YENİ AÇIK TEMA BAYRAĞI (13 Ara 2026, başkan).
 *
 * Yeni arayüz YALNIZ başkanın hesabında görünür: mevcut kişisel bayrak sistemi
 * (`uygulama_ayar.ozellik_kisi`, bayrak adı `yeni-acik-tema`) üzerinden açılır.
 * Cihazda açılabilen gizli kapı ya da geliştirme derlemesi istisnası YOK; başka hiçbir
 * hesap bu temayı göremez. Herkese açmak ancak başkanın açık "yay" onayıyla ve
 * `ozellik_herkes` listesine eklenerek olur (bkz. scripts/bayrak-denetle.mjs).
 */
import { useKisiselOzellik } from '@/lib/ozellik';

export const YENI_UI_BAYRAK = 'yeni-acik-tema';

/** Yeni açık tema bu hesapta açık mı? */
export function useNewUI(): boolean {
  return useKisiselOzellik(YENI_UI_BAYRAK);
}
