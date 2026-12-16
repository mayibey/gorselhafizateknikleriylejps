src=open('yap2.py',encoding='utf8').read().split("G1=[")[0]; exec(src)
krem=(236,226,206)
K('jandarmakanun_m12_13',[],0).duz(755,692,851,759).yz(803,724,"ORDU\nYARDIMLAŞMA\nKURUMU\nKANUNU",14.5,(222,170,120),ar=1).bitir()
k=K('ililaresi_ozet_ekx01x1',[],0,taban=1); k.kut(606,959,742,977).yz(674,968,"(KESİN, SİCİLE GEÇER)",14.5,krem).bitir()
k=K('tebligat_ozet_ozet',[],0); B=lambda *b:[int(v*k.k) for v in b]
c2=k.a.crop(B(216,104,372,154)); c3=k.a.crop(B(408,104,524,154)); ok=k.a.crop(B(373,104,407,154))
k.kut(214,103,526,155)
def yapis(c,x):
    g=np.asarray(c.convert('L')).astype(float); z=np.percentile(g,40); m=np.clip((g-z-8)/(np.percentile(g,99)-z-8),0,1)*255
    k.a.paste(Image.new('RGB',c.size,(128,132,172)),B(x,104),Image.fromarray(m.astype('uint8')))
yapis(c3,216); yapis(ok,333); yapis(c2,368)
n3=k.a.crop(B(378,196,436,254)); n4=k.a.crop(B(507,203,565,261)); m=Image.new('L',n3.size,0); ImageDraw.Draw(m).ellipse((1,1,n3.width-2,n3.height-2),fill=255)
k.a.paste(n4.resize(n3.size),B(378,196),m); k.a.paste(n3,B(507,203),m)
k.civ("Önce muhataba, yoksa yerine 18 yaşını doldurmuş ehil kişiye, o da yoksa muhtara; imza yoksa sol baş parmak.").bitir()
a=ac('atesli_ozet_ozminixclusterx1'); b=yeni('atesli_ozet_ozminixclusterx1',a.size); a.save('son/_e.jpg'); b.save('son/_y.jpg')
import subprocess; subprocess.run([sys.executable,'tabaka.py','u6.jpg','_e','_y']); subprocess.run([sys.executable,'tabaka.py','u5.jpg']+TEST)
