import json,os
E=json.load(open('mehaz-esleme-v2.json',encoding='utf-8'))
for k,p in sorted(E.items()):
    b=open(p,'rb').read()
    try: b.decode('utf-8'); kod='utf8'
    except UnicodeDecodeError as e: kod='DEGIL-utf8'
    u8=os.path.exists(p.replace('mehaz/','mehaz_utf8/'))
    print(f'{k:22} {kod:11} utf8kopya={u8} {p[:60]}')
