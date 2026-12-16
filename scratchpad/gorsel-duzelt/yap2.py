from yama import *
import math,sys
TEST=[]
class K:
    def __init__(s,ad,yap,slot,olc=1.0,taban=None):
        s.ad=ad; s.a=(Image.open(f'son/{ad}.webp').convert('RGB') if taban else ac(ad)); s.W,s.H=s.a.size
        g=[ac(x) for x in yap[:slot]]; s.ox=sum(i.width*1150//i.height+8 for i in g); s.k=s.H/1150; s.o=olc
    def x(s,v): return (v*s.o-s.ox)*s.k
    def y(s,v): return v*s.o*s.k
    def kut(s,x0,y0,x1,y1,yon='x'): s.a=kapat(s.a,(s.x(x0)/s.W,s.y(y0)/s.H,s.x(x1)/s.W,s.y(y1)/s.H),yon); return s
    def yz(s,x,y,m,boy,renk=(240,236,226),hiza='mm',ad='SemiBold Condensed',al='center',ar=3,don=0):
        f=font(max(6,round(boy*s.o*s.k)),ad); X,Y=s.x(x),s.y(y)
        if don:
            t=Image.new('L',(s.W,s.H),0); ImageDraw.Draw(t).multiline_text((X,Y),m,font=f,fill=255,anchor=hiza,align=al,spacing=ar*s.k)
            t=t.rotate(don,center=(X,Y),resample=Image.BICUBIC); s.a.paste(Image.new('RGB',s.a.size,renk),(0,0),t)
        else: ImageDraw.Draw(s.a).multiline_text((X,Y),m,font=f,fill=renk,anchor=hiza,align=al,spacing=ar*s.k)
        return s
    def daire(s,x,y,r,renk=None,ry=None):
        X,Y,R,Q=s.x(x),s.y(y),r*s.o*s.k,(ry or r)*s.o*s.k
        ImageDraw.Draw(s.a).ellipse((X-R,Y-Q,X+R,Y+Q),fill=renk); return s
    def renk(s,x,y):
        X,Y=int(s.x(x)),int(s.y(y)); return tuple(np.median(np.asarray(s.a.crop((X-2,Y-2,X+3,Y+3))).reshape(-1,3),axis=0).astype(int).tolist())
    def duz(s,x0,y0,x1,y1,c=None,r=0,don=0):
        b=[s.x(x0),s.y(y0),s.x(x1),s.y(y1)]
        if c is None:
            p=np.asarray(s.a.crop([int(v) for v in b])).reshape(-1,3); l=p.sum(1); c=tuple(np.median(p[l<=np.percentile(l,50)],axis=0).astype(int).tolist())
        m=Image.new('L',s.a.size,0); ImageDraw.Draw(m).rounded_rectangle(b,r*s.k,fill=255)
        if don: m=m.rotate(don,center=((b[0]+b[2])/2,(b[1]+b[3])/2),resample=Image.BICUBIC)
        s.a.paste(Image.new('RGB',s.a.size,c),(0,0),m); return s
    def civ(s,m): s.a=civi(s.a,m); return s
    def bitir(s): kaydet(s.a,s.ad); TEST.append(s.ad)
G1=['kabahatler_m25_1','kabahatler_m28_1','kabahatler_m39_1']; G2=['kimlikbildirme_mek1_2','kulturtabiat_ayirt_m72','personelyon_m7_1']
G3=['personelyon_ozet_ozet','resmiyazisma_m15_1','resmiyazisma_ozet_sonxhukumler']; G4=['suurunleri_m22_1','suurunleri_m2_2','suurunleri_m3_1']
G5=['tebligat_ozet_ozet','toplantigosteri_m12_1','toplantigosteri_m3_1']; G6=['trafik_ayirt_m3','trafik_m3_1','trafik_m69_1']
G7=['tutunzarar_m2_2','yonaramalar_m28_1','yonatesli_ozet_ozetxsayilar']; G8=['yoncocuktedbir_ozet_ozet','yonozelguv_m34_1','yonsucesyasi_ozet_surexayirt']; G9=['yontutunsatis_ozet_ozet','yonyakalama_m22_1','disiplin_m10_1']
koyu=(38,30,26); altin=(214,160,72); krem=(236,226,206); beyaz=(246,244,240)
def bantk(k,satir,alt):
    "tek satırlık kırmızı bant, dar yazı"
    a=k.a; h=int(k.y(alt)); d=ImageDraw.Draw(a); r=k.renk((k.ox+6)/k.o,alt*.5); d.rectangle((0,0,k.W,h),fill=r); b=int(h*.62)
    while d.textlength(satir,font=font(b,'Bold Condensed'))>k.W*.96: b-=1
    d.text((k.W/2,h*.52),satir,font=font(b,'Bold Condensed'),fill='white',anchor='mm'); return k
K('kabahatler_m25_1',G1,0).kut(304,340,522,386).yz(308,362,"5326 sayılı Kanun m.36'ya aykırı\nolarak gürültü yapılması.",17.5,koyu,'lm',al='left',ar=6).bitir()
K('kabahatler_m28_1',G1,1).kut(846,396,940,432).yz(893,414,"YETKİLİ\nMAHKEMEYE",17,krem,ar=1).kut(812,774,950,798).yz(881,786,"YETKİSİZLİK",21,altin).kut(905,966,1402,1021).yz(1150,993,"SÜRE GEÇMİŞSE VEYA HAK YOKSA BAŞVURU REDDEDİLİR.\nYETKİ YOKSA DOSYA YETKİLİ MAHKEMEYE GİDER.",20.5,altin,ar=7).civ("Süre geçmişse veya hak yoksa ret, yetki yoksa dosya yetkili mahkemeye gider.").bitir()
K('kabahatler_m39_1',G1,2,taban=1).duz(2097,906,2291,961,(196,158,112),4).yz(2194,933,"Özel işletilen araçta kolluk,\nkamuya ait araçta yetkili\ngörevli keser.",14.5,koyu,ar=3).bitir()
K('kimlikbildirme_mek1_2',G2,0).kut(568,974,646,1038).yz(608,987,"TEKRARDA",17,beyaz).yz(608,1005,"CEZA",17,beyaz).yz(608,1026,"2 KAT",20,(255,225,40)).bitir()
K('kulturtabiat_ayirt_m72',G2,1).civ("Özel müze-koleksiyon ihlali 3 ay-1 yıl, görevli personel kararları öncelikli incelenir.").bitir()
k=K('personelyon_m7_1',G2,2).kut(1824,510,1942,553).yz(1868,533,"Pilot...",20,krem)
k.kut(2232,320,2334,352).yz(2285,337,"Sahil Güvenlik",19,krem).kut(2232,394,2334,424).yz(2280,409,"İkmal",20,krem).kut(2230,470,2346,502).yz(2288,487,"Mühendis, Hukuk",18,krem).bitir()
K('personelyon_ozet_ozet',G3,0,1.04).kut(640,339,724,361).yz(682,350,"aşan ilçe hariç",14,beyaz).bitir()
k=K('resmiyazisma_m15_1',G3,1,1.04)
for (x,y),h in zip([(1559.5,684),(1554,719.5),(1548.5,756),(1543,792)],['a)','b)','c)','ç)']): k.kut(x-13,y-12.5,x+12,y+12.5).yz(x,y,h,18,koyu)
k.bitir()
K('resmiyazisma_ozet_sonxhukumler',G3,2,1.04).kut(1760,602,1896,695).yz(1828,648,"SÜRESİNDE CEVAP\nVERİLMEYEN YAZIYA\nTEKİT YAZISI\nYAZILABİLİR.",17.5,krem,ar=5).kut(1940,598,2100,690).yz(2019,644,"UYGUN YAZILMAYAN BELGE\nİÇİN UYARILABİLİR; SÜRERSE\nSÜRELİ BELGELER HARİÇ\nİADE EDİLEBİLİR.",16,krem,ar=5).kut(1850,546,1898,570).bitir()
K('suurunleri_m22_1',G4,0,1.02).kut(64,432,178,499).yz(121,466,"20 M ÜSTÜ: GEÇİT\nİŞLEVSİZSE\nALTERNATİF",16.5,beyaz,ar=5).kut(364,594,426,620).yz(395,607,"YOKSA",20,(40,28,10)).kut(190,950,350,996).yz(269,973,"20 M üstü: geçit\nişlevsizse alternatif",17,beyaz,ar=5).civ("Akarsuya izinsiz engel yasaktır, balık geçidi şarttır; 20 metre üstünde geçit işlevsizse alternatif yapılır.").bitir()
bantk(K('suurunleri_m2_2',G4,1,1.02),"1380 SU ÜRÜNLERİ KANUNU · M.2 — TANIM: SABİT/YÜZER DALYAN · DİP/ORTA SU TROLÜ",54).bitir()
bantk(K('suurunleri_m3_1',G4,2,1.02),"1380 SU ÜRÜNLERİ KANUNU · M.3 — RUHSAT TEZKERESİ ZORUNLULUĞU",58).bitir()
K('toplantigosteri_m12_1',G5,1).kut(1085,861,1300,889).yz(1192,876,"SORUMLULUK",28,(232,176,70),ad='Bold Condensed').bitir()
bantk(K('toplantigosteri_m3_1',G5,2),"2911 Toplantı ve Gösteri Yürüyüşleri Kanunu · M.3 — İZİN YOK, AMA YABANCIYA İZİN ŞART",60).kut(2166,128,2390,202).yz(2278,166,"YABANCI DÜZENLERSE: BAKANLIK İZNİ\nKONUŞUR, PANKART TAŞIRSA:\n48 SAAT ÖNCE BİLDİRİM",15.5,beyaz,ar=7).civ("Vatandaş izin almaz; yabancı düzenlerse İçişleri Bakanlığı izni, konuşursa 48 saat önce bildirim gerekir.").bitir()
K('trafik_ayirt_m3',G6,0,1.02).yz(317,872,"trafik zorunluluğu",15,beyaz).yz(455,872,"indirme, yükleme",15,beyaz).yz(588,872,"aracı bırakma",15,beyaz).civ("Geçiş hakkı öncelik, geçiş üstünlüğü görevdeki aracın ayrıcalığıdır.").bitir()
K('trafik_m3_1',G6,1,1.02).duz(1443,230,1722,273).yz(1582,253,"= görevde, can ve malı\ntehlikeye atmadan",22,beyaz,ar=1).kut(940,1068,1780,1114,'y').yz(1359,1090,"Geçiş hakkı sırada önceliktir; geçiş üstünlüğü görevde,\ntehlike yaratmadan yasaklara bağlı olmamaktır.",27,beyaz,ar=3).bitir()
k=K('trafik_m69_1',G6,2,1.02); cx,cy=2004,716; r=k.renk(2004,650)
d=ImageDraw.Draw(k.a); X,Y=k.x(cx),k.y(cy); q=k.o*k.k
d.arc((X-104*q,Y-104*q,X+104*q,Y+104*q),186,354,fill=(116,17,18),width=int(27*q)); f=font(round(19*q),'Bold Condensed'); s="BAŞIBOŞ BIRAKIP"
gen=[d.textlength(c,font=f)+1.6*q for c in s]; R=91*q; top=sum(gen); ac_=-top/2
for c,g in zip(s,gen):
    th=(ac_+g/2)/R; t=Image.new('L',(80,80),0); ImageDraw.Draw(t).text((40,40),c,font=f,fill=255,anchor='mm'); t=t.rotate(-math.degrees(th),resample=Image.BICUBIC)
    k.a.paste(Image.new('RGB',(80,80),(232,120,100)),(int(X+R*math.sin(th)-40),int(Y-R*math.cos(th)-40)),t); ac_+=g
k.bitir()
K('tutunzarar_m2_2',G7,0).duz(88,48,682,84).yz(384,66,"İSTİSNA: MAHSUS ALAN OLUŞTURULABİLEN YERLER",30,'white',ad='Bold Condensed').bitir()
K('yonaramalar_m28_1',G7,1).civ("Üst araması aynı cinsiyetten görevliyle, olduğu yerde, görünmez tarzda yapılır.").bitir()
k=K('yonatesli_ozet_ozetxsayilar',G7,2)
for x,y,m,b in [(1765,535,"M.\n9",26),(1834,760,"M.\n9",26),(2435,771,"M.\n16",26)]: k.daire(x,y,34 if x>2400 else 30,(20,30,56)).yz(x,y,m,b,(232,170,70),ar=0)
k.bitir()
K('yoncocuktedbir_ozet_ozet',G8,0).kut(108,597,188,629).yz(147,613,"GÜN",30,(244,200,90)).kut(34,726,99,751).yz(66,739,"GÜN",24,(244,200,90)).kut(177,732,237,757).yz(207,745,"GÜN",24,(244,200,90)).civ("Beş tedbir, hâkimin mührü, 5-3-30 gün ve on sekizde sönen tedbir: tüm hikâye.").bitir()
K('yonozelguv_m34_1',G8,1).duz(1101,766,1152,824,(150,22,24),2).yz(1126,794,"SİLAH\nVE ATIŞ",15,(236,190,120),ar=4).bitir()
k=K('yonsucesyasi_ozet_surexayirt',G8,2)
for (x,y),m in zip([(2081,343),(2076,382),(2052,421),(2014,437),(1980,419),(1964,380),(1963,343)],['MAY','HAZ','TEM','AĞU','EYL','EKİ','KAS\nARA']): k.duz(x-15,y-11,x+15,y+11,(24,34,66),5).yz(x,y,m,12 if '\n' not in m else 9.5,(214,214,220),ar=0)
k.bitir()
k=K('yontutunsatis_ozet_ozet',G9,0,1.02).kut(635,497,699,522).yz(637,510,"stadyum,\nspor salonu",14.5,beyaz,'lm',al='left',ar=1).kut(328,661,510,690).yz(418,676,"okul-yurt-ibadethane",20,beyaz)
ic=k.a.crop([int(v) for v in (k.x(170),k.y(583),k.x(222),k.y(636))]); X0,Y0=int(k.x(604-28)),int(k.y(507-28)); n=int(56*k.o*k.k); ic=ic.resize((n,n),Image.LANCZOS); m=Image.new('L',(n,n),0); ImageDraw.Draw(m).ellipse((1,1,n-2,n-2),fill=255); k.a.paste(ic,(X0,Y0),m); k.bitir()
k=K('yonyakalama_m22_1',G9,1,1.02); c=(17,27,52); ImageDraw.Draw(k.a).polygon([(k.x(a),k.y(b)) for a,b in [(1387,826),(1538,862),(1534,895),(1381,858)]],fill=c)
k.yz(1460,861,"belge örneği harçsız,\ndelil incelenir",16,krem,don=-12,ar=1).civ("Müdafi iddianameden sonra delilleri inceler, belgelerin örneğini harçsız alır.").bitir()
K('disiplin_m10_1',G9,2,1.02).kut(1797,176,1952,229).yz(1874,202,"ZARAR olursa meslekten\nçıkarma uygulanabilir",15.5,krem,ar=6).civ("Emre uymamak zarara yol açarsa meslekten çıkarma uygulanabilir; SG karasuları dışında bir üst ceza verilir.").bitir()
K('kabahatler_m18_1',['kabahatler_m18_1'],0).kut(127,660,228,758).yz(175,708,"KURUM\nBELİRTİL-\nMEMİŞSE",24,krem,ar=6).kut(341,873,482,896).yz(411,885,"KURUM BELİRTİLMEMİŞSE",15.5,altin).civ("Mülkiyetin kamuya geçmesi için kanunda açık hüküm şarttır; eşya ilgili kuruma, kurum belirtilmemişse Devlete geçer.").bitir()
a=ac('cmk_m22_1'); kaydet(yapistir(a,yeni('cmk_m22_1',a.size),(.435,.718,.998,.822)),'cmk_m22_1')
a=ac('disiplin_m28_1'); kaydet(yapistir(a,yeni('disiplin_m28_1',a.size),(.785,.553,.985,.612)),'disiplin_m28_1')
a=ac('hizmetesas_ozet_ozet'); kaydet(yapistir(a,yeni('hizmetesas_ozet_ozet',a.size),(.345,.065,.60,.245)),'hizmetesas_ozet_ozet')
TEST+=['cmk_m22_1','disiplin_m28_1','hizmetesas_ozet_ozet']; print(len(TEST)); import subprocess
for i in range(0,len(TEST),3): subprocess.run([sys.executable,'tabaka.py',f's{i//3+1}.jpg']+TEST[i:i+3])
