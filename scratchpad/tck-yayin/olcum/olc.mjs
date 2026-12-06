import 'dotenv/config';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
const URL = process.env.EXPO_PUBLIC_SUPABASE_URL, ANON = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const admin = createClient(URL, process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 12);
const yeni = sha(readFileSync('scratchpad/tck-yayin/webp/tck_m22_1.webp'));
const eski = sha(readFileSync('assets/kartlar/tck/tck_m22_1.webp'));
console.log('yerel yeni', yeni, 'eski', eski);
for (const [ad, email] of [['baskan', 'mayibey@gmail.com'], ['test', 'baskantest1@mevzujsps.com']]) {
  const { data: l, error: e1 } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (e1) { console.log(ad, 'link hata', e1.message); continue; }
  const c = createClient(URL, ANON, { auth: { persistSession: false } });
  const { data: s, error: e2 } = await c.auth.verifyOtp({ token_hash: l.properties.hashed_token, type: 'magiclink' });
  if (e2) { console.log(ad, 'otp hata', e2.message); continue; }
  const tok = s.session.access_token;
  const r = await fetch(`${URL}/functions/v1/imzali-url`, { method: 'POST', headers: { Authorization: 'Bearer ' + tok, apikey: ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ yollar: ['tck/tck_m22_1.webp', 'tck/tck_ayirt_m21_22.webp'] }) });
  const j = await r.json();
  for (const sat of j) {
    const b = Buffer.from(await (await fetch(sat.signedUrl)).arrayBuffer());
    console.log(ad, 'imzali', sat.path, sat.signedUrl.includes('/onizleme/') ? 'ONIZLEME' : 'normal', sha(b));
  }
  const g = await fetch(`${URL}/functions/v1/gorsel?yol=tck/tck_m22_1.webp`, { headers: { Authorization: 'Bearer ' + tok, apikey: ANON } });
  const gb = Buffer.from(await g.arrayBuffer());
  writeFileSync(`scratchpad/tck-yayin/olcum/${ad}_gorsel.webp`, gb);
  console.log(ad, 'gorsel', g.status, gb.length);
  // ⚠️ YALNIZ BU OTURUM: varsayılan signOut() 'global' → hesabın BÜTÜN cihazlarını kapatır
  // (6 Ara 2026: başkanın telefonu bu satır yüzünden oturumdan düştü).
  await c.auth.signOut({ scope: 'local' });
}
