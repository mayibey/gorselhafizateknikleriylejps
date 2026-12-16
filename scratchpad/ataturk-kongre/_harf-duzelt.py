# Yalnız harf işaretlerini düzeltir: DAĞINIK'taki fazla nokta, MİLLÎ'nin şapkası.
from PIL import Image,ImageDraw,ImageFilter
a=Image.open('sivas-1.png').convert('RGB')
y=a.crop((188,437,195,446)); m=Image.new('L',(7,9),0); ImageDraw.Draw(m).rectangle((0,0,6,8),fill=255)
k=a.crop((190,437,198,446)); M=Image.new('L',(8,9),0); ImageDraw.Draw(M).ellipse((0,0,7,8),fill=255)
a.paste(k,(182,437),M.filter(ImageFilter.GaussianBlur(.6))); a.save('sivas-2.png')
b=Image.open('misak-1.png').convert('RGB'); r=b.crop((770,10,794,28)); b.paste(r.resize((24,18)),(795,10))
S=8; c=b.crop((785,8,830,30)).resize((45*S,22*S),Image.LANCZOS); d=ImageDraw.Draw(c)
p=lambda x,y:((x-785)*S,(y-8)*S)
d.polygon([p(793.5,26.5),p(802.5,13),p(810.5,13),p(819.5,26.5),p(811.5,26.5),p(806.5,18.8),p(801.5,26.5)],fill=(255,255,255))
b.paste(c.resize((45,22),Image.LANCZOS),(785,8)); b.save('misak-2.png')
w=Image.new('RGB',(1120,900)); w.paste(a.crop((60,420,310,540)).resize((1000,480)),(0,0)); w.paste(b.crop((560,0,840,100)).resize((1120,400)),(0,490)); w.save('_z.png')
