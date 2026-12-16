/**
 * YENİ AÇIK TEMA BAYRAĞI (13 Ara 2026, başkan).
 *
 * Yeni arayüz YALNIZ başkanın hesabında görünür: mevcut kişisel bayrak sistemi
 * (`uygulama_ayar.ozellik_kisi`, bayrak adı `yeni-acik-tema`) üzerinden açılır.
 * Cihazda açılabilen gizli kapı ya da geliştirme derlemesi istisnası YOK; başka hiçbir
 * hesap bu temayı göremez. Herkese açmak ancak başkanın açık "yay" onayıyla ve
 * `ozellik_herkes` listesine eklenerek olur (bkz. scripts/bayrak-denetle.mjs).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { useKisiselOzellik, yayindaAcik } from '@/lib/ozellik';

export const YENI_UI_BAYRAK = 'yeni-acik-tema';

/** Yeni açık tema bu hesapta açık mı? */
export function useNewUI(): boolean {
  return useKisiselOzellik(YENI_UI_BAYRAK);
}

// GİRİŞTEN ÖNCEKİ EKRANLAR (16 Ara): hesap yokken bayrak okunamaz. Bayrağı açık hesap bu telefonda
// bir kez göründüyse cihaza işaret konur; giriş, kayıt ve şifre ekranları o telefonda yeni çizilir.
const CIHAZ_ISARETI = 'yeni-ui-cihaz';
// Bayrak gömülü yayın listesine girerse ilk kurulumda da giriş ekranı ilk karede yeni gelir.
let cihazda: boolean | null = yayindaAcik(YENI_UI_BAYRAK) ? true : null;

/** Yeni tema açık hesap görülünce cihazı işaretler (sekme düzeninden çağrılır). */
export function cihaziIsaretle(): void {
  if (cihazda) return;
  cihazda = true;
  AsyncStorage.setItem(CIHAZ_ISARETI, '1').catch(() => {});
}

/** Girişten önceki ekranlar yeni temayla mı çizilsin? null = henüz okunmadı. */
export function useNewUIGiris(): boolean | null {
  const [v, setV] = useState(cihazda);
  useEffect(() => {
    if (cihazda !== null) return;
    let iptal = false;
    AsyncStorage.getItem(CIHAZ_ISARETI)
      .then((x) => {
        cihazda = cihazda || x === '1';
        if (!iptal) setV(cihazda);
      })
      .catch(() => {
        if (!iptal) setV(false);
      });
    return () => {
      iptal = true;
    };
  }, []);
  return v;
}
