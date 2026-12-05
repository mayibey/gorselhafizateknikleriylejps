import json, html
S='C:/Users/ADMINI~1/AppData/Local/Temp/claude/e3aa17838e3b08ce/4efed380-f960-4c51-b59b-694c59c569cf/scratchpad/'
f=json.load(open(S+'foto.json'))
app=json.load(open(S+'app_tck.json',encoding='utf-8'))
yeni=json.load(open('../ses/yeni-metinler.json',encoding='utf-8'))
def anahtar(k): return 'tck_'+k if k.startswith(('ayirt','ozet')) else f'tck_{k}_1'
dur=[('ayirt_m21_22','m.21-22 ayırt','"BİLİNÇLİ" yazısı "BİLİİNÇLİ" diye yanlış yazılmış; yeni kartta da aynı. Alttaki şerit iki kez tekrar ediyor.'),
('ayirt_m35_36','m.35-36 ayırt','Alt şeritte "pişman olup vazgeçmen" yazıyor. Kanunda pişmanlık şartı yok, kendi isteğiyle vazgeçmek yeter.'),
('m251','m.251','Hangi suçlara göz yumulduğu (zimmet, irtikâp) yazmıyor; yasak terazi duruyor.'),
('m38','m.38','İndirimin şartı (azmettiren belli değilken onu ortaya çıkarmak) ve indirimin ölçüsü yok.'),
('m260','m.260','Klasör sırtlarında "ZAKRARDA" diye bozuk yazı var.'),
('m21','m.21','Alttaki kast / olası kast şeridi iki kez tekrar ediyor (sizin notunuz).')]
duz=[('m22','m.22','"Öngördü ama istemedi" doğru anlatılıyor.'),('m320','m.320','Uydurma tanım gitti.'),('ozet_m37_44','Özet m.37-44','Ters etiketli terazi gitti.'),
('m247','m.247','Zimmet tanımı doğru (görselde hâlâ "KASADAN CEBE" yazısı var).'),('m255','m.255','Baştan çizildi, doğru.'),('m266','m.266','Eksik koşul eklendi.'),
('m322','m.322','Sözleşme ve indirim doğru; küçük yazım düzeltmesi gerek.'),('m323','m.323','Ağır hâl eklendi, sorunlu sembol yok.'),('m36','m.36','Ana mesaj doğru.'),
('m37','m.37','Artırımın ne zaman olduğu doğru.'),('ozet_m247_266','Özet m.247-266','Zimmet doğru.'),('ayirt_m317_325','Ayırt m.317-325','"Savaşta daha ağır" yanlışı gitti.'),('m264','m.264','Büyük ölçüde doğru.')]
eksik=[]
def kart(k,ad,yaz,sinif,et):
  a=app.get(anahtar(k)); y=yeni.get(anahtar(k))
  if a is None: eksik.append(('app',k))
  if y is None: eksik.append(('yeni',k))
  e=lambda t: html.escape(t or 'Bu kartın metni yok.')
  return (f'<button class="kart" type="button"><h3><span class="etiket {sinif}">{et}</span>{ad}</h3><p class="kucuk">{yaz}</p>'
          f'<div class="ust"><span>UYGULAMADAKİ</span><span>YENİ</span></div><img src="{f[k]}" alt="{ad} eski ve yeni kart" loading="lazy">'
          f'<span class="dokun">Metni okumak için dokunun</span>'
          f'<template><h3>{ad}</h3><div class="resim"></div><h4>Uygulamada şu an çalan metin</h4><p>{e(a)}</p><h4>Önizlemedeki yeni metin</h4><p>{e(y) if y else 'Bu kartın metni önizlemede değişmedi; uygulamadakiyle aynı.'}</p></template></button>')
s=open('sablon.html',encoding='utf-8').read()
s=s.replace('%DURUYOR%',''.join(kart(*x,'duruyor','DURUYOR') for x in dur)).replace('%DUZELDI%',''.join(kart(*x,'duzeldi','DÜZELDİ') for x in duz))
open('tck-durum.html','w',encoding='utf-8').write(s); print(len(s)//1024, eksik)
