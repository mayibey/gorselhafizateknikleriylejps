// gk/webp içindeki bütün konu resimlerini kovaya koyar ve üyeliksiz test hesabıyla telefonun yolundan geri indirip kıyaslar.
import 'dotenv/config'; import {readFileSync,readdirSync} from 'node:fs'; import {createHash} from 'node:crypto'; import {createClient} from '@supabase/supabase-js';
const U=process.env.EXPO_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL, A=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||process.env.SUPABASE_ANON_KEY, S=process.env.SUPABASE_SERVICE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
const o={auth:{persistSession:false}}, sb=createClient(U,S,o), sha=b=>createHash('sha1').update(b).digest('hex'), K='scratchpad/gk/webp/';
const y=readdirSync(K).filter(n=>/^(any|ata|tur|muh|tar|cog|gun)\d+_\d+\.webp$/.test(n)&&(!process.argv[2]||n.startsWith(process.argv[2]+'_'))).map(n=>'tck/gk/'+n), f=n=>readFileSync(K+n.split('/').pop());
for(const n of y){const {error}=await sb.storage.from('icerik').upload(n,f(n),{contentType:'image/webp',upsert:true}); if(error)throw error}
const {data:l}=await sb.auth.admin.generateLink({type:'magiclink',email:'baskantest1@mevzujsps.com'});
const k=createClient(U,A,o); const {data:d,error:e}=await k.auth.verifyOtp({token_hash:l.properties.hashed_token,type:'magiclink'}); if(e)throw e;
console.log('test hesabı üyelik:',(await sb.rpc('premium_mi',{p_user:d.user.id})).data);
const {data:r,error:e2}=await k.functions.invoke('imzali-url',{body:{yollar:y}}); if(e2)throw e2;
let iyi=0; for(const x of r){const b=Buffer.from(await(await fetch(x.signedUrl)).arrayBuffer()); if(sha(b)===sha(f(x.path)))iyi++; else console.log(x.path,b.length,'FARKLI')}
console.log('aynı:',iyi,'/',y.length); await k.auth.signOut({scope:'local'});
