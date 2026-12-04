import json
P=json.load(open('partiler.json',encoding='utf-8'))
D=json.load(open('dilimler2.json',encoding='utf-8'))
dogru={'mera_ayirt_m6','mera_m6_1','mera_m27_1'}
L=[f'{k}/{a}' for k,ads in P[45] for a in ads if k=='mera' and a not in dogru]
print(len(L))
yeni=[L[i:i+10] for i in range(0,len(L),10)]
D+=yeni
json.dump(D,open('dilimler2.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('toplam dilim',len(D),'yeni', [len(x) for x in yeni])
