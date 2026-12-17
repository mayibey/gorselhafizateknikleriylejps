# Kutu dili: N ve O alanındaki "X = Y." tanımlarını cümle yapar, T alanındaki uzun tireyi cümleye böler.  --yaz (kitap_duzelt.py sonunda kendiliğinden çalışır)
import sys,glob,re,os
sys.stdout.reconfigure(encoding='utf-8'); sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ozet_ortak import *
YAZ='--yaz' in sys.argv; kal=[]; orn=[]; say=0
def buy(s): return s[:1].replace('i','İ').replace('ı','I').upper()+s[1:] if s and s[0].isalpha() else s
BIT=re.compile(r'(demek|dır|dir|dur|dür|tır|tir|tur|tür|r|z|lar|ler)[)"”’.]*$')
def tanim(v):
    def f(cum):
        m=re.match(r'^(\s*)([^=:,;]{2,70}?) = ([^=]+?)(\.?)$',cum)
        if not m or re.search(r'\d|\+|→',m[2]+m[3]): return cum
        y=m[3].strip()
        son=re.sub(r'\s*\([^()]*\)\s*$','',y)
        if re.search(r'(dır|dir|dur|dür|tır|tir|tur|tür|[ae]r|ılır|ilir|maz|mez)$',son): return f'{m[1]}{m[2]}: {y}{m[4]}'
        return f'{m[1]}{m[2]}, {y} demektir{m[4] or ""}'
    p=re.split(r'((?<=[a-zçğıöşü)"”])\.\s+(?=["“A-ZÇĞİÖŞÜ])|;\s+)',v); o=''
    i=0
    while i<len(p):
        s=p[i]; ay=p[i+1] if i+1<len(p) else ''
        y=f(s)
        if y!=s and ay.startswith(';'): ay='. '; 
        if o.endswith('. ') and y[:1].islower(): y=buy(y)
        o+=y+ay; i+=2
    return o
# Örnekteki oklar: "Çıkmış soru: X → Y" cevabıyla yazılır; olay örnekleri elle cümle yapıldı
OZEL={
'Cuma gecesi kolluk amiri barınma kararı verdi → evrak ilk iş günü mülkî amire gider → 48 saat içinde onay gelmezse tedbir düşer':'Cuma gecesi kolluk amiri barınma kararı verdi. Evrak ilk iş günü mülkî amire gider. 48 saat içinde onay gelmezse tedbir düşer.',
'Uzaklaştırılan koca eve gelip kapıyı yumrukladı → hem işlediği suçtan yargılanır hem de 3-10 gün zorlama hapsi alır':'Uzaklaştırılan koca eve gelip kapıyı yumrukladı. Hem işlediği suçtan yargılanır hem de 3-10 gün zorlama hapsi alır.',
"Amir olayı 1 Mart'ta öğrendi ve kınamalık bir fiil söz konusu → 1 Nisan'a kadar soruşturmaya başlanmazsa ceza verme hakkı düşer":"Amir kınamalık bir fiili 1 Mart'ta öğrendi. 1 Nisan'a kadar soruşturmaya başlanmazsa ceza verme hakkı düşer.",
'"Orduevi", "askerî kamp" şıkkı → kapsam dışı; "özel sağlık müessesesi", "huzurevi", "öğrenci yurdu" → kapsamda':'Orduevi ve askerî kamp kapsam dışıdır. Özel sağlık müessesesi, huzurevi ve öğrenci yurdu kapsamdadır.',
'Köydeki bakkala giren çırak → 3 gün içinde, muhtar onaylı belgeyle karakola':'Köydeki bakkalda işe başlayan çırak 3 gün içinde, muhtar onaylı belgeyle karakola bildirilir.',
'Kamyon şoförü 0,30 promil → yasak ihlali (0,20 eşiği)':'0,30 promil alkollü kamyon şoförü yasağı ihlal etmiş olur, çünkü onun sınırı 0,20 promildir.',
'Jandarma aracıyla sivil aracın çarpışması → kamu aracı → kolluk tutanak düzenler':'Jandarma aracıyla sivil araç çarpıştı. Kazada kamu aracı olduğu için tutanağı kolluk düzenler.',
"Saat 23:30'da büfeden bira satan → perakende yasağı ihlali":"Saat 23:30'da büfesinden bira satan kişi perakende satış yasağını ihlal eder.",
'Köy kahvesinde bira satan → m.10/3-d ihlali':'Köy kahvesinde bira satan kişi m.10/3-d hükmünü ihlal eder.',
"12 yıl görev yapıp kendi isteğiyle ayrılan uzman erbaş → JGK'dan taşıma izni":"12 yıl görev yapıp kendi isteğiyle ayrılan uzman erbaş, taşıma iznini JGK'dan alır.",
'Hayatı için tehlikeli bir hizmette çalışana ödenen para → iş riski zammı':'Hayatı için tehlikeli bir hizmette çalışana ödenen para iş riski zammıdır.',
'Nasıbından itibaren 3 yılı dolan ve liyakati onanan yüzbaşı → kıdemli yüzbaşı':'Nasbından itibaren 3 yılı dolan ve liyakati onanan yüzbaşı, kıdemli yüzbaşı olur.',
'3 yıl sözleşmeli uzman erbaş → 12 ay sayılır (36/3) → 6 aylık askerliği karşılar':'3 yıl (36 ay) sözleşmeli uzman erbaşlık yapanın bu süresinin üçte biri, yani 12 ayı askerlikten sayılır. Bu süre 6 aylık askerliği karşılar.'}
def cevap(w):
    w=re.sub(r'^Çıkmış (sorular|soru|boşluk doldurma|öncüller I-II-III)(\s*\([^)]*\))? → ',lambda m:('Çıkmış boşluk doldurmanın' if 'boşluk' in m[1] else 'Çıkmış öncüllü sorunun' if 'öncül' in m[1] else 'Çıkmış sorunun')+' cevabı: ',w)
    return re.sub(r'\s*([?.…]?["”)]*)\s*→ ',lambda m:m[1]+(' ' if re.search(r'[?.…]',m[1]) else '. ')+'Cevap: ',w)
