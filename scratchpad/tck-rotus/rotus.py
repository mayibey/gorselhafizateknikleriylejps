# Kart yazisi rotusu: eski kelimeyi siler (inpaint), ayni yere yenisini yazar. Uygulamaya YAZMAZ.
import sys, json, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
FONT='C:/Windows/Fonts/bahnschrift.ttf'
def font(boy, var):
    f=ImageFont.truetype(FONT, boy); f.set_variation_by_name(var); return f
def olc(metin, boy, var):
    f=font(boy,var); b=f.getbbox(metin, anchor='ls'); return f,b
def kap_yuks(boy,var):
    b=font(boy,var).getbbox('H',anchor='ls'); return -b[1]
def maske_bul(arr, kutu, esik):
    x1,y1,x2,y2=kutu; H,W=arr.shape[:2]
    halka=[]
    for d in range(3,8):
        halka.append(arr[max(0,y1-d), x1:x2]); halka.append(arr[min(H-1,y2+d), x1:x2])
        halka.append(arr[y1:y2, max(0,x1-d)]); halka.append(arr[y1:y2, min(W-1,x2+d)])
    zemin=np.median(np.concatenate(halka),axis=0)
    bol=arr[y1:y2,x1:x2].astype(float)
    uz=np.linalg.norm(bol-zemin,axis=2)
    m=(uz>esik).astype(np.uint8)
    return m, zemin, uz
def kelime(img, op):
    arr=np.array(img.convert('RGB'))
    x1,y1,x2,y2=op['kutu']; esik=op.get('esik',70); var=op.get('font','Bold Condensed')
    m,zemin,uz=maske_bul(arr,(x1,y1,x2,y2),esik)
    if 'renk' in op: renk=tuple(op['renk'])
    else:
        ic=arr[y1:y2,x1:x2][uz>np.percentile(uz[m>0],60)]; renk=tuple(int(v) for v in np.median(ic,axis=0))
    satir=m.sum(1); bant=np.where(satir>0.25*satir.max())[0]
    ust=y1+bant.min(); alt=y1+bant.max()+1; kap=op.get('kap', alt-ust)
    sut=np.where(m.sum(0)>0)[0]; ox1=x1+sut.min(); ox2=x1+sut.max()+1
    # sil
    tam=np.zeros(arr.shape[:2],np.uint8); tam[y1:y2,x1:x2]=m
    tam=cv2.dilate(tam,np.ones((3,3),np.uint8),iterations=op.get('genislet',2))
    if op.get('kutu_sil'): tam[y1-1:y2+1,x1-1:x2+1]=1
    bgr=cv2.cvtColor(arr,cv2.COLOR_RGB2BGR); bgr=cv2.inpaint(bgr,tam,5,cv2.INPAINT_TELEA)
    out=Image.fromarray(cv2.cvtColor(bgr,cv2.COLOR_BGR2RGB))
    # boy: H yuksekligi = kap (4x cizim)
    K=4; boy=10
    while kap_yuks(boy,var)<kap*K: boy+=1
    eski=op.get('eski'); yeni=op['yeni']
    f=font(boy,var)
    def gen(t): b=f.getbbox(t,anchor='ls'); return b[2]-b[0]
    sx=((ox2-ox1)*K/gen(eski)) if eski else op.get('sx',1.0)
    if 'genislik' in op: sx=op['genislik']*K/gen(yeni)
    b=f.getbbox(yeni,anchor='ls'); w=b[2]-b[0]; h=b[3]-b[1]
    kat=Image.new('L',(w+8,h+8),0); ImageDraw.Draw(kat).text((4-b[0],4-b[1]),yeni,font=f,fill=255,anchor='ls')
    yw=max(1,round((w+8)*sx/K)); yh=max(1,round((h+8)/K))
    kat=kat.resize((yw,yh),Image.LANCZOS)
    tw=w*sx/K
    hiza=op.get('hiza','orta')
    if hiza=='sol': px=ox1
    elif hiza=='sag': px=ox2-tw
    else: px=(ox1+ox2)/2-tw/2
    taban=alt  # H tabani
    py=taban - (4-b[1]+0)/K - 0  # kat icinde taban satiri = 4-b[1]
    py=taban-(4-b[1])/K
    px=round(px-4*sx/K); py=round(py)
    renkli=Image.new('RGB',kat.size,renk)
    out.paste(renkli,(px,py),kat)
    return out
def nokta(img, op):
    d=ImageDraw.Draw(img); x,y,r=op['x'],op['y'],op['r']; d.ellipse((x-r,y-r,x+r,y+r),fill=tuple(op['renk']))
    return img
if __name__=='__main__':
    spec=json.load(open(sys.argv[1],encoding='utf-8'))
    for kart,ops in spec.items():
        img=Image.open(f'../../assets/kartlar/tck/{kart}.webp').convert('RGB')
        for op in ops: img = kelime(img,op) if op.get('tip','kelime')=='kelime' else nokta(img,op)
        img.save(f'cikti/{kart}.png'); print('ok',kart)
