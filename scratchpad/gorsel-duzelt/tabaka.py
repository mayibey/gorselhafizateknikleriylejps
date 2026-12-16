import sys; from PIL import Image
L=[Image.open(f'{"son" if len(a.split("/"))==1 else a.split("/")[0]}/{a.split("/")[-1]}.'+('jpg' if '/' not in a else 'webp')).convert('RGB') for a in sys.argv[2:]]
h=1150; L=[x.resize((x.width*h//x.height,h),Image.LANCZOS) for x in L]; c=Image.new('RGB',(sum(x.width+8 for x in L),h),'white'); X=0
for x in L: c.paste(x,(X,0)); X+=x.width+8
c.save(sys.argv[1],quality=90)
