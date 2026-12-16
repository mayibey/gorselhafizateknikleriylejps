ids=[x for x in g.evaluate("OYUNLAR.map(x=>x.id)") if x!='ermeydani']
for i in ids:
    g.evaluate("id=>{document.querySelectorAll('#tanitimOrtu').forEach(x=>x.remove());oyunAc(id)}",i); g.wait_for_timeout(350)
    k=g.query_selector('#tKapat')
    if k: k.click(); g.wait_for_timeout(250)
    f="()=>{const b=document.getElementById('barBas');return b.innerText+' # '+getComputedStyle(document.body).getPropertyValue('--yt-ad')+' # '+document.getElementById('barSag').innerText+' # tasma '+(b.scrollWidth-b.clientWidth)+','+(b.scrollHeight-b.clientHeight)+' govde '+(document.getElementById('govde').scrollWidth-document.getElementById('govde').clientWidth)}"
    a=g.evaluate(f); g.screenshot(path=f'scratchpad/_emk/ob-{i}-h.png')
    g.evaluate("()=>{if(document.querySelector('.dugum'))bolumBasla(0)}"); g.wait_for_timeout(500)
    print(i,'|',a,'|',g.evaluate(f)); g.screenshot(path=f'scratchpad/_emk/ob-{i}.png')
g.evaluate("oyunAc('dy');"); g.wait_for_timeout(300)
g.evaluate("()=>{dGecmis=[];dD=0;dY=0;dI=0;dSon()}"); g.wait_for_timeout(300); g.screenshot(path='scratchpad/_emk/ob-dyson.png')
g.evaluate("()=>{for(const i of ['hangi','yalan','sure'])tanitimAc(i,true)}"); print('pencere sayisi',g.evaluate("document.querySelectorAll('#tanitimOrtu').length"))
