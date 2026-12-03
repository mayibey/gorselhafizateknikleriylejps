# Uygulama sesi SES_BOYUT'tan kucukse "yarim" sayip tekrar indirir. Kucuk olanlarin mevcut ID3v2
# etiketine bos dolgu (sifir bayt) eklenir: oynaticilar atlar, ses degismez.
import re, os
s=open('src/assets/ses-boyutlari.ts',encoding='utf-8').read()
D='scratchpad/tck-yayin/ses/mp3/'
def ss(n): return bytes([(n>>21)&127,(n>>14)&127,(n>>7)&127,n&127])
def oku(b): return (b[6]<<21)|(b[7]<<14)|(b[8]<<7)|b[9]
for f in sorted(os.listdir(D)):
    m=re.search(r'"tck/'+re.escape(f)+r'": (\d+)',s); b=open(D+f,'rb').read()
    if not m: print('SES_BOYUT YOK',f); continue
    hedef=int(m.group(1))+2048
    if len(b)>=hedef: continue
    assert b[:3]==b'ID3' and not (b[5]&0x10)
    eski=oku(b); ek=hedef-len(b)
    yeni=b[:6]+ss(eski+ek)+b[10:10+eski]+b'\x00'*ek+b[10+eski:]
    open(D+f,'wb').write(yeni); print(f,len(b),'->',len(yeni))
