import 'dotenv/config'; import fs from 'fs'; import {createClient} from '@supabase/supabase-js';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}); const k=sb.storage.from('icerik');
for(let i=0;i<240;i++){const{data}=await k.list('mulakat-gecici',{limit:100,search:'ek3-cikti'}); if(data?.length){const{data:d}=await k.download('mulakat-gecici/ek3-cikti.zip');fs.writeFileSync('scratchpad/mulakat-video/ek3-cikti.zip',Buffer.from(await d.arrayBuffer()));console.log('GELDI');process.exit(0)} await new Promise(r=>setTimeout(r,30000));}
console.log('ZAMAN ASIMI');
