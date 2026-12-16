# Yalnız bu bilgisayardan gelen tek resmi alır, kaydeder ve kapanır.
import http.server,urllib.parse,base64,sys
class H(http.server.BaseHTTPRequestHandler):
  def do_POST(s):
    d=urllib.parse.parse_qs(s.rfile.read(int(s.headers['Content-Length'])).decode())['r'][0]
    b=base64.b64decode(d.split(',')[-1]); ok=b[:4] in(b'\x89PNG',b'RIFF') or b[:2]==b'\xff\xd8'
    if ok: open(sys.argv[1],'wb').write(b)
    s.send_response(200);s.end_headers();s.wfile.write(b'tamam'); s.server.bitti=ok
  def log_message(s,*a):pass
v=http.server.HTTPServer(('127.0.0.1',8791),H);v.bitti=False;v.timeout=600
while not v.bitti: v.handle_request()
print('kaydedildi')
