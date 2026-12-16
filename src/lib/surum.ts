/** Sürüm karşılaştırma (saf). */
const SURUM = /^\d+\.\d+\.\d+$/;

/** "1.0.47" < "1.0.48" → true. Biçim bozuksa false (kimseyi kilitleme). */
export function surumKucukMu(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b || !SURUM.test(a) || !SURUM.test(b)) return false;
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i];
  return false;
}
