"""Mağaza serisi 'Komisyon öncesi son prova' (ChatGPT kurgusu, Flow arka planı, gerçek ekran). 1290x2796."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
B='node_modules/@expo-google-fonts/'
H=ImageFont.truetype(B+'inter/800ExtraBold/Inter_800ExtraBold.ttf',96)
S=ImageFont.truetype(B+'inter/500Medium/Inter_500Medium.ttf',46)
W,HH=1290,2796; LAC='#0B1F3A'; KREM='#F7F3EA'; ALTIN='#C9A227'
L=[(1,'3-komisyon','Komisyon karşında.','Soruyu sesli sorar, sen konuşarak cevaplarsın.','koyu'),
   (2,'8-degerlendirme','Cevabını sesli ver.','Neyi iyi anlattığını, neyi eksik bıraktığını gör.','acik'),
   (3,'9-zor','Baskıyı burada yaşa.','Zor komisyon: kısa süre, arkasından baskı sorusu.','koyu'),
   (4,'k2','Maddeyi gözünde canlandır.','Her kanun maddesi tek bir sahnede.','koyu'),
   (5,'k3','Aklına çivile.','Gör, dinle, akılda kalan özetiyle tekrar et.','koyu'),
   (6,'10-deneme','Gerçek sınav provası.','Geri dön, cevabını değiştir, sonucu sonda gör.','koyu')]
logo=Image.open('assets/images/anka-acilis@3x.png').convert('RGBA'); logo=logo.crop(logo.getbbox())
for i,ham,bas,alt,ton in L:
  a=Image.open(f'scratchpad/magaza-yeni/arka/{i}.jpg').convert('RGB'); s=max(W/a.width,HH/a.height); a=a.resize((round(a.width*s),round(a.height*s)),Image.LANCZOS)
  t=a.crop(((a.width-W)//2,(a.height-HH)//2,(a.width-W)//2+W,(a.height-HH)//2+HH)).convert('RGBA')
  # başlık okunsun diye üstte hafif koyulaştırma/açma
  ust=Image.new('RGBA',(W,HH),(0,0,0,0)); du=ImageDraw.Draw(ust)
  for y in range(0,760):
    al=int(150*(1-y/760)); du.line((0,y,W,y),fill=((11,31,58,al) if ton=='koyu' else (247,243,234,al)))
  t=Image.alpha_composite(t,ust); d=ImageDraw.Draw(t)
  renk=KREM if ton=='koyu' else LAC; alt_renk=(230,222,205) if ton=='koyu' else '#6E6047'
  # başlık iki satıra sığdır
  sat=[bas] if d.textlength(bas,font=H)<W-140 else None
  if not sat:
    k=bas.split(); best=None
    for j in range(1,len(k)):
      x=[' '.join(k[:j]),' '.join(k[j:])]; m=max(d.textlength(q,font=H) for q in x)
      if best is None or m<best[0]: best=(m,x)
    sat=best[1]
  y0=200 if len(sat)==1 else 150
  for n,q in enumerate(sat): d.text((W/2,y0+n*112),q,font=H,fill=renk,anchor='mm')
  ya=y0+len(sat)*112+20; d.text((W/2,ya),alt,font=S,fill=alt_renk,anchor='mm')
  d.line((W/2-60,ya+62,W/2+60,ya+62),fill=ALTIN,width=5)
  # telefon
  e=Image.open(f'scratchpad/magaza-yeni/ham/{ham}.png').convert('RGB'); ew=930; eh=round(e.height*ew/e.width); e=e.resize((ew,eh),Image.LANCZOS)
  bz=24; px=(W-ew)//2; py=ya+120
  gol=Image.new('L',(W,HH),0); ImageDraw.Draw(gol).rounded_rectangle((px-bz,py-bz+30,px+ew+bz,py+eh+bz+50),120,fill=170); gol=gol.filter(ImageFilter.GaussianBlur(40))
  t=Image.alpha_composite(t,Image.merge('RGBA',[Image.new('L',(W,HH),0)]*3+[gol]))
  d=ImageDraw.Draw(t); d.rounded_rectangle((px-bz,py-bz,px+ew+bz,py+eh+bz),112,fill='#111418',outline='#3a3f47',width=3)
  m=Image.new('L',(ew,eh),0); ImageDraw.Draw(m).rounded_rectangle((0,0,ew-1,eh-1),90,fill=255); t.paste(e,(px,py),m)
  if i in (1,6):
    lg=logo.resize((300,round(logo.height*300/logo.width)),Image.LANCZOS); t.alpha_composite(lg,((W-300)//2,HH-lg.height-40))
  t.convert('RGB').save(f'scratchpad/magaza-yeni/seri-{i}.png'); print(i,py+eh+bz)