for f in sorted(glob.glob(IC+'ozet_*.md')):
    t=oku(f); y=t
    for x in noktalar(t):
        z=bol(x[1]); e=dict(z)
        for a in 'not':
            v=z[a]
            if not v: continue
            w=tanim(v)
            if ' — ' in w: w=re.sub(r' — (\S)',lambda m:('. '+buy(m[1])) if a=='t' else ', '+m[1],w).replace('?. ','? ').replace('.. ','. ')
            if a=='t':
                w=re.sub(r'(["”])\s+yanlış;\s+(.+)$',r'\1 ifadesi yanlıştır. Doğrusu: \2',w)
                w=re.sub(r'(["”])\s+(\**)yanlış(\**)\.?$',r'\1 ifadesi \2yanlıştır\3.',w)
                w=re.sub(r'\b(şıkkı|şıkları|şıklar)\s+(yanlış|tuzak)\.?$',r'\1 \2tır.',w).replace('yanlıştır. .','yanlıştır.').replace('yanlıştır','yanlıştır')
            if a=='t':
                w=re.sub(r"2024'ün (en sık )?doğru cevabı(?: buydu| buydı)?\.?$","2024 sınavında doğru cevap buydu.",w).replace("2024'ün bozulan öncülü.","2024 sınavında bu öncül böyle bozulmuştu.")
                if re.fullmatch(r'(?:["“][^"”]+["”][.;,]?(?:\s*(?:veya|ya da|/|,|;)\s*)?)+',w.strip()): w='Şıkta '+w.strip().rstrip('.')+' yazılır.'
            if a=='t' and w[0].islower(): w=buy(w)
            if a=='o' and '→' in w:
                w=OZEL.get(w.strip().rstrip('.'),w)
                if re.match(r'Çıkmış|"',w): w=cevap(w)
            z[a]=w
        if z!=e:
            say+=1; s=kur(z); s=s if s.startswith(x[1][:2]) else s
            y=y.replace(x[1].strip(),s.strip(),1)
            if '_sade' in f or '_J_' in f or '_P_' in f: orn+= [(a,e[a][:150],'=>',z[a][:170]) for a in 'not' if z[a]!=e[a]]
        if '_sade' in f or '_J_' in f or '_P_' in f or '_E_' in f:
            for a in 'not':
                if re.search(r' = |→| \+ ',z[a]): kal.append((os.path.basename(f)[5:-3],a,z[a][:230]))
    if YAZ and y!=t: open(f,'w',encoding='utf-8',newline='').write(y)
if '-k' not in sys.argv: print('değişen kart',say,'kalan simgeli',len(kal)); import random; random.seed(2)
for o in random.sample(orn,min(len(orn),28)): print(*o)
if '-k' in sys.argv: [print(*k) for k in kal]
