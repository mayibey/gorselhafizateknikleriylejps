// 17 Ara: 1.0.48 özelliklerini herkese aç (surum_1048_herkes=1) + mulakat-dinle'yi ozellik_herkes'e ekle. Parametresiz: kuru. --uygula: yazar.
import fs from 'node:fs'; import { createClient } from '@supabase/supabase-js';
const env=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')).trim(),l.slice(l.indexOf('=')+1).trim()]));
const s=createClient(env.EXPO_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY||env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}});
const {data}=await s.from('uygulama_ayar').select('*');
const k=Object.keys(data[0]); const A=k.includes('anahtar')?'anahtar':k[0]; const D='deger';
const oku=(a)=>data.find(r=>r[A]===a)?.[D];
const h=JSON.parse(oku('ozellik_herkes')||'[]'); const yeniH=h.includes('mulakat-dinle')?h:[...h,'mulakat-dinle'];
console.log('sütunlar',k.join(','),'| surum_1048_herkes:',oku('surum_1048_herkes'),'| herkes:',h.length,'→',yeniH.length);
if(!process.argv.includes('--uygula')) process.exit(0);
for(const [a,d] of [['surum_1048_herkes','1'],['ozellik_herkes',JSON.stringify(yeniH)]]){const r=await s.from('uygulama_ayar').upsert({[A]:a,[D]:d},{onConflict:A}); console.log(a,r.error?r.error.message:'yazıldı');}
const {data:d2}=await s.from('uygulama_ayar').select('*'); console.log('ölçüm surum_1048_herkes=',d2.find(r=>r[A]==='surum_1048_herkes')?.[D],'| mulakat-dinle herkeste:',JSON.parse(d2.find(r=>r[A]==='ozellik_herkes')[D]).includes('mulakat-dinle'));
