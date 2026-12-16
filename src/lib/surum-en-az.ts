import Constants from 'expo-constants';
import * as Updates from 'expo-updates';

/**
 * Bu telefondaki mağaza sürümü en az `v` mi? (Yeni izin ya da yerel parça isteyen özellikler için.)
 * runtimeVersion pakete derlenirken yazılır. expoConfig.version OTA ile değiştiği için yalnız yedek.
 */
export function surumEnAz(v: string): boolean {
  const s = (Updates.runtimeVersion || Constants.expoConfig?.version || '0').split('.').map(Number);
  const h = v.split('.').map(Number);
  for (let i = 0; i < h.length; i++) {
    if ((s[i] ?? 0) !== h[i]) return (s[i] ?? 0) > h[i];
  }
  return true;
}
