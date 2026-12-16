/**
 * Uygulamanın GERÇEK kodunu bilgisayarda çalıştırır (telefon/tarayıcı gerekmez).
 * .ts dosyaları anında çevrilir, '@/..' yolları çözülür, resim/ses dosyaları boş sayılır.
 * Yalnız saf mantık ve veri katmanının bellek içi (web) sürümü için kullanılır.
 */
const { join, dirname, extname } = require('node:path');
const { existsSync, readFileSync } = require('node:fs');
const Module = require('node:module');
const { transform } = require('sucrase');
const kok = join(__dirname, '..', '..');
const coz = (y) => [y, y + '.web.ts', y + '.ts', y + '.tsx', join(y, 'index.ts')].find((x) => existsSync(x) && extname(x));
const eski = Module._resolveFilename;
Module._resolveFilename = function (istek, ust, ...k) {
  if (istek === 'expo-sqlite') return join(__dirname, 'sqlite-taklit.cjs');
  if (istek.startsWith('@/')) { const c = coz(join(kok, 'src', istek.slice(2))); if (c) return c; }
  else if (istek.startsWith('.') && ust?.filename && /\.tsx?$/.test(ust.filename)) { const c = coz(join(dirname(ust.filename), istek)); if (c) return c; }
  return eski.call(this, istek, ust, ...k);
};
for (const u of ['.ts', '.tsx']) Module._extensions[u] = (m, d) => m._compile(transform(readFileSync(d, 'utf8'), { transforms: ['typescript', 'imports', 'jsx'], filePath: d, production: true }).code, d);
for (const u of ['.png', '.webp', '.jpg', '.mp3', '.ttf']) Module._extensions[u] = (m) => { m.exports = 1; };
/** Hangi uygulama dosyaları gerçekten çalıştırıldı (kapsam ölçümü bunu okur; elle liste tutulmaz). */
const yuklenen = () => Object.keys(require.cache).filter((y) => /\.tsx?$/.test(y)).map((y) => y.slice(kok.length + 1).replace(/\\/g, '/'));
module.exports = { kok, yuklenen, al: (yol) => require(join(kok, 'src', yol)) };
