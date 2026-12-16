// Eksik Taraması 2. sürümünü tarayıcıda oynatır: node scratchpad/masa-oyna.mjs <v2 klasörü> [slug] [tema 0/1]
import fs from 'node:fs';
import { chromium } from 'file:///D:/Mevzu/JSPS/telegram-bot/node_modules/playwright-core/index.mjs';

const [D, slug = 'mebs', temali = '1'] = process.argv.slice(2);
const kaynak = fs.readFileSync('src/components/yeni-ui/masa-tema.ts', 'utf8');
const ham = kaynak.slice(kaynak.indexOf('MASA_TEMA_JS = `') + 16, kaynak.lastIndexOf('`'));
const T = new Function('return `' + ham + '`')();
const b = await chromium.launch({ channel: 'msedge', headless: true });
const p = await b.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 1.5 });
const hata = [];
p.on('pageerror', (e) => hata.push(e.message));
await p.addInitScript(() => {
  window.MERKEZ_KAYIT = {};
  window.MERKEZ_PREMIUM = true;
  window.__m = [];
  window.ReactNativeWebView = { postMessage: (s) => window.__m.push(s) };
});
await p.goto('file:///' + D + '/masa-app-' + slug + '.html');
if (temali === '1') await p.evaluate(T);
await p.waitForTimeout(400);
let n = 0;
const cek = async (a) => {
  await p.waitForTimeout(300);
  n += 1;
  await p.screenshot({ path: `scratchpad/_emk/m${n}.png` });
  console.log(n, a, '|', (await p.innerText('#ekran')).replace(/\s+/g, ' ').slice(0, 330));
};
const coz = async () => {
  for (let i = 0; i < 100; i++) {
    if (!(await p.$('.sinav'))) return i;
    const [x, y] = (await p.innerText('.say')).split('/').map(Number);
    const s = await p.$$('.sik');
    await s[Math.floor(Math.random() * s.length)].click();
    if (x === y) {
      await p.click('#snr');
      await p.waitForTimeout(200);
      return y;
    }
  }
};
await cek('ilk giriş');
await p.click('#adim'); await cek('kısa röntgen sorusu');
console.log('soru', await coz()); await cek('röntgen sonucu');
await p.click('#geri', { force: true }); await cek('röntgen sayfası');
await p.evaluate(() => window.merkezGeri()); await cek('giriş, sonuç var');
await p.click('#bYanlis'); await cek('yanlışlarım');
await p.click('#yCoz'); console.log('tekrar', await coz()); await cek('tekrar sonucu');
await p.evaluate(() => window.merkezGeri()); await cek('tekrar sonrası geri');
await p.evaluate(() => window.merkezGeri()); await cek('geri 2');
if (!(await p.$('#bCheckup'))) await p.evaluate(() => window.merkezGeri());
await p.click('#bCheckup'); await cek('check-up listesi');
await p.click('.satir.cu'); console.log('cu', await coz()); await cek('check-up analizi');
await p.click('#kalan'); console.log('cu2', await coz()); await cek('2. tur analizi');
if (await p.$('#ozetAc')) { await p.click('#ozetAc'); await cek('özet'); }
await p.evaluate(() => window.merkezFlush());
const k = JSON.parse(await p.evaluate(() => window.__m.filter((x) => x.includes('"kaydet"')).pop())).veri;
console.log('yanlış takibi', Object.keys(k.yt || {}).length, 'yarım', !!k.aktif, 'HATA', hata);
await b.close();
