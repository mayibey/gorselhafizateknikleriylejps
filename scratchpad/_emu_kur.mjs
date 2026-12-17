import fs from 'node:fs'; import crypto from 'node:crypto';
const env=Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(s=>s.includes('=')&&!s.trim().startsWith('#')).map(s=>[s.slice(0,s.indexOf('=')).trim(),s.slice(s.indexOf('=')+1).trim()]));
// canlıdan yalnız OKUMA: bayrak listeleri
const c=await (await fetch(env.EXPO_PUBLIC_SUPABASE_URL+'/rest/v1/uygulama_ayar?anahtar=in.(ozellik_kisi,ozellik_herkes)&select=anahtar,deger',{headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_KEY}})).json();
const A=Object.fromEntries(c.map(x=>[x.anahtar,x.deger])); const benim=JSON.parse(A.ozellik_kisi)['98be2c62-4309-4960-9ef3-0a2e032d2f4a'];
const Y='http://127.0.0.1:54321'; const p=(y,b,h={},m='POST')=>fetch(Y+y,{method:m,headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)}).then(async r=>{const t=await r.text();if(!r.ok)throw Error(y+t);return t?JSON.parse(t):null});
const EP='deneme'+Date.now()%1e6+'@ornek.test', SF='d'+crypto.randomBytes(6).toString('hex'); fs.writeFileSync('D:/Mevzu/JSPS/_onizleme/hesap.txt',EP+' '+SF);
const s=await p('/auth/v1/signup',{email:EP,password:SF}); const H={Authorization:'Bearer '+s.access_token}, U={...H,Prefer:'resolution=merge-duplicates'};
const simdi=new Date().toISOString();
await p('/rest/v1/profiles?id=eq.'+s.user.id,{ad:'Ahmet',soyad:'Yılmaz',brans:'jandarma',rutbe:'asb',tanitim_gordu:true,sozlesme_onay:simdi,rumuz:'Sahin34'},H,'PATCH');
const yeni=process.argv[2]==='kapali'?benim.filter(x=>x!=='yeni-acik-tema'):benim; console.log('başkanın bayrakları',benim.length,'yeni tema var mı:',yeni.includes('yeni-acik-tema'));
await p('/rest/v1/uygulama_ayar',[{anahtar:'ozellik_kisi',deger:JSON.stringify({[s.user.id]:yeni})},{anahtar:'ozellik_herkes',deger:JSON.stringify([...JSON.parse(A.ozellik_herkes||'[]'),'giris-klavye'])},{anahtar:'apple_android',deger:'1'},{anahtar:'zorunlu_min_surum',deger:'0'}],U);
if(!process.argv.includes('premiumsuz')) await p('/rest/v1/uyelik_haklari',{urun:'musterek_omurboyu',tip:'omurboyu',bitis:null},U);
await p('/rest/v1/sinav_sonuc',{rutbe:'asb',brans:'jandarma',girmedi:true,puan:null},U);
await p('/rest/v1/duyurular',[{baslik:'Örnek duyuru',metin:'Bu bir örnek duyurudur.',govde:'Bu bir örnek duyurudur.',aktif:true,hedef:'herkes',tarih:simdi}],U);
fs.writeFileSync('scratchpad/_oturum.json',JSON.stringify(s));
