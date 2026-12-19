import 'dotenv/config'; import fs from 'fs'; import {createClient} from '@supabase/supabase-js';
const k=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}).storage.from('icerik');
for(const ad of ['aeb2e4a3f','a00000000'].slice(0,0).concat(process.argv.slice(2))){const b=fs.readFileSync('scratchpad/mulakat-ses/son3/'+ad+'.mp3');
 const {error}=await k.upload(`mulakat/${ad}.mp3`,b,{contentType:'audio/mpeg',upsert:true}); const {data}=await k.download(`mulakat/${ad}.mp3`); const g=data?Buffer.from(await data.arrayBuffer()):null;
 console.log(ad,error?.message||'yuklendi', g&&g.equals(b)?'DOGRU':'FARKLI');}
