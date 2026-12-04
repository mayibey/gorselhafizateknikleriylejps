import json,sys;sys.stdout.reconfigure(encoding='utf-8')
P=json.load(open('partiler.json',encoding='utf-8'))
YENI=[5,8,10,15,16,17,19,21,38,41,42,43,47,51]
gor=[f'{kl}/{ad}' for n in YENI for kl,ads in P[n] for ad in ads]
D=[gor[i:i+10] for i in range(0,len(gor),10)]
json.dump(D,open('dilimler2.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('görsel',len(gor),'dilim',len(D))
