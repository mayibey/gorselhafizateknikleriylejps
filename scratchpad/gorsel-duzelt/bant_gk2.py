from yama import *
def o(n): return Image.open(f'../gk/ham/{n}.webp').convert('RGB')
def y(a,n): a.save(f'../gk/ham/{n}.webp',quality=93)
a=o('any4-8'); k=a.height/1150; F=lambda X,Y:(255*k+X*k/4,740*k+Y*k/4); W,H=a.size
for x0,x1,cs in ((200,290,(228,264)),(772,858,(797,835))):
    p=F(x0,438); q=F(x1,479); a=kapat(a,(p[0]/W,p[1]/H,q[0]/W,q[1]/H),'y')
    d=ImageDraw.Draw(a)
    for c in cs:
        X,Y=F(c,458); r=17*k/4; b=a.crop((int(X-12),int(Y-12),int(X+12),int(Y+12))).resize((192,192)); dd=ImageDraw.Draw(b); R=r*8; dd.ellipse((96-R,96-R,96+R,96+R),fill=(26,18,10)); a.paste(b.resize((24,24),Image.LANCZOS),(int(X-12),int(Y-12)))
a.crop((int(255*k),int(740*k),int(520*k),int(940*k))).resize((1060,800)).save('c1.png'); y(a,'any4-8')
for n,s in {'any4-8':['İDARENİN KURULUŞU','MADDE 123, 125, 126, 127 VE 129'],'any5-2':['HÂKİMLİK VE SAVCILIK TEMİNATI','MADDE 139 VE 140'],'any5-3':['ANAYASA MAHKEMESİNİN KURULUŞU','MADDE 146, 147 VE 149'],'any5-4':['İPTAL DAVASI VE İTİRAZ YOLU','MADDE 150, 151, 152 VE 153'],'any5-5':['BİREYSEL BAŞVURU VE YÜCE DİVAN','MADDE 148']}.items(): y(bant(o(n),s,.0825),n)
