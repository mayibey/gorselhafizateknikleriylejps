# Altın Özet bölümlerine (kanun id, nokta sırası) ile erişim; bütün kopyalara birden yazar.
import re, os, sys, glob
KOK='D:/Mevzu/JSPS/uygulama/'
sys.path.insert(0, KOK+'scripts/harekat-masasi')
IC=KOK+'scripts/altin-ozet/icerik/'
NOK=re.compile(r'^- (?:★[^*]*)?\*\*.+?\*\*\s*[—–-]')
def dosyalar(): return sorted(glob.glob(IC+'ozet_*.md')+glob.glob(IC+'_yeni/*.md')+glob.glob(IC+'_maliye/*.md'))
def oku(f): return open(f,encoding='utf8',newline='').read()
def bolum_ad(b): return re.sub(r'\s*—\s*Sınav kapsam.*$','',b.split('\n')[0].replace('\r','')).strip()
def noktalar(b, kid=0):
    """[(satir_no, satir, kart_id)] — kimlikler nokta_ayristir.py ile birebir aynı (parantezli ★ kartlar 'e' ekli)"""
    out=[];ic=False;sira=0;ekn={}
    for i,l in enumerate(b.split('\n')):
        if l.startswith('### '): ic=l.startswith('### Altın noktalar')
        elif ic and l.strip().startswith('- '):
            g=re.sub(r'^★\s*(çıkmış|20\d\d(?:/\d+)?)?\s*','',l.strip()[2:])
            ek=re.match(r'\([^)]*\)\s*(?=\*\*)',g)
            if ek: g=g[ek.end():]
            if not re.match(r'\*\*(.+?)\*\*\s*[—–-]\s*(.*)',g): continue
            if ek: ekn[sira]=ekn.get(sira,0)+1; out.append((i,l,f'{kid}-{sira}e{ekn[sira]}'))
            else: out.append((i,l,f'{kid}-{sira}')); sira+=1
    return out
def bol(l):
    """kart satırı → {on, b, h, n, o, t}"""
    ham=l.strip()[2:]
    m=re.match(r'(★\s*(?:çıkmış|20\d\d(?:/\d+)?)?\s*(?:\([^)]*\)\s*(?=\*\*))?)?\*\*(.+?)\*\*\s*[—–-]\s*(.*)',ham,re.S)
    k={'on':(m.group(1) or '').strip(),'b':m.group(2),'h':'','n':'','o':'','t':''}
    h=[]
    for p in re.split(r'\s·\s',m.group(3)):
        for a,r in (('n',r'^\*\*Ne demek[^*]*\*\*\s*'),('o',r'^\*Örnek[^*]*\*\s*'),('t',r'^\*Tuzak[^*]*\*\s*')):
            if re.match(r,p.strip()): k[a]=(k[a]+' ' if k[a] else '')+re.sub(r,'',p.strip()); break
        else: h.append(p.strip())
    k['h']=' · '.join(h); return k
def kur(k):
    s='- '+(k['on']+' ' if k['on'] else '')+f"**{k['b']}** — {k['h']}"
    for a,e in (('n','**Ne demek:**'),('o','*Örnek:*'),('t','*Tuzak:*')):
        if k[a]: s+=f' · {e} {k[a]}'
    return s
