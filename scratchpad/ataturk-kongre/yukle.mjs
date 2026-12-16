import 'dotenv/config'; import {readFileSync} from 'node:fs'; import {createHash} from 'node:crypto'; import {createClient} from '@supabase/supabase-js';
const U=process.env.EXPO_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL, A=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||process.env.SUPABASE_ANON_KEY, S=process.env.SUPABASE_SERVICE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
const o={auth:{persistSession:false}}, sb=createClient(U,S,o), sha=b=>createHash('sha1').update(b).digest('hex');
const y=[1,2,3,4,5,6].flatMap(n=>[`tck/gk/kongre_${n}.webp`,`tck/gk/kongre_${n}.mp3`]), f=n=>readFileSync('scratchpad/ataturk-kongre/'+(n.endsWith('mp3')?'ses/':'webp/')+n.split('/').pop());
for(const n of y){const {error}=await sb.storage.from('icerik').upload(n,f(n),{contentType:n.endsWith('mp3')?'audio/mpeg':'image/webp',upsert:true}); if(error)throw error}
// uyeligi olmayan test hesabiyla telefonun yolu
const {data:l}=await sb.auth.admin.generateLink({type:'magiclink',email:'baskantest1@mevzujsps.com'});
const k=createClient(U,A,o); const {data:d,error:e}=await k.auth.verifyOtp({token_hash:l.properties.hashed_token,type:'magiclink'}); if(e)throw e;
console.log('test hesabi uyelik:',(await sb.rpc('premium_mi',{p_user:d.user.id})).data);
const {data:r,error:e2}=await k.functions.invoke('imzali-url',{body:{yollar:y}}); if(e2)throw e2;
for(const x of r){const b=Buffer.from(await(await fetch(x.signedUrl)).arrayBuffer());console.log(x.path,b.length,sha(b)===sha(f(x.path))?'AYNI':'FARKLI')}
await k.auth.signOut({scope:'local'});
