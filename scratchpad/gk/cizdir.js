// ChatGPT sekmesinde __L listesini sırayla çizdirir. Durum __D, resimler __S, hatalar __HH.
// Zamanlayıcı yerine sayfa değişikliğini bekler: arka plandaki sekmede zamanlayıcı dakikada bire düşer.
window.__cizdir=async(L)=>{window.__HH=[];window.__calis=true;window.__D='başladı';
 const dg=(r)=>[...document.querySelectorAll('form button')].find(b=>r.test((b.getAttribute('data-testid')||'')+' '+(b.getAttribute('aria-label')||''))&&!b.disabled);
 const dur=()=>dg(/stop|durdur/i),gon=()=>dg(/send|gönder/i);
 const bekle=(k,ms)=>new Promise(r=>{let o,t;const b=()=>{let v=null;try{v=k()}catch{}if(v){o&&o.disconnect();clearTimeout(t);document.removeEventListener('load',b,true);r(v)}return v};if(b())return;o=new MutationObserver(b);o.observe(document.body,{subtree:true,childList:true,attributes:true});document.addEventListener('load',b,true);t=setTimeout(()=>{o.disconnect();document.removeEventListener('load',b,true);r(null)},ms)});
 for(const [k,m] of L){if(!__calis)break;if(__S[k])continue;let ok=false;
  for(let d=0;d<2&&!ok;d++){try{
   await bekle(()=>!dur(),6e5);const on=new Set(__resimler().map(i=>i.src));
   const e=document.querySelector('form [contenteditable="true"],form textarea');e.focus();document.execCommand('selectAll');document.execCommand('insertText',false,m);
   const g=await bekle(gon,3e4);if(!g){__D=k+' düğme yok';continue}
   g.click();__D=k+' çiziliyor';await bekle(dur,3e4);
   const y=await bekle(()=>!dur()&&__resimler().filter(x=>!on.has(x.src)).pop(),6e5);
   if(y){await new Promise(r=>setTimeout(r,2500));__S[k]=await __al(__resimler().filter(x=>!on.has(x.src)).pop()||y);ok=true;__D=k+' tamam'}else __D=k+' resim gelmedi';
  }catch(h){__D=k+' hata '+h.message}}
  if(!ok){__HH.push(k);if(__HH.length>=4)break}}
 __D=__HH.length>=4?'durdu':'bitti'};
