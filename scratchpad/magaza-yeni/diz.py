"""Ham ekranı başlıkla krem zemine dizer: 1290x2796 (App Store 6.7) ve Play için aynı dosya."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
B='node_modules/@expo-google-fonts/'
PF=ImageFont.truetype(B+'playfair-display/700Bold/PlayfairDisplay_700Bold.ttf',90)
IN=ImageFont.truetype(B+'inter/600SemiBold/Inter_600SemiBold.ttf',46)
L=[('3-komisyon','Komisyon sana sorsun','Soruyu sesli sorar, sen konuşarak cevap verirsin'),
   ('1-ana','Görsel hafızayla JSPS','Branşına ve rütbene göre hazırlan'),
   ('5-kart','Her madde tek resimde','Resim, sesli anlatım ve akılda kalan özet'),
   ('6-soru','Soru çöz, eksiğini gör','Yanlış yaptığın maddeler ayrıca çalıştırılır'),
   ('7-denemeler','Gerçek sınav gibi deneme','Süreli çöz, geri dön, sonunda sonucunu gör'),
   ('4-konular','Bütün konular bir arada','Genel kültür, müşterek ve branş konuları')]
W,H=1290,2796
for i,(ad,bas,alt) in enumerate(L,1):
  t=Image.new('RGB',(W,H),'#F7F3EA'); d=ImageDraw.Draw(t)
  d.text((W/2,215),bas,font=PF,fill='#173F2A',anchor='mm'); d.text((W/2,345),alt,font=IN,fill='#6E6047',anchor='mm')
  d.line((W/2-70,425,W/2+70,425),fill='#C9A227',width=6)
  e=Image.open(f'scratchpad/magaza-yeni/ham/{ad}.png').convert('RGB'); s=0.80; e=e.resize((int(e.width*s),int(e.height*s)),Image.LANCZOS)
  x=(W-e.width)//2; y=520; r=70
  g=Image.new('L',(W,H),0); ImageDraw.Draw(g).rounded_rectangle((x-6,y+18,x+e.width+6,y+e.height+30),r,fill=90); g=g.filter(ImageFilter.GaussianBlur(28))
  t.paste(Image.new('RGB',(W,H),'#0B1F3A'),mask=g.point(lambda v:v*0.35))
  m=Image.new('L',e.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,e.width-1,e.height-1),r,fill=255)
  ImageDraw.Draw(t).rounded_rectangle((x-14,y-14,x+e.width+14,y+e.height+14),r+14,fill='#1B2A4A')
  t.paste(e,(x,y),m); t.save(f'scratchpad/magaza-yeni/{i:02d}-{ad}.png'); print(i,ad)
