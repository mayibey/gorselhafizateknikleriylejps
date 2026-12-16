from yama import *
def o(n): return Image.open(f'../gk/ham/{n}.webp').convert('RGB')
def y(a,n): a.save(f'../gk/ham/{n}.webp',quality=93)
for n,s in {'any4-1':['CUMHURBAŞKANININ SEÇİMİ','MADDE 101, 103 VE 116'],'any4-2':['CUMHURBAŞKANININ GÖREV VE YETKİLERİ','MADDE 104'],'any4-3':['CUMHURBAŞKANLIĞI KARARNAMESİ','MADDE 104'],'any4-7':['OLAĞANÜSTÜ HÂL','MADDE 119']}.items():
    a=o(n); r=bant(a,s,.0825); y(r if r is not None else a,n)
a=o('any3-6'); k=a.height/1150; d=ImageDraw.Draw(a); f=ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf',int(40*k))
X=(1134.5-774)*k; Y=724*k; m=Image.new('L',a.size,0); ImageDraw.Draw(m).text((X,Y),'¸',font=f,fill=255,anchor='ms'); a.paste(Image.new('RGB',a.size,(30,22,16)),(0,0),m); y(a,'any3-6'); a.crop((int(230*k),int(640*k),int(540*k),int(830*k))).save('c1.png')
