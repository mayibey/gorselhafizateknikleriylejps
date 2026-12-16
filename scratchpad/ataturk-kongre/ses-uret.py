import json,re,sys
sys.path.insert(0,'../tck-yayin/ses')
from tts import uret
# yalniz OKUNUS: tarihler yaziyla
D=[("19 Mayıs 1919'da","on dokuz Mayıs bin dokuz yüz on dokuzda"),("28 Ocak 1920'de","yirmi sekiz Ocak bin dokuz yüz yirmide"),("16 Mart 1920'de","on altı Mart bin dokuz yüz yirmide"),("23 Nisan'da","yirmi üç Nisan'da")]
top=0
sec=[int(x) for x in sys.argv[1:]] or range(1,7)
for k in json.load(open('kartlar.json',encoding='utf8')):
    if k['no'] not in sec: continue
    m=k['metin']+' '+k['civi']
    for a,b in D: m=m.replace(a,b)
    assert not re.search(r'\d',m),m
    open(f"ses/{k['no']}.txt",'w',encoding='utf8').write(m)
    n=uret(m,f"ses/kongre_{k['no']}.mp3"); top+=len(m); print(k['no'],len(m),n)
print('karakter',top)
