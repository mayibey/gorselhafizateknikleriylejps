// Yeni TCK kartlarini YALNIZ baskana gosterir: kovada onizleme/tck/ altina yukler,
// uygulama_ayar.icerik_onizleme = {BASKAN_ID: [tck/...]} yazar. Herkes eskiyi gormeye devam eder.
// Kapatmak: node scratchpad/tck-yayin/onizleme-yukle.mjs --kapat
import 'dotenv/config';
import { readdirSync, readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
const BASKAN_ID = '98be2c62-4309-4960-9ef3-0a2e032d2f4a';
const URL = process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = createClient(URL, KEY, { auth: { persistSession: false } });
const kapat = process.argv.includes('--kapat');
const dir = 'scratchpad/tck-yayin/webp';
// 4 Ara: sesler de (ses/mp3, yeniden uretilmis anlatim) ayni onizlemeye girer.
const sesDir = 'scratchpad/tck-yayin/ses/mp3';
// liste ogesi: [klasor, dosya, tip, kovadaki yol]
const liste = [
  ...readdirSync(dir).filter((f) => f.endsWith('.webp')).sort().map((f) => [dir, f, 'image/webp', 'tck/' + f]),
  ...readdirSync(sesDir).filter((f) => f.endsWith('.mp3')).sort().map((f) => [sesDir, f, 'audio/mpeg', 'tck/' + f]),
];
// 4 Ara: tek tek duzeltilen sesler (ses/ek/mp3/<kanun>/<dosya>.mp3) -> ayni yola; tck_m3_1 gibi
// ana listede olmayan ya da baska kanuna ait (jandteskyon) dosyalar da girer.
const ekDir = 'scratchpad/tck-yayin/ses/ek/mp3';
for (const k of readdirSync(ekDir)) for (const f of readdirSync(`${ekDir}/${k}`).filter((x) => x.endsWith('.mp3')).sort()) {
  const yol = `${k}/${f}`; const i = liste.findIndex((x) => x[3] === yol);
  const oge = [`${ekDir}/${k}`, f, 'audio/mpeg', yol]; if (i >= 0) liste[i] = oge; else liste.push(oge);
}
const dosyalar = liste.map((x) => x[3]);
if (!kapat) {
  for (const [d, f, tip, yol] of liste) {
    const { error } = await sb.storage.from('icerik').upload('onizleme/' + yol, readFileSync(`${d}/${f}`), { contentType: tip, upsert: true });
    if (error) { console.error('HATA', f, error.message); process.exit(1); }
  }
  console.log('yuklendi', liste.length);
}
const deger = kapat ? '{}' : JSON.stringify({ [BASKAN_ID]: dosyalar });
const { error } = await sb.from('uygulama_ayar').upsert({ anahtar: 'icerik_onizleme', deger }, { onConflict: 'anahtar' });
if (error) { console.error('ayar HATA', error.message); process.exit(1); }
console.log('ayar yazildi', kapat ? '(kapali)' : dosyalar.length + ' yol');
