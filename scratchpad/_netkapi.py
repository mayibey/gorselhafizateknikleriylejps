import sys,os,json,time,threading,http.server,functools,re
from playwright.sync_api import sync_playwright
dist,ot,out=sys.argv[1:4]
class S(http.server.SimpleHTTPRequestHandler):
  def translate_path(s,p):
    q=super().translate_path(p)
    if os.path.isdir(q) or not os.path.exists(q):
      k=q.rstrip('\\/')+'.html'
      if os.path.exists(k): return k
      if '.' not in os.path.basename(q): return os.path.join(dist,'index.html')
    return q
  def log_message(s,*a): pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8141),functools.partial(S,directory=dist)); threading.Thread(target=h.serve_forever,daemon=True).start()
O=json.load(open(ot)); uid=O['s']['user']['id']; gun=86400000
H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
def yon(mod,bayrak,hak500=False):
  def f(r):
    u=r.request.url
    if 'localhost:8141' in u: return r.continue_()
    if mod['m']=='yok' or 'aktif_oturum' in u: return r.abort()
    if 'generate_204' in u: return r.fulfill(status=204,headers=H)
    if mod['m']=='sunucu' and 'supabase' in u: return r.abort()
    if hak500 and 'uyelik_haklari' in u and r.request.method=='GET': return r.fulfill(status=500,headers=H,body='{"message":"x"}')
    if bayrak and 'uygulama_ayar' in u and 'ozellik_herkes' in u and r.request.method=='GET':
      a=r.fetch(); j=a.json(); t=j[0] if isinstance(j,list) else j
      t['deger']=json.dumps(json.loads(t['deger'])+['internet-sart']); return r.fulfill(response=a,body=json.dumps(j))
    r.continue_()
  return f
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
  def ac(m,ek={},bayrak=True,hak500=False,w=402,hh=874):
    mod={'m':m}; c=b.new_context(viewport={'width':w,'height':hh})
    L={'jsps.tanitim.tamam':'1','jsps.brans':'jandarma','jsps.rutbe':'asb','sb-%s-auth-token'%O['ref']:json.dumps(O['s']),**ek}
    c.add_init_script("if(!localStorage.getItem('_k')){const L=%s;for(const k in L)localStorage.setItem(k,L[k]);localStorage.setItem('_k','1')}"%json.dumps(L))
    c.route('**/*',yon(mod,bayrak,hak500)); g=c.new_page(); g.on('pageerror',lambda e:print('HATA',str(e)[:150])); g.goto('http://localhost:8141/'); return c,g,mod
  def hal(g,bekle=9000):
    g.wait_for_timeout(bekle); t=g.inner_text('body')
    return 'INTERNET YOK' if 'İnternet bağlantısı yok' in t else 'SUNUCU YOK' if 'Sunucuya ulaşılamıyor' in t else 'ACIK'
  A={'jsps.internetKapisi.kim':'*'}; now=int(time.time()*1000)
  def yaz(ad,g,bek,t=9000): s=hal(g,t); print('GECTI' if s==bek else 'KALDI',ad,'->',s,flush=True)
  c,g,m=ac('var'); yaz('bayrak sunucudan ilk kez gelir, internet var',g,'ACIK'); print('  kayit',g.evaluate("localStorage['jsps.internetKapisi.kim']"))
  m['m']='yok'; g.reload(); yaz('internet kesildi, yeniden acildi',g,'INTERNET YOK'); g.screenshot(path=out+'/kapi.png')
  g.reload(); yaz('ikinci kez internetsiz acildi',g,'INTERNET YOK')
  g.get_by_text('Tekrar dene',exact=True).last.click(); yaz('internetsiz tekrar dene',g,'INTERNET YOK',6000)
  m['m']='var'; g.get_by_text('Tekrar dene',exact=True).last.click(); yaz('internet geldi, tekrar dene',g,'ACIK',5000)
  m['m']='yok'; g.evaluate("Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))"); yaz('acikken kesildi, arkadan one geldi',g,'INTERNET YOK'); c.close()
  for ad,ek,bek in(('sunucu coktu, 2 saat once dogrulanmis',{'jsps.internetKapisi.son':str(now-7200000)},'ACIK'),('sunucu coktu, 2 gun once',{'jsps.internetKapisi.son':str(now-2*gun)},'SUNUCU YOK'),('sunucu coktu, saat geri alinmis',{'jsps.internetKapisi.son':str(now+2*gun)},'SUNUCU YOK')):
    c,g,m=ac('sunucu',{**A,**ek}); yaz(ad,g,bek); c.close()
  c,g,m=ac('yok',bayrak=False); yaz('bayraksiz hesap internetsiz (eski davranis)',g,'ACIK'); c.close()
  def hak(g0): return json.dumps({'uid':uid,'haklar':{'premium':True,'liste':[{'urun':sys.argv[4],'tip':'abonelik','bitis':time.strftime('%Y-%m-%dT00:00:00Z',time.gmtime((now+g0*gun)/1000))}]}})
  for ad,g0,bay in(('suren abonelik',20,True),('10 gun once bitmis',-10,True),('10 gun once bitmis, bayraksiz',-10,False)):
    c,g,m=ac('var',{**(A if bay else {}),'jsps.uyelik.sonHaklar':hak(g0)},bayrak=bay,hak500=True); g.wait_for_timeout(8000); g.goto('http://localhost:8141/altin-ozet'); g.wait_for_timeout(6000); print('uyelik okunamadi,',ad,'| altin ozet:',re.sub(r'\s+',' ',g.inner_text('body'))[:170]); c.close()
  c,g,m=ac('yok',A,w=320,hh=568); hal(g); g.screenshot(path=out+'/kapi320.png'); c.close()
  c,g,m=ac('yok',{**A,**json.loads(os.environ.get('YENI','{}'))}); hal(g); g.screenshot(path=out+'/kapiyeni.png'); c.close()
