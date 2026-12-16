import re,html
b=open('ham.html','rb').read(); t=b.decode('utf8','replace')
t=re.sub(r'(?is)<(script|style).*?</\1>','',t); t=re.sub(r'\s+',' ',t); t=re.sub(r'(?i)</p>|<br[^>]*>|</tr>','\n',t); t=html.unescape(re.sub(r'<[^>]+>','',t)).replace('\xa0',' ')
t=re.sub(r'\[\d+\]','',re.sub(r'[ \t\r]+',' ',t)); t='\n'.join(x.strip() for x in t.split('\n') if x.strip())
open('metin.txt','w',encoding='utf8').write(t)
