// Yeni temayı görecek kişiler (16 Ara): Ahmet Samet Özer, Fıratcan Yıldırım. Kemalettin'in bayrakları eklenir.
import fs from 'node:fs';
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')).trim(),l.slice(l.indexOf('=')+1).trim()]));
const U=e.EXPO_PUBLIC_SUPABASE_URL,h={apikey:e.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+e.SUPABASE_SERVICE_KEY,'Content-Type':'application/json',Prefer:'return=representation'};
const K='90501c0f-34a9-4573-a92a-5df8f259239e',B='98be2c62-4309-4960-9ef3-0a2e032d2f4a',Y=['c342d164-c261-4a4c-9f4a-97bdf7a2eb54','1d21202a-72c4-4107-a9ed-29bc562be45b'];
const oku=async a=>JSON.parse((await (await fetch(`${U}/rest/v1/uygulama_ayar?anahtar=eq.${a}&select=deger`,{headers:h})).json())[0].deger);
const yaz=async(a,d)=>{const r=await fetch(`${U}/rest/v1/uygulama_ayar?anahtar=eq.${a}`,{method:'PATCH',headers:h,body:JSON.stringify({deger:JSON.stringify(d)})});console.log(a,r.status)};
const o=await oku('ozellik_kisi'); fs.writeFileSync('scratchpad/_ozellik_kisi-yedek-16ara.json',JSON.stringify(o));
for(const y of Y)o[y]=[...new Set([...(o[y]||[]),...o[K]])]; await yaz('ozellik_kisi',o);
const s=await oku('oyun_surum_kisi'); for(const y of [K,...Y])s[y]=s[B]; await yaz('oyun_surum_kisi',s);
const n=await oku('ozellik_kisi');console.log(Object.entries(n).filter(([,v])=>v.includes('yeni-acik-tema')).map(([i,v])=>i.slice(0,8)+' '+v.length), Object.keys(n).length);
