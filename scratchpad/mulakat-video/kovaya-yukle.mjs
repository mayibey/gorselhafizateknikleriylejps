import 'dotenv/config'; import {readFileSync,readdirSync} from 'node:fs'; import {createHash} from 'node:crypto'; import {createClient} from '@supabase/supabase-js';
const U=process.env.EXPO_PUBLIC_SUPABASE_URL,S=process.env.SUPABASE_SERVICE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY,A=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const o={auth:{persistSession:false}},sb=createClient(U,S,o),D='scratchpad/mulakat-video/web/',sha=b=>createHash('sha1').update(b).digest('hex');
const l=readdirSync(D).filter(x=>x.endsWith('.mp4')); let n=0;
for(const f of l){const{error}=await sb.storage.from('icerik').upload('mulakat/'+f,readFileSync(D+f),{contentType:'video/mp4',upsert:true});if(error)throw error;n++}
let ayni=0;const {data}=await sb.storage.from('icerik').createSignedUrls(l.map(f=>'mulakat/'+f),300);
for(const x of data){const b=Buffer.from(await(await fetch(x.signedUrl)).arrayBuffer());if(sha(b)===sha(readFileSync(D+x.path.split('/').pop())))ayni++}
console.log('yüklendi',n,'sunucudan geri okunup aynı çıkan',ayni);
const {data:g}=await sb.auth.admin.generateLink({type:'magiclink',email:'baskantest1@mevzujsps.com'});
const k=createClient(U,A,o);const {data:d,error:e}=await k.auth.verifyOtp({token_hash:g.properties.hashed_token,type:'magiclink'});if(e)throw e;
const pr=(await sb.rpc('premium_mi',{p_user:d.user.id})).data; const r=await k.functions.invoke('imzali-url',{body:{yollar:['mulakat/'+l[0]]}});
console.log('test hesabı premium:',pr,'-> erişim:',r.error?'kapalı '+r.error.context?.status:'açık'); await k.auth.signOut({scope:'local'});
