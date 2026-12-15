// yeni-acik-tema hesapları hangi pakette? (yalnız okuma, REST)
import fs from 'node:fs';
const env=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(s=>s.includes('=')&&!s.trim().startsWith('#')).map(s=>[s.slice(0,s.indexOf('=')).trim(),s.slice(s.indexOf('=')+1).trim()]));
const g=async y=>{const r=await fetch(env.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/'+y,{headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_KEY}});const t=await r.text();if(!r.ok)throw new Error(r.status+' '+t.slice(0,200));return JSON.parse(t)};
const P={}; for(const f of fs.readdirSync('scratchpad').filter(x=>/^ota-1[0-9]ara-.*\.log$/.test(x))){for(const m of fs.readFileSync('scratchpad/'+f,'utf8').matchAll(/update ID\s+(\S+)/g))P[m[1]]=f.replace('.log','')}
const k=JSON.parse((await g('uygulama_ayar?anahtar=eq.ozellik_kisi&select=deger'))[0].deger);
const id=Object.entries(k).filter(([,v])=>v.includes('yeni-acik-tema')).map(([i])=>i); console.log('bayraklı hesap',id.length);
for(const r of await g(`istemci_surum?user_id=in.(${id.join(',')})&select=*`))console.log(r.user_id.slice(0,8),r.platform,r.app_surum,new Date(r.guncelleme).toLocaleString('tr-TR'),P[r.paket]??r.paket);
const yeni=Object.entries(P).filter(([,f])=>f.includes('tumekranlar')).map(([i])=>i);
const a=await g(`istemci_surum?paket=in.(${yeni.join(',')})&select=platform,guncelleme`); console.log('son paketle açılan telefon:',a.length);
