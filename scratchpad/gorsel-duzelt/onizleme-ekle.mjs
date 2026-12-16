// Düzeltilen kartları YALNIZ başkana gösterir (var olan önizleme listesini korur). Geri al: --geri
import 'dotenv/config'; import { readFileSync } from 'node:fs'; import { createClient } from '@supabase/supabase-js';
const B='98be2c62-4309-4960-9ef3-0a2e032d2f4a', D='scratchpad/gorsel-duzelt/';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const yol=JSON.parse(readFileSync(D+'yollar.json','utf8')); const yeni=Object.values(yol).map(y=>y+'.webp'); const geri=process.argv.includes('--geri');
const {data,error}=await sb.from('uygulama_ayar').select('deger').eq('anahtar','icerik_onizleme').maybeSingle(); if(error) throw error;
const v=JSON.parse(data?.deger||'{}'); console.log('kisiler',Object.keys(v).length,'onceki',(v[B]||[]).length);
const kume=new Set(v[B]||[]);
if(!geri) for(const [n,y] of Object.entries(yol)){ if(kume.has(y+".webp")&&!process.argv.includes("--hepsi")) continue; const b=readFileSync(D+'son/'+n+'.webp'); const p='onizleme/'+y+'.webp';
  const u=await sb.storage.from('icerik').upload(p,b,{contentType:'image/webp',upsert:true}); if(u.error) throw u.error;
  const g=await sb.storage.from('icerik').download(p); if(g.error||Buffer.compare(Buffer.from(await g.data.arrayBuffer()),b)) console.log('FARKLI',p); kume.add(y+'.webp'); }
else yeni.forEach(y=>kume.delete(y));
v[B]=[...kume]; const w=await sb.from('uygulama_ayar').upsert({anahtar:'icerik_onizleme',deger:JSON.stringify(v)},{onConflict:'anahtar'}); if(w.error) throw w.error;
console.log('simdi',v[B].length);
