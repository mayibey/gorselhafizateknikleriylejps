/** webp/ klasöründeki TCK kartlarını "bayat" listesine yazar → indirmiş cihazlar yeniden indirir.
 *  Kullanım (uygulama kökünden): node scratchpad/tck-yayin/bayat-tck.mjs <damga> */
import fs from 'node:fs';
const DAMGA = process.argv[2]; if (!DAMGA) throw new Error('damga ver');
const YOLLAR = fs.readdirSync('scratchpad/tck-yayin/webp').filter(f=>f.endsWith('.webp')).sort().map(f=>'tck/'+f);
const env=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(s=>s.includes('=')&&!s.trim().startsWith('#')).map(s=>[s.slice(0,s.indexOf('=')).trim(),s.slice(s.indexOf('=')+1).trim()]));
async function sql(q){const r=await fetch('https://api.supabase.com/v1/projects/vwmjrvolkbiofpkzzwef/database/query',{method:'POST',headers:{Authorization:`Bearer ${env.SUPABASE_ACCESS_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify({query:q})});const t=await r.text();if(!r.ok)throw new Error(t.slice(0,400));return JSON.parse(t);}
const esc=(s)=>s.replace(/'/g,"''");
await sql(`insert into uygulama_ayar (anahtar, deger) values ('bayat_icerik','${esc(JSON.stringify(YOLLAR))}'),('bayat_icerik_damga','${DAMGA}') on conflict (anahtar) do update set deger = excluded.deger`);
console.log(YOLLAR.length,'yol; SUNUCUDA damga:', (await sql("select deger from uygulama_ayar where anahtar='bayat_icerik_damga'"))[0].deger);
