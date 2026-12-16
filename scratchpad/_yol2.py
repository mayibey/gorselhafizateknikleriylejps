OLC="""()=>{const h=document.getElementById('harita'),s=document.getElementById('yolCizgi');if(!h)return 'harita yok '+window.__hata;const sr=s.getBoundingClientRect();
 const n=[...h.querySelectorAll('.dugum')].map(d=>{const r=d.getBoundingClientRect();return [r.left-sr.left+r.width/2,r.top-sr.top+r.height/2]});
 const q=[...s.children].flatMap(p=>(p.getAttribute('d')||'').split('M').filter(Boolean).map(x=>x.split(' C')[0].split(',').map(Number)));
 const sap=Math.max(...q.map(a=>Math.min(...n.map(b=>Math.hypot(a[0]-b[0],a[1]-b[1])))));
 const g=document.getElementById('govde');return 'erken='+window.__erken+' cizgi sapmasi='+sap.toFixed(1)+' px, kaydirma='+Math.round(g.scrollTop)+'/'+(g.scrollHeight-g.clientHeight)}"""
print(g.evaluate(OLC)); g.screenshot(path='scratchpad/_yol2.png')
