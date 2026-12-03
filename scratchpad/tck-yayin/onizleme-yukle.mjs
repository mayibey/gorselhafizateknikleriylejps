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
const dosyalar = readdirSync(dir).filter((f) => f.endsWith('.webp')).sort();
if (!kapat) {
  for (const f of dosyalar) {
    const { error } = await sb.storage.from('icerik').upload('onizleme/tck/' + f, readFileSync(`${dir}/${f}`), { contentType: 'image/webp', upsert: true });
    if (error) { console.error('HATA', f, error.message); process.exit(1); }
  }
  console.log('yuklendi', dosyalar.length);
}
const deger = kapat ? '{}' : JSON.stringify({ [BASKAN_ID]: dosyalar.map((f) => 'tck/' + f) });
const { error } = await sb.from('uygulama_ayar').upsert({ anahtar: 'icerik_onizleme', deger }, { onConflict: 'anahtar' });
if (error) { console.error('ayar HATA', error.message); process.exit(1); }
console.log('ayar yazildi', kapat ? '(kapali)' : dosyalar.length + ' yol');
