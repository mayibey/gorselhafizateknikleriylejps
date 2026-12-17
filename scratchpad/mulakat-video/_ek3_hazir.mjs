// İki örnek: albay (erkek ses) + yarbay (kadın ses). Sesleri kovadan indirir, zip + çalıştırma satırı hazırlar.
import 'dotenv/config'; import fs from 'fs'; import {execSync} from 'child_process'; import {createClient} from '@supabase/supabase-js';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}); const k=sb.storage.from('icerik');
const H='scratchpad/mulakat-video/', G='mulakat-gecici/';
for(const [id,kl] of [['af4f04920','e'],['zc838c8b9','k']]){const{data,error}=await k.download('mulakat/'+id+'.mp3'); if(error)throw error; fs.writeFileSync(`${H}ek3/${kl}/${id}.mp3`,Buffer.from(await data.arrayBuffer()));}
execSync(`cd ${H}ek3 && python -c "import zipfile,glob;z=zipfile.ZipFile('../ek3.zip','w');[z.write(f) for f in glob.glob('*.png')+glob.glob('e/*')+glob.glob('k/*')]"`);
const r=await k.upload(G+'ek3.zip',fs.readFileSync(H+'ek3.zip'),{upsert:true,contentType:'application/zip'}); if(r.error)throw r.error;
const ses=(await k.createSignedUrl(G+'ek3.zip',86400)).data.signedUrl;
const cik=await k.createSignedUploadUrl(G+'ek3-cikti.zip',{upsert:true}); if(cik.error)throw cik.error;
let s=fs.readFileSync(H+'ek3.py','utf8').replace('__SES__',ses).replace('__CIK__',cik.data.signedUrl);
const r2=await k.upload(G+'ek3-run.py',Buffer.from(s),{upsert:true,contentType:'text/plain'}); if(r2.error)throw r2.error;
const run=(await k.createSignedUrl(G+'ek3-run.py',86400)).data.signedUrl;
fs.writeFileSync(H+'_ek3_calistir.txt',`import urllib.request as u;exec(u.urlopen("${run}").read().decode())`); console.log('tamam', fs.statSync(H+'ek3.zip').size);
