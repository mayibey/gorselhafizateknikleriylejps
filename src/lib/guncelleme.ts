/**
 * ZORUNLU GÜNCELLEME kontrolü: mağazada yeni sürüm varken eski sürümdeki kişi uygulamaya giremez,
 * kök _layout kapısı onu kendi mağazasına gönderir. Sunucudan açılır, build gerektirmez.
 *
 * - `zorunlu_surum_ios` / `zorunlu_surum_android` (uygulama_ayar, örn. "1.0.48"): telefonda GERÇEKTEN
 *   kurulu paketin sürümü bundan küçükse kapı çıkar. Mağazalar ayrı zamanda onayladığı için iki ayrı ayar.
 *   ÖNCE yeni sürüm o mağazada CANLI olmalı, yoksa kişi güncelleyemeden kilitlenir.
 * - `zorunlu_min_surum` (versionCode): eski yol. TUZAK: expoConfig mağazasız güncellemeyle (OTA) gelir,
 *   eski pakete de yeni versionCode yazar; bu yüzden güncel OTA almış telefonda hiç tetiklenmez.
 *
 * 0 / boş / okunamaz (internetsiz) → engelleme YOK (güvenli).
 */
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { Platform } from 'react-native';

import { surumKucukMu } from '@/lib/surum';
import { ayarOku } from '@/lib/uzak-ayar';

/** Zorunlu güncelleme gerekiyor mu? Hata/boş → false. */
export async function zorunluGuncellemeGerekli(): Promise<boolean> {
  try {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      // runtimeVersion pakete derlenirken yazılır (politika: appVersion), OTA ile DEĞİŞMEZ.
      const gerekli = (await ayarOku(`zorunlu_surum_${Platform.OS}`))?.trim();
      if (surumKucukMu(Updates.runtimeVersion, gerekli)) return true;
    }
    const min = parseInt((await ayarOku('zorunlu_min_surum')) ?? '0', 10) || 0;
    const suan = Number(Constants.expoConfig?.android?.versionCode ?? 0);
    return min > 0 && suan > 0 && suan < min; // sürüm bilinmiyorsa (0) kilitleme
  } catch {
    return false;
  }
}
