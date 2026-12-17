// Askeri heyet videoları: Colab'in kovaya bıraktığı parca-NN.zip'leri indirir, sessiz web videosuna çevirir,
// kovaya mulakat/<ad>.mp4 olarak yükler (sivil videonun yerine geçer), geri okuyup doğrular. 5 dk'da bir döner.
import 'dotenv/config'; import fs from 'fs'; import crypto from 'crypto'; import {execSync} from 'child_process'; import {createClient} from '@supabase/supabase-js';
const k=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}}).storage.from('icerik');
const H='scratchpad/mulakat-video/', FF='D:/Mevzu/JSPS/video-reklam/mevzu-video/ffmpeg.exe', sha=b=>crypto.createHash('sha1').update(b).digest('hex');
const K=H+'ek6-al.json'; const D=fs.existsSync(K)?JSON.parse(fs.readFileSync(K)):{parca:[],video:{}};
fs.mkdirSync(H+'ek6-ham',{recursive:true}); fs.mkdirSync(H+'web-askeri',{recursive:true});
for(let tur=0;tur<200;tur++){
  const {data}=await k.list('mulakat-gecici',{limit:1000});
  for(const f of (data||[]).filter(f=>/^parca-\d+\.zip$/.test(f.name)&&!D.parca.includes(f.name))){
    const {data:z,error}=await k.download('mulakat-gecici/'+f.name); if(error){console.log(f.name,error.message);continue}
    fs.writeFileSync(H+'ek6-ham/'+f.name,Buffer.from(await z.arrayBuffer()));
    execSync(`python -c "import zipfile;zipfile.ZipFile('${H}ek6-ham/${f.name}').extractall('${H}ek6-ham')"`); D.parca.push(f.name);
  }
  for(const m of fs.readdirSync(H+'ek6-ham').filter(x=>x.endsWith('.mp4'))){
    const ad=m.slice(0,-4); if(D.video[ad]) continue; const c=H+'web-askeri/'+m;
    execSync(`"${FF}" -v error -y -i ${H}ek6-ham/${m} -an -vf scale=640:-2 -c:v libx264 -profile:v main -preset slow -crf 26 -pix_fmt yuv420p -g 50 -movflags +faststart ${c}`);
    const b=fs.readFileSync(c); const r=await k.upload('mulakat/'+m,b,{contentType:'video/mp4',upsert:true}); if(r.error){console.log(ad,r.error.message);continue}
    const {data:g}=await k.download('mulakat/'+m); const ok=sha(Buffer.from(await g.arrayBuffer()))===sha(b);
    D.video[ad]=ok?'tamam':'farkli'; console.log(new Date().toLocaleTimeString(),ad,ok?'yuklendi':'FARKLI');
  }
  fs.writeFileSync(K,JSON.stringify(D,null,1)); console.log('tur',tur,'video',Object.keys(D.video).length);
  if(Object.keys(D.video).length>=163) break; await new Promise(r=>setTimeout(r,300e3));
}
