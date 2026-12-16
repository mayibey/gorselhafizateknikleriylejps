// node scripts/harekat-masasi/v2_yukle.mjs <calisma_dir>/v2  → yalnız tarama/v2/ ve tarama-ucretsiz/v2/ (yayındaki sayfalar ayrı yerde durur)
import fs from 'node:fs';
const D = process.argv[2];
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => /^\w+=/.test(l)).map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/^["']|["']$/g, '')]; }));
const U = env.EXPO_PUBLIC_SUPABASE_URL, K = env.SUPABASE_SERVICE_KEY;
for (const f of fs.readdirSync(D).filter((x) => x.endsWith('.html'))) {
  const ucretsiz = f.includes('-ucretsiz');
  const slug = f.replace('masa-app-', '').replace('-ucretsiz', '').replace('.html', '');
  const yol = `${ucretsiz ? 'tarama-ucretsiz' : 'tarama'}/v2/masa-${slug}.html`;
  const veri = fs.readFileSync(`${D}/${f}`);
  if (!veri.includes("'tarama-v2']")) throw new Error('v2 işareti yok: ' + f);
  const r = await fetch(`${U}/storage/v1/object/icerik/${yol}`, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'text/html; charset=utf-8', 'x-upsert': 'true' }, body: veri });
  console.log(r.status, yol, (veri.length / 1e6).toFixed(1));
}
