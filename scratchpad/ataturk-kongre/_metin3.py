import json
from PIL import Image,ImageDraw,ImageFilter
# DAĞINIK'taki fazla nokta (aynı yer)
a=Image.open('sivas-3.png').convert('RGB'); k=a.crop((190,437,198,446)); M=Image.new('L',(8,9),0); ImageDraw.Draw(M).ellipse((0,0,7,8),fill=255)
a.paste(k,(182,437),M.filter(ImageFilter.GaussianBlur(.6))); a.save('sivas-4.png')
K=json.load(open('kartlar.json',encoding='utf8')); k={x['no']:x for x in K}
k[3]['metin']="Komutanım, bu kartın konusu Erzurum Kongresi. Bu kongreyi doğu illeri, Ermeni tehlikesine karşı bölgelerini korumak için topladı. Ancak aldığı kararlar bütün vatanı ilgilendiriyordu. Çifte Minareli Medrese'nin önündeki sur, millî sınırların parçalanamayacağını anlatır. Kırık şemsiye ise manda ve himayeyi simgeler. Manda, bir ülkenin yönetimini başka bir devlete bırakmasıdır. Himaye, bir ülkenin güçlü bir devletin koruması altına girmesidir. İkisi de bağımsızlığı bitirdiği için Erzurum bu kapıyı kapattı ve ikisini ilk kez reddetti. Dokuz sandalye, dokuz kişilik Temsil Heyeti'ni simgeler. İstanbul Hükûmeti vatanı koruyamazsa geçici bir hükûmet kurulacağı da ilk kez burada söylendi. Yani Erzurum, toplanışı bakımından bölgesel, kararları bakımından millîdir."
k[3]['civi']="Manda ve himayeye ilk hayır Erzurum'dan çıktı. Kırık şemsiye bu yüzden kapının dışında kaldı."
k[4]['metin']="Komutanım, bu kartın konusu Sivas Kongresi. Bu kongre, hem toplanışı hem de kararları bakımından millîdir. O güne kadar her bölgenin kendi cemiyeti vardı ve bunlar birbirinden habersiz çalışıyordu. Ayrı akan dereler bu dağınık cemiyetleri simgeler. Sivas'ta hepsi, tek bir nehir gibi Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adıyla birleştirildi. Temsil Heyeti de artık bütün vatanı temsil etmeye başladı. Peki Erzurum'da reddedilen manda neden burada yeniden konuşuldu? Çünkü bazı delegeler, ülkenin zayıf olduğunu söyleyerek Amerikan mandasını önerdi. Kongre bu öneriyi tartıştı ve manda ile himayeyi bu kez bütün yurt adına, kesin olarak reddetti. Sürüsünü kurda vermeyen Sivas Kangalı, vatanı başka devlete bırakmayan bu kararı simgeler."
k[4]['civi']="Erzurum ilk kez reddetti, Sivas kesin olarak reddetti. Kangal kapıdaysa manda içeri giremez."
def d(n,a,b):
  assert k[n]['metin'].count(a)==1,(n,a); k[n]['metin']=k[n]['metin'].replace(a,b)
d(1,"Samsun'a çıktıktan sonra Havza'ya geçti","Samsun'a çıktıktan sonra kaplıcalarıyla bilinen Havza'ya geçti")
d(2,"Manda, Erzurum Kongresi'nde reddedilmiştir.","Manda, ilk kez Erzurum Kongresi'nde reddedilecektir.")
d(5,"Bahriye Nazırı Salih Paşa'yı Amasya'ya gönderdi.","Bahriye Nazırı Salih Paşa'yı elmasıyla ünlü Amasya'ya gönderdi.")
d(6,"Son Osmanlı Mebusan Meclisi bu kararları 28 Ocak 1920'de kabul etti","Son Osmanlı Mebusan Meclisi bu kararları 28 Ocak 1920'de İstanbul'da kabul etti")
G={1:'havza-2',2:'amasya-genelge-2',3:'erzurum-3',4:'sivas-4',5:'amasya-gorusme-2',6:'misak-3'}
for x in K: x['gorsel']=G[x['no']]+'.png'
json.dump(K,open('kartlar.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
json.dump({f"{x['no']} {x['baslik']}":x['metin']+' '+x['civi'] for x in K},open('_denetim.json','w',encoding='utf8'),ensure_ascii=False)
w=Image.new('RGB',(1940,1920),(248,242,228))
for i,x in enumerate(K): w.paste(Image.open(x['gorsel']).convert('RGB').resize((620,930),Image.LANCZOS),(20+(i%3)*640,20+(i//3)*950))
w.save('alti-kart.jpg',quality=90)
a.crop((60,420,310,540)).resize((1000,480)).save('_z.png')
