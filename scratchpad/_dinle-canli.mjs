// Canlı deneme: test hesabı önce bayraksız (403 beklenir), sonra geçici bayrakla örnek cevap. Sonunda bayrak geri alınır.
import 'dotenv/config'; import {readFileSync} from 'node:fs'; import {createClient} from '@supabase/supabase-js';
const U=process.env.EXPO_PUBLIC_SUPABASE_URL, A=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY, S=process.env.SUPABASE_SERVICE_KEY;
const o={auth:{persistSession:false}}, sb=createClient(U,S,o), k=createClient(U,A,o);
const {data:l}=await sb.auth.admin.generateLink({type:'magiclink',email:'baskantest1@mevzujsps.com'});
const {data:d,error:e}=await k.auth.verifyOtp({token_hash:l.properties.hashed_token,type:'magiclink'}); if(e)throw e;
const id=d.user.id, body=(f)=>({soru:"Erzurum Kongresi'nin önemi nedir?",ornek:'Erzurum Kongresi doğu illerinin savunması için toplandı, ama bütün vatanı ilgilendiren kararlar aldı. Millî sınırlar ilk kez burada dile getirildi, manda ve himaye ilk kez reddedildi. Temsil Heyeti de burada kuruldu.',noktalar:['millî sınırlar','manda ve himayenin reddi','Temsil Heyeti'],sesler:[readFileSync(f).toString('base64')],tur:f.endsWith('m4a')?'audio/mp4':'audio/mpeg'});
const dene=async(ad,f)=>{const t=Date.now();const {data,error}=await k.functions.invoke('mulakat-degerlendir',{body:body(f)});console.log(ad,Date.now()-t,'ms',error?`HATA ${error.context?.status} ${await error.context?.text?.()}`:JSON.stringify(data,null,1))};
await dene('bayraksız','scratchpad/_yarim.mp3');
const oku=async()=>(await sb.from('uygulama_ayar').select('deger').eq('anahtar','ozellik_kisi').single()).data.deger;
const ham=await oku(), metin=typeof ham==='string'; const yaz=async(h)=>{const {error}=await sb.from('uygulama_ayar').update({deger:metin?JSON.stringify(h):h}).eq('anahtar','ozellik_kisi'); if(error)throw error};
const h=metin?JSON.parse(ham):ham, eski=h[id];
try{ await yaz({...h,[id]:[...(eski??[]),'mulakat-dinle']});
 await dene('yarım cevap','scratchpad/_yarim.m4a'); await dene('sessiz','scratchpad/_sessiz.mp3');
} finally { await yaz(h); const s=await oku(); console.log('bayrak geri alındı:',(metin?s:JSON.stringify(s))===(metin?JSON.stringify(h):JSON.stringify(h))); await k.auth.signOut({scope:'local'}); }
