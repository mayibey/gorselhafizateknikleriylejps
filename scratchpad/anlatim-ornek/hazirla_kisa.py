import json,re,sys,io
sys.path.insert(0,r"D:\Mevzu\ortak\anlatim")
import anlatim_denetci as d
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding="utf-8")
B=r"D:\Mevzu\JSPS\uygulama\scratchpad\anlatim-ornek"
yeni={};notlar=json.load(open("notlar_uzun.json",encoding="utf-8"));yeninot={}
for n in (1,2,3):
    k=None
    for s in open(B+r"\kisa%d.txt"%n,encoding="utf-8").read().splitlines():
        s=s.strip()
        if s.startswith("###"): k=s[3:].strip(); yeni[k]=""
        elif s.startswith("@@"): yeninot[k]=(yeninot.get(k,"")+" "+s[2:].strip()).strip()
        elif s and k: yeni[k]=(yeni[k]+" "+s).strip()
notlar.update(yeninot)
eski=json.load(open("ses.json",encoding="utf-8"))
json.dump(yeni,open("kisa.json","w",encoding="utf-8"),ensure_ascii=False,indent=0)
json.dump(notlar,open("notlar_kisa.json","w",encoding="utf-8"),ensure_ascii=False,indent=0)
print("eski",len(eski),"yeni",len(yeni),"not",len(notlar))
print("eksik",sorted(set(eski)-set(yeni)),"fazla",sorted(set(yeni)-set(eski)))
print("eski anahtarlar:",list(eski)[:6])
AL=["uzun20","uzun30","kisa3","fiilsiz","telgraf_sure","okunmus_isaret","iki_nokta_tanim","yasak_kelime","noktali_virgul","kisaltilmis_kesir"]
def top(dd):
    t={a:0 for a in AL};kel=cum=0;at=[]
    for k,m in dd.items():
        r=d.denetle(m);kel+=r["kelime"];cum+=r["cumle"];at.append(r["atesman"])
        for a in AL: t[a]+=len(r[a])
    return kel,cum,round(kel/cum,1),round(sum(at)/len(at),1),t
print("ESKI",top(eski));print("YENI",top(yeni))
if "-a" in sys.argv:
    for k,m in yeni.items():
        r=d.denetle(m)
        for a in AL:
            if a in("uzun30",):continue
            for x in r[a]: print(k,a,"|",str(x)[:230])
