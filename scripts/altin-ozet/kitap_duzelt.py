# Altın Özet düzeltmelerini BÜTÜN kopyalara yazar (ozet_*.md, _sade, _yeni, _maliye). Tekrar çalıştırmak zararsızdır.
#   python scripts/altin-ozet/kitap_duzelt.py [--kuru]
# Kaynak: scripts/altin-ozet/duzelt/*.txt
#   [12-22@jandarma]   aynı kanunun o branş kitabındaki kendi sürümü ({47@jandarma} da olur)
#   [12-22]            kart kimliği (nokta_ayristir.py ile aynı)
#   B: başlık  H: hüküm  N: ne demek  O: örnek  T: tuzak     yazılmayan alan aynı kalır, "-" siler
#   {42}               o kanunun bölümünde düz metin değişikliği:  ESKİ => YENİ   (satır başına bir tane; YENİ "-" ise satırı siler)
import sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ozet_ortak import *
import veri_uret as V
KURU='--kuru' in sys.argv
kart,metin={}, {}
for f in sorted(glob.glob(KOK+'scripts/altin-ozet/duzelt/*.txt')):
    kid=None; bolme=False
    for no,l in enumerate(oku(f).replace('\r','').split('\n'),1):
        l=l.strip()
        if not l or l.startswith('#'): continue
        if m:=re.match(r'^\[(\d+-\d+(?:e\d+)?(?:@\w+)?)\]$',l): kid=m.group(1); kart.setdefault(kid,{}); bolme=False; continue
        if m:=re.match(r'^\{(\d+(?:@\w+)?)\}$',l): kid=m.group(1) if '@' in m.group(1) else int(m.group(1)); bolme=True; metin.setdefault(kid,[]); continue
        if bolme:
            if l.endswith(' =>'): l+=' '  # sağ taraf boş = yalnız bu ifadeyi sil
            assert ' => ' in l,f'{f}:{no}'; metin[kid].append(l.split(' => ',1)); continue
        m=re.match(r'^([BHNOT]):\s*(.*)$',l); assert m and kid,f'{f}:{no} {l[:60]}'
        kart[kid][m.group(1).lower()]='' if m.group(2)=='-' else m.group(2)
def kn(k): a,_,b=k.partition('@'); l=a.split('-')[0]; return f'{l}@{b}' if b else int(l)
lidler={kn(k) for k in kart}|(set(metin)-{0})   # {0} = bütün bölümler (giriş, 'son 10 dakika' listeleri dâhil)
# Her kanunun bölümü: veri_uret.bul'un seçtiği metnin kart başlıklarıyla en az %60 örtüşen her kopya
ref={}
for l in lidler:
    n,_,br=str(l).partition('@'); b=V.bul(int(n),([V.OWN[br]] if br else [])+V.TUM_DOSYA); assert b,l
    ref[l]=(b[0].split('—')[0].strip(), [bol(x[1])['b'] for x in noktalar('## x\n'+b[1],n)])
yap=set(); bulunan=set()
for f in dosyalar():
    s=oku(f); c='\r\n' in s; s=s.replace('\r\n','\n'); p=re.split(r'(?m)^(?=## )',s); deg=False
    for bi,b in enumerate(p):
        for e,y in metin.get(0,[]):
            if e in b: b=b.replace(e,y); p[bi]=b; bulunan.add((0,e)); deg=True
        if not b.startswith('## '): continue
        ad=b[3:].split('\n')[0].split('—')[0].strip(); nk=noktalar(b,0); bas=[bol(x[1])['b'] for x in nk]
        for l,(rad,rb) in ref.items():
            if V.norm(ad)!=V.norm(rad) or len(bas)!=len(rb): continue
            sat=b.split('\n')
            for i,x,k0 in nk:
                n,_,br=str(l).partition('@'); kid=f'{n}-'+k0.split('-',1)[1]+('@'+br if br else '')
                if kid in kart:
                    k=bol(x); k.update(kart[kid]); y=kur(k); yap.add(kid)
                    if y!=x: sat[i]=y; deg=True
            b='\n'.join(sat)
            for e,y in metin.get(l,[]):
                if y=='-':
                    if e in b: b='\n'.join(z for z in b.split('\n') if e not in z); bulunan.add((l,e)); deg=True
                elif e in b:
                    b=b.replace(e,y); bulunan.add((l,e)); deg=True
            p[bi]=b; break
    if deg:
        print('yazıldı' if not KURU else 'yazılacak',os.path.relpath(f,IC))
        if not KURU: open(f,'w',encoding='utf8',newline='').write(''.join(p).replace('\n','\r\n') if c else ''.join(p))
yok=set(kart)-yap
# metin değişikliği: ya bu çalışmada uygulanmış ya da YENİ hâli zaten yerinde olmalı
hep=chr(10).join(oku(f) for f in dosyalar())
for l,xs in metin.items():
    for e,y in xs:
        if (l,e) not in bulunan and (y=='-' and e in hep or y!='-' and y not in hep): print('METİN BULUNAMADI',l,e[:90]); yok.add(str(l))
print('kart',len(kart),'uygulanan',len(yap),'YOK',sorted(yok)); 
if yok: sys.exit(1)
import subprocess
if '--kuru' not in sys.argv: subprocess.run([sys.executable,'-X','utf8',os.path.join(os.path.dirname(os.path.abspath(__file__)),'kutu_dili.py'),'--yaz'],check=True,stdout=subprocess.DEVNULL)
