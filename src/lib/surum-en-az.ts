import Constants from 'expo-constants';

/** Bu telefondaki mağaza sürümü en az `v` mi? (Yeni izin ya da yerel parça isteyen özellikler için.) */
export function surumEnAz(v: string): boolean {
  const s = (Constants.expoConfig?.version ?? '0').split('.').map(Number);
  const h = v.split('.').map(Number);
  for (let i = 0; i < h.length; i++) {
    if ((s[i] ?? 0) !== h[i]) return (s[i] ?? 0) > h[i];
  }
  return true;
}
