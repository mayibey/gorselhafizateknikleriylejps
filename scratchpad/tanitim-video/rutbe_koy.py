"""Flow portresine doğru Jandarma rütbesini (Wikimedia Albay/Yarbay_(Jandarma-TR).svg) yerleştirir."""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
def katsayi(hedef, kaynak):
    A=[];B=[]
    for (x,y),(X,Y) in zip(hedef,kaynak):
        A.append([x,y,1,0,0,0,-X*x,-X*y]); A.append([0,0,0,x,y,1,-Y*x,-Y*y]); B+= [X,Y]
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()
def yerlestir(t, kaynak, quad):
    """quad: hedefte [yaka-ust, dis-ust, dis-alt, yaka-alt]; kaynak dikey apolet: ust=yaka ucu, alt=omuz ucu."""
    w,h=kaynak.size
    # kaynak köşeleri: yaka ucu üst kenar (sol-üst, sağ-üst), omuz ucu (sağ-alt, sol-alt)
    src=[(0,0),(0,h),(w,h),(w,0)]
    c=katsayi(quad,src)
    k=kaynak.transform(t.size,Image.PERSPECTIVE,c,Image.BICUBIC)
    k=k.filter(ImageFilter.GaussianBlur(0.9))
    r,g,b,a=k.split(); rgb=Image.merge('RGB',(r,g,b)); rgb=ImageEnhance.Color(rgb).enhance(0.7); rgb=ImageEnhance.Brightness(rgb).enhance(0.72)
    k=Image.merge('RGBA',(*rgb.split(),a))
    t.alpha_composite(k)
def sekme(kaynak, yildiz, en, boy):
    """Göğüs sekmesi: solda çelenkli işaret, yanında yıldızlar."""
    w,h=kaynak.size
    rozet=kaynak.crop((60,520,270,670)); rozet=rozet.resize((int(boy*.85*rozet.width/rozet.height),int(boy*.85)),Image.LANCZOS)
    en=int(boy*.1)+rozet.width+int(boy*.15)+yildiz*int(boy*.78)+int(boy*.05)
    s=Image.new('RGBA',(en,boy),(16,20,40,255))
    s.alpha_composite(rozet,(int(boy*.1),int(boy*.075)))
    a=np.array(kaynak).astype(int); g=(a[:,:,0]>180)&(a[:,:,1]>140)&(a[:,:,2]<120); r=np.where(g.any(1))[0]
    y0=r[0]; y1=y0
    while y1+1<len(g) and g[y1+1].any(): y1+=1
    y=kaynak.crop((80,y0-3,250,y1+3))
    yil=y.resize((int(boy*.7),int(boy*.7*y.height/y.width)),Image.LANCZOS)
    x=int(boy*.1)+rozet.width+int(boy*.15)
    for i in range(yildiz): s.alpha_composite(yil,(x+i*int(boy*.78),(boy-yil.height)//2))
    ImageDraw.Draw(s).rectangle((0,0,en-1,boy-1),outline=(40,46,80,255),width=2)
    r,g,b,a=s.split(); rgb=ImageEnhance.Color(Image.merge('RGB',(r,g,b))).enhance(0.75); rgb=ImageEnhance.Brightness(rgb).enhance(0.8)
    return Image.merge('RGBA',(*rgb.split(),a)).filter(ImageFilter.GaussianBlur(0.6))

def nokta(a,b,f): return (a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f)
def yelek_altinda(t, kaynak, quad, f, kay=150, r0=0.62):
    """Apoletin yaka tarafı yeleğin altında: eski apoleti yelek dokusuyla örter, yalnız dış ucu (çelenk) gösterir.
    quad: [yaka-ust, dis-ust, dis-alt, yaka-alt]; f: yelek kenarının yaka ucundan oranı."""
    yu,du,da,ya=quad
    # eski apoletin yelek üstündeki kısmını yelek dokusuyla ört (aşağıdan kopya)
    m=Image.new('L',t.size,0); dm=ImageDraw.Draw(m)
    p=[nokta(yu,du,-0.04),nokta(yu,du,f+0.04),nokta(ya,da,f+0.04),nokta(ya,da,-0.04)]
    p=[(x,y-8) if i in (0,1) else (x,y+6) for i,(x,y) in enumerate(p)]
    dm.polygon(p,fill=255); m=m.filter(ImageFilter.GaussianBlur(3))
    doku=t.crop((0,kay,t.width,t.height)); t2=t.copy(); t2.paste(doku,(0,0))
    t.paste(t2,(0,0),m)
    # dış uç
    w,h=kaynak.size; parca=kaynak.crop((0,int(h*r0),w,h))
    yerlestir(t,parca,[nokta(yu,du,f),du,da,nokta(ya,da,f)])
def gogus(kaynak, boy):
    """Apolet yatırılır: çelenk solda, ucu sağa bakar."""
    k=kaynak.rotate(-90,expand=True)
    a=np.array(k).astype(int); g=(a[:,:,0]>180)&(a[:,:,1]>140)&(a[:,:,2]<120); c=np.where(g.any(0))[0]
    k=k.crop((0,0,min(k.width,c.max()+int(k.height*0.18)),k.height))
    k=k.resize((int(k.width*boy/k.height),boy),Image.LANCZOS)
    r,g,b,a=k.split(); rgb=ImageEnhance.Color(Image.merge('RGB',(r,g,b))).enhance(0.75); rgb=ImageEnhance.Brightness(rgb).enhance(0.8)
    return Image.merge('RGBA',(*rgb.split(),a)).filter(ImageFilter.GaussianBlur(0.6))

def gogus2(kaynak, en, zemin):
    """Göğüs işareti: zemin yelek renginde, çelenk solda ucu sağa, yıldızlar sağda; genişlik `en`."""
    k=kaynak.rotate(-90,expand=True)
    a=np.array(k).astype(int); g=(a[:,:,0]>180)&(a[:,:,1]>140)&(a[:,:,2]<120); c=np.where(g.any(0))[0]
    k=k.crop((0,0,min(k.width,c.max()+int(k.height*0.18)),k.height))
    a=np.array(k).astype(float)
    lac=(np.abs(a[:,:,0]-12)<25)&(np.abs(a[:,:,1]-17)<25)&(np.abs(a[:,:,2]-61)<30)
    z=np.array(zemin,float)*0.85
    a[lac,0:3]=z
    k=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA')
    k=k.resize((en,int(k.height*en/k.width)),Image.LANCZOS)
    r,g_,b,al=k.split(); rgb=ImageEnhance.Color(Image.merge('RGB',(r,g_,b))).enhance(0.8); rgb=ImageEnhance.Brightness(rgb).enhance(0.85)
    k=Image.merge('RGBA',(*rgb.split(),al))
    ImageDraw.Draw(k).rectangle((0,0,k.width-1,k.height-1),outline=tuple(int(v*0.6) for v in zemin)+(255,),width=2)
    return k.filter(ImageFilter.GaussianBlur(0.6))
