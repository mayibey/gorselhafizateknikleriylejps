# Her kart icin: guncel gorseldeki yazilar (OCR) + ilgili kanun maddesi metni. Yalniz rapor dosyasi uretir.
import os, re, subprocess, sys
KAYNAK=r'D:/Mevzu/JSPS/icerik-fabrikasi/JSPS Fabrika/kaynaklar/astsubay/KANUN_MASTER_DOSYALARI/BRANS/01_5237_TCK/_KAYNAK_METIN.txt'
t=open(KAYNAK,encoding='utf-8',errors='replace').read()
def madde(n):
    m=re.search(r'Madde\s+%d\s*-'%n, t)
    if not m: return '(bulunamadi)'
    son=re.search(r'\n\s*Madde\s+\d+\s*-', t[m.end():])
    parca=t[m.start(): m.end()+(son.start() if son else 3000)]
    return re.sub(r'\s+',' ',parca).strip()
env=dict(os.environ,PYTHONIOENCODING='utf-8')
for f in sorted(os.listdir('../../assets/kartlar/tck')):
    k=f[:-5]
    src=f'cikti/{k}.png' if os.path.exists(f'cikti/{k}.png') else f'../../assets/kartlar/tck/{f}'
    out=subprocess.run([sys.executable,'ocr.py',src],capture_output=True,text=True,encoding='utf-8',env=env).stdout
    satir=[]
    import ast
    for l in out.splitlines():
        try: v=ast.literal_eval(l); satir.append(v[0])
        except Exception: pass
    govde=k[:-2] if k.endswith('_1') else k
    nos=[int(x) for x in re.findall(r'\d+',govde)]
    if 'ozet' in k: a,b=nos; nos=list(range(a,b+1))
    with open(f'anlam/{k}.txt','w',encoding='utf-8') as w:
        w.write(f'### {k}  ({"ROTUSLU" if src.startswith("cikti") else "orijinal"})\nYAZILAR: '+' | '.join(satir)+'\n')
        for n in nos: w.write(f'KANUN m.{n}: {madde(n)[:1500]}\n')
print('ok')
