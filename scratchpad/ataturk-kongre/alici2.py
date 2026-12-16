# Yalnız bu bilgisayardan gelen resimleri adıyla kaydeder; argüman kadar resim alınca kapanır.
import http.server,urllib.parse,base64,sys,re
class H(http.server.BaseHTTPRequestHandler):
  def do_POST(s):
    q=urllib.parse.parse_qs(s.rfile.read(int(s.headers['Content-Length'])).decode())
    b=base64.b64decode(q['r'][0].split(',')[-1]); n=q['n'][0]
    ok=bool(re.fullmatch(r'[a-z0-9-]+',n)) and (b[:4] in(b'\x89PNG',b'RIFF') or b[:2]==b'\xff\xd8')
    if ok: open(n+'.png','wb').write(b); s.server.say+=1
    s.send_response(200);s.end_headers();s.wfile.write(b'tamam' if ok else b'ret')
  def log_message(s,*a):pass
v=http.server.ThreadingHTTPServer(('127.0.0.1',8791),H);v.say=0
v.daemon_threads=True
import threading,time
threading.Thread(target=v.serve_forever,daemon=True).start()
while v.say<int(sys.argv[1]): time.sleep(1)
time.sleep(1)
print('bitti')
