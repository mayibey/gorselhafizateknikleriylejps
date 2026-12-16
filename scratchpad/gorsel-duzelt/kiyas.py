import sys; from PIL import Image
for n in sys.argv[1:]:
    a=Image.open(f'giris/{n}.webp').convert('RGB'); b=Image.open(f'../gk/ham/{n}.webp').convert('RGB')
    h=1400; a=a.resize((a.width*h//a.height,h)); b=b.resize((b.width*h//b.height,h))
    c=Image.new('RGB',(a.width+b.width+10,h),'white'); c.paste(a,(0,0)); c.paste(b,(a.width+10,0)); c.save(f'kiyas/{n}.jpg',quality=88)
