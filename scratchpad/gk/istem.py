import importlib,json,sys
B=lambda x:x.replace('i','İ').replace('ı','I').upper()
kod=sys.argv[1]; M=importlib.import_module(kod)
L=[[f'{kod}-{i}',f'Aynı tarzda, aynı boyda ve aynı kırmızı başlık bandıyla YENİ bir görsel çiz. Başlık: {B(k[0])}, altında: {B(k[1])}. Sahne: {k[4]} Belirttiğim yazılar dışında hiçbir yazı olmasın. Tanınan gerçek kişi, terazi, taç olmasın. İnsan varsa yüzü belli olmasın. Türkçe harfler eksiksiz ve doğru olsun.'] for i,k in enumerate(M.KART,1)]
js='''window.__L=%s;window.__S={};window.__son='';
const bek=ms=>new Promise(r=>setTimeout(r,ms));const res=()=>[...document.images].filter(i=>i.naturalWidth>=900).map(i=>i.src);
(async()=>{await bek(6000);for(const [n,p] of __L){const eski=new Set(res());const e=document.querySelector('div.ProseMirror');e.focus();document.execCommand('selectAll');document.execCommand('insertText',false,p);await bek(1500);
const b=[...document.querySelectorAll('button')].find(x=>/send|gönder/i.test((x.dataset.testid||'')+(x.getAttribute('aria-label')||'')));if(!b){__son=n+' gönder yok';return}b.click();
let y=null;for(let i=0;i<75&&!y;i++){await bek(4000);const a=res().filter(s=>!eski.has(s));const dur=[...document.querySelectorAll('button')].some(x=>/stop|durdur/i.test((x.dataset.testid||'')+(x.getAttribute('aria-label')||'')));if(a.length&&!dur)y=a.pop()}
if(!y){__son=n+' resim gelmedi: '+document.body.innerText.slice(-300);return}await bek(3000);
const bl=await (await fetch(y)).blob();const im=await createImageBitmap(bl);const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);__S[n]=c.toDataURL('image/webp',0.93);__son=n+' tamam '+im.width+'x'+im.height}__son+=' HEPSI'})().catch(e=>__son='HATA '+e);'başladı '+__L.length'''%json.dumps(L,ensure_ascii=False)
open(f'_js_{kod}.txt','w',encoding='utf8').write(js); print(js if len(sys.argv)>2 else len(js))
