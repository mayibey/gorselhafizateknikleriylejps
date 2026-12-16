// --taslak yalniz baskana yazar; ayni surumu yeni temayi goren obur uc kisiye de verir.
import fs from 'node:fs';
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')).trim(),l.slice(l.indexOf('=')+1).trim()]));
const U=e.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/uygulama_ayar?anahtar=eq.',h={apikey:e.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+e.SUPABASE_SERVICE_KEY,'Content-Type':'application/json'};
const oku=async a=>(await (await fetch(U+a+'&select=deger',{headers:h})).json())[0].deger;
const o=JSON.parse(await oku('ozellik_kisi')),s=JSON.parse(await oku('oyun_surum_kisi')),d=Object.values(s)[0],y={};
for(const [k,v] of Object.entries(o)) if(v.includes('yeni-acik-tema')) y[k]=d;
const r=await fetch(U+'oyun_surum_kisi',{method:'PATCH',headers:h,body:JSON.stringify({deger:JSON.stringify(y)})});
console.log(r.status,Object.entries(JSON.parse(await oku('oyun_surum_kisi'))).map(([k,v])=>k.slice(0,8)+' '+v),'genel:',await oku('oyun_surum'));
