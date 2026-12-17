/** 17 Ara: Bahattin Çelebi'ye ekibin (Fıratcan) bayraklarını, Fıratcan'ın ikinci hesabına ekran görüntüsü muafiyetini tanımlar. node ... [--yaz] */
import fs from 'node:fs';
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(s=>s.includes('=')&&!s.trim().startsWith('#')).map(s=>[s.slice(0,s.indexOf('=')).trim(),s.slice(s.indexOf('=')+1).trim()]));
const U=e.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/uygulama_ayar?anahtar=eq.',H={apikey:e.SUPABASE_SERVICE_KEY,Authorization:`Bearer ${e.SUPABASE_SERVICE_KEY}`,'Content-Type':'application/json'};
const oku=async a=>{const r=await fetch(U+a+'&select=deger',{headers:H});if(!r.ok)throw new Error(r.status);return JSON.parse((await r.json())[0].deger)};
const h=await oku('ozellik_kisi'),once=structuredClone(h);
const bul=p=>{const k=Object.keys(h).find(x=>x.startsWith(p));return k};
const FIRAT=bul('1d21202a'); if(!FIRAT) throw new Error('Fıratcan yok');
const BAHATTIN='661fa0df', FIRAT2='e8df2812';
async function tamId(p){const r=await fetch('https://api.supabase.com/v1/projects/vwmjrvolkbiofpkzzwef/database/query',{method:'POST',headers:{Authorization:`Bearer ${e.SUPABASE_ACCESS_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify({query:`select id from auth.users where id::text like '${p}%'`})});const j=await r.json();if(j.length!==1)throw new Error('tek hesap değil '+p);return j[0].id}
const b=await tamId(BAHATTIN), f2=await tamId(FIRAT2);
h[b]=[...new Set([...(h[b]||[]),...h[FIRAT]])];
h[f2]=[...new Set([...(h[f2]||[]),'ekran-goruntusu-serbest'])];
if(process.argv.includes('--yaz')){const r=await fetch(U+'ozellik_kisi',{method:'PATCH',headers:{...H,Prefer:'return=minimal'},body:JSON.stringify({deger:JSON.stringify(h)})});if(!r.ok)throw new Error(r.status)}
const s=await oku('ozellik_kisi');
console.log('başka hesap değişmedi:',Object.keys(once).filter(k=>k!==b&&k!==f2).every(k=>JSON.stringify(once[k])===JSON.stringify(s[k])),'| hesap sayısı',Object.keys(once).length,'->',Object.keys(s).length);
console.log('Bahattin:',(s[b]||[]).join(','));console.log('Fıratcan 2. hesap:',(s[f2]||[]).join(','));
const g=await oku('ozellik_herkes');console.log('ekran-goruntusu-serbest herkese açık mı:',g.includes('ekran-goruntusu-serbest'));
