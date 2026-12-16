# kullanim: python denetle.py any1 [any2 ...]
import sys,importlib,collections,re,json,subprocess
sys.stdout.reconfigure(encoding='utf8')
for m in sys.argv[1:]:
    M=importlib.import_module(m); print('==',m,M.AD,len(M.KART),'kart',len(M.SORU),'soru')
    for i,k in enumerate(M.KART,1):
        ln=len(k[2]); c=[x for x in re.split(r'(?<=[.!?])\s+',k[2]) if x]; u=[x for x in c if len(x.split())>20]
        f=[]
        if not 700<=ln<=1250: f.append(f'uzunluk {ln}')
        if u: f.append('UZUN '+' / '.join(u))
        if re.search(r'[:;–—]',k[2]+k[3]): f.append('isaret')
        if not k[2].startswith('Komutanım, bu kartın konusu '): f.append('acilis')
        if re.search(r'polis|kaçırdığ|kahraman|metafor|çarpı',k[2]+k[3],re.I): f.append('yasak kelime')
        print(' ',i,k[0],ln,f or 'temiz')
    h=collections.Counter(); d=collections.Counter()
    for n,s in enumerate(M.SORU,1):
        assert len(s) in(6,7) and len(s[3])==4 and s[2] not in s[3] and len(set(s[3]))==4 and 1<=s[0]<=len(M.KART),n
        h[s[4]]+=1; d[s[0]]+=1
        if len(s[2])>1.5*max(map(len,s[3])) and len(s[2])>45: print('  UZUN DOGRU SIK',n,s[2])
        if re.search(r'[–—]',s[1]+s[5]): print('  tire',n)
    print('  cevap',dict(sorted(h.items())),'kart',dict(sorted(d.items())),'eksik kart',[i for i in range(1,len(M.KART)+1) if not d[i]])
    json.dump({f'{i} {k[0]}':k[2]+' '+k[3] for i,k in enumerate(M.KART,1)},open(f'_{m}.json','w',encoding='utf8'),ensure_ascii=False)
    print(subprocess.run([sys.executable,'D:/Mevzu/ortak/anlatim/anlatim_denetci.py',f'_{m}.json','--ayrinti'],capture_output=True,text=True,encoding='utf8',env={**__import__('os').environ,'PYTHONIOENCODING':'utf8'}).stdout[-1800:])
