// Yalnız kovadaki mulakat-gecici/ klasörünü siler (video üretiminin ara paketleri; kopyaları bilgisayarda).
import 'dotenv/config'; import fs from 'fs'; import {createClient} from '@supabase/supabase-js';
const k=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}).storage.from('icerik');
const G='mulakat-gecici';const{data}=await k.list(G,{limit:1000});const H='scratchpad/mulakat-video/';
const sil=data.filter(f=>f.id&&(!f.name.endsWith('.zip')||fs.existsSync(H+f.name)||f.name==='sesler.zip')).map(f=>`${G}/${f.name}`);
if(!sil.every(y=>/^mulakat-gecici\/[\w.-]+$/.test(y)))throw new Error('beklenmeyen yol');
console.log('silinecek',sil.length,'/',data.length);const r=await k.remove(sil);console.log('silinen',r.data?.length,r.error?.message??'');
console.log('kalan',(await k.list(G)).data.length,'| videolar',(await k.list('mulakat',{limit:1000})).data?.length);
