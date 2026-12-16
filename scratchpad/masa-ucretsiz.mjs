import { chromium } from 'file:///D:/Mevzu/JSPS/telegram-bot/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({ channel: 'msedge', headless: true });
const p = await b.newPage({ viewport: { width: 390, height: 780 } });
const hata = []; p.on('pageerror', (e) => hata.push(e.message));
await p.addInitScript(() => { window.MERKEZ_KAYIT = {}; window.MERKEZ_PREMIUM = false; window.__m = []; window.ReactNativeWebView = { postMessage: (s) => window.__m.push(s) }; });
await p.goto('file:///' + process.argv[2] + '/masa-app-jandarma-ucretsiz.html');
for (const s of ['#adim', '#bRontgen', '#cek', '#cekKisa']) { await p.click(s); console.log(s, await p.evaluate(() => window.__m.slice(-1)[0])); }
await p.evaluate(() => window.merkezGeri()); await p.click('#bCheckup'); await p.click('.satir.cu'); console.log('check-up', await p.evaluate(() => window.__m.slice(-1)[0]));
console.log('hata', hata); await b.close();
