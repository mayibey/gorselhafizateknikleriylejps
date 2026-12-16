/** Bayrakları yeni temayı gören EKİBE (yeni-acik-tema açık hesaplar) açar. Herkese açmaz. BAYRAK=a,b node ... [--yaz] */
import fs from 'node:fs';
const B=process.env.BAYRAK.split(',');
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(s=>s.includes('=')&&!s.trim().startsWith('#')).map(s=>[s.slice(0,s.indexOf('=')).trim(),s.slice(s.indexOf('=')+1).trim()]));
const U=e.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/uygulama_ayar?anahtar=eq.',H={apikey:e.SUPABASE_SERVICE_KEY,Authorization:`Bearer ${e.SUPABASE_SERVICE_KEY}`,'Content-Type':'application/json'};
const oku=async a=>{const r=await fetch(U+a+'&select=deger',{headers:H});if(!r.ok)throw new Error(r.status);return JSON.parse((await r.json())[0].deger)};
const h=await oku('ozellik_kisi'),once=structuredClone(h),ekip=Object.keys(h).filter(k=>h[k].includes('yeni-acik-tema'));
if(ekip.length!==4)throw new Error('ekip 4 kişi değil: '+ekip.length);
for(const k of ekip)h[k]=[...new Set([...h[k],...B])];
if(process.argv.includes('--yaz')){const r=await fetch(U+'ozellik_kisi',{method:'PATCH',headers:{...H,Prefer:'return=minimal'},body:JSON.stringify({deger:JSON.stringify(h)})});if(!r.ok)throw new Error(r.status)}
const s=await oku('ozellik_kisi');
console.log('diğer hesaplar aynı:',Object.keys(once).filter(k=>!ekip.includes(k)).every(k=>JSON.stringify(once[k])===JSON.stringify(s[k])),'| hesap sayısı',Object.keys(once).length,Object.keys(s).length);
for(const b of B)console.log(b,Object.keys(s).filter(k=>s[k].includes(b)).map(k=>k.slice(0,8)).join(' '));
const g=await oku('ozellik_herkes');console.log('herkese açık mı:',B.filter(b=>g.includes(b)).join(',')||'hiçbiri');
