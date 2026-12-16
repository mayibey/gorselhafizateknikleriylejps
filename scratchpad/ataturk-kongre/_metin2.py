import json
K=json.load(open('kartlar.json',encoding='utf8'))
D={1:[("Genelge bu yüzden bütün yurtta mitingler yapılmasını istedi.","Genelge bu yüzden bütün yurtta mitingler yapılmasını istedi. Görseldeki telgraf, bu çağrının Havza'dan bütün yurda ulaştırıldığını anlatır."),
("Komutanlardan da orduyu dağıtmamaları istendi.","Silahlıkta duran tüfekler ise komutanlardan orduyu dağıtmamalarının istendiğini simgeler.")],
2:[("Neden sorusunun cevabı, vatanın bütünlüğünün ve milletin bağımsızlığının tehlikede olmasıydı. İstanbul Hükûmeti de görevini yerine getiremiyordu.","Su alan tekne, vatanın bütünlüğünün ve milletin bağımsızlığının tehlikede olduğunu simgeler. Dümenin boş olması, İstanbul Hükûmeti'nin görevini yerine getiremediğini gösterir."),
("Peki vatanı kim kurtaracaktı? Genelge bu soruya, milletin bağımsızlığını yine milletin azim ve kararının kurtaracağını yazarak cevap verdi.","Peki vatanı kim kurtaracaktı? Tekneyi halkın çekmesi, milletin bağımsızlığını yine milletin azim ve kararının kurtaracağını anlatır.")],
4:[("Sivas'ta hepsi, Anadolu","Ayrı akan dereler bu dağınık cemiyetleri simgeler. Sivas'ta hepsi, tek bir nehir gibi Anadolu"),
("Sonunda manda ve himaye burada da reddedildi. Yani","Kırık şemsiye, manda ve himayenin burada da reddedildiğini gösterir. Yani")],
5:[("İstanbul'un masaya oturması, Temsil","Görseldeki mühürlü belge, bu görüşmenin en önemli sonucunu simgeler. İstanbul'un masaya oturması, Temsil")],
6:[("Altı maddesi iki fikre dayanır. Birincisi toprak bütünlüğü, ikincisi tam bağımsızlıktır.","Görseldeki iki sütun, altı maddenin dayandığı iki fikri simgeler. Bunlar toprak bütünlüğü ve tam bağımsızlıktır."),
("Kars, Ardahan","Oy sandığı halk oylamasını anlatır. Kars, Ardahan"),
("Gelişmemizi engelleyen siyasi, adli ve mali sınırlamalar da reddedildi.","Kopan zincirler, gelişmemizi engelleyen siyasi, adli ve mali sınırlamaların reddedildiğini gösterir."),
("Altı maddenin hiçbirinde, egemenliğin millete ait olduğu yazmaz.","Ortadaki kaidenin boş olması, altı maddenin hiçbirinde egemenliğin millete ait olduğunun yazmadığını hatırlatır.")]}
G={1:'havza-1',2:'amasya-genelge-1',3:'erzurum-2',4:'sivas-2',5:'amasya-gorusme-1',6:'misak-2'}
for k in K:
  for a,b in D.get(k['no'],[]):
    assert k['metin'].count(a)==1,(k['no'],a); k['metin']=k['metin'].replace(a,b)
  k['gorsel']=G[k['no']]+'.png'; print(k['no'],len(k['metin'].split()),'kelime',k['metin'].count('.')+k['metin'].count('?'))
json.dump(K,open('kartlar.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
json.dump({f"{k['no']} {k['baslik']}":k['metin'] for k in K},open('_denetim.json','w',encoding='utf8'),ensure_ascii=False)
from PIL import Image
w=Image.new('RGB',(3*620+80,2*930+60),(248,242,228))
for i,k in enumerate(K): w.paste(Image.open(k['gorsel']).convert('RGB').resize((620,930),Image.LANCZOS),(20+(i%3)*640,20+(i//3)*950))
w.save('alti-kart.jpg',quality=90)
