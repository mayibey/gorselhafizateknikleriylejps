// Askeri heyet 163 video: albay resmi + 163 soru sesi zip'lenir, Colab çalıştırma satırı hazırlanır. Yükleme bağlantıları yollar.json'da (baglanti-tazele.mjs tazeler).
import 'dotenv/config'; import fs from 'fs'; import {execSync} from 'child_process'; import {createClient} from '@supabase/supabase-js';
const k=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}).storage.from('icerik');
const H='scratchpad/mulakat-video/', G='mulakat-gecici/';
const {data:eski}=await k.list('mulakat-gecici',{limit:1000}); const sil=eski.filter(f=>/^parca-\d+\.zip$/.test(f.name)).map(f=>G+f.name); if(sil.length){await k.remove(sil); console.log('eski parça silindi',sil.length)}
execSync(`cd ${H} && python -c "import zipfile,glob;z=zipfile.ZipFile('ek6.zip','w');z.write('ek5/albay.png','albay.png');[z.write(f) for f in glob.glob('sesler/*.mp3')];print(len(z.namelist()))"`,{stdio:'inherit'});
let r=await k.upload(G+'ek6.zip',fs.readFileSync(H+'ek6.zip'),{upsert:true,contentType:'application/zip'}); if(r.error)throw r.error;
const ses=(await k.createSignedUrl(G+'ek6.zip',172800)).data.signedUrl;
const link=(await k.createSignedUrl(G+'yollar.json',172800)).data.signedUrl;
const s=`LINK=${JSON.stringify(link)}\n`+fs.readFileSync(H+'ek6.py','utf8').replace('__SES__',ses);
r=await k.upload(G+'ek6-run.py',Buffer.from(s),{upsert:true,contentType:'text/plain'}); if(r.error)throw r.error;
const run=(await k.createSignedUrl(G+'ek6-run.py',172800)).data.signedUrl;
fs.writeFileSync(H+'_ek6_calistir.txt',`import urllib.request as u;exec(u.urlopen("${run}").read().decode())`); console.log('tamam');
