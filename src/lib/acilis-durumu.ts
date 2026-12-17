/** Açılış ekranına "uygulama altta hazır" haberi (kök gezinme verir, açılış ekranı dinler). */
let hazir = false;
const dinleyenler = new Set<() => void>();

export function acilisHazirBildir(): void {
  if (hazir) return;
  hazir = true;
  dinleyenler.forEach((f) => f());
}

/** Hazırsa hemen, değilse hazır olunca bir kez çağırır. Dönen işlev dinlemeyi bırakır. */
export function acilisHazirOlunca(f: () => void): () => void {
  if (hazir) {
    f();
    return () => {};
  }
  dinleyenler.add(f);
  return () => void dinleyenler.delete(f);
}
