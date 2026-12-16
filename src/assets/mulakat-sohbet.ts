/**
 * MÜLAKAT "ZARF ÇEK" SORULARI (16 Ara 2026, başkan): komisyonun adayı tanımak ve nasıl düşündüğünü
 * görmek için sorabileceği sorular. Silah, menzil, teçhizat gibi teknik askerî bilgi sorusu YAZILMAZ.
 * Konu türleri açık kaynaktan (docs/MULAKAT_ARASTIRMA.md 7. bölüm), soru ve cevaplar bizim yazımımız;
 * çıkmış soru DEĞİLDİR, öyle yazılmaz.
 */
import type { Kart, Tur } from './mulakat';

export type Konu = 'kisi' | 'atasozu' | 'inkilap' | 'kitap' | 'guncel' | 'dusun' | 'kultur';

type Soru = [soru: string, cevap: string, takip?: string];

export const KONULAR: {
  k: Konu;
  ad: string;
  alt: string;
  ikon: 'account-heart-outline' | 'comment-quote-outline' | 'flag-outline' | 'bookshelf' | 'newspaper-variant-outline' | 'head-question-outline' | 'earth';
  tur: Tur;
  adimlar: string[];
  sorular: Soru[];
}[] = [
  {
    k: 'kisi', ad: 'Seni tanımak için', alt: 'Neden istiyorsun, nasıl birisin', ikon: 'account-heart-outline', tur: 'tanitim',
    adimlar: ['Soruya ilk cümlede cevap ver.', 'Kendi hayatından bir örnek söyle.', 'Kısa kes, gerisini onlar sorar.'],
    sorular: [
      ['Bu mesleği neden seçtin?', 'Düzenli bir hayatı ve insanlara yardım etmeyi sevdiğim için seçtim. Göreve başlayınca vatandaşın en zor anında yanında olmanın nasıl bir duygu olduğunu gördüm. Bugün yeniden seçecek olsam yine aynı mesleği seçerim.', 'Mesleğin en zor yanı sence nedir?'],
      ['Seni diğer adaylardan ayıran nedir?', 'Diğer adayları tanımadığım için onlarla kıyaslama yapamam. Kendim için şunu söyleyebilirim: Başladığım işi yarım bırakmam ve hata yaptığımda saklamam. Birlikte çalıştığım arkadaşlarım da zor işlerde bana güvenir.'],
      ['Beş yıl sonra kendini nerede görüyorsun?', 'Bu geçişi kazanmış, yeni görevini iyi öğrenmiş ve yanındaki personeli yetiştiren biri olarak görüyorum. Bu arada bir yabancı dilde kendimi ilerletmek istiyorum.', 'Bunun için şimdiden ne yapıyorsun?'],
      ['Kazanamazsan ne yaparsın?', 'Üzülürüm ama görevimi aynı özenle sürdürürüm. Önce nerede eksik kaldığımı anlamaya çalışırım. Sonra o eksiği kapatıp hakkım varsa yeniden denerim.'],
      ['Hayatında seni en çok etkileyen kişi kim?', 'Babam. Sabırlı bir insandı ve söz verdiği işi mutlaka yapardı. Ondan, insanın itibarını sözünü tutarak kazandığını öğrendim. (Buraya seni gerçekten etkileyen kişiyi koy.)'],
      ['Seni en çok ne sinirlendirir?', 'Haksızlık yapıldığını görmek beni rahatsız eder. Eskiden hemen tepki verirdim, şimdi önce olayı tam öğrenmeye çalışıyorum. Öfkeyle verilen karar çoğu zaman yeni bir haksızlık doğuruyor.', 'Seni şimdi haksız yere eleştirsem ne yaparsın?'],
      ['Boş zamanında ne yaparsın?', 'Haftada birkaç gün koşuyorum, çünkü hem bedenimi hem kafamı dinlendiriyor. Akşamları da kitap okumaya çalışıyorum. Ailemle vakit geçirmeyi ayrıca önemsiyorum.', 'En son hangi kitabı okudun?'],
      ['Bugüne kadar verdiğin en zor karar neydi?', 'Ailemden uzak bir yerde göreve başlamak benim için zor bir karardı. Önce ailemle konuştum, sonra iyi ve kötü yanlarını yazdım. Kararı verdikten sonra da arkasında durdum. (Kendi kararını anlat.)'],
      ['Arkadaşların seni üç kelimeyle anlatsa ne derler?', 'Sakin, güvenilir ve biraz da titiz derler. Titizliğim bazen işi uzatıyor, bunun farkındayım ve dengelemeye çalışıyorum.', 'Seni sevmeyen biri ne derdi?'],
      ['Ailen bu kararına ne diyor?', 'Ailemle en baştan açık konuştum. Tayinin, nöbetin ve uzak kalmanın bu mesleğin parçası olduğunu biliyorlar. Kaygıları var ama arkamda duruyorlar.'],
      ['Başarısız olduğun bir işi anlatır mısın?', 'Bir sınava plansız çalıştığım için kazanamadım. O zaman çalışmak ile planlı çalışmak arasındaki farkı anladım. Sonraki sınavda haftalık plan yaptım ve sonucum yükseldi. (Kendi yaşadığını anlat.)'],
      ['Heyecanlı mısın?', 'Evet, biraz heyecanlıyım, çünkü bu mülakat benim için önemli. Ama heyecanım düşünmeme engel olmuyor. Konuştukça azalıyor.'],
    ],
  },
  {
    k: 'atasozu', ad: 'Atasözü ve deyim', alt: 'Ne anlatıyor, açıkla', ikon: 'comment-quote-outline', tur: 'metin',
    adimlar: ['Sözün gerçek anlamını tek cümleyle söyle.', 'Günlük hayattan ya da görevden bir örnek ver.', 'Senin bundan çıkardığın dersi söyle.'],
    sorular: [
      ['"Bir elin nesi var, iki elin sesi var" ne anlatır?', 'Tek başına yapılan işin sınırlı kaldığını, birlikte çalışınca sonucun büyüdüğünü anlatır. Bir arama görevinde tek kişi günlerce dolaşır, iyi dağılmış bir ekip aynı yeri birkaç saatte tarar. Ekip içinde herkes işini bilirse güç de artar.', 'Her işi ekiple yapmak doğru mudur?'],
      ['"Ağaç yaşken eğilir" ne anlatır?', 'İnsanın alışkanlıklarını küçük yaşta kazandığını ve eğitimin erken başlaması gerektiğini anlatır. Göreve yeni başlayan bir personel için de geçerlidir. İlk günlerde doğru öğrenilen usul yıllarca sürer.', 'Yaşlanan insan değişemez mi?'],
      ['"Sakla samanı, gelir zamanı" ne anlatır?', 'Bugün işe yaramaz görünen bir şeyin ileride lazım olabileceğini anlatır. Tutumlu olmayı ve hazırlıklı bulunmayı öğütler. Depoda sayımı düzgün tutulan bir malzeme, acil bir günde çok işe yarar.'],
      ['"Acı patlıcanı kırağı çalmaz" ne anlatır?', 'Zorluk görmüş, dayanıklı insanın küçük sıkıntılardan etkilenmeyeceğini anlatır. Zor bir bölgede görev yapmış biri, sonraki görevlerindeki güçlüklere daha kolay dayanır.'],
      ['"Ne ekersen onu biçersin" ne anlatır?', 'İnsanın yaptığının karşılığını gördüğünü anlatır. Vatandaşa saygılı davranan görevli, zor bir günde ondan yardım görür. Emek verilen personel de bir gün birliğin yükünü taşır.'],
      ['"Horozu çok olan köyde sabah geç olur" ne anlatır?', 'Bir işte söz söyleyen çok olursa kararın gecikeceğini anlatır. Fikir almak iyidir ama sonunda bir kişinin karar vermesi gerekir. Görevde komutanın tek olmasının nedeni de budur.', 'O zaman astın fikrini sormak gereksiz mi?'],
      ['"Damlaya damlaya göl olur" ne anlatır?', 'Küçük birikimlerin zamanla büyük sonuç verdiğini anlatır. Para için söylenir ama çalışma için de doğrudur. Her gün yarım saat okuyan kişi, yıl sonunda birçok kitap bitirir.'],
      ['"Dost acı söyler" ne anlatır?', 'Gerçek dostun, hoşumuza gitmese de doğruyu söylediğini anlatır. Hatamı yüzüme söyleyen arkadaşım, beni öven arkadaşımdan daha çok işime yarar. Önemli olan bunu kırmadan söylemektir.'],
      ['"Üzüm üzüme baka baka kararır" ne anlatır?', 'İnsanın birlikte olduğu kişilerden etkilendiğini anlatır. Bir ekipte birkaç kişi işini ciddiye alırsa diğerleri de ona uyar. Kötü örnek de aynı hızla yayılır.'],
      ['"Bin bilsen de bir bilene danış" ne anlatır?', 'Ne kadar bilgili olursak olalım başkasına danışmamız gerektiğini anlatır. Yeni gittiğim bir bölgede önce orayı tanıyan arkadaşa sorarım. Danışmak bilgisizlik değil, tedbirdir.'],
      ['"Keskin sirke küpüne zarar" ne anlatır?', 'Çabuk öfkelenen kişinin en çok kendine zarar verdiğini anlatır. Görevde öfkeyle söylenen bir söz hem vatandaşın güvenini sarsar hem de görevliyi haksız duruma düşürür.', 'Öfkelendiğinde ne yaparsın?'],
      ['"Su testisi su yolunda kırılır" ne anlatır?', 'İnsanın uğraştığı işin tehlikesiyle karşılaşabileceğini anlatır. Bizim mesleğimizin de riski vardır ve bunu bilerek seçtik. Ama bu söz tedbirsizliğe bahane olmamalıdır.'],
      ['"Minareyi çalan kılıfını hazırlar" ne anlatır?', 'Kötü bir iş yapan kişinin onu gizleyecek bahaneyi de önceden düşündüğünü anlatır. Bu yüzden bir olayı incelerken ilk anlatılana hemen inanmamak, sözü delille karşılaştırmak gerekir.'],
      ['"Aslan yattığı yerden belli olur" ne anlatır?', 'İnsanın düzeninin, yaşadığı ve çalıştığı yerden anlaşıldığını anlatır. Temiz ve düzenli bir karakol, içindeki personelin işine verdiği önemi gösterir.'],
      ['"Parayı zapt etmek deliyi zapt etmekten zordur" ne anlatır?', 'Para kazanmaktan çok onu doğru kullanmanın zor olduğunu anlatır. Geliri ne kadar olursa olsun hesabını bilmeyen kişi sıkıntı çeker. Ben aylık gider planı yaparak bunu dengeliyorum.'],
      ['"Taşıma suyla değirmen dönmez" ne anlatır?', 'Başkasının yardımıyla bir işin uzun süre yürümeyeceğini anlatır. Kalıcı olmak için kendi gücünü kurmak gerekir. Yerli üretimin önemi de buradan gelir.'],
      ['"Yalancının mumu yatsıya kadar yanar" ne anlatır?', 'Yalanın kısa sürede ortaya çıktığını anlatır. Görevde yanlış bir bilgi vermek o anı kurtarabilir ama güveni bitirir. Hatayı açıkça söylemek her zaman daha az zarar verir.'],
      ['"Besle kargayı, oysun gözünü" ne anlatır?', 'İyilik gören birinin nankörlük edebileceğini anlatır. Bu söz insanlara hiç yardım etmemek gerektiği anlamına gelmez. Güvenirken dikkatli olmayı hatırlatır.'],
      ['Atasözü ile deyim arasındaki fark nedir?', 'Atasözü öğüt verir ve çoğunlukla tam bir cümledir. "Damlaya damlaya göl olur" buna örnektir. Deyim ise öğüt vermez, bir durumu anlatır. "Kulak misafiri olmak" bir deyimdir.', 'Bir deyim söyleyip cümle içinde kullanır mısın?'],
      ['"Ateşten gömlek" deyimi ne anlama gelir?', 'Çok zor ve acı veren bir durumu anlatır. Halide Edip Adıvar, Millî Mücadele yıllarını anlattığı romanına "Ateşten Gömlek" adını vermiştir. O günlerin ağırlığını iyi anlatan bir deyimdir.'],
      ['"Pireyi deve yapmak" ne anlama gelir?', 'Küçük bir olayı büyütmek demektir. İki arkadaş arasındaki basit bir yanlış anlamayı kavgaya çevirmek buna örnektir. Böyle durumda önce olayı gerçek boyutuyla görmek gerekir.'],
    ],
  },
  {
    k: 'inkilap', ad: 'Atatürk ilkeleri ve inkılaplar', alt: 'Ne demek, neden önemli', ikon: 'flag-outline', tur: 'metin',
    adimlar: ['Kavramı tek cümleyle, kendi sözünle tanımla.', 'Bir inkılap ya da örnek söyle.', 'Bugün neden önemli olduğunu ekle.'],
    sorular: [
      ['Cumhuriyetçilik ne demektir?', 'Egemenliğin millete ait olması ve yöneticilerin seçimle gelmesi demektir. Saltanatın kaldırılması ve 29 Ekim 1923’te Cumhuriyet’in ilan edilmesi bu ilkenin temel adımlarıdır. Bugün oy kullanmamız bu ilkenin sonucudur.', 'Cumhuriyet ile demokrasi aynı şey midir?'],
      ['Milliyetçilik ilkesinden ne anlıyorsun?', 'Atatürk milliyetçiliği, aynı vatanı ve ortak geleceği paylaşan insanları birleştirir. Soy ya da mezhep ayrımı yapmaz. "Ne mutlu Türk’üm diyene" sözü de bunu anlatır. Başka milletlere düşmanlık içermez.', 'Bunun ırkçılıktan farkı nedir?'],
      ['Halkçılık ne demektir?', 'Hiç kimseye, aileye ya da sınıfa ayrıcalık tanınmaması ve devletin herkese eşit hizmet götürmesi demektir. Aşar vergisinin kaldırılması ve kadınlara siyasi hakların verilmesi bu ilkeyle ilgilidir.'],
      ['Devletçilik ne demektir?', 'Özel girişimin gücünün yetmediği alanlarda devletin ekonomiye yatırım yapması demektir. 1930’larda kurulan Sümerbank ve Birinci Beş Yıllık Sanayi Planı bunun örnekleridir. Özel girişimi yasaklamaz, eksik kalan yeri tamamlar.', 'Bugün devlet hangi alanlarda yatırım yapmalı?'],
      ['Laiklik ne demektir?', 'Devlet düzeninin din kurallarına dayanmaması ve herkesin inancında özgür olması demektir. Dinsizlik anlamına gelmez. Devlet bütün inançlara eşit uzaklıkta durur. Halifeliğin kaldırılması bu yolda önemli bir adımdır.', 'Laiklik ilkesi Anayasa’ya ne zaman girdi? (1937)'],
      ['İnkılapçılık ne demektir?', 'Eskimiş ve işe yaramayan kurumların yerine çağın ihtiyacına uygun olanları koymak demektir. Yapılan yenilikleri korumayı ve yeniliğe açık kalmayı da içerir. Durmadan kendini yenileyen bir anlayıştır.'],
      ['İnkılap ne demektir? Islahattan farkı nedir?', 'İnkılap, eski düzeni kaldırıp yerine yenisini kuran köklü değişikliktir. Islahat ise var olan düzenin içinde yapılan düzeltmedir. Tanzimat dönemindeki yenilikler ıslahattır, saltanatın kaldırılması inkılaptır.'],
      ['Harf İnkılabı neden yapıldı?', 'Okuma yazmayı kolaylaştırmak ve eğitimi halka yaymak için yapıldı. Yeni Türk harfleri 1 Kasım 1928’de kabul edildi. Ardından açılan Millet Mektepleri’nde yetişkinlere de okuma yazma öğretildi.'],
      ['Tevhid-i Tedrisat Kanunu nedir?', 'Eğitim ve öğretimin birleştirilmesi kanunudur. 3 Mart 1924’te kabul edildi ve bütün okullar Millî Eğitim Bakanlığı’na bağlandı. Böylece birbirinden kopuk okullarda farklı dünya görüşleriyle yetişen kuşakların önüne geçildi.', 'Aynı gün başka hangi önemli adım atıldı? (Halifelik kaldırıldı)'],
      ['Türk Medeni Kanunu neyi değiştirdi?', '1926’da kabul edildi. Resmî nikâhı ve tek eşle evliliği zorunlu kıldı. Kadına boşanma, miras ve tanıklıkta erkekle eşit haklar verdi. Aile hayatını din kuralları yerine ortak bir kanuna bağladı.'],
      ['Soyadı Kanunu neden çıkarıldı?', 'Aynı adı taşıyan insanların karışmasını önlemek ve resmî işlemleri düzene sokmak için 1934’te çıkarıldı. Ayrıcalık bildiren eski unvanların kullanılması da aynı yıl yasaklandı. Bu yönüyle eşitlikle de ilgilidir.'],
      ['"Yurtta sulh, cihanda sulh" sözünden ne anlıyorsun?', 'İçeride huzuru, dışarıda barışı birlikte istemek demektir. Ülke içinde birlik olmadan dışarıda güçlü durmak zordur. Bu söz zayıflık anlatmaz. Türkiye hakkını korurken savaşı en son yol olarak görür.'],
      ['"Hayatta en hakiki mürşit ilimdir" sözünü açıkla.', 'İnsana en doğru yolu bilimin gösterdiğini söyler. Karar verirken söylentiye ya da alışkanlığa değil, bilgiye dayanmamızı ister. Görevde delile dayanarak çalışmamız da bu anlayışın sonucudur.'],
      ['"Egemenlik kayıtsız şartsız milletindir" ne demektir?', 'Ülkeyi yönetme gücünün hiçbir kişiye ya da aileye değil, millete ait olması demektir. 1921 Anayasası’nda yer aldı, bugünkü Anayasa’nın 6. maddesinde de vardır. Millet bu gücü seçimle ve yetkili organları eliyle kullanır.'],
      ['Misak-ı Millî nedir?', 'Millî Ant demektir. Son Osmanlı Mebusan Meclisi 28 Ocak 1920’de kabul etti. Türk yurdunun sınırlarını ve tam bağımsızlık isteğini açıkladı. Millî Mücadele’nin hedefini gösteren temel belgedir.'],
      ['Lozan Antlaşması neden önemlidir?', '24 Temmuz 1923’te imzalandı ve yeni Türk devletinin bağımsızlığı dünyaca tanındı. Kapitülasyonlar kaldırıldı. Sevr’in yerini aldığı için savaş meydanındaki başarının masada onaylanması sayılır.'],
      ['Atatürk’ün hangi özelliği seni en çok etkiliyor?', 'En zor günde bile umudunu kaybetmemesi ve hazırlıklı olması beni etkiliyor. Samsun’a çıktığında elinde büyük bir ordu yoktu ama ne yapacağını biliyordu. Okumaya verdiği önemi de örnek alıyorum.', 'Nutuk hangi olayla başlar? (19 Mayıs 1919, Samsun’a çıkış)'],
    ],
  },
  {
    k: 'kitap', ad: 'Kitap ve kültür', alt: 'Ne okudun, ne öğrendin', ikon: 'bookshelf', tur: 'gelisim',
    adimlar: ['Kitabın adını ve yazarını söyle.', 'Konusunu iki cümlede özetle.', 'Sende ne bıraktığını anlat.'],
    sorular: [
      ['En son hangi kitabı okudun? Ne anlatıyor?', 'Sabahattin Ali’nin Kuyucaklı Yusuf romanını okudum. Anne ve babası öldürülen Yusuf’un, kasabadaki güçlü insanların haksızlıklarıyla mücadelesini anlatıyor. Adalet gecikince insanın nasıl çaresiz kaldığını düşündürdü. (Gerçekten okuduğun kitabı anlat.)', 'Kitabın sonu nasıl bitiyor?'],
      ['Nutuk neyi anlatır?', 'Mustafa Kemal Atatürk’ün 15-20 Ekim 1927 tarihleri arasında Cumhuriyet Halk Partisi kurultayında okuduğu büyük konuşmadır. 1919’dan 1927’ye kadar olan olayları belgeleriyle anlatır. Samsun’a çıkışla başlar, Gençliğe Hitabe ile biter.'],
      ['Beğendiğin bir yazar kim? Neden?', 'Yaşar Kemal. Çukurova’nın insanını, yoksulluğunu ve direncini çok canlı anlatıyor. İnce Memed’i okurken haksızlığa uğrayan birinin neden isyan ettiğini daha iyi anladım. (Kendi sevdiğin yazarı söyle.)', 'Bu yazarın başka bir eserini söyler misin?'],
      ['İstiklal Marşı’nın yazarını ve hangi ortamda yazıldığını anlat.', 'Mehmet Akif Ersoy yazdı. Millî Mücadele’nin sürdüğü günlerde orduya ve millete moral vermek için açılan yarışmada seçildi. Meclis 12 Mart 1921’de millî marş olarak kabul etti. Akif, para ödülünü kendisi için almadı.', 'Marş neden "Korkma" diye başlar?'],
      ['Safahat kimin eseridir?', 'Mehmet Akif Ersoy’un şiir kitabıdır. Yedi bölümden oluşur ve dönemin toplumsal sorunlarını anlatır. Akif, İstiklal Marşı’nı bu kitaba almamıştır, çünkü marşı millete ait saymıştır.'],
      ['Seni etkileyen bir filmi anlatır mısın?', 'Ayla filmi beni etkiledi. Kore Savaşı’nda bir Türk astsubayının kimsesiz bir kız çocuğuna sahip çıkmasını anlatıyor. Yaşanmış bir olaya dayanıyor. Askerin merhametinin de gücü kadar önemli olduğunu gösterdi. (Kendi izlediğin filmi anlat.)'],
      ['Kitap okumak insana ne kazandırır?', 'İnsan kitapta kendi yaşamadığı olayları görür ve başkasını anlamayı öğrenir. Kelime sayısı arttığı için kendini de daha iyi anlatır. Bunun faydasını hem tutanak yazarken hem vatandaşla konuşurken görüyorum.', 'Yılda kaç kitap okuyorsun?'],
      ['Yunus Emre’nin "Yaratılanı hoş gör, Yaradan’dan ötürü" sözü sana ne anlatıyor?', 'İnsanı diline, inancına ya da durumuna bakmadan değerli görmeyi anlatır. Görevde karşıma çıkan kişi suç işlemiş de olabilir. Kanunu uygularım ama ona insan olduğu için saygıyla davranırım.'],
    ],
  },
  {
    k: 'guncel', ad: 'Güncel konular', alt: 'Ne düşünüyorsun', ikon: 'newspaper-variant-outline', tur: 'gundem',
    adimlar: ['Konuyu iki cümlede özetle.', 'Bir yararını ya da sorununu söyle.', 'Siyasi tartışmaya girmeden kendi yorumunu ekle.'],
    sorular: [
      ['Türkiye’nin en önemli sorunu sence nedir?', 'Tek bir sorun seçmem gerekirse eğitim derim, çünkü diğer sorunların çoğu ona bağlı. İyi eğitim alan insan daha verimli çalışır, kuralları bilir ve kolay kandırılmaz. Çözümün uzun zaman isteyeceğini de biliyorum.', 'Yetkin olsa ilk ne yapardın?'],
      ['Sosyal medyanın topluma etkisi nedir?', 'Haberin hızla yayılmasını ve insanların yardımlaşmasını sağlıyor. Deprem günlerinde bunu gördük. Öte yandan yalan haber de aynı hızla yayılıyor. Bir bilgiyi paylaşmadan önce resmî kaynaktan doğrulamak gerekir.', 'Yalan haberi nasıl anlarsın?'],
      ['Yapay zekâ insanların işini elinden alır mı?', 'Bazı işler değişecek, tekrara dayanan işler azalacak. Ama karar vermek, insanı anlamak ve sorumluluk almak insanda kalacak. Bence korkmak yerine onu doğru kullanmayı öğrenmeliyiz.'],
      ['Gençlerin uyuşturucudan korunması için ne yapılmalı?', 'Yalnız yakalamak yetmez, gençleri baştan korumak gerekir. Aile, okul ve kolluk birlikte çalışmalı. Spor ve meslek edinme imkânları da önemli. Bağımlı kişiyi suçlu gibi değil, tedavi edilmesi gereken biri olarak da görmeliyiz.'],
      ['Kadına yönelik şiddet nasıl önlenir?', 'Şikâyetin hızla işleme alınması ve koruma kararının titizlikle uygulanması gerekir. Ama asıl çözüm, çocukken evde ve okulda saygıyı öğretmektir. Biz de ihbara giden görevli olarak olayı "aile meselesi" diye küçümsememeliyiz.', 'KADES uygulaması ne işe yarar?'],
      ['İklim değişikliği güvenliği etkiler mi?', 'Evet, etkiler. Kuraklık, sel ve orman yangınları insanları yerinden ediyor ve su için anlaşmazlık çıkarıyor. Jandarma kırsalda bu afetlere ilk gidenlerden biri olduğu için konu doğrudan bizim işimizi de ilgilendiriyor.'],
      ['Düzensiz göç hakkında ne düşünüyorsun?', 'Savaş ve yoksulluk insanları yerinden ediyor, ülkemiz de geçiş yolunda. Sınır güvenliği sağlanmalı ve insan kaçakçıları yakalanmalı. Bunu yaparken göçmenin de insan olduğunu ve haklarının bulunduğunu unutmamak gerekir.'],
      ['Beyin göçü nedir, neden olur?', 'İyi yetişmiş insanların başka ülkelere gidip orada çalışmasıdır. Daha iyi imkân ve çalışma ortamı aradıkları için giderler. Ülke hem emeğini hem yetiştirme masrafını kaybeder. Gençlere araştırma ve iş imkânı vermek bunu azaltır.'],
      ['Trafik kazaları nasıl azaltılır?', 'Denetim, eğitim ve güvenli yol birlikte gerekir. Kazalarda en büyük pay sürücü hatasındadır. Ben emniyet kemeri ve hız kuralına önce kendim uyarım, çünkü vatandaş bizim ne yaptığımıza bakıyor.'],
      ['NATO Zirvesi’nin Ankara’da yapılması neden önemliydi?', 'Zirve 7-8 Temmuz 2026’da Ankara’da toplandı. Üye ülkeler, birine yapılan saldırının hepsine yapılmış sayılacağını söyleyen 5. maddeye bağlılıklarını yineledi. Ev sahipliği, Türkiye’nin ittifaktaki yerini ve güvenlik konusundaki ağırlığını gösterdi.', 'NATO’ya ne zaman üye olduk? (1952)'],
      ['Antalya’daki iklim konferansı (COP31) hakkında ne biliyorsun?', 'Birleşmiş Milletler’in iklim konferansı Kasım 2026’da Antalya’da yapıldı. İklim değişikliğine uyum ve finansman gibi konularda bazı kararlar alındı ama ortak siyasi metinde anlaşma sağlanamadı. Bence bu, ülkelerin ekonomik çıkarlarını uzlaştırmanın ne kadar zor olduğunu gösteriyor.', 'Sen günlük hayatında çevre için ne yapıyorsun?'],
      ['Gündemden bir haber seç ve yorumla.', 'Cevabını şöyle kur: "Bu hafta şu haberi okudum. Olay şu. Önemli, çünkü şunu etkiliyor. Ben de şöyle düşünüyorum." Mülakattan önceki günlerde biri Türkiye’den, biri dünyadan iki haber seçip sesli çalış.', 'Bu haberi nereden okudun?'],
    ],
  },
  {
    k: 'dusun', ad: 'Düşündüren sorular', alt: 'Doğru cevap tek değil, yolun önemli', ikon: 'head-question-outline', tur: 'liderlik',
    adimlar: ['Acele etme, soruyu gerekirse tekrar et.', 'Kararını söyle.', 'Neden öyle düşündüğünü iki cümleyle açıkla.'],
    sorular: [
      ['Batan bir gemide altı kişi var, filikada dört kişilik yer var. Nasıl karar verirsin?', 'Önce herkesi kurtaracak bir yol ararım. Can yeleği, tahta ya da sırayla tutunma olabilir. Yol yoksa çocuklara ve yardıma muhtaç olanlara öncelik veririm ve kendimi son sıraya koyarım. Böyle bir kararı makama ya da paraya göre vermem.', 'Kendini geride bırakman doğru mu, seni bekleyen bir ailen var?'],
      ['En yakın arkadaşının görevde hırsızlık yaptığını gördün. Ne yaparsın?', 'Arkadaşım olması durumu değiştirmez, amirime bildiririm. Göz yumarsam suça ortak olurum ve birliğin malını koruyamam. Üzülürüm ama arkadaşlık, suçu gizlemek değildir.', 'Sana yalvarsa ne dersin?'],
      ['Adalet ile merhamet çatışırsa hangisini seçersin?', 'Görevde önce adalet gelir, çünkü kural kişiye göre değişirse güven kalmaz. Ama adaleti uygularken insanı kırmadan davranabilirim. Merhamet, kuralı bozmakla değil, davranış biçimiyle gösterilir.'],
      ['Adalet ile eşitlik aynı şey midir?', 'Aynı şey değildir. Eşitlik herkese aynısını vermektir. Adalet ise herkese hakkını ve ihtiyacını vermektir. Sağlam bir kişiyle yaralı bir kişiye aynı yükü taşıtmak eşit olabilir ama adil olmaz.'],
      ['Çok para mı, itibar mı?', 'İtibarı seçerim. Para kaybedilirse yeniden kazanılır, güven kaybedilirse kolay geri gelmez. Geçinmek için para elbette gerekir ama beni bu meslekte tutan şey, işimi onurumla yapmaktır.'],
      ['Disiplin sence nedir?', 'Kimse görmese de yapılması gerekeni yapmaktır. Yalnız cezadan korkarak uyulan kural, denetim kalkınca biter. Gerçek disiplin, insanın işin nedenini anlayıp kendiliğinden uymasıdır.', 'Disiplin ile korku arasında ne fark var?'],
      ['Cesaret korkusuzluk mudur?', 'Hayır. Korku insanı tehlikeye karşı uyarır. Cesaret, korktuğun hâlde düşünerek doğru olanı yapmaktır. Tehlikeyi görmeden atılmak cesaret değil, tedbirsizliktir.'],
      ['Sana rüşvet teklif edilirse ne yaparsın?', 'Kesin bir dille reddederim ve bunun suç olduğunu söylerim. Amirime bildirir, gerekli işlemi yaparım. Miktarın küçük ya da büyük olması sonucu değiştirmez.', 'Çok zor durumda olsan ve kimse bilmeyecek olsa?'],
      ['Önündeki kalemi bana satar mısın?', 'Önce size sorardım: Ne sıklıkla yazıyorsunuz, en çok neye kızıyorsunuz? Cevabınıza göre anlatırdım. Örneğin imza atarken mürekkebin bitmesi sizi rahatsız ediyorsa size uzun süre yazan bir kalem öneririm. İhtiyacı bilmeden ikna etmek zordur.'],
      ['Bir günlüğüne görünmez olsan ne yapardın?', 'Merak ettiğim yerleri gezerdim. Ama başkasının evine ya da özeline girmezdim. Bence bu sorunun asıl konusu, insanın kimse görmezken nasıl davrandığı. Ben görünürken yapmayacağım şeyi görünmezken de yapmam.'],
      ['Hayatını değiştirecek tek bir şeyi geri alabilsen neyi alırdın?', 'Gençken kaybettiğim zamanı geri almak isterdim. Daha çok okur, bir dil öğrenirdim. Yine de hatalarımın beni bugüne getirdiğini düşünüyorum. Bugün o eksiği kapatmaya çalışıyorum.'],
      ['Bu odada bize sormak istediğin bir şey var mı?', 'Teşekkür ederim, beni dinlediğiniz için memnun oldum. Yeni görevimde ilk aylarda en çok hangi konuda kendimi geliştirmemi önerirsiniz? Bunu bilmek hazırlığıma yardımcı olur.'],
    ],
  },
  {
    k: 'kultur', ad: 'Genel kültür', alt: 'Tarih, coğrafya, vatandaşlık', ikon: 'earth', tur: 'gundem',
    adimlar: ['Bildiğin cevabı doğrudan söyle.', 'Bir cümle ekleyip konuyu açıkla.', 'Bilmiyorsan tahmin etme, bilmediğini söyle.'],
    sorular: [
      ['Türkiye’nin kara komşuları hangileridir?', 'Sekiz kara komşumuz var: Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye. En uzun kara sınırımız Suriye iledir.'],
      ['Türkiye’nin jeopolitik konumu neden önemlidir?', 'Asya ile Avrupa’yı birbirine bağlıyor, üç yanı denizle çevrili ve Karadeniz’e geçiş sağlayan boğazlar burada. Enerji ve ticaret yolları da ülkemizden geçiyor. Bu konum hem fırsat hem de güvenlik sorumluluğu getiriyor.'],
      ['Türkiye’nin en yüksek dağı hangisidir?', 'Ağrı Dağı’dır ve yüksekliği 5.137 metredir. Iğdır ve Ağrı illeri arasında yer alır.'],
      ['Göbeklitepe neden önemlidir?', 'Şanlıurfa’dadır ve yaklaşık 12 bin yıllık geçmişiyle bilinen en eski anıtsal yapılardan biridir. İnsanların yerleşik tarımdan önce de böyle büyük yapılar kurabildiğini gösterdi. 2018’de UNESCO Dünya Mirası Listesi’ne alındı.'],
      ['Ankara neden başkent seçildi?', 'Ülkenin ortasında, düşman donanmasından uzak ve demiryoluyla ulaşılan bir yerdeydi. Millî Mücadele oradan yönetildi ve Meclis 23 Nisan 1920’de orada açıldı. 13 Ekim 1923’te başkent oldu.'],
      ['Çanakkale Savaşı’nın önemi nedir?', 'İtilaf devletlerinin boğazı geçip İstanbul’u almasını önledi. 18 Mart 1915’te deniz saldırısı durduruldu, ardından kara savaşları kazanıldı. Mustafa Kemal’in komutanlığı burada bütün ülkede tanındı.'],
      ['30 Ağustos’ta neyi kutluyoruz?', '30 Ağustos 1922’de Dumlupınar’da kazanılan Başkomutanlık Meydan Muharebesi’ni kutluyoruz. Büyük Taarruz’un sonucunu belirledi ve Anadolu’nun kurtuluşunun yolunu açtı. Zafer Bayramı olarak anıyoruz.'],
      ['15 Temmuz 2016’da ne oldu?', 'Fetullahçı Terör Örgütü’nün darbe girişimi yaşandı. Vatandaşlar, güvenlik güçleri ve Türk Silahlı Kuvvetleri’nin darbeye karşı duran mensupları bu girişimi engelledi. 15 Temmuz, Demokrasi ve Millî Birlik Günü olarak anılıyor.'],
      ['Kuvvetler ayrılığı ne demektir?', 'Devletin yasama, yürütme ve yargı yetkilerinin farklı organlarda olması demektir. Yasama yetkisi Meclis’in, yürütme Cumhurbaşkanı’nın, yargı bağımsız ve tarafsız mahkemelerindir. Gücün tek elde toplanmasını önler.'],
      ['Anayasa’nın ilk üç maddesi neyi söyler?', 'Birinci madde devletin Cumhuriyet olduğunu söyler. İkinci madde Cumhuriyet’in niteliklerini sayar. Üçüncü madde ülkenin ve milletin bölünmez bütünlüğünü, dilini, bayrağını, marşını ve başkentini belirtir. Dördüncü madde bunların değiştirilemeyeceğini yazar.'],
      ['Demokrasi ne demektir?', 'Halkın kendini yönetmesi, bunu da serbest seçimlerle yapması demektir. Yalnız oy kullanmak yetmez. Farklı düşüncelere saygı, basın özgürlüğü ve hukukun üstünlüğü de demokrasinin parçasıdır.'],
      ['Jandarma hangi bakanlığa bağlıdır?', 'İçişleri Bakanlığı’na bağlıdır. 2016’daki düzenlemeyle Jandarma Genel Komutanlığı ve Sahil Güvenlik Komutanlığı doğrudan bu bakanlığa bağlandı. Jandarma genel olarak polis görev alanı dışında kalan yerlerde görev yapar.'],
      ['NATO nedir, Türkiye ne zaman üye oldu?', 'Kuzey Atlantik Antlaşması Örgütü’dür ve üyelerinin ortak savunması için 1949’da kuruldu. Türkiye 1952’de üye oldu. Beşinci maddeye göre bir üyeye yapılan silahlı saldırı hepsine yapılmış sayılır.'],
      ['Kıbrıs Barış Harekâtı neden yapıldı?', 'Adada 1974’te yapılan darbe Kıbrıs Türklerinin can güvenliğini tehlikeye attı ve adayı Yunanistan’a bağlama amacı taşıyordu. Türkiye garantör devlet olarak 20 Temmuz 1974’te harekâtı başlattı. Harekâtın parolası "Ayşe tatile çıksın" cümlesiyle bilinir.'],
    ],
  },
];

/** Konunun soruları, prova ve zarf akışında kullanılan kart biçiminde. */
export const ZARFLAR: (Kart & { konu: Konu })[] = KONULAR.flatMap((b) =>
  b.sorular.map(([soru, ornek, takip], i) => ({ id: `z-${b.k}-${i + 1}`, konu: b.k, tur: b.tur, soru, ornek, adimlar: b.adimlar, takip: takip ? [takip] : [] })),
);
