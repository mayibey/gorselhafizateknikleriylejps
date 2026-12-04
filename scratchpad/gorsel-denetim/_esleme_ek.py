import json,re,glob,sys;sys.stdout.reconfigure(encoding='utf-8')
v2=json.load(open('mehaz-esleme-v2.json',encoding='utf-8'))
f=glob.glob('mehaz/25.4733*')[0].replace(chr(92),'/'); v2['4733']=f
json.dump(v2,open('mehaz-esleme-v2.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
t=open(f,encoding='utf-8',errors='replace').read(); print('4733',len(t),'madde',len(re.findall(r'MADDE\s+\d+',t,re.I)))
for k,p in v2.items():
  t=open(p,encoding='utf-8',errors='replace').read()
  ic=re.findall(r'\w*[\ufffdÃ]\w*',t); ic=[x for x in ic if len(x)>1]
  if ic: print(k,len(ic),ic[:4])
print('bitti')
