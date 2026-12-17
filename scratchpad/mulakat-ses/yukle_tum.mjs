// 17 Ara: bitmiş örnek cevap seslerini kovaya yükler (yüklenenleri atlar), mulakat-cevap-sesleri.ts'yi yeniden yazar. Tekrar tekrar çalıştırılabilir.
import 'dotenv/config'; import fs from 'node:fs'; import crypto from 'node:crypto'; import { createClient } from '@supabase/supabase-js';
const sb=createClient(process.env.EXPO_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY,{auth:{persistSession:false}});
const K='scratchpad/mulakat-ses/'; const L=JSON.parse(fs.readFileSync(K+'tum_ornek.json','utf8'));
const KAYIT=K+'yuklenen.json'; const Y=fs.existsSync(KAYIT)?JSON.parse(fs.readFileSync(KAYIT,'utf8')):{};
const H={}; let yeni=0, hata=0;
for(const x of L){const ad='c'+crypto.createHash('sha1').update(x.ornek).digest('hex').slice(0,8); const f=`${K}sonc/${ad}.mp3`; if(!fs.existsSync(f)) continue;
  const b=fs.readFileSync(f); const sha=crypto.createHash('sha1').update(b).digest('hex');
  if(Y[ad]!==sha){const {error}=await sb.storage.from('icerik').upload(`mulakat/${ad}.mp3`,b,{contentType:'audio/mpeg',upsert:true}); if(error){hata++;console.log(ad,error.message);continue} Y[ad]=sha; yeni++;}
  H[x.id]=ad;}
fs.writeFileSync(KAYIT,JSON.stringify(Y,null,1));
const s=Object.keys(H).sort().map(k=>`  '${k}': '${H[k]}',`).join('\n');
fs.writeFileSync('src/assets/mulakat-cevap-sesleri.ts',`// OTOMATİK ÜRETİLDİ (scratchpad/mulakat-ses/yukle_tum.mjs). Soru kimliği -> kovadaki örnek cevap sesi: mulakat/<dosya>.mp3.\n// 17 Ara: bütün sorulara aday sesi (Mehmet, eleven_v3), whisper denetimli.\nexport const ORNEK_CEVAP_SESLERI: Record<string, string> = {\n${s}\n};\n`);
console.log('soru',L.length,'sesli',Object.keys(H).length,'yeni yüklenen',yeni,'hata',hata);
