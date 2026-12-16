import fs from 'node:fs';
const e=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')).trim(),l.slice(l.indexOf('=')+1).trim()]));
const U=e.EXPO_PUBLIC_SUPABASE_URL,H={apikey:e.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+e.SUPABASE_SERVICE_KEY};
const ad=s=>`${U}/storage/v1/object/icerik/oyun/oyun-merkezi-${s}.html`;
const genel=(await(await fetch(U+'/rest/v1/uygulama_ayar?anahtar=eq.oyun_surum&select=deger',{headers:H})).json())[0].deger;
const r=await fetch(ad(genel),{headers:H}); if(!r.ok)throw r.status; const eski=await r.text(); let y=eski;
for(const[a,b]of[['izle=!yatayKaydirilirMi(e.target);',"izle=!yatayKaydirilirMi(e.target) && !(e.target.closest && e.target.closest('input,select,textarea,.slotSat'));"],["'BİTİR'}</button>`;\n  $('#tI').onclick=()=>{ti++;tCiz();};\n  otoGec('tI', ok);","'BİTİR'}</button>`;\n  $('#tI').onclick=()=>{ti++;tCiz();};\n  otoGec('tI', p>=60, 2600);"]]){ if(y.split(a).length!==2)throw 'tek degil: '+a+(y.split(a).length-1); y=y.replace(a,()=>b); }
const ts=h=>'export const X = '+JSON.stringify(h)+';\n';
fs.writeFileSync('scratchpad/_eskioyun.ts',ts(eski)); fs.writeFileSync('scratchpad/_yenioyun.ts',ts(y)); console.log('genel',genel,eski.length,'->',y.length);
if(process.argv[2]==='--yayinla'){
  const d=new Date(Date.now()+108e5).toISOString().replace(/[-T:]/g,''),damga=d.slice(0,8)+'-'+d.slice(8,12);
  const p=await fetch(ad(damga),{method:'POST',headers:{...H,'Content-Type':'text/html; charset=utf-8'},body:y}); if(!p.ok)throw await p.text();
  if(await(await fetch(ad(damga),{headers:H})).text()!==y)throw 'sunucudaki farkli';
  const k=await fetch(U+'/rest/v1/uygulama_ayar?anahtar=eq.oyun_surum',{method:'PATCH',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({deger:damga})});
  console.log(k.status,'GENEL ->',(await(await fetch(U+'/rest/v1/uygulama_ayar?anahtar=eq.oyun_surum&select=deger',{headers:H})).json())[0].deger,'geri alma:',genel);
}
