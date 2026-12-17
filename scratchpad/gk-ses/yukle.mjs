// Genel kültür kart seslerini kovaya yükler, test hesabıyla geri indirip karşılaştırır, konu-sesleri.ts yazar.
import 'dotenv/config'; import {readFileSync,readdirSync,writeFileSync} from 'node:fs'; import {createHash} from 'node:crypto'; import {createClient} from '@supabase/supabase-js';
const U=process.env.EXPO_PUBLIC_SUPABASE_URL, A=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY, S=process.env.SUPABASE_SERVICE_KEY;
const o={auth:{persistSession:false}}, sb=createClient(U,S,o), sha=b=>createHash('sha1').update(b).digest('hex');
const D='scratchpad/gk-ses/mp3/', ad=readdirSync(D).filter(x=>x.endsWith('.mp3')).map(x=>x.slice(0,-4)).sort();
for(const n of ad){const {error}=await sb.storage.from('icerik').upload(`tck/gk/ses/${n}.mp3`,readFileSync(D+n+'.mp3'),{contentType:'audio/mpeg',upsert:true}); if(error)throw new Error(n+' '+error.message)}
const {data:l}=await sb.auth.admin.generateLink({type:'magiclink',email:'baskantest1@mevzujsps.com'});
const k=createClient(U,A,o); const {data:d,error:e}=await k.auth.verifyOtp({token_hash:l.properties.hashed_token,type:'magiclink'}); if(e)throw e;
console.log('test hesabı üyelik:',(await sb.rpc('premium_mi',{p_user:d.user.id})).data);
let ayni=0; const iyi=[];
for(let i=0;i<ad.length;i+=40){const y=ad.slice(i,i+40).map(n=>`tck/gk/ses/${n}.mp3`);
  const {data:r,error:e2}=await k.functions.invoke('imzali-url',{body:{yollar:y}}); if(e2)throw e2;
  for(const x of r){const b=Buffer.from(await(await fetch(x.signedUrl)).arrayBuffer()); const n=x.path.split('/').pop().slice(0,-4); if(sha(b)===sha(readFileSync(D+n+'.mp3'))){ayni++;iyi.push(n)} else console.log('FARKLI',n)}}
await k.auth.signOut({scope:'local'});
writeFileSync('src/assets/konu-sesleri.ts',`// ÜRETİLİR: scratchpad/gk-ses/yukle.mjs (kovaya yüklenen genel kültür kart sesleri). Elle düzenleme.\nexport const KONU_SESLERI = new Set<string>(${JSON.stringify(iyi)});\n`);
console.log('yüklenen',ad.length,'aynı inen',ayni);
