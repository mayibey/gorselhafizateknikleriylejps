# Yalnız bu bilgisayardan gelen resimleri ham/ klasörüne adıyla yazar (ad = anyN-n ya da konu kodu).
import http.server,urllib.parse,base64,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.BaseHTTPRequestHandler):
  def do_POST(s):
    q=urllib.parse.parse_qs(s.rfile.read(int(s.headers['Content-Length'])).decode(),max_num_fields=200); t=[]
    for n,v in q.items():
      b=base64.b64decode(v[0].split(',')[-1])
      if re.fullmatch(r'[A-Za-z0-9_-]+',n) and (b[:4] in(b'\x89PNG',b'RIFF') or b[:2]==b'\xff\xd8' or b[4:8]==b'ftyp'): open('ham/'+n+('.mp4' if b[4:8]==b'ftyp' else '.webp'),'wb').write(b); t.append(n)
    s.send_response(200);s.end_headers();s.wfile.write(('tamam '+' '.join(t)).encode())
  def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8791),H).serve_forever()
