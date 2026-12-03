/** ota-perde bayrağını YALNIZ başkanın hesabına açar (ozellik_kisi). --kapat ile kaldırır. */
import fs from 'node:fs';
const BASKAN = '98be2c62-4309-4960-9ef3-0a2e032d2f4a';
const BAYRAK = 'ota-perde';
const kapat = process.argv.includes('--kapat');
const env = Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/)
  .filter(s=>s.includes('=')&&!s.trim().startsWith('#'))
  .map(s=>[s.slice(0,s.indexOf('=')).trim(), s.slice(s.indexOf('=')+1).trim()]));
async function sql(q){const r=await fetch('https://api.supabase.com/v1/projects/vwmjrvolkbiofpkzzwef/database/query',
  {method:'POST',headers:{Authorization:`Bearer ${env.SUPABASE_ACCESS_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify({query:q})});
  const t=await r.text(); if(!r.ok) throw new Error(r.status+' '+t.slice(0,300)); return JSON.parse(t);}
const cur = await sql(`select deger from uygulama_ayar where anahtar='ozellik_kisi'`);
const harita = cur[0]?.deger ? JSON.parse(cur[0].deger) : {};
const liste = (harita[BASKAN] ?? []).filter((b) => b !== BAYRAK);
harita[BASKAN] = kapat ? liste : [...liste, BAYRAK];
const j = JSON.stringify(harita).replace(/'/g, "''");
await sql(`update uygulama_ayar set deger='${j}' where anahtar='ozellik_kisi'`);
const son = JSON.parse((await sql(`select deger from uygulama_ayar where anahtar='ozellik_kisi'`))[0].deger);
const kimde = Object.entries(son).filter(([,l]) => l.includes(BAYRAK)).map(([k]) => k.slice(0,8));
console.log('ota-perde açık olan hesaplar:', kimde.length ? kimde.join(', ') : 'yok');
