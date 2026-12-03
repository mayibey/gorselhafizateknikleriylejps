import sys
from PIL import Image, ImageDraw
# kullanim: kirp.py cikti.png kart:x1,y1,x2,y2 ...
parcalar=[]
for a in sys.argv[2:]:
    k,b=a.split(':'); x1,y1,x2,y2=map(int,b.split(','))
    im=Image.open(k).convert('RGB') if k.endswith('.png') else Image.open(f'../../assets/kartlar/tck/{k}.webp').convert('RGB')
    p=40; c=im.crop((max(0,x1-p),max(0,y1-p),min(im.width,x2+p),min(im.height,y2+p)))
    parcalar.append(c)
W=max(c.width for c in parcalar); H=sum(c.height+10 for c in parcalar)
s=Image.new('RGB',(W,H),'white'); y=0
for c in parcalar: s.paste(c,(0,y)); y+=c.height+10
s.save(sys.argv[1])
