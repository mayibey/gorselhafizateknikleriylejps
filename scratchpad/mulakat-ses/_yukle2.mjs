import 'dotenv/config'; import {readFileSync} from 'node:fs'; import {createClient} from '@supabase/supabase-js';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}});
for(const a of process.argv.slice(2)){const {error}=await sb.storage.from('icerik').upload(`mulakat/${a}.mp3`,readFileSync(`scratchpad/mulakat-ses/son3/${a}.mp3`),{contentType:'audio/mpeg',upsert:true});console.log(a,error?error.message:'yüklendi')}
