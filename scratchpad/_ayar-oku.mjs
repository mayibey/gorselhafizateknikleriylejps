import fs from 'node:fs';
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>/^\w+=/.test(l)).map(l=>{const i=l.indexOf('=');return [l.slice(0,i),l.slice(i+1).replace(/^["']|["']$/g,'')]}));
const K=e.SUPABASE_SERVICE_KEY;const r=await fetch(e.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/uygulama_ayar?select=anahtar,deger',{headers:{apikey:K,Authorization:'Bearer '+K}});
for(const x of await r.json()) if(/zorunlu|apple_android|ozellik_herkes|ekran_koruma|ozellik_kisi|surum_1048|telefon_giris/.test(x.anahtar)) console.log(x.anahtar,'=',String(x.deger).slice(0,1500));
