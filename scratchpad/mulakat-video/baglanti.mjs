// Colab için süreli bağlantılar: sesler.zip indirme (24 saat) + video paketleri için yükleme (2 saat). Kova gizli.
import 'dotenv/config'; import fs from 'fs'; import {createClient} from '@supabase/supabase-js';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}); const k=sb.storage.from('icerik');
const H='scratchpad/mulakat-video/', G='mulakat-gecici/';
if(process.argv.includes('--al')){const{data}=await k.list('mulakat-gecici',{limit:1000});for(const f of data??[]){console.log(f.name,f.metadata?.size);if(f.name.endsWith('.zip')&&f.name!=='sesler.zip'){const{data:d}=await k.download(G+f.name);fs.writeFileSync(H+f.name,Buffer.from(await d.arrayBuffer()))}}}
else{
 const r=await k.upload(G+'sesler.zip',fs.readFileSync(H+'sesler.zip'),{upsert:true,contentType:'application/zip'}); if(r.error)throw r.error;
 const ses=(await k.createSignedUrl(G+'sesler.zip',86400)).data.signedUrl; const test=(await k.createSignedUploadUrl(G+'test.zip',{upsert:true})); if(test.error)throw test.error;
 fs.writeFileSync(H+'_baglanti.json',JSON.stringify({ses,test:test.data.signedUrl})); console.log('tamam');}
