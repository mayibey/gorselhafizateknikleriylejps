// Üretim sürerken yükleme bağlantılarını (2 saat geçerli) 45 dakikada bir tazeler. Kova gizli.
import 'dotenv/config'; import fs from 'fs'; import {createClient} from '@supabase/supabase-js';
const k=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}).storage.from('icerik'); const G='mulakat-gecici/', H='scratchpad/mulakat-video/';
async function taze(){const o={};for(let i=0;i<80;i++){const ad=`parca-${String(i).padStart(2,'0')}.zip`;const r=await k.createSignedUploadUrl(G+ad,{upsert:true});if(r.error)throw r.error;o[ad]=r.data.signedUrl}
 const e=await k.upload(G+'yollar.json',JSON.stringify(o),{upsert:true,contentType:'application/json',cacheControl:'0'});if(e.error)throw e.error}
await taze();
if(process.argv[2]==='ilk'){const l=(await k.createSignedUrl(G+'yollar.json',172800)).data.signedUrl;
 const e=await k.upload(G+'uretim.txt',`LINK=${JSON.stringify(l)}\n`+fs.readFileSync(H+'uretim.py','utf8'),{upsert:true,contentType:'text/plain'});if(e.error)throw e.error;
 fs.writeFileSync(H+'_calistir.txt',`import urllib.request as u;exec(u.urlopen("${(await k.createSignedUrl(G+'uretim.txt',86400)).data.signedUrl}").read().decode())`);console.log('hazir')}
else for(let i=0;i<16;i++){await new Promise(r=>setTimeout(r,45*60e3));for(let d=0;d<5;d++)try{await taze();break}catch(e){console.log(String(e));await new Promise(r=>setTimeout(r,60e3))}}
