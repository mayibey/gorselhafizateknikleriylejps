# Genel kültür kart metnini SES için okunuşa çevirir (ekrandaki metin değişmez).
import json,re,sys
sys.stdout.reconfigure(encoding='utf-8')
B=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz']; O=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan']
def yaz(n):
    if n==0: return 'sıfır'
    s=[]
    if n>=1000000: s+= [yaz(n//1000000),'milyon']; n%=1000000
    if n>=1000:
        b=n//1000; s+= (['bin'] if b==1 else [yaz(b),'bin']); n%=1000
    if n>=100:
        y=n//100; s+= (['yüz'] if y==1 else [B[y],'yüz']); n%=100
    if n>=10: s.append(O[n//10]); n%=10
    if n: s.append(B[n])
    return ' '.join(x for x in s if x)
SIRA={'bir':'birinci','iki':'ikinci','üç':'üçüncü','dört':'dördüncü','beş':'beşinci','altı':'altıncı','yedi':'yedinci','sekiz':'sekizinci','dokuz':'dokuzuncu','on':'onuncu','yirmi':'yirminci','otuz':'otuzuncu','kırk':'kırkıncı','elli':'ellinci','altmış':'altmışıncı','yetmiş':'yetmişinci','seksen':'sekseninci','doksan':'doksanıncı','yüz':'yüzüncü','bin':'bininci'}
def sira(n):
    w=yaz(n).split(); w[-1]=SIRA[w[-1]]; return ' '.join(w)
HARF={'KAR':'ke, a, re','LBS':'le, be, se','BAL':'be, a, le','CBM':'ce, be, me','TCG':'te ce ge','ABD':'a be de','DNA':'de ne a','MÖ':'milattan önce','TBMM':'Türkiye Büyük Millet Meclisi','BRICS':'Briks','COP':'Kop'}
OZEL=[("2'şer yazmayız","iki rakamının yanına şer ekleyerek yazmayız"),("Ya 5. yazılır ya da 5'inci yazılır","Ya beşin yanına nokta konur ya da beşin yanına kesmeyle inci eki getirilir"),('"oku-" biçiminde','oku sözcüğünün sonuna kısa çizgi konarak'),("TBMM'nin ve 1923'te buna örnektir","Te Be Me Me'nin ve bin dokuz yüz yirmi üç'te yazımları buna örnektir"),("Ankara-İstanbul yolu","Ankara kısa çizgi İstanbul yolu")]
def okunus(m):
    for a,b in OZEL:
        m=m.replace(a,b)
    for a,b in HARF.items(): m=re.sub(rf"(?<![\wÇĞİÖŞÜçğıöşü]){a}(?![\wÇĞİÖŞÜçğıöşü])",b,m)
    m=re.sub(r"\b[A-ZÇĞİÖŞÜ]{2,}\b",lambda x:x.group()[0]+x.group()[1:].lower().replace('i̇','i').replace('I','ı'),m)
    m=re.sub(r"(\d+),(\d+)",lambda x:f"{yaz(int(x.group(1)))} virgül {yaz(int(x.group(2)))}",m)
    m=re.sub(r"(\d+)\.(?= [a-zçğıöşüA-ZÇĞİÖŞÜ])(?!\s*$)",lambda x:sira(int(x.group(1))),m)
    m=re.sub(r"(\d+)'([a-zçğıöşü]+)",lambda x:yaz(int(x.group(1)))+x.group(2),m)
    m=re.sub(r"\d+",lambda x:yaz(int(x.group())),m)
    m=re.sub(r"(^|[.!?] )([a-zçğıöşü])",lambda x:x.group(1)+('İ' if x.group(2)=='i' else x.group(2).upper()),m)
    return m
if __name__=='__main__':
    o=json.load(open('scratchpad/gk-ses/metinler.json',encoding='utf-8'))
    r={k:okunus(v) for k,v in o.items()}
    json.dump(r,open('scratchpad/gk-ses/okunus.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('karakter',sum(len(v) for v in r.values()))
    for k in ['ata1_4','tur2_3','muh2_5','gun1_2','tar1_1','muh2_4']: print(k,'>>',r[k][:700],'\n')
