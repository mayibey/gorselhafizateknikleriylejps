import io,sys
F='scripts/harekat-masasi/masa4.js'; t=io.open(F,encoding='utf8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
def d(a,b):
    global t
    if t.count(a)!=1: sys.exit(f'ESLESME {t.count(a)}: {a[:90]}')
    t=t.replace(a,b)
d("YIGIN.pop();if(!V2)iz(()=>giris());","YIGIN.pop();iz(()=>giris());")
d("V2?(()=>{if(YIGIN.length){ekranaDon();derinlikBildir();}else giris();}):giris","V2?(()=>window.merkezGeri()):giris")
d("const bugun=()=>new Date().toISOString().slice(0,10);","const bugun=()=>{const z=new Date();return new Date(z-z.getTimezoneOffset()*60000).toISOString().slice(0,10);}; // telefonun günü (UTC gece yarısından sonra bir gün geri kalıyordu)")
d("  const y=yanlisHavuz();\n  if(y.length>=10)","  const y=yanlisHavuz().filter(q=>{const z=(K.yt||{})[kid(q.i)];return !z||gunFark(z.t)>=1;}); // bugünkü yanlışlar değil: önce konuya bakılsın, ertesi gün sorulsun\n  if(y.length>=5)")
d("<small>toplam ${ys.length} soru bekliyor</small></button>\n  <h3","${ys.length>CU_PARCA?`<small>toplam ${ys.length} soru bekliyor</small>`:''}</button>\n  <h3")
io.open(F,'w',encoding='utf8',newline='').write(t.replace('\n','\r\n') if crlf else t)
