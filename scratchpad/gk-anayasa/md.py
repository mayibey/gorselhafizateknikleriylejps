import re,sys
t=open('metin.txt',encoding='utf8').read()
for a in sys.argv[1:]:
    m=re.search(r'(?mi)^madde %s\s*[-–—]'%a,t)
    if not m: print('@@',a,'YOK'); continue
    e=re.search(r'(?mi)^(ek |geçici )?madde \d+\s*[-–—]',t[m.end():]); print('@@',t[max(0,t.rfind('\n',0,m.start()-2)):m.end()+(e.start() if e else 3000)].strip())
