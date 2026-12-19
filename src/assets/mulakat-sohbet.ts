/**
 * MÜLAKAT "ZARF ÇEK" SORULARI (16 Ara 2026, başkan): komisyonun adayı tanımak ve nasıl düşündüğünü
 * görmek için sorabileceği sorular. Silah, menzil, teçhizat gibi teknik askerî bilgi sorusu YAZILMAZ.
 * Konu türleri açık kaynaktan (docs/MULAKAT_ARASTIRMA.md 7. bölüm), soru ve cevaplar bizim yazımımız;
 * çıkmış soru DEĞİLDİR, öyle yazılmaz. İSTİSNA (19 Ara, başkan): GECEN_YIL'daki sorular adayların geçen yılın
 * mülakatında sorulduğunu bildirdiği sorulardır; cevapları yine bizim yazımımız.
 */
import type { Nokta } from '../lib/mulakat-puan';
import { kartlar, type Gecis, type Kart, type Tur } from './mulakat';

export type Konu = 'kisi' | 'brans' | 'liderlik' | 'ozet' | 'atasozu' | 'inkilap' | 'kitap' | 'guncel' | 'dusun' | 'kultur';

type Soru = [soru: string, cevap: string, takip?: string];

export const KONULAR: {
  k: Konu;
  ad: string;
  /** Ana sayfadaki kutuda görünen açıklayıcı ad (17 Ara, başkan: "başlıklar daha açıklayıcı olsun"). */
  uzun: string;
  alt: string;
  ikon: 'account-heart-outline' | 'comment-quote-outline' | 'flag-outline' | 'bookshelf' | 'newspaper-variant-outline' | 'head-question-outline' | 'earth' | 'badge-account-outline' | 'compass-outline' | 'book-open-page-variant-outline';
  tur: Tur;
  adimlar: string[];
  sorular: Soru[];
}[] = [
  {
    k: 'kisi', ad: 'Kendinle ilgili sorular', uzun: 'Kendinle ilgili sorular', alt: 'Bu mesleği neden seçtin, nasıl birisin', ikon: 'account-heart-outline', tur: 'tanitim',
    adimlar: ['Soruya ilk cümlede cevap ver.', 'Kendi hayatından bir örnek söyle.', 'Kısa kes, gerisini onlar sorar.'],
    sorular: [
      ['Asker olmayı, bu mesleği neden seçtin?', 'Düzenli bir hayatı ve insanlara yardım etmeyi sevdiğim için seçtim. Göreve başlayınca vatandaşın en zor anında yanında olmanın nasıl bir duygu olduğunu gördüm. Bugün yeniden seçecek olsam yine aynı mesleği seçerim.', 'Mesleğin en zor yanı sence nedir?'],
      ['Bu mülakata giren diğer adaylardan seni ayıran nedir?', 'Diğer adayları tanımadığım için onlarla kıyaslama yapamam. Kendim için şunu söyleyebilirim: Başladığım işi yarım bırakmam ve hata yaptığımda saklamam. Birlikte çalıştığım arkadaşlarım da zor işlerde bana güvenir.'],
      ['{Hedef} olursan beş yıl sonra kendini nerede görüyorsun?', 'Bu geçişi kazanmış, yeni görevini iyi öğrenmiş ve yanındaki personeli yetiştiren biri olarak görüyorum. Bu arada bir yabancı dilde kendimi ilerletmek istiyorum.', 'Bunun için şimdiden ne yapıyorsun?'],
      ['Bu mülakatı kazanamazsan ne yaparsın?', 'Üzülürüm ama görevimi aynı özenle sürdürürüm. Önce nerede eksik kaldığımı anlamaya çalışırım. Sonra o eksiği kapatıp hakkım varsa yeniden denerim.'],
      ['Hayatında seni en çok etkileyen kişi kim?', 'Babam. Sabırlı bir insandı ve söz verdiği işi mutlaka yapardı. Ondan, insanın itibarını sözünü tutarak kazandığını öğrendim. (Buraya seni gerçekten etkileyen kişiyi koy.)'],
      ['Görevde ve günlük hayatta seni en çok ne sinirlendirir?', 'Haksızlık yapıldığını görmek beni rahatsız eder. Eskiden hemen tepki verirdim, şimdi önce olayı tam öğrenmeye çalışıyorum. Öfkeyle verilen karar çoğu zaman yeni bir haksızlık doğuruyor.', 'Seni şimdi haksız yere eleştirsem ne yaparsın?'],
      ['Görev dışındaki boş zamanında ne yaparsın?', 'Haftada birkaç gün koşuyorum, çünkü hem bedenimi hem kafamı dinlendiriyor. Akşamları da kitap okumaya çalışıyorum. Ailemle vakit geçirmeyi ayrıca önemsiyorum.', 'En son hangi kitabı okudun?'],
      ['Hayatında verdiğin en zor karar neydi? Nasıl verdin?', 'Ailemden uzak bir yerde göreve başlamak benim için zor bir karardı. Önce ailemle konuştum, sonra iyi ve kötü yanlarını yazdım. Kararı verdikten sonra da arkasında durdum. (Kendi kararını anlat.)'],
      ['Birlikte görev yaptığın arkadaşların seni üç kelimeyle anlatsa ne derler?', 'Sakin, güvenilir ve biraz da titiz derler. Titizliğim bazen işi uzatıyor, bunun farkındayım ve dengelemeye çalışıyorum.', 'Seni sevmeyen biri ne derdi?'],
      ['{Hedef} olmak istemen hakkında ailen, evliysen eşin ne düşünüyor?', '{Hedef} olmak istediğimi ailemle en baştan açıkça konuştum. Tayinin, nöbetin ve uzak kalmanın bu mesleğin parçası olduğunu biliyorlar. Kaygıları var, çünkü bazen uzun süre görüşemiyoruz. Yine de bu kararı birlikte verdik ve arkamda duruyorlar.', 'Eşin ya da ailen tayin yerine gelmek istemezse ne yaparsın?'],
      ['Başaramadığın bir işi ve bundan ne öğrendiğini anlatır mısın?', 'Bir sınava plansız çalıştığım için kazanamadım. O zaman çalışmak ile planlı çalışmak arasındaki farkı anladım. Sonraki sınavda haftalık plan yaptım ve sonucum yükseldi. (Kendi yaşadığını anlat.)'],
      ['Şu anda komisyonun karşısında heyecanlı mısın?', 'Evet, biraz heyecanlıyım, çünkü bu mülakat benim için önemli. Ama heyecanım düşünmeme engel olmuyor. Konuştukça azalıyor.'],
    ],
  },
  // Bu üç konunun soruları mulakat.ts'ten gelir (branşa ve geçişe göre değişir).
  {
    k: 'brans', ad: 'Branşınla ilgili sorular', uzun: 'Branşınla ilgili sorular', alt: 'Ne iş yapıyorsun, yeni görevinde ne değişecek', ikon: 'badge-account-outline', tur: 'gelisim',
    adimlar: ['İşini, bilmeyen birine anlatır gibi söyle.', 'Kendi yaptığın bir işi örnek ver.', 'Görevine katkısını söyle.'], sorular: [],
  },
  {
    k: 'liderlik', ad: 'Olay ve liderlik soruları', uzun: 'Olay ve liderlik soruları', alt: 'Bir olay anlatılır, senin ne yapacağın sorulur', ikon: 'compass-outline', tur: 'liderlik',
    adimlar: ['Önce can güvenliğini sağla.', 'Durumu anla ve üstüne bildir.', 'Görev dağıt, kimin ne yapacağını söyle.', 'Sonucu takip et.'],
    sorular: [
      ['Gerçek lider kimdir? Lokomotif lider ne demek?', 'Gerçek lider, rütbesiyle değil davranışıyla örnek olan kişidir. Kurala önce kendisi uyar, disiplinlidir ve astları onu örnek alır. Lokomotif lider ise trenin lokomotifi gibi önde gider ve ekibini arkasından çeker. Zor işte ilk o başlar, ekibine “yapın” demek yerine “yapalım” der.', 'Sen nasıl bir lider olmak istiyorsun?'],
      ['Lider ile yönetici arasındaki fark nedir?', 'Yönetici, kendisine verilen yetkiyle işi planlayan, kaynakları dağıtan ve kurallara uyulmasını sağlayan kişidir. Lider ise insanları etkileyip bir hedefin peşinden gönüllü olarak gelmelerini sağlar. Yönetici yetkisini makamından alır, lider gücünü güvenden ve örnek davranıştan alır. İyi bir komutan ikisini birlikte yapar.', 'Sen hangisi olmak istersin?'],
      ['Liderin görevi nedir? Ekibini nasıl motive eder?', 'Liderin görevi ekibine yön göstermek, işi doğru dağıtmak ve sonucun sorumluluğunu almaktır. Ekibini motive etmek için önce kendisi örnek olur. İyi işi herkesin önünde takdir eder, hatayı ise yalnızken söyler. Personelin derdini dinler ve ona işin neden önemli olduğunu anlatır.', 'Moral bozukluğu olan bir astına ne yaparsın?'],
      ['Katılımcı (demokratik) lider nedir?', 'Katılımcı lider karar vermeden önce ekibinin fikrini alan liderdir. Herkes söz söyleyebildiği için ekip kararı sahiplenir. Ama son kararı ve sorumluluğu yine lider alır. Acil durumda fikir toplamaya vakit yoksa lider hemen karar verir.', 'Otoriter liderlik ne zaman gerekir?'],
      ['Liderlik nedir?', 'Liderlik, bir grubu ortak bir hedefe doğru etkileyip yönlendirme becerisidir. Rütbe insana yetki verir ama liderlik güvenle kazanılır. İyi lider adil davranır, kurala önce kendisi uyar ve zor anda önde durur.'],
    ],
  },
  {
    k: 'ozet', ad: 'Parça okuma ve özetleme', uzun: 'Parça okuma ve özetleme', alt: 'Kısa bir metni okur, kendi cümlelerinle anlatırsın', ikon: 'book-open-page-variant-outline', tur: 'metin',
    adimlar: ['Parçayı bir kez baştan sona oku.', 'Önce ana fikri, sonra iki destekleyici bilgiyi söyle.', 'Günlük hayattan ya da görevden bir örnekle bitir.'], sorular: [],
  },
  {
    k: 'atasozu', ad: 'Atasözü ve deyim soruları', uzun: 'Atasözü ve deyim soruları', alt: 'Sözün ne anlattığını bir örnekle açıklarsın', ikon: 'comment-quote-outline', tur: 'metin',
    adimlar: ['Sözün gerçek anlamını tek cümleyle söyle.', 'Günlük hayattan ya da görevden bir örnek ver.', 'Senin bundan çıkardığın dersi söyle.'],
    sorular: [
      ['"Bir elin nesi var, iki elin sesi var" ne anlatır?', 'Tek başına yapılan işin sınırlı kaldığını, birlikte çalışınca sonucun büyüdüğünü anlatır. Bir arama görevinde tek kişi günlerce dolaşır, iyi dağılmış bir ekip aynı yeri birkaç saatte tarar. Ekip içinde herkes işini bilirse güç de artar.', 'Her işi ekiple yapmak doğru mudur?'],
      ['"Ağaç yaşken eğilir" ne anlatır?', 'İnsanın alışkanlıklarını küçük yaşta kazandığını ve eğitimin erken başlaması gerektiğini anlatır. Göreve yeni başlayan bir personel için de geçerlidir. İlk günlerde doğru öğrenilen usul yıllarca sürer.', 'Yaşlanan insan değişemez mi?'],
      ['"Sakla samanı, gelir zamanı" ne anlatır?', 'Bugün işe yaramaz görünen bir şeyin ileride lazım olabileceğini anlatır. Tutumlu olmayı ve hazırlıklı bulunmayı öğütler. Depoda sayımı düzgün tutulan bir malzeme, acil bir günde çok işe yarar.'],
      ['"Acı patlıcanı kırağı çalmaz" ne anlatır?', 'Zorluk görmüş, dayanıklı insanın küçük sıkıntılardan etkilenmeyeceğini anlatır. Zor bir bölgede görev yapmış biri, sonraki görevlerindeki güçlüklere daha kolay dayanır.'],
      ['"Ne ekersen onu biçersin" ne anlatır?', 'İnsanın yaptığının karşılığını gördüğünü anlatır. Vatandaşa saygılı davranan görevli, zor bir günde ondan yardım görür. Emek verilen personel de bir gün birliğin yükünü taşır.'],
      ['"Horozu çok olan köyün sabahı geç olur" ne anlatır?', 'Bir işte söz söyleyen çok olursa kararın gecikeceğini anlatır. Fikir almak iyidir ama sonunda bir kişinin karar vermesi gerekir. Görevde komutanın tek olmasının nedeni de budur.', 'O zaman astın fikrini sormak gereksiz mi?'],
      ['"Damlaya damlaya göl olur" ne anlatır?', 'Küçük birikimlerin zamanla büyük sonuç verdiğini anlatır. Para için söylenir ama çalışma için de doğrudur. Her gün yarım saat okuyan kişi, yıl sonunda birçok kitap bitirir.'],
      ['"Dost acı söyler" ne anlatır?', 'Gerçek dostun, hoşumuza gitmese de doğruyu söylediğini anlatır. Hatamı yüzüme söyleyen arkadaşım, beni öven arkadaşımdan daha çok işime yarar. Önemli olan bunu kırmadan söylemektir.'],
      ['"Üzüm üzüme baka baka kararır" ne anlatır?', 'İnsanın birlikte olduğu kişilerden etkilendiğini anlatır. Bir ekipte birkaç kişi işini ciddiye alırsa diğerleri de ona uyar. Kötü örnek de aynı hızla yayılır.'],
      ['"Bin bilsen de bir bilene danış" ne anlatır?', 'Ne kadar bilgili olursak olalım başkasına danışmamız gerektiğini anlatır. Yeni gittiğim bir bölgede önce orayı tanıyan arkadaşa sorarım. Danışmak bilgisizlik değil, tedbirdir.'],
      ['"Keskin sirke küpüne zarar" ne anlatır?', 'Çabuk öfkelenen kişinin en çok kendine zarar verdiğini anlatır. Görevde öfkeyle söylenen bir söz hem vatandaşın güvenini sarsar hem de görevliyi haksız duruma düşürür.', 'Öfkelendiğinde ne yaparsın?'],
      ['"Su testisi su yolunda kırılır" ne anlatır?', 'İnsanın uğraştığı işin tehlikesiyle karşılaşabileceğini anlatır. Bizim mesleğimizin de riski vardır ve bunu bilerek seçtik. Ama bu söz tedbirsizliğe bahane olmamalıdır.'],
      ['"Minareyi çalan kılıfını hazırlar" ne anlatır?', 'Kötü bir iş yapan kişinin onu gizleyecek bahaneyi de önceden düşündüğünü anlatır. Bu yüzden bir olayı incelerken ilk anlatılana hemen inanmamak, sözü delille karşılaştırmak gerekir.'],
      ['"Aslan yattığı yerden belli olur" ne anlatır?', 'İnsanın düzeninin, yaşadığı ve çalıştığı yerden anlaşıldığını anlatır. Temiz ve düzenli bir karakol, içindeki personelin işine verdiği önemi gösterir.'],
      ['"Ayağını yorganına göre uzat" ne anlatır?', 'Harcamayı gelire göre yapmak gerektiğini anlatır. Geliri ne kadar olursa olsun hesabını bilmeyen kişi borca girer ve sıkıntı çeker. Ben aylık gider planı yaparak harcamamı maaşıma göre ayarlıyorum.'],
      ['"Taşıma suyla değirmen dönmez" ne anlatır?', 'Başkasının yardımıyla bir işin uzun süre yürümeyeceğini anlatır. Kalıcı olmak için kendi gücünü kurmak gerekir. Yerli üretimin önemi de buradan gelir.'],
      ['"Yalancının mumu yatsıya kadar yanar" ne anlatır?', 'Yalanın kısa sürede ortaya çıktığını anlatır. Görevde yanlış bir bilgi vermek o anı kurtarabilir ama güveni bitirir. Hatayı açıkça söylemek her zaman daha az zarar verir.'],
      ['"Besle kargayı, oysun gözünü" ne anlatır?', 'İyilik gören birinin nankörlük edebileceğini anlatır. Bu söz insanlara hiç yardım etmemek gerektiği anlamına gelmez. Güvenirken dikkatli olmayı hatırlatır.'],
      ['Atasözü ile deyim arasındaki fark nedir?', 'Atasözü öğüt verir ve çoğunlukla tam bir cümledir. "Damlaya damlaya göl olur" buna örnektir. Deyim ise öğüt vermez, bir durumu anlatır. "Kulak misafiri olmak" bir deyimdir.', 'Bir deyim söyleyip cümle içinde kullanır mısın?'],
      ['"Ateşten gömlek" deyimi ne anlama gelir?', 'Çok zor ve acı veren bir durumu anlatır. Halide Edip Adıvar, Millî Mücadele yıllarını anlattığı romanına "Ateşten Gömlek" adını vermiştir. O günlerin ağırlığını iyi anlatan bir deyimdir.'],
      ['"Pireyi deve yapmak" ne anlama gelir?', 'Küçük bir olayı büyütmek demektir. İki arkadaş arasındaki basit bir yanlış anlamayı kavgaya çevirmek buna örnektir. Böyle durumda önce olayı gerçek boyutuyla görmek gerekir.'],
      ['"Sakınılan göze çöp batar" ne anlatır?', 'Bir şeyi zarar görmesin diye çok korursak, beklenmedik bir anda o şeyin başına iş gelebileceğini anlatır. Aşırı korumanın her şeyi önleyemeyeceğini söyler. Örneğin en çok özen gösterdiğimiz araç, en dikkatsiz olduğumuz gün arıza yapabilir.'],
      ['"Ağır taş yerinden oynamaz" ne anlatır?', 'Değerli ve ağırbaşlı insan, bulunduğu yerde değer görür ve kolay kolay yerinden oynamaz. Küçük şeylerle sözünden ve tavrından dönmez. Bir birlikte işini iyi yapan, sözüne güvenilen personel de böyledir, herkes ona güvenir.'],
      ['"İp inceldiği yerden kopar" ne anlatır?', 'Her şeyin bir dayanma sınırı olduğunu anlatır. Sorun en zayıf noktadan patlar ya da gerginlik son sınıra gelince iş kopma noktasına varır. Bu yüzden zayıf noktayı önceden görüp güçlendirmek gerekir.'],
      ['"Sel gider, kum kalır" ne anlatır?', 'Geçici olan şeylerin gideceğini, kalıcı ve değerli olanın ise yerinde kalacağını anlatır. Bir yere gelip gidenler olur ama o yerin asıl sahipleri kalır. Bir birlikte de geçici heves biter, emek veren ve işini bilen personel kalır.'],
      ['"Her gülün dikeni vardır" ne anlatır?', 'Her güzel şeyin bir zorluğu ya da bedeli olduğunu anlatır. Sevdiğimiz bir işte de sıkıntılı yanlar bulunur. Askerlik onurlu bir meslektir ama aileden uzak kalmak, nöbet ve zor şartlar da onun dikenidir. Bu zorluklara katlanmayı bilen, işin güzelliğini de yaşar.'],
      ['"İğneyi kendine, çuvaldızı başkasına batır" ne anlatır?', 'Başkasını eleştirmeden önce aynı şeyin kendimize yapılınca nasıl hissettireceğini düşünmemizi öğütler. Önce kendi hatamızı görmemizi söyler. Bir lider de astını suçlamadan önce kendi verdiği emrin açık olup olmadığına bakmalıdır.'],
      ['"İğne atsan yere düşmez" ne anlatır?', 'Bir yerin çok kalabalık olduğunu anlatan bir deyimdir. Bayram namazında cami ya da maç günü stadyum için söylenir. Görevde böyle kalabalık yerlerde güvenlik önlemi ve giriş çıkış düzeni çok önemlidir.'],
      ['"Acele işe şeytan karışır" ne anlatır?', 'Aceleyle yapılan işte hata yapma ihtimalinin yüksek olduğunu anlatır. Düşünmeden ve plansız hareket etmek zarara yol açar. Görevde de silahı kontrol etmeden ya da durumu anlamadan harekete geçmek tehlikelidir.'],
      ['"Bir musibet bin nasihatten iyidir" ne anlatır?', 'İnsanın başına gelen bir kötülüğün, ona verilen pek çok öğütten daha çok şey öğrettiğini anlatır. Yaşanan tecrübe akılda kalır. Yine de akıllı insan başkasının yaşadığından ders çıkarır, aynı kötülüğü kendi yaşamayı beklemez.'],
      ['"Gülme komşuna, gelir başına" ne anlatır?', 'Başkasının başına gelen kötü bir durumla alay etmemek gerektiğini anlatır. Aynı durum bir gün bizim de başımıza gelebilir. Görevde de zor durumdaki bir vatandaşa ya da hata yapan bir arkadaşa küçümseyerek değil, anlayışla yaklaşmak gerekir.'],
    ],
  },
  {
    k: 'inkilap', ad: 'Atatürk ilkeleri ve inkılaplar', uzun: 'Atatürk ilkeleri ve inkılaplar', alt: 'İlkenin ne demek olduğu ve neden önemli olduğu sorulur', ikon: 'flag-outline', tur: 'metin',
    adimlar: ['Kavramı tek cümleyle, kendi sözünle tanımla.', 'Bir inkılap ya da örnek söyle.', 'Bugün neden önemli olduğunu ekle.'],
    sorular: [
      ['Cumhuriyetçilik ne demektir?', 'Egemenliğin millete ait olması ve yöneticilerin seçimle gelmesi demektir. Saltanatın kaldırılması ve 29 Ekim 1923’te Cumhuriyet’in ilan edilmesi bu ilkenin temel adımlarıdır. Bugün oy kullanmamız bu ilkenin sonucudur.', 'Cumhuriyet ile demokrasi aynı şey midir?'],
      ['Milliyetçilik ilkesinden ne anlıyorsun?', 'Atatürk milliyetçiliği, aynı vatanı ve ortak geleceği paylaşan insanları birleştirir. Soy ya da mezhep ayrımı yapmaz. "Ne mutlu Türk’üm diyene" sözü de bunu anlatır. Başka milletlere düşmanlık içermez.', 'Bunun ırkçılıktan farkı nedir?'],
      ['Halkçılık ne demektir?', 'Hiç kimseye, aileye ya da sınıfa ayrıcalık tanınmaması ve devletin herkese eşit hizmet götürmesi demektir. Aşar vergisinin kaldırılması ve kadınlara siyasi hakların verilmesi bu ilkeyle ilgilidir.'],
      ['Devletçilik ne demektir?', 'Özel girişimin gücünün yetmediği alanlarda devletin ekonomiye yatırım yapması demektir. 1930’larda kurulan Sümerbank ve uygulanan Birinci Beş Yıllık Sanayi Planı bunun örnekleridir. Özel girişimi yasaklamaz, eksik kalan yeri tamamlar.', 'Bugün devlet hangi alanlarda yatırım yapmalı?'],
      ['Laiklik ne demektir?', 'Devlet düzeninin din kurallarına dayanmaması ve herkesin inancında özgür olması demektir. Dinsizlik anlamına gelmez. Devlet bütün inançlara eşit uzaklıkta durur. Halifeliğin kaldırılması bu yolda önemli bir adımdır.', 'Laiklik ilkesi Anayasa’ya ne zaman girdi? (1937)'],
      ['İnkılapçılık ne demektir?', 'Eskimiş ve işe yaramayan kurumların yerine çağın ihtiyacına uygun olanları koymak demektir. Yapılan yenilikleri korumayı ve yeniliğe açık kalmayı da içerir. Durmadan kendini yenileyen bir anlayıştır.'],
      ['İnkılap ne demektir? Islahattan farkı nedir?', 'İnkılap, eski düzeni kaldırıp yerine yenisini kuran köklü değişikliktir. Islahat ise var olan düzenin içinde yapılan düzeltmedir. Tanzimat dönemindeki yenilikler ıslahattır, saltanatın kaldırılması inkılaptır.'],
      ['Harf İnkılabı neden yapıldı?', 'Okuma yazmayı kolaylaştırmak ve eğitimi halka yaymak için yapıldı. Yeni Türk harfleri 1 Kasım 1928’de kabul edildi. Ardından açılan Millet Mektepleri’nde yetişkinlere de okuma yazma öğretildi.'],
      ['Tevhid-i Tedrisat Kanunu nedir?', 'Eğitim ve öğretimin birleştirilmesi kanunudur. 3 Mart 1924’te kabul edildi ve bütün okullar Maarif Vekâleti’ne, yani bugünkü Millî Eğitim Bakanlığı’na bağlandı. Böylece birbirinden kopuk okullarda farklı dünya görüşleriyle yetişen kuşakların önüne geçildi.', 'Aynı gün başka hangi önemli adım atıldı? (Halifelik kaldırıldı)'],
      ['Türk Medeni Kanunu neyi değiştirdi?', '1926’da kabul edildi. Resmî nikâhı ve tek eşle evliliği zorunlu kıldı. Kadına boşanma, miras ve tanıklıkta erkekle eşit haklar verdi. Aile hayatını din kuralları yerine ortak bir kanuna bağladı.'],
      ['Soyadı Kanunu neden çıkarıldı?', 'Aynı adı taşıyan insanların karışmasını önlemek ve resmî işlemleri düzene sokmak için 1934’te çıkarıldı. Ayrıcalık bildiren eski unvanların kullanılması da aynı yıl yasaklandı. Bu yönüyle eşitlikle de ilgilidir.'],
      ['"Yurtta sulh, cihanda sulh" sözünden ne anlıyorsun?', 'İçeride huzuru, dışarıda barışı birlikte istemek demektir. Ülke içinde birlik olmadan dışarıda güçlü durmak zordur. Bu söz zayıflık anlatmaz. Türkiye hakkını korurken savaşı en son yol olarak görür.'],
      ['"Hayatta en hakiki mürşit ilimdir" sözünü açıkla.', 'İnsana en doğru yolu bilimin gösterdiğini söyler. Karar verirken söylentiye ya da alışkanlığa değil, bilgiye dayanmamızı ister. Görevde delile dayanarak çalışmamız da bu anlayışın sonucudur.'],
      ['"Egemenlik kayıtsız şartsız milletindir" ne demektir?', 'Ülkeyi yönetme gücünün hiçbir kişiye ya da aileye değil, millete ait olması demektir. 1921 Anayasası’nda yer aldı, bugünkü Anayasa’nın 6. maddesinde de vardır. Millet bu gücü seçimle ve yetkili organları eliyle kullanır.'],
      ['Misak-ı Millî nedir?', 'Millî Ant demektir. Son Osmanlı Mebusan Meclisi 28 Ocak 1920’de kabul etti. Türk yurdunun sınırlarını ve tam bağımsızlık isteğini açıkladı. Millî Mücadele’nin hedefini gösteren temel belgedir.'],
      ['Lozan Antlaşması neden önemlidir?', '24 Temmuz 1923’te imzalandı ve yeni Türk devletinin bağımsızlığı dünyaca tanındı. Kapitülasyonlar kaldırıldı. Savaş meydanındaki başarımız masada da kabul edildi ve Sevr’in yerini bu antlaşma aldı.'],
      ['Atatürk’ün hangi özelliği seni en çok etkiliyor?', 'En zor günde bile umudunu kaybetmemesi ve hazırlıklı olması beni etkiliyor. Samsun’a çıktığında elinde büyük bir ordu yoktu ama ne yapacağını biliyordu. Okumaya verdiği önemi de örnek alıyorum.', 'Nutuk hangi olayla başlar? (19 Mayıs 1919, Samsun’a çıkış)'],
      ['Hasan Tahsin kimdir, neden önemlidir?', 'Hasan Tahsin bir gazeteciydi, asıl adı Osman Nevres’tir. 15 Mayıs 1919’da Yunan askerleri İzmir’e çıkarken onlara ilk kurşunu o sıktı ve orada şehit edildi. Bu kurşun, işgale karşı silahlı direnişin ilk işareti sayılır. Bana göre önemi şu: Ordu dağıtılmışken bir sivil bile vatanını savunmaktan geri durmadı.', 'İzmir’in işgali Millî Mücadele’yi nasıl etkiledi?'],
      ['Sivas Kongresi’nde manda ve himaye hakkında ne karar alındı?', 'Sivas Kongresi 4-11 Eylül 1919’da toplandı ve manda ile himayenin kabul edilemeyeceğine karar verdi. Yani hiçbir devletin koruması ya da yönetimi altına girilmeyecekti. Ayrıca bütün cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adıyla birleştirildi. Bu karar, tam bağımsızlık fikrinin açıkça ortaya konmasıdır.'],
      ['Cumhuriyetçilik ilkesi doğrultusunda yapılan inkılaplar nelerdir?', 'Önce 1 Kasım 1922’de saltanat kaldırıldı, böylece yönetimin bir aileye ait olması sona erdi. Sonra 29 Ekim 1923’te Cumhuriyet ilan edildi. 3 Mart 1924’te de halifelik kaldırıldı. Bu üç adımın ortak noktası, egemenliğin kişiye değil millete ait olmasıdır.'],
      ['Atatürk’ün eğitim alanında yaptığı inkılaplar nelerdir?', '3 Mart 1924’te Tevhid-i Tedrisat Kanunu çıktı ve bütün okullar Millî Eğitim’e bağlandı. 1 Kasım 1928’de yeni Türk harfleri kabul edildi, ardından Millet Mektepleri açılarak büyüklere okuma yazma öğretildi. 1933’te üniversite reformu yapıldı. Amaç, eğitimi birleştirmek ve halkı okur yazar yapmaktı.'],
      ['Millî Mücadele’de hangi cepheler vardı?', 'Üç cephe vardı. Doğu Cephesi’nde Kâzım Karabekir komutasında Ermenilere karşı savaşıldı ve 1920’de Gümrü Antlaşması imzalandı. Güney Cephesi’nde Antep, Maraş ve Urfa halkı Fransızlara karşı direndi. Batı Cephesi’nde Yunanlılara karşı düzenli ordu savaştı ve savaş Büyük Taarruz ile kazanıldı.', 'Düzenli ordu ilk zaferini nerede kazandı?'],
      ['Kurtuluş Savaşı’nda düzenli orduya neden geçildi?', 'Kuvâ-yı Millîye birlikleri yereldi ve tek bir komutaya bağlı değildi. Yunan ilerleyişini durduramadılar, bazıları da Meclis’in emrine uymadı. Bu yüzden TBMM 1920 sonunda düzenli orduyu kurdu. Düzenli ordu ilk zaferini Ocak 1921’de Birinci İnönü Savaşı’nda Batı Cephesi’nde kazandı.'],
      ['Mustafa Kemal hangi okullarda okudu?', '1881’de Selanik’te doğdu. Önce Şemsi Efendi Okulu’na, sonra Selanik Askerî Rüştiyesi’ne gitti. Kemal adını burada matematik öğretmeni verdi. Manastır Askerî İdadisi’nden sonra İstanbul’da Harbiye’yi ve Harp Akademisi’ni bitirdi, 1905’te kurmay yüzbaşı oldu.', 'Kemal adını kim, neden verdi?'],
      ['Seküler devlet ne demektir?', 'Seküler devlet, işlerini din kurallarına göre değil akıl ve bilime göre yürüten devlettir. Bizdeki adı laik devlettir. Devlet bütün inançlara eşit uzaklıkta durur, herkes inancında özgürdür. Laiklik 1937’de Anayasa’ya girdi.'],
      ['Erzurum Kongresi’nde hangi kararlar alındı?', 'Erzurum Kongresi 23 Temmuz-7 Ağustos 1919’da toplandı. Vatanın bir bütün olduğu ve bölünemeyeceği, manda ve himayenin kabul edilmeyeceği söylendi. Millî kuvvetleri etkili, millî iradeyi hâkim kılmak gerektiği karara bağlandı. Heyet-i Temsiliye seçildi, başkanı Mustafa Kemal oldu.'],
      ['Mustafa Kemal Dokuzuncu Ordu Müfettişi olarak neden Samsun’a gönderildi?', 'Resmî gerekçe, Samsun ve çevresinde Rum çeteleriyle Türkler arasındaki çatışmaları bastırıp asayişi sağlamaktı. Görev ona Doğu Anadolu’daki birlikler üzerinde geniş yetki veriyordu. Mustafa Kemal bu görevi Anadolu’ya geçip Millî Mücadele’yi başlatmak için kullandı ve 19 Mayıs 1919’da Samsun’a çıktı.'],
      ['Atatürk inkılapları neden yapıldı?', 'Amaç, Türk milletini çağdaş medeniyetler seviyesine çıkarmaktı. Savaşla kazanılan bağımsızlığın kalıcı olması için devletin, hukukun, eğitimin ve toplumsal hayatın da yenilenmesi gerekiyordu. Egemenliği millete vermek ve bilimi rehber almak bu inkılapların temelidir.'],
      ['Kılık kıyafet değişikliği hangi inkılap alanındadır?', 'Toplumsal hayat alanındaki inkılaplardandır. 25 Kasım 1925’te Şapka Kanunu çıktı. 1934’te din adamlarının dinî kıyafeti yalnız ibadet yerlerinde giymesine dair kanun kabul edildi. Amaç, toplumun görünüşte de çağdaşlaşmasıydı.'],
      ['Sakarya Savaşı öncesinde Meclis Mustafa Kemal’e hangi yetkiyi verdi?', '5 Ağustos 1921’de Başkomutanlık Kanunu çıktı. Meclis kendi yetkisini üç ay süreyle Başkomutan Mustafa Kemal’e devretti. O da Tekâlif-i Millîye emirleriyle ordunun ihtiyacını halktan topladı. Sakarya zaferinden sonra Meclis ona mareşal rütbesini ve Gazi unvanını verdi.'],
      ['Türk Tarih Kurumu neden kuruldu?', '1931’de Atatürk’ün isteğiyle Türk Tarihi Tetkik Cemiyeti adıyla kuruldu, 1935’te bugünkü adını aldı. Türk tarihini bilimsel yöntemle araştırmak ve yanlış tezlere karşı belgeyle cevap vermek için kuruldu. Milletin tarihini bilmesi, kendine güvenini artırır.', 'Türk Dil Kurumu ne zaman kuruldu?'],
      ['Türk Dil Kurumu ne zaman ve neden kuruldu?', '12 Temmuz 1932’de Atatürk’ün isteğiyle Türk Dili Tetkik Cemiyeti adıyla kuruldu. Amaç Türkçeyi araştırmak, yabancı kelimelerin yerine Türkçe karşılıklar bulmak ve dili zenginleştirmekti. İlk Dil Kurultayı 26 Eylül 1932’de toplandı, bu gün Dil Bayramı olarak kutlanır.'],
      ['Mustafa Kemal Birinci Dünya Savaşı’nda Muş ve Bitlis’te ne yaptı?', 'Çanakkale’den sonra Doğu Cephesi’ne gönderildi ve 16. Kolordu Komutanı oldu. 1916’da Ruslara karşı savaşarak Muş ve Bitlis’i geri aldı. Bu, o cephede Ruslara karşı kazanılan az sayıdaki başarıdan biriydi.'],
      ['Sütçü İmam kimdir?', 'Kahramanmaraş’ta Fransız işgali sırasında halkın direnişini başlatan kişidir. 31 Ekim 1919’da Türk kadınlarına saldıran Fransız askerlerine ilk kurşunu o sıktı. Bu olaydan sonra Maraş halkı ayaklandı ve şehri işgalden kurtardı. Maraş’a sonradan Kahraman unvanı verildi.'],
      ['Atatürk nerede doğdu, annesi ve babası kimdir?', '1881’de Selanik’te doğdu. Babası Ali Rıza Efendi, annesi Zübeyde Hanım’dır. Babasını küçük yaşta kaybetti. 10 Kasım 1938’de İstanbul’da Dolmabahçe Sarayı’nda vefat etti.'],
      ['İzmir İktisat Kongresi nedir?', '17 Şubat 1923’te İzmir’de toplandı. Siyasi bağımsızlığın ekonomik bağımsızlıkla tamamlanması gerektiği söylendi. Yerli malı kullanmak, millî sanayi kurmak ve tekelleri kaldırmak kararlaştırıldı. Bu kararlara Misak-ı İktisadi, yani ekonomik ant denir.'],
    ],
  },
  {
    k: 'kitap', ad: 'Kitap ve okuma soruları', uzun: 'Kitap ve okuma soruları', alt: 'En son ne okudun, ondan ne öğrendin', ikon: 'bookshelf', tur: 'gelisim',
    adimlar: ['Kitabın adını ve yazarını söyle.', 'Konusunu iki cümlede özetle.', 'Sende ne bıraktığını anlat.'],
    sorular: [
      ['En son hangi kitabı okudun? Ne anlatıyor?', 'Sabahattin Ali’nin Kuyucaklı Yusuf romanını okudum. Anne ve babası öldürülen Yusuf’un, kasabadaki güçlü insanların haksızlıklarıyla mücadelesini anlatıyor. Adalet gecikince insanın nasıl çaresiz kaldığını düşündürdü. (Gerçekten okuduğun kitabı anlat.)', 'Kitabın sonu nasıl bitiyor?'],
      ['Nutuk neyi anlatır?', 'Mustafa Kemal Atatürk’ün 15-20 Ekim 1927 tarihleri arasında Cumhuriyet Halk Fırkası’nın (bugünkü CHP) ikinci kurultayında okuduğu büyük konuşmadır. 1919’dan 1927’ye kadar olan olayları belgeleriyle anlatır. Samsun’a çıkışla başlar, Gençliğe Hitabe ile biter.'],
      ['Beğendiğin bir yazar kim? Neden?', 'Yaşar Kemal. Çukurova’nın insanını, yoksulluğunu ve direncini çok canlı anlatıyor. İnce Memed’i okurken haksızlığa uğrayan birinin neden isyan ettiğini daha iyi anladım. (Kendi sevdiğin yazarı söyle.)', 'Bu yazarın başka bir eserini söyler misin?'],
      ['İstiklal Marşı’nın yazarını ve hangi ortamda yazıldığını anlat.', 'Mehmet Akif Ersoy yazdı. Millî Mücadele’nin sürdüğü günlerde orduya ve millete moral vermek için açılan yarışmada seçildi. Meclis 12 Mart 1921’de millî marş olarak kabul etti. Akif, para ödülünü kendisi için almadı.', 'Marş neden "Korkma" diye başlar?'],
      ['Safahat kimin eseridir?', 'Mehmet Akif Ersoy’un şiir kitabıdır. Yedi bölümden oluşur ve dönemin toplumsal sorunlarını anlatır. Akif, İstiklal Marşı’nı bu kitaba almamıştır, çünkü marşı millete ait saymıştır.'],
      ['Seni etkileyen bir filmi anlatır mısın?', 'Ayla filmi beni etkiledi. Kore Savaşı’nda bir Türk astsubayının kimsesiz bir kız çocuğuna sahip çıkmasını anlatıyor. Yaşanmış bir olaya dayanıyor. Askerin merhametinin de gücü kadar önemli olduğunu gösterdi. (Kendi izlediğin filmi anlat.)'],
      ['Kitap okumak insana ne kazandırır?', 'İnsan kitapta kendi yaşamadığı olayları görür ve başkasını anlamayı öğrenir. Kelime sayısı arttığı için kendini de daha iyi anlatır. Bunun faydasını hem tutanak yazarken hem vatandaşla konuşurken görüyorum.', 'Yılda kaç kitap okuyorsun?'],
      ['Yunus Emre’nin "Yaratılanı hoş gör, Yaradan’dan ötürü" sözü sana ne anlatıyor?', 'İnsanı diline, inancına ya da durumuna bakmadan değerli görmeyi anlatır. Görevde karşıma çıkan kişi suç işlemiş de olabilir. Kanunu uygularım ama ona insan olduğu için saygıyla davranırım.'],
      ['Peyami Safa’nın önemli eserleri nelerdir?', 'Dokuzuncu Hariciye Koğuşu ve Fatih-Harbiye en bilinen romanlarıdır. Dokuzuncu Hariciye Koğuşu’nda bacağındaki hastalıkla uğraşan bir gencin acısını ve iç dünyasını anlatır. Fatih-Harbiye’de Doğu ile Batı arasında kalan Neriman’ın hikâyesini anlatır. Yalnızız da onun önemli romanlarındandır.'],
      ['İnce Memed kimin eseridir, ne anlatır?', 'Yaşar Kemal’in romanıdır. Çukurova’da Abdi Ağa’nın zulmüne dayanamayıp dağa çıkan Memed’in hikâyesini anlatır. Memed haksızlığa karşı halkın kahramanı olur. Roman, yoksul köylünün toprak ağasına karşı mücadelesini gösterir.'],
      ['Tevfik Fikret kimdir?', 'Servet-i Fünûn döneminin büyük şairidir. Rübab-ı Şikeste en bilinen şiir kitabıdır. Haluk’un Defteri ve çocuklar için yazdığı Şermin de onun eserlerindendir. Şiirlerinde özgürlüğü, adaleti ve baskıya karşı durmayı anlatır.'],
    ],
  },
  {
    k: 'guncel', ad: 'Güncel konular', uzun: 'Güncel konular', alt: 'Gündemdeki bir konuda ne düşündüğün sorulur', ikon: 'newspaper-variant-outline', tur: 'gundem',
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
      ['Gündemden bir haber seç ve yorumla.', 'Son dönemde takip ettiğim haber, 6 Şubat depremlerinden sonra yapılan kalıcı konutların hak sahiplerine teslim edilmesi. Haberi resmî kaynaklardan ve güvendiğim haber kuruluşlarından takip ettim. Bu konuyu önemsiyorum, çünkü afetten sonra insanların yeniden düzenli bir hayata dönmesi bölgenin huzurunu da güvenliğini de doğrudan etkiliyor. Bence buradan çıkan ders, binaların depreme dayanıklı yapılmasının ve denetimin ne kadar önemli olduğu. (Mülakattan önceki günlerde kendi seçtiğin güncel bir haberle çalış.)', 'Bu haberi nereden okudun?'],
      ['Hipersonik füze nedir? Tayfun Blok-4 hakkında ne biliyorsun?', 'Hipersonik füze, ses hızının en az beş katı hızla giden füzedir. Hem çok hızlı gittiği hem de yolunu değiştirebildiği için önlenmesi zordur. Tayfun Blok-4, Roketsan’ın geliştirdiği ve 2025’te tanıtılan bir füzedir, hipersonik olarak tanıtıldı. Bu, Türkiye’nin bu teknolojiyi kendi imkânlarıyla üretebildiğini gösteriyor.'],
      ['KAAN ve Kızılelma nedir?', 'KAAN, TUSAŞ’ın geliştirdiği ilk millî savaş uçağımızdır ve ilk uçuşunu 21 Şubat 2024’te yaptı. Kızılelma ise Baykar’ın geliştirdiği insansız savaş uçağıdır, ilk uçuşunu 14 Aralık 2022’de yaptı. İkisi de savunma sanayiinde dışa bağımlılığı azaltıyor.', 'Savunma sanayiinde yerli üretim neden önemlidir?'],
      ['Yapay zekâ nedir?', 'Yapay zekâ, bilgisayarların insan gibi öğrenmesini, sorun çözmesini ve karar vermesini sağlayan teknolojidir. Çok sayıda veriden öğrenir. Telefondaki sesli asistan, çeviri programları ve plaka tanıma sistemleri buna örnektir. Doğru kullanılırsa işimizi kolaylaştırır, ama verdiği bilgiyi kontrol etmek gerekir.'],
      ['İlk insansız uçak gemimiz hangisidir? TCG Anadolu hakkında ne biliyorsun?', 'TCG Anadolu, Türkiye’nin en büyük savaş gemisidir ve 2023’te Deniz Kuvvetleri’ne katıldı. İstanbul’da yapıldı. İnsansız hava araçlarının kalkıp inebildiği ilk savaş gemilerinden biri olarak tanınır. Asker ve araç taşıyarak denizden karaya çıkarma yapabilir, afetlerde yardım taşıyabilir.', 'Savunma sanayiinde yerli üretim neden önemlidir?'],
      ['İlk yerli eğitim uçağımız hangisidir?', 'Hürkuş’tur. TUSAŞ tarafından geliştirildi ve ilk uçuşunu 2013’te yaptı. Adını ilk Türk uçak tasarımcısı Vecihi Hürkuş’tan alır. Pilot adaylarının eğitimi için yapıldı.', 'Vecihi Hürkuş kimdir?'],
      ['İlk millî savaş gemimiz hangisidir?', 'MİLGEM projesiyle yapılan TCG Heybeliada’dır. 2011’de hizmete girdi. Tasarımı ve yapımı Türkiye’de yapıldı. Sonra aynı projeyle başka korvetler ve fırkateynler de yapıldı.'],
      ['Togg nedir, nerede üretiliyor?', 'Togg, Türkiye’nin yerli elektrikli otomobilidir. Fabrikası Bursa’nın Gemlik ilçesindedir ve 29 Ekim 2022’de açıldı. İlk araçlar 2023’te sahiplerine teslim edildi. Yerli üretim hem teknoloji birikimi sağlar hem de dışarıya para çıkışını azaltır.'],
      ['Gazze’de yaşananlar dünyada nasıl tanımlanıyor?', 'Ekim 2023’ten sonra İsrail’in Gazze’ye saldırılarında on binlerce sivil hayatını kaybetti. Türkiye başta olmak üzere birçok ülke bunu soykırım olarak tanımlıyor. Güney Afrika, Uluslararası Adalet Divanı’nda İsrail’e soykırım davası açtı. Bence savaşta da sivillerin canı korunmalıdır.'],
      ['Gökbey helikopteri nedir?', 'Gökbey, TUSAŞ’ın geliştirdiği ilk millî genel maksat helikopteridir. Yolcu ve yük taşıma, arama kurtarma ve hasta taşıma gibi işlerde kullanılır. İlk teslimatlar Jandarma Genel Komutanlığı’na yapıldı. Kendi helikopterimizi yapmak, yedek parça ve bakım için dışarıya bağımlılığı azaltır.'],
    ],
  },
  {
    k: 'dusun', ad: 'Yorum soruları', uzun: 'Yorum soruları', alt: 'Tek doğru cevabı yok, nasıl düşündüğüne bakılır', ikon: 'head-question-outline', tur: 'liderlik',
    adimlar: ['Acele etme, soruyu gerekirse tekrar et.', 'Kararını söyle.', 'Neden öyle düşündüğünü iki cümleyle açıkla.'],
    sorular: [
      ['Batan bir gemide altı kişi var, filikada dört kişilik yer var. Nasıl karar verirsin?', 'Önce herkesi kurtaracak bir yol ararım. Can yeleği, tahta ya da sırayla tutunma olabilir. Yol yoksa çocuklara ve yardıma muhtaç olanlara öncelik veririm ve kendimi son sıraya koyarım. Böyle bir kararı makama ya da paraya göre vermem.', 'Kendini geride bırakman doğru mu, seni bekleyen bir ailen var?'],
      ['En yakın arkadaşının görevde hırsızlık yaptığını gördün. Ne yaparsın?', 'Arkadaşım olması durumu değiştirmez, amirime bildiririm. Göz yumarsam suça ortak olurum ve birliğin malını koruyamam. Üzülürüm ama arkadaşlık, suçu gizlemek değildir.', 'Sana yalvarsa ne dersin?'],
      ['Adalet ile merhamet çatışırsa hangisini seçersin?', 'Görevde önce adalet gelir, çünkü kural kişiye göre değişirse güven kalmaz. Ama adaleti uygularken insanı kırmadan davranabilirim. Merhamet, kuralı bozmakla değil, davranış biçimiyle gösterilir.'],
      ['Adalet ile eşitlik aynı şey midir? Bir örnekle açıkla.', 'Aynı şey değildir. Eşitlik herkese aynısını vermektir. Adalet ise herkese hakkını ve ihtiyacını vermektir. Sağlam bir kişiyle yaralı bir kişiye aynı yükü taşıtmak eşit olabilir ama adil olmaz.'],
      ['Çok para kazanmak mı, saygın biri olmak mı senin için daha önemli? Neden?', 'İtibarı seçerim. Para kaybedilirse yeniden kazanılır, güven kaybedilirse kolay geri gelmez. Geçinmek için para elbette gerekir ama beni bu meslekte tutan şey, işimi onurumla yapmaktır.'],
      ['Sence disiplin nedir?', 'Kimse görmese de yapılması gerekeni yapmaktır. Yalnız cezadan korkarak uyulan kural, denetim kalkınca biter. Gerçek disiplin, insanın işin nedenini anlayıp kendiliğinden uymasıdır.', 'Disiplin ile korku arasında ne fark var?'],
      ['Cesur olmak, hiç korkmamak mıdır?', 'Hayır. Korku insanı tehlikeye karşı uyarır. Cesaret, korktuğun hâlde düşünerek doğru olanı yapmaktır. Tehlikeyi görmeden atılmak cesaret değil, tedbirsizliktir.'],
      ['Görev sırasında sana rüşvet teklif edilirse ne yaparsın?', 'Kesin bir dille reddederim ve bunun suç olduğunu söylerim. Amirime bildirir, gerekli işlemi yaparım. Miktarın küçük ya da büyük olması sonucu değiştirmez.', 'Çok zor durumda olsan ve kimse bilmeyecek olsa?'],
      ['Önündeki kalemi bize satmaya çalış. Bizi nasıl ikna edersin?', 'Önce size sorardım: Ne sıklıkla yazıyorsunuz, en çok neye kızıyorsunuz? Cevabınıza göre anlatırdım. Örneğin imza atarken mürekkebin bitmesi sizi rahatsız ediyorsa size uzun süre yazan bir kalem öneririm. İhtiyacı bilmeden ikna etmek zordur.'],
      ['Bir günlüğüne görünmez olsan ne yapardın?', 'Merak ettiğim yerleri gezerdim. Ama başkasının evine ya da özeline girmezdim. Bence bu sorunun asıl konusu, insanın kimse görmezken nasıl davrandığı. Ben görünürken yapmayacağım şeyi görünmezken de yapmam.'],
      ['Hayatında tek bir şeyi geri alabilsen neyi geri alırdın? Neden?', 'Gençken kaybettiğim zamanı geri almak isterdim. Daha çok okur, bir dil öğrenirdim. Yine de hatalarımın beni bugüne getirdiğini düşünüyorum. Bugün o eksiği kapatmaya çalışıyorum.'],
      ['Mülakatın sonunda komisyona sormak istediğin bir şey var mı?', 'Beni dinlediğiniz için teşekkür ederim. Yeni görevimde ilk aylarda en çok hangi konuda kendimi geliştirmemi önerirsiniz? Bunu bilmek hazırlığıma yardımcı olur.'],
      ['Etik nedir? Ahlaktan farkı var mı?', 'Etik, doğru ile yanlışı, iyi ile kötüyü ayırmamıza yol gösteren ilkelerdir. Ahlak bir toplumda yaşayan değerlerdir, etik ise bu değerleri düşünür ve meslekler için kurala döker. Örneğin kamu görevlisinin tarafsız olması, görevini kişisel çıkarı için kullanmaması ve hediye kabul etmemesi meslek etiğidir.', 'Görevde etik dışı bir davranış görürsen ne yaparsın?'],
    ],
  },
  {
    k: 'kultur', ad: 'Genel kültür soruları', uzun: 'Genel kültür soruları', alt: 'Tarih, coğrafya ve vatandaşlık', ikon: 'earth', tur: 'gundem',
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
      ['Trablusgarp Savaşı nedir?', '1911’de İtalya, Osmanlı’nın Kuzey Afrika’daki son toprağı olan Trablusgarp’a saldırdı. Osmanlı karadan ve denizden asker gönderemedi. Mustafa Kemal gibi subaylar gönüllü olarak gidip yerel halkı örgütledi, Mustafa Kemal Tobruk’ta başarı kazandı. Balkan Savaşı çıkınca 1912’de Uşi Antlaşması imzalandı ve Trablusgarp İtalya’ya bırakıldı. Bu antlaşmayla On İki Ada da geçici olarak İtalya’ya bırakıldı.', 'Mustafa Kemal bu savaşta ne yaptı?'],
      ['Osmanlı Devleti Birinci Dünya Savaşı’na neden girdi?', 'Osmanlı, Balkan Savaşları’nda kaybettiği toprakları geri almak ve yalnız kalmamak için 2 Ağustos 1914’te Almanya ile ittifak yaptı. Almanya da Osmanlı’nın savaşa girmesini istiyordu, çünkü yeni cepheler açılırsa İngiltere ile Rusya’nın gücü bölünecekti. Boğazlar kapanınca Rusya’ya Akdeniz’den yardım ulaşamayacaktı. Yavuz ve Midilli gemilerinin Karadeniz’de Rus limanlarını bombalamasıyla Osmanlı savaşa girmiş oldu.', 'Çanakkale’de İtilaf devletleri neyi amaçlıyordu?'],
      ['Çanakkale Savaşı’nda Seyit Onbaşı ne yaptı?', '18 Mart 1915’te Mecidiye Tabyası’nda mermiyi topa taşıyan vinç bozuldu. Seyit Onbaşı yaklaşık 276 kilogramlık mermiyi sırtlayıp topa yerleştirdi. Anlatılana göre bu atış Ocean zırhlısını vurdu. Aynı gün Nusret mayın gemisinin daha önce döktüğü mayınlar da düşman gemilerini batırdı ve Çanakkale Boğazı geçilemedi.', 'Nusret mayın gemisi ne yaptı?'],
      ['Kabotaj Kanunu nedir?', 'Kabotaj, bir ülkenin kendi limanları arasında yük ve yolcu taşıma hakkıdır. 1 Temmuz 1926’da yürürlüğe giren Kabotaj Kanunu ile bu hak yalnız Türk bayraklı gemilere verildi. Daha önce kapitülasyonlar yüzünden yabancı gemiler de bu işi yapıyordu. Bu yüzden her yıl 1 Temmuz’u Denizcilik ve Kabotaj Bayramı olarak kutluyoruz.'],
      ['Seçimlerde kimler oy kullanamaz?', 'Anayasa’ya göre 18 yaşını dolduran her Türk vatandaşı oy kullanabilir. Silah altındaki er ve erbaşlar, askerî öğrenciler oy kullanamaz. Ceza infaz kurumundaki hükümlüler de oy kullanamaz, yalnız taksirli suçtan hüküm giyenler bunun dışındadır.'],
      ['Kimler milletvekili seçilebilir?', 'Anayasa’ya göre 18 yaşını dolduran her Türk milletvekili seçilebilir. Ama en az ilkokul mezunu olmak, kısıtlı olmamak ve askerlik görevini yapmış olmak gerekir. Bazı suçlardan hüküm giyenler aday olamaz. Subay, astsubay ve diğer kamu görevlileri görevinden çekilmeden aday olamaz.'],
      ['Yavuz ve Midilli gemileri nedir?', 'Asıl adları Goeben ve Breslau olan iki Alman savaş gemisidir. 1914’te İngilizlerden kaçıp Çanakkale’ye sığındılar ve Osmanlı bunları satın almış gibi gösterdi. Alman komutasındaki bu gemiler Ekim 1914’te Karadeniz’de Rus limanlarını bombaladı. Bu olayla Osmanlı Devleti Birinci Dünya Savaşı’na girmiş oldu.', 'Osmanlı Birinci Dünya Savaşı’na neden girdi?'],
      ['Hocalı katliamı nedir?', '25-26 Şubat 1992 gecesi Dağlık Karabağ’daki Hocalı kasabasında Ermeni silahlı güçlerinin Azerbaycan Türklerine yaptığı katliamdır. Azerbaycan’ın resmî kayıtlarına göre 613 sivil öldürüldü, aralarında çocuklar ve kadınlar vardı. Türkiye ve Azerbaycan bu acıyı her yıl anar.'],
      ['İstanbul’un fethi ve Ayasofya hakkında ne biliyorsun?', 'İstanbul 29 Mayıs 1453’te Fatih Sultan Mehmet tarafından fethedildi. Ayasofya, 537’de Bizans döneminde kilise olarak yapılmıştı. Fetihten sonra camiye çevrildi. 1934’te müze yapıldı, 2020’de yeniden camiye dönüştürüldü.'],
      ['On İki Ada sorunu nedir? Yunanistan ile başka hangi sorunlarımız var?', 'On İki Ada 1912’de İtalya’nın eline geçti. Lozan’da İtalya’da kaldı, 1947’de Yunanistan’a verildi ama silahsız kalması şartı kondu. Yunanistan bu adaları silahlandırıyor. Bunun dışında kara suları, hava sahası, kıta sahanlığı, Kıbrıs ve Batı Trakya Türklerinin hakları konusunda da sorunlarımız var.', 'Bu sorunlar nasıl çözülmeli?'],
      ['Yüksek mahkemeler hangileridir?', 'Anayasa’ya göre yüksek mahkemeler Anayasa Mahkemesi, Yargıtay, Danıştay ve Uyuşmazlık Mahkemesi’dir. Anayasa Mahkemesi kanunların Anayasa’ya uygunluğuna bakar. Yargıtay adli davalara, Danıştay idari davalara son sözü söyler. Uyuşmazlık Mahkemesi ise adli ve idari yargı arasındaki görev uyuşmazlığını çözer.'],
      ['Anayasa’ya göre devletin temel amaç ve görevleri nelerdir?', 'Anayasa’nın 5. maddesi bunu sayar. Türk milletinin bağımsızlığını ve bütünlüğünü, ülkenin bölünmezliğini, Cumhuriyeti ve demokrasiyi korumak bunların başındadır. Ayrıca kişilerin ve toplumun refahını, huzurunu ve mutluluğunu sağlamak, temel hak ve özgürlüklerin önündeki engelleri kaldırmak devletin görevidir.', 'Jandarma bu görevlerin hangisinde yer alır?'],
      ['Temel hak ve hürriyetler hangi durumlarda sınırlanabilir?', 'Anayasa’ya göre temel haklar ancak Anayasa’da yazan sebeplerle ve kanunla sınırlanabilir. Sınırlama hakkın özüne dokunamaz ve ölçülü olmalıdır. Savaş, seferberlik ve olağanüstü hal durumlarında hakların kullanılması kısmen ya da tamamen durdurulabilir. Ama yaşama hakkı, din ve vicdan özgürlüğü ve suçsuzluk karinesi bu durumda da korunur.'],
      ['İnsanın insan olmasından kaynaklanan haklar nelerdir?', 'Bunlar kişiye doğuştan ait olan temel haklardır. Anayasa bunları dokunulmaz, devredilmez ve vazgeçilmez sayar. Yaşama hakkı, vücut bütünlüğü, işkence yasağı, kişi özgürlüğü, düşünce ve inanç özgürlüğü, özel hayatın gizliliği bunlardandır. Görevde yakaladığım bir şüphelinin de bu hakları vardır ve korumak benim görevimdir.'],
      ['Toplumsal hayatı düzenleyen kurallar nelerdir?', 'Din, ahlak, görgü, örf ve âdet ile hukuk kurallarıdır. Hepsi insanların bir arada düzenli yaşamasını sağlar. Hukuk kuralını ötekilerden ayıran, arkasında devletin yaptırım gücünün olmasıdır. Ahlak kuralına uymayan kınanır, hukuk kuralına uymayan cezalandırılır.'],
      ['Erozyon nedir? Nasıl önlenir?', 'Erozyon, toprağın su ve rüzgârla taşınıp kaybolmasıdır. Ormansızlaşma, eğimli arazide yanlış sürüm ve aşırı otlatma erozyonu artırır. Ağaçlandırma, eğime dik sürüm, taraçalama ve meraların korunması ile önlenir. Kaybolan toprağın yerine gelmesi yüzlerce yıl sürer.'],
      ['Dağların kıyıya dik uzandığı bölge hangisidir? Bunun sonucu nedir?', 'Ege Bölgesi’dir. Dağlar kıyıya dik uzandığı için deniz etkisi iç kesimlere kadar sokulur. Kıyılar girintili çıkıntılıdır, Gediz ve Büyük Menderes gibi ovalar denize açılır, ulaşım kolaydır. Karadeniz ve Akdeniz’de ise dağlar kıyıya paraleldir.'],
      ['Türkiye’nin önemli madenleri nerelerde çıkar?', 'Bor madeni en çok Balıkesir, Kütahya ve Eskişehir’de çıkar, dünyadaki bor rezervinin büyük bölümü Türkiye’dedir. Taş kömürü Zonguldak’ta, linyit Afşin-Elbistan ve Soma’dadır. Demir Sivas Divriği’de, bakır Artvin Murgul ve Kastamonu Küre’de, krom Elazığ ve Muğla’da, boksit Konya Seydişehir’de çıkar.'],
      ['Türkiye’de hangi ürün nerede yetişir? Birkaç örnek ver.', 'Fındık Karadeniz’de, en çok Ordu ve Giresun’da yetişir, Türkiye dünyanın en büyük fındık üreticisidir. Çay Rize’de, kayısı Malatya’da, Antep fıstığı Gaziantep ve Siirt’te yetişir. Pamuk Çukurova, Ege ve Harran ovasında, zeytin Ege ve Marmara’da, turunçgiller Akdeniz kıyısında yetiştirilir. Buğday en çok İç Anadolu’da, ayçiçeği Trakya’da ekilir.'],
      ['Türkiye’de görülmesi gereken tarihî yerlerden birkaçını anlatır mısın?', 'İstanbul’da Ayasofya ve Topkapı Sarayı, Nevşehir’de Kapadokya’nın peribacaları, İzmir’de Efes Antik Kenti vardır. Edirne’deki Selimiye Camii Mimar Sinan’ın ustalık eseridir. Şanlıurfa’daki Göbeklitepe dünyanın bilinen en eski tapınağıdır. Ankara’daki Anıtkabir ise her vatandaşın görmesi gereken yerdir.'],
      ['Montrö Boğazlar Sözleşmesi nedir?', '20 Temmuz 1936’da imzalandı. Lozan’da kurulan uluslararası Boğazlar Komisyonu kaldırıldı ve boğazların denetimi Türkiye’ye geçti. Türkiye boğazlara asker yerleştirebildi. Barışta ticaret gemileri serbestçe geçer, savaş gemilerine ise sınır konmuştur.'],
    ],
  },
];

/** Bilgi sorularında cevapta geçmesi beklenen noktalar: 'görünen ad:kök|kök;...'. Kök kelime başında aranır. */
const NOKTALAR: Record<string, string> = {
  'z-atasozu-1': 'birlikte çalışmak:birlik|beraber|ekip|yardımlaş|dayanış;tek başına yetmemek:tek baş|tek kişi|yalnız;güçlenmek, iyi sonuç:güç|sonuç|başar|kolay',
  'z-atasozu-2': 'küçük yaş:küçük|çocuk|erken|genç|yaşken;eğitim:eğit|öğren|öğret|terbiye;alışkanlık kalıcı olur:alışkanlık|kalıcı|yıllar|huy|ileride|değiş',
  'z-atasozu-3': 'ileride lazım olmak:ileri|lazım|gün gel|işe yara;saklamak, tutumlu olmak:sakla|tutum|atma|biriktir;hazırlıklı olmak:hazır|tedbir|önlem',
  'z-atasozu-4': 'zorluk görmüş olmak:zorluk gör|zorluklar|zorluklara|sıkıntı|çile|tecrübe;dayanıklılık:dayan|güçlü|alışkın|alışmış;etkilenmemek:etkilen|yılma|sarsıl|kolay',
  'z-atasozu-5': 'karşılık görmek:karşılı|sonuc|sonuç;yapılan davranış:yaptığ|yapılan|davran|emek|iyilik|kötülük',
  'z-atasozu-6': 'söz söyleyen çok olmak:çok kişi|çok olunca|çok olursa|herkes|fazla|kalabalık;karar:karar;gecikmek:gecik|geç |uza;tek sorumlu:tek|bir kişi|komutan|lider|sorumlu',
  'z-atasozu-7': 'küçük birikim:küçük|azar|az |birik;zaman ve sabır:zaman|sabır|her gün|düzenli|yıl;büyük sonuç:büyük|sonuç',
  'z-atasozu-8': 'gerçek dost:dost|arkadaş;doğruyu söylemek:doğru|gerçeğ|hata|eleştir;hoşa gitmese de:hoş|kır|acı|üz',
  'z-atasozu-9': 'çevreden etkilenmek:etkile|benze|örnek al|uyar;birlikte olunan kişiler:arkadaş|çevre|birlikte|ekip',
  'z-atasozu-10': 'danışmak:danış|sorarım|sormak|sorulur|fikir;bilgili olsak bile:bilgi|bilse|tecrübe;başkasının bilgisi:başka|bilen|tanıyan|uzman',
  'z-atasozu-11': 'öfke:öfke|sinir|kızgın;kendine zarar vermek:kendine|zarar|haksız;sakin kalmak:sakin|kontrol|sabır|sabret|güvenini sars|güveni sars',
  'z-atasozu-12': 'işin tehlikesi:tehlike|risk;uğraşılan iş:işin|işi |işimiz|uğraş|meslek;tedbir almak:tedbir|önlem|dikkat',
  'z-atasozu-13': 'kötü iş, suç:kötü|suç|hırsız|yanlış;bahane hazırlamak:bahane|gizle|önceden|kılıf;araştırmak:delil|araştır|incele|sorgula|inan',
  'z-atasozu-14': 'düzen ve temizlik:düzen|temiz|tertip;kişiyi yaşadığı yerden tanımak:yaşadı|yaşadığı yer|yattığı yer|çalıştığı yer|oda|çalıştı|karakol;kişilik göstergesi:göster|anlaş|belli|kişilik|karakter',
  'z-atasozu-15': 'harcamayı gelire göre yapmak:harca|gelir|maaş|kazan;borca girmemek:borç|borca|sıkıntı|aşma;hesap bilmek:hesap|plan|birik|tutum|ayarla',
  'z-atasozu-16': 'başkasına bağımlılık:başka|dışarı|yardım|bağımlı;kalıcı olmamak:uzun süre|kalıcı|sürek|yürüme;kendi gücünü kurmak:kendi gücü|kendi ayak|kendi kaynağ|yerli|üret',
  'z-atasozu-17': 'yalan:yalan;ortaya çıkmak:ortaya|anlaş|er geç|kısa sür;güven kaybı:güven kayb|güveni kaybet|güveni bitir|güvenini|güvenilmez|itibar|doğru',
  'z-atasozu-18': 'iyilik:iyilik|yardım|emek;nankörlük:nankör|karşılık|ihanet|zarar;dikkatli güvenmek:dikkat|kime güven|güvenirken|seçerek|seçmek',
  'z-atasozu-19': 'atasözü öğüt verir:öğüt|ders|nasihat;atasözü tam cümledir:cümle;deyim durumu anlatır:durum|kalıp|mecaz;örnek vermek:örne|mesela|damlaya|kulak',
  'z-atasozu-20': 'çok zor durum:çok zor|zor durum|ağır;acı, sıkıntı:acı|sıkıntı|çile|katlan',
  'z-atasozu-21': 'küçük olay:küçük|önemsiz|basit;büyütmek:büyüt|abart',
  'z-inkilap-1': 'egemenlik millette:egemenlik|millet|halk;seçim:seç|oy ;Cumhuriyet ya da saltanatın kaldırılması:1923|saltanat|cumhuriyet',
  'z-inkilap-2': 'ortak vatan ve gelecek:ortak|birlik|vatan|birleş;ırk ayrımı yapmamak:ayrım|ayırım|ırk|soy|mezhep;başka milletlere saygı:başka millet|diğer millet|diğer|düşman|saygı',
  'z-inkilap-3': 'ayrıcalık tanımamak:ayrıcalı|imtiyaz|üstün;eşitlik:eşit|aynı;bir örnek (aşar, kadın hakları):aşar|kadın|köylü|soyadı|kıyafet',
  'z-inkilap-4': 'devletin yatırım yapması:yatırım|fabrika|devlet;özel girişimin yetmediği alan:özel|girişim|sermaye;bir örnek (Sümerbank, sanayi planı):sümerbank|sanayi|plan|etibank|demiryol',
  'z-inkilap-5': 'devlet din kurallarına dayanmaz:din;inanç özgürlüğü:inan|özgür|vicdan;dinsizlik değildir ya da eşit uzaklık:dinsiz|eşit|tarafsız|uzaklık;bir adım (halifelik, 1937):halife|1937|1928|tevhid|medeni',
  'z-inkilap-6': 'eskiyi yeniyle değiştirmek:eski|yerine|değiş;çağa uymak:çağa|çağın|çağdaş|ihtiyaç|modern;korumak ve sürdürmek:koru|sürek|durma|açık',
  'z-inkilap-7': 'inkılap köklü değişiklik:köklü|temelden|baştan|değiş;ıslahat düzeltme:düzelt|iyileştir|ıslahat;bir örnek:tanzimat|saltanat|harf|cumhuriyet|halife',
  'z-inkilap-8': 'okuma yazmayı kolaylaştırmak:okuma|kolay;1928:1928|yirmi sekiz;eğitimi yaymak:eğitim|yay|millet mektep|öğret',
  'z-inkilap-9': 'eğitimin birleştirilmesi:birleş|tek çatı|bağlan|bağlı;3 Mart 1924:1924|mart;Millî Eğitim Bakanlığı:bakanlı|maarif|milli eğitim|millî eğitim',
  'z-inkilap-10': 'kadın erkek eşitliği:kadın|eşit;resmî nikâh, tek eş:nikah|nikâh|evlil|tek eş;miras, boşanma hakkı:miras|boşan|tanık;1926:1926',
  'z-inkilap-11': 'karışıklığı önlemek:karış|aynı ad|aynı isim;resmî işler:resm|işlem|düzen|kayıt;eşitlik, unvanların kalkması:unvan|ünvan|ayrıcalı|eşit;1934:1934',
  'z-inkilap-12': 'içeride huzur:iç |içeri|yurtta|ülke içi|yurt|huzur;dışarıda barış:dış|barış|dünya;savaş son çare:savaş|hak|güç',
  'z-inkilap-13': 'bilim yol gösterir:bilim|ilim|yol;söylentiye değil bilgiye dayanmak:bilgi|söylenti|akıl|delil|batıl',
  'z-inkilap-14': 'yönetme gücü millette:millet|halk;kişi ya da aileye ait olmamak:kişiye|bir kişi|aile|padişah|zümre|sınıf;seçim ya da Anayasa:seç|anayasa|meclis|1921',
  'z-inkilap-15': 'vatan sınırları:sınır|bölün|yurd|yurt;bağımsızlık:bağımsız;Mebusan Meclisi, 1920:1920|mebusan|meclis',
  'z-inkilap-16': 'bağımsızlığın tanınması:bağımsız|tanın;24 Temmuz 1923:1923|temmuz;kapitülasyonların kalkması:kapitülasyon|sevr|sınır',
  'z-kitap-2': 'Atatürk yazdı ve okudu:atatürk|mustafa kemal;1919-1927 olayları:1919|kurtuluş|milli mücadele|millî mücadele|1927;Samsun ile başlar:samsun;Gençliğe Hitabe ile biter:gençli|hitabe',
  'z-kitap-4': 'Mehmet Akif Ersoy:akif|mehmet;Millî Mücadele günleri:mücadele|savaş|kurtuluş;yarışma ya da 12 Mart 1921:yarışma|1921|12 mart;ödülü almaması:ödül|bağış|para',
  'z-kitap-5': 'Mehmet Akif Ersoy:akif|mehmet;şiir kitabı, yedi bölüm:şiir|yedi;toplumsal sorunlar:toplum|dönem|sorun;İstiklal Marşı kitapta yok:istiklal|marş',
  'z-guncel-8': 'iyi yetişmiş insanların gitmesi:yetiş|eğitimli|nitelik|meslek;başka ülke:başka ülke|yurt dış;nedeni, daha iyi imkân:imkan|imkân|iş imkân|iş imkan|iş olanağ|maaş|çalışma;çözüm:azalt|önle|araştırma|destek|vermek',
  'z-guncel-10': 'ittifak ve üye ülkeler:üye|ittifak|müttefik;5. madde, ortak savunma:5 madde|beşinci|savunma|saldırı;Türkiye’nin ağırlığı:ağırlı|önem|ev sahib|türkiye',
  'z-guncel-11': 'iklim değişikliği:iklim;Birleşmiş Milletler konferansı:birleşmiş|konferans;sonuç, anlaşma durumu:anlaş|karar alın|karara var|sonuç;kendi yorumun:bence|düşün|göster',
  'z-kultur-1': 'Yunanistan:yunan;Bulgaristan:bulgar;Gürcistan:gürc;Ermenistan:ermen;Azerbaycan (Nahçıvan):azer|nahçıvan;İran:iran;Irak:ırak;Suriye:suriye',
  'z-kultur-2': 'Asya ile Avrupa arasında köprü:asya|avrupa|köprü;boğazlar:boğaz;enerji ve ticaret yolları:enerji|ticaret|petrol|gaz;güvenlik sorumluluğu:güvenli|sorumlu|risk|fırsat',
  'z-kultur-3': 'Ağrı Dağı:ağrı;yüksekliği 5.137 metre:5137|5 137|beş bin;yeri:ığdır|iğdır|doğu',
  'z-kultur-4': 'Şanlıurfa:urfa|şanlıurfa;yaklaşık 12 bin yıllık:12 bin|on iki bin|12000|12 000;en eski anıtsal yapı:eski|anıt|tapınak|yapı;UNESCO:unesco|miras',
  'z-kultur-5': 'ortada, güvenli konum:orta|güvenli konum|güvenli bir|uzak|merkez;Millî Mücadele merkezi:mücadele|yönetil|kurtuluş;Meclis’in açılması:meclis|1920;13 Ekim 1923:1923|13 ekim',
  'z-kultur-6': 'boğazın geçilmesini önlemek:boğaz|istanbul|geç;1915:1915|18 mart;Mustafa Kemal’in tanınması:mustafa kemal|atatürk',
  'z-kultur-7': 'Büyük Taarruz:taarruz|dumlupınar|başkomutan|meydan;1922:1922;kurtuluş, zafer:kurtul|zafer|bağımsız',
  'z-kultur-8': 'darbe girişimi:darbe;terör örgütü:terör|fetö|fetullah;millet engelledi:vatandaş|millet|halk|engelle;Demokrasi ve Millî Birlik Günü:demokrasi|birlik',
  'z-kultur-9': 'yasama:yasama|meclis;yürütme:yürütme|cumhurbaşkan;yargı:yargı|mahkeme;gücün tek elde toplanmaması:tek el|güç|gücün|denge|önle',
  'z-kultur-10': 'devlet Cumhuriyettir:cumhuriyet;nitelikleri:nitelik|laik|demokratik|sosyal;bölünmez bütünlük, dil, bayrak, başkent:bölün|dil|bayrak|başkent;değiştirilemez:değiş',
  'z-kultur-11': 'halkın yönetmesi:halk|millet;seçim:seç|oy ;düşünceye saygı, hukuk:saygı|özgür|hukuk|hak',
  'z-kultur-12': 'İçişleri Bakanlığı:içişleri|iç işleri;görev alanı:görev alan|polis|kırsal;2016 düzenlemesi:2016',
  'z-kultur-13': 'savunma örgütü:savunma|ittifak|örgüt|antlaşma;1949:1949;Türkiye 1952:1952;5. madde:5 madde|beşinci|saldırı',
  'z-kultur-14': 'darbe:darbe;Kıbrıs Türklerinin güvenliği:güvenli|türkler|can;garantör devlet:garant;20 Temmuz 1974:1974|temmuz',
  'm-ay2': 'demokratik:demokra|seçim;laik:laik|din;sosyal devlet:sosyal|ihtiyaç;hukuk devleti:hukuk|kanun|kural;değiştirilemez:değiş',
  'm-ay5': 'ülkeyi ve Cumhuriyeti korumak:koru|bağımsız|cumhuriyet;insanın huzuru ve gelişmesi:huzur|refah|geliş|mutlu;engelleri kaldırmak:engel|hak|özgür;jandarmanın yeri:jandarma|güvenli|görevim|görevimiz',
  'm-ay10': 'herkes kanun önünde eşit:eşit|aynı|değişme;ayrım yapmamak:ayrım|ayırım|dil|inanc|cinsiyet;devlet görevlisini bağlar:devlet|görevli|biz|idare;görevden örnek:kontrol|örne|vatandaş|karakol',
  'm-ay137': 'önce yerine getirmemek ve bildirmek:bildir|yerine getirme|yapma;yazılı yenilenirse yapmak:yazı;konusu suçsa hiç yapmamak:suç;sorumluluk:sorumlu',
  'm-kongre': 'Erzurum Kongresi:erzurum;Sivas Kongresi:sivas;cemiyetlerin birleşmesi:birleş|cemiyet|tek;vatanın bütünlüğü:vatan|bölün|bütün',
  'm-halk': 'ayrıcalık tanımamak:ayrıcalı|imtiyaz;eşit hizmet:eşit|aynı|hizmet;görevinle bağı:görevim|görevde|karakol|vatandaş|köy',
  'l-kaza': 'ikinci kazayı önlemek:ikinci|uyarı|güvenli|önle;112’ye haber vermek:112|ambulans|sağlık;üste bildirmek:üst|amir|bildir;görev dağıtmak:bir arkadaş|birini|görevlendir|görev ver|yönlendir;delilleri korumak:delil|iz',
  'l-anlasmazlik': 'ikisini de dinlemek:dinle|konuş;taraf tutmamak:taraf|eşit|adil|ayrı ayrı;göreve etkisini anlatmak:göreve|görevi aksat|güvenli|etkile;takip etmek ya da bildirmek:takip|bildir|izle',
  'l-afet': 'kendi ekibinin güvenliği:ekib|sağlam|ekibin güven;bilgi toplamak:muhtar|köylü|halk|bilgi|öğren;öncelikli kişiler:yaşlı|hasta|çocuk;ekibi bölmek:ikişer|ayır|görevlendir|görev dağıt|böl;haberleşme:telsiz|haber|bildir',
  'l-hata': 'hatayı kabul etmek:hata|yanlış|kabul;hemen düzeltmek:düzelt|değiştir|durdur;üste bildirmek:bildir|üst|amir;ders çıkarmak:ders|öğren|bir daha|tekrar|gözden kaçır',
  // 19 Ara: geçen yıl sorulan sorular
  'z-inkilap-18': 'ilk kurşun:kurşun|ateş;İzmir’in işgali:izmir|işgal|yunan;15 Mayıs 1919:1919|mayıs;gazeteci:gazeteci',
  'z-inkilap-19': 'manda ve himaye reddi:manda|himaye|kabul edilemez|reddet;tam bağımsızlık:bağımsız;cemiyetlerin birleşmesi:birleş|müdafaa|cemiyet;1919:1919|eylül',
  'z-inkilap-20': 'saltanatın kaldırılması:saltanat;Cumhuriyetin ilanı:cumhuriyet|1923;halifeliğin kaldırılması:halife|hilafet;egemenliğin millete ait olması:egemenli|millet',
  'z-kultur-15': 'İtalya’nın saldırısı:italya;Mustafa Kemal ve Tobruk:mustafa kemal|tobruk|gönüllü;Uşi Antlaşması:uşi|ouchy|antlaşma;Kuzey Afrika’daki son toprak:son toprak|afrika|libya',
  'z-kultur-16': 'Almanya ile ittifak:almanya|ittifak;kaybedilen toprakları geri almak:toprak|balkan|geri al;yeni cepheler:cephe;Rusya’ya yardımı kesmek:rusya|boğaz',
  'z-kultur-17': 'mermiyi sırtlamak:mermi|sırt|taşı|kaldır;18 Mart 1915:18 mart|1915;Ocean zırhlısı:ocean|zırhlı|gemi;Nusret ve mayınlar:nusret|mayın',
  'z-kultur-18': 'limanlar arası taşıma:liman|taşı;Türk bayraklı gemiler:türk bayrak|türk gemi;1 Temmuz 1926:1926|temmuz;kapitülasyonlar:kapitülasyon|yabancı',
  'z-kultur-19': '18 yaş:18|on sekiz;er ve erbaşlar:er|erbaş|silah altı;askerî öğrenciler:öğrenci;hükümlüler:hükümlü|cezaevi|infaz',
  'z-kultur-20': '18 yaş:18|on sekiz;ilkokul mezunu:ilkokul|okul;askerlik görevi:askerlik;görevden çekilmek:çekil|istifa',
  'z-guncel-13': 'ses hızının beş katı:ses hız|beş kat|5 kat|mach;önlenmesi zor:önlen|yakalan|zor;Tayfun ve Roketsan:tayfun|roketsan;yerli üretim:yerli|kendi|millî|milli',
  'z-guncel-14': 'KAAN savaş uçağı:kaan|savaş uçağı|muharip;TUSAŞ:tusaş;Kızılelma insansız:kızılelma|insansız;Baykar:baykar',
  'z-guncel-15': 'öğrenen bilgisayar:bilgisayar|makine|öğren;veriden öğrenmek:veri;örnek vermek:asistan|çeviri|örne;kontrol etmek:kontrol|denetle',
  'z-atasozu-22': 'aşırı koruma:koru|sakın|özen;beklenmedik zarar:zarar|başına|beklenmedik',
  'z-atasozu-23': 'değerli kişi:değerli|ağırbaşlı|ciddi;yerinden ve sözünden oynamamak:oynamaz|dönmez|yerinden|sözünden',
  'z-atasozu-24': 'dayanma sınırı:sınır|dayan;en zayıf nokta:zayıf|ince;önceden önlem:önceden|önlem|güçlendir',
  'z-dusun-13': 'doğru ve yanlış:doğru|yanlış|iyi|kötü;ahlaktan farkı:ahlak;meslek etiği:meslek|kamu görevli|tarafsız',
  'z-liderlik-1': 'örnek olmak:örnek;kurala önce uymak:kural|disiplin;önde gitmek:önde|öncü|lokomotif|ilk;ekibi peşinden götürmek:ekib|arkası|peşinden|yapalım',
  'z-inkilap-21': 'Tevhid-i Tedrisat:tevhid|birleş;Harf İnkılabı:harf|alfabe|1928;Millet Mektepleri:millet mektep|okuma yazma;amacı:amaç|çağdaş|okur yazar|birlik',
  'z-inkilap-22': 'Doğu Cephesi:doğu|ermeni|karabekir;Güney Cephesi:güney|fransız|antep|maraş|urfa;Batı Cephesi:batı|yunan;sonuç:gümrü|ankara antlaşma|büyük taarruz|mudanya',
  'z-inkilap-23': 'Kuvâ-yı Millîye yetersizdi:kuva|yerel|dağınık|disiplin|yetersiz;tek komuta:komuta|emir|meclis;Yunan ilerleyişi:yunan|ilerle|durdur;Birinci İnönü:inönü|1921',
  'z-inkilap-24': 'Şemsi Efendi:şemsi;Askerî Rüştiye:rüştiye|selanik;Manastır İdadisi:manastır|idadi;Harbiye ve Harp Akademisi:harbiye|harp akademi|kurmay',
  'z-inkilap-25': 'din kuralına dayanmamak:din|dünya iş|akıl|bilim;laiklik:laik;inanç özgürlüğü:özgür|inanç|eşit',
  'z-inkilap-26': 'vatan bölünmez:vatan|bölün|bütün;manda ve himaye reddi:manda|himaye;millî irade:millî irade|milli irade|irade|kuvvet;Heyet-i Temsiliye:heyet|temsil',
  'z-inkilap-27': 'asayiş gerekçesi:asayiş|çete|karışık|rum;geniş yetki:yetki;Millî Mücadele’yi başlatmak:mücadele|kurtuluş|anadolu;19 Mayıs 1919:19 mayıs|1919',
  'z-inkilap-28': 'çağdaşlaşmak:çağdaş|medeniyet|modern;bağımsızlığı korumak:bağımsız|kalıcı;millet egemenliği ve bilim:egemenli|bilim|akıl',
  'z-inkilap-29': 'toplumsal hayat:toplumsal|sosyal;Şapka Kanunu:şapka;1925:1925;çağdaşlaşma:çağdaş|modern',
  'z-inkilap-30': 'Başkomutanlık:başkomutan;Meclis’in yetkisi, üç ay:meclis|yetki|üç ay|3 ay;Tekâlif-i Millîye:tekâlif|tekalif|halk;Gazi ve mareşal:gazi|mareşal',
  'z-inkilap-31': '1931:1931;Türk tarihini araştırmak:tarih|araştır;bilimsel yöntem:bilim|belge;Atatürk:atatürk',
  'z-inkilap-32': '1932:1932;Türkçeyi araştırmak, sadeleştirmek:türkçe|dil|yabancı|sadeleş;Atatürk:atatürk;26 Eylül Dil Bayramı:26 eylül|dil bayram|kurultay',
  'z-inkilap-33': 'Ruslara karşı:rus;Muş ve Bitlis’i geri almak:muş|bitlis|geri al;1916:1916;Doğu Cephesi:doğu|kafkas',
  'z-inkilap-34': 'Maraş:maraş;Fransız işgali:fransız|işgal;ilk kurşun:kurşun|ateş;halkın direnişi:halk|direniş|ayaklan',
  'z-inkilap-35': 'Selanik:selanik;1881:1881;Ali Rıza Efendi:ali rıza;Zübeyde Hanım:zübeyde',
  'z-inkilap-36': '1923, İzmir:1923|izmir;ekonomik bağımsızlık:ekonomik bağımsız|iktisadi bağımsız|ekonomi;yerli mal, millî sanayi:yerli|sanayi;Misak-ı İktisadi:misak',
  'z-kultur-21': 'Alman gemileri:alman|goeben|breslau;Osmanlı’ya geçmesi:satın|sığın|osmanlı;Rus limanlarını bombalamak:rus|bombala|karadeniz;savaşa giriş:savaşa gir|savaş',
  'z-kultur-22': 'Şubat 1992:1992|şubat;Hocalı, Karabağ:hocalı|karabağ;Ermeni güçleri:ermeni;sivillerin öldürülmesi:sivil|613|kadın|çocuk',
  'z-kultur-23': '29 Mayıs 1453:1453|29 mayıs;Fatih Sultan Mehmet:fatih;Ayasofya kilise olarak yapıldı:kilise|bizans;camiye çevrilmesi:cami',
  'z-kultur-24': 'İtalya ve 1947:italya|1947|paris;silahsız olma şartı:silah;kara suları, hava sahası, kıta sahanlığı:kara su|hava saha|kıta sahan|deniz;Kıbrıs ya da Batı Trakya:kıbrıs|batı trakya|azınlık',
  'z-kultur-25': 'Anayasa Mahkemesi:anayasa mahkeme;Yargıtay:yargıtay;Danıştay:danıştay;Uyuşmazlık Mahkemesi:uyuşmazlık',
  'z-kultur-26': 'bağımsızlık ve bütünlük:bağımsız|bütünlü|bölün;Cumhuriyet ve demokrasi:cumhuriyet|demokrasi;refah ve huzur:refah|huzur|mutlu;engelleri kaldırmak:engel|hak|özgür',
  'z-kultur-27': 'kanunla sınırlama:kanun;özüne dokunmamak, ölçülülük:öz|ölçülü;savaş ve olağanüstü hal:savaş|olağanüstü|ohal|seferber;dokunulamayan haklar:yaşama|vicdan|suçsuz',
  'z-kultur-28': 'doğuştan:doğuştan|insan olduğu|kişiliğine;dokunulmaz, devredilmez:dokunulmaz|devredilmez|vazgeçilmez;yaşama hakkı:yaşama;örnek hak:işkence|özgür|özel hayat|vücut',
  'z-kultur-29': 'din:din;ahlak:ahlak;görgü, örf ve âdet:görgü|örf|adet|âdet|gelenek;hukuk ve devlet yaptırımı:hukuk|yaptırım|devlet',
  'z-kultur-30': 'toprağın taşınması:toprak|taşın;su ve rüzgâr:su|rüzgar|rüzgâr|yağmur;ağaçlandırma:ağaç|orman;tarım önlemi:eğim|taraça|sürüm|mera|otlat',
  'z-kultur-31': 'Ege:ege;deniz etkisi içeri sokulur:içeri|iç kesim|deniz etki|iklim;girintili kıyı:girintili;ovalar ve ulaşım:ova|ulaşım|gediz|menderes',
  'z-kultur-32': 'bor:bor;taş kömürü Zonguldak:zonguldak|taş kömür;demir Divriği:divriği|demir;bakır ya da krom:bakır|krom|murgul|küre',
  'z-kultur-33': 'fındık Karadeniz:fındık;çay Rize:çay|rize;pamuk:pamuk;buğday ya da zeytin:buğday|zeytin|ayçiçeği|fıstık|kayısı',
  'z-kultur-34': 'İstanbul:ayasofya|topkapı|istanbul;Kapadokya:kapadokya|nevşehir|peribaca;Selimiye:selimiye|sinan|edirne;Anıtkabir ya da Göbeklitepe:anıtkabir|göbekli|efes',
  'z-kultur-35': '1936:1936;denetim Türkiye’ye geçti:türkiye|egemen|denetim;komisyon kalktı ya da asker yerleşti:komisyon|asker|silahlan;gemilerin geçişi:gemi|geçiş',
  'z-guncel-16': 'TCG Anadolu:anadolu;insansız hava aracı:insansız|iha|siha;2023:2023;görevi:çıkarma|taşı|afet',
  'z-guncel-17': 'Hürkuş:hürkuş;TUSAŞ:tusaş;Vecihi Hürkuş:vecihi;pilot eğitimi:pilot|eğitim',
  'z-guncel-18': 'MİLGEM:milgem|millî gemi|milli gemi;TCG Heybeliada:heybeliada;2011:2011;yerli tasarım:yerli|türkiye|millî|milli',
  'z-guncel-19': 'yerli elektrikli otomobil:elektrik|otomobil|yerli;Bursa Gemlik:bursa|gemlik;2022 ya da 2023:2022|2023;yerli üretimin yararı:teknoloji|ekonomi|para|döviz',
  'z-guncel-20': 'soykırım:soykırım;sivil kayıp:sivil|çocuk|on binlerce;Uluslararası Adalet Divanı:adalet divan|güney afrika|dava;Türkiye’nin tutumu:türkiye',
  'z-guncel-21': 'TUSAŞ:tusaş;millî helikopter:millî|milli|yerli|helikopter;Jandarma’ya teslim:jandarma;kullanım alanı:arama|kurtarma|taşı',
  'z-kitap-9': 'Dokuzuncu Hariciye Koğuşu:dokuzuncu|hariciye;Fatih-Harbiye:fatih;konusu:hasta|bacak|doğu|batı|neriman',
  'z-kitap-10': 'Yaşar Kemal:yaşar kemal;Çukurova:çukurova;Abdi Ağa ya da ağa zulmü:abdi|ağa|zulüm|zulm;haksızlığa karşı mücadele:haksız|mücadele|dağa',
  'z-kitap-11': 'Servet-i Fünûn:servet;Rübab-ı Şikeste:rübab|şikeste;özgürlük ve adalet:özgür|adalet|baskı;başka eser:haluk|şermin|sis',
  'z-atasozu-25': 'geçici olan gider:geçici|gider|gelip geçer;kalıcı ve değerli kalır:kalıcı|değerli|kalır|asıl;örnek:örne|birlik|personel|görev',
  'z-atasozu-26': 'güzel şeyin bedeli:güzel|bedel|zorluk|sıkıntı;katlanmak:katlan|kabul|dayan;örnek:meslek|askerlik|görev|örne',
  'z-atasozu-27': 'önce kendine bakmak:kendine|kendini|kendi hata|önce kendi;başkasını eleştirmek:başkası|eleştir|suçla;empati:hisset|empati|anla|yerine koy',
  'z-atasozu-28': 'çok kalabalık:kalabalık|dolu;deyim:deyim;örnek:örne|bayram|maç|miting|cami|stad',
  'z-atasozu-29': 'acele:acele|aceleyle;hata:hata|yanlış|zarar;düşünerek, planlı yapmak:düşün|plan|dikkat|sakin',
  'z-atasozu-30': 'başa gelen kötülük:musibet|kötülük|başına|olay;öğüt:öğüt|nasihat;tecrübe öğretir:tecrübe|ders|öğren',
  'z-atasozu-31': 'alay etmemek:alay|gülme|küçümse;aynı durum başa gelebilir:başına|bize de|herkesin;anlayışlı olmak:anlayış|yardım|empati|saygı',
  'z-liderlik-2': 'yönetici yetkiyle çalışır:yetki|makam|kural|plan;lider etkiler:etkile|gönüllü|güven|örnek;ikisi birlikte:ikisi|birlikte|hem',
  'z-liderlik-3': 'yön göstermek:yön|hedef|plan;sorumluluk almak:sorumlu;örnek olmak:örnek;takdir ve dinlemek:takdir|teşekkür|dinle|ödül',
  'z-liderlik-4': 'ekibin fikrini almak:fikir|görüş|danış|sor;kararı sahiplenmek:sahiplen|benimse|katıl;son karar liderde:son karar|sorumlu;acil durum istisnası:acil|zaman',
  'z-liderlik-5': 'ortak hedef:hedef|amaç;etkilemek, yönlendirmek:etkile|yönlendir|yön;güven:güven;örnek olmak:örnek|önde|adil',
};
const noktalar = (id: string): Nokta[] =>
  (NOKTALAR[id]?.split(';') ?? []).map((x) => {
    const i = x.lastIndexOf(':');
    return { ad: x.slice(0, i), kok: x.slice(i + 1) };
  });

const HEDEF: Record<Gecis, string> = { 'uzman-asb': 'astsubay', 'asb-sb': 'subay', 'muv-asb': 'muvazzaf astsubay', 'muv-sb': 'muvazzaf subay' };

export type MulakatSorusu = Kart & { konu: Konu; noktalar: Nokta[]; /** Adaylar geçen yılın mülakatında sorulduğunu bildirdi. */ gecenYil?: boolean };

/** 19 Ara (başkan): adayların geçen yıl sorulduğunu bildirdiği sorular. */
const GECEN_YIL = new Set<string>([
  'Hasan Tahsin kimdir, neden önemlidir?',
  'Sivas Kongresi’nde manda ve himaye hakkında ne karar alındı?',
  'Cumhuriyetçilik ilkesi doğrultusunda yapılan inkılaplar nelerdir?',
  'Trablusgarp Savaşı nedir?',
  'Osmanlı Devleti Birinci Dünya Savaşı’na neden girdi?',
  'Çanakkale Savaşı’nda Seyit Onbaşı ne yaptı?',
  'Kabotaj Kanunu nedir?',
  'Seçimlerde kimler oy kullanamaz?',
  'Kimler milletvekili seçilebilir?',
  'Hipersonik füze nedir? Tayfun Blok-4 hakkında ne biliyorsun?',
  'KAAN ve Kızılelma nedir?',
  'Yapay zekâ nedir?',
  '"Sakınılan göze çöp batar" ne anlatır?',
  '"Ağır taş yerinden oynamaz" ne anlatır?',
  '"İp inceldiği yerden kopar" ne anlatır?',
  'Etik nedir? Ahlaktan farkı var mı?',
  'Gerçek lider kimdir? Lokomotif lider ne demek?',
  'Atatürk’ün eğitim alanında yaptığı inkılaplar nelerdir?',
  'Millî Mücadele’de hangi cepheler vardı?',
  'Kurtuluş Savaşı’nda düzenli orduya neden geçildi?',
  'Mustafa Kemal hangi okullarda okudu?',
  'Seküler devlet ne demektir?',
  'Erzurum Kongresi’nde hangi kararlar alındı?',
  'Mustafa Kemal Dokuzuncu Ordu Müfettişi olarak neden Samsun’a gönderildi?',
  'Atatürk inkılapları neden yapıldı?',
  'Kılık kıyafet değişikliği hangi inkılap alanındadır?',
  'Sakarya Savaşı öncesinde Meclis Mustafa Kemal’e hangi yetkiyi verdi?',
  'Türk Tarih Kurumu neden kuruldu?',
  'Türk Dil Kurumu ne zaman ve neden kuruldu?',
  'Mustafa Kemal Birinci Dünya Savaşı’nda Muş ve Bitlis’te ne yaptı?',
  'Sütçü İmam kimdir?',
  'Atatürk nerede doğdu, annesi ve babası kimdir?',
  'İzmir İktisat Kongresi nedir?',
  'Yavuz ve Midilli gemileri nedir?',
  'Hocalı katliamı nedir?',
  'İstanbul’un fethi ve Ayasofya hakkında ne biliyorsun?',
  'On İki Ada sorunu nedir? Yunanistan ile başka hangi sorunlarımız var?',
  'Yüksek mahkemeler hangileridir?',
  'Anayasa’ya göre devletin temel amaç ve görevleri nelerdir?',
  'Temel hak ve hürriyetler hangi durumlarda sınırlanabilir?',
  'İnsanın insan olmasından kaynaklanan haklar nelerdir?',
  'Toplumsal hayatı düzenleyen kurallar nelerdir?',
  'Erozyon nedir? Nasıl önlenir?',
  'Dağların kıyıya dik uzandığı bölge hangisidir? Bunun sonucu nedir?',
  'Türkiye’nin önemli madenleri nerelerde çıkar?',
  'Türkiye’de hangi ürün nerede yetişir? Birkaç örnek ver.',
  'Türkiye’de görülmesi gereken tarihî yerlerden birkaçını anlatır mısın?',
  'Montrö Boğazlar Sözleşmesi nedir?',
  'İlk insansız uçak gemimiz hangisidir? TCG Anadolu hakkında ne biliyorsun?',
  'İlk yerli eğitim uçağımız hangisidir?',
  'İlk millî savaş gemimiz hangisidir?',
  'Togg nedir, nerede üretiliyor?',
  'Gazze’de yaşananlar dünyada nasıl tanımlanıyor?',
  'Gökbey helikopteri nedir?',
  'Peyami Safa’nın önemli eserleri nelerdir?',
  'İnce Memed kimin eseridir, ne anlatır?',
  'Tevfik Fikret kimdir?',
  '"Sel gider, kum kalır" ne anlatır?',
  '"Her gülün dikeni vardır" ne anlatır?',
  '"İğneyi kendine, çuvaldızı başkasına batır" ne anlatır?',
  '"İğne atsan yere düşmez" ne anlatır?',
  '"Acele işe şeytan karışır" ne anlatır?',
  '"Bir musibet bin nasihatten iyidir" ne anlatır?',
  '"Gülme komşuna, gelir başına" ne anlatır?',
  'Lider ile yönetici arasındaki fark nedir?',
  'Liderin görevi nedir? Ekibini nasıl motive eder?',
  'Katılımcı (demokratik) lider nedir?',
  'Liderlik nedir?',
  'Soyadı Kanunu neden çıkarıldı?',
]);

/** Geçiş ve branş kartının konusu. */
function kartKonusu(k: Kart): Konu {
  if (k.id.startsWith('b-')) return 'brans';
  if (k.id === 'k-kendin') return 'kisi';
  return ({ tanitim: 'kisi', metin: 'ozet', liderlik: 'liderlik', gundem: 'guncel', gelisim: 'guncel' } as const)[k.tur];
}

/** Seçilen geçiş ve branşın bütün soruları, konu sırasıyla. Metindeki {hedef} adayın olmak istediği şeydir. */
export function butunSorular(gecis: Gecis, brans: string, bransAd: string): MulakatSorusu[] {
  const h = HEDEF[gecis];
  const yerlestir = (m: string) => m.replaceAll('{hedef}', h).replaceAll('{Hedef}', h[0].toLocaleUpperCase('tr') + h.slice(1));
  const ozel = kartlar(gecis, brans, bransAd).map((k) => ({ ...k, konu: kartKonusu(k) }));
  return KONULAR.flatMap((b) => [
    ...ozel.filter((k) => k.konu === b.k),
    ...b.sorular.map(([soru, ornek, takip], i) => ({
      id: `z-${b.k}-${i + 1}`, konu: b.k, tur: b.tur, soru: yerlestir(soru), ornek: yerlestir(ornek), adimlar: b.adimlar, takip: takip ? [takip] : [],
    })),
  ]).map((k) => ({ ...k, noktalar: noktalar(k.id), ...(GECEN_YIL.has(k.soru) ? { gecenYil: true } : {}) }));
}

/**
 * MÜLAKAT AÇILIŞI (17 Ara, başkan: "önce bir girsin, kendini tanıt desin, sonra zarf çek desin").
 * Komisyonun ilk sorusu hep budur; zarftan çıkmaz.
 */
export const GIRIS_SORUSU = 'Hoş geldin, otur. Kendini kısaca tanıtır mısın?';
export const ZARF_DAVETI = 'Teşekkür ederiz. Şimdi önündeki zarflardan birini çek bakalım.';
/**
 * Açılış örneği gerçek bir aday gibi konuşur (17 Ara, başkan: "ilçe komutanlığı diye bir şey yok, ilçe jandarma
 * komutanlığı var; meslek yüksekokulu değil üniversite; 'falanca ilçe jandarma komutanlığına bağlı bilmem ne karakol
 * komutanlığında asayiş tim komutanıyım' gibi yaz"). Rütbe geçişe, görev yeri ve görev branşa göre değişir.
 */
const GIRIS_RUTBE: Record<Gecis, { rutbe: string; baslangic: string }> = {
  'uzman-asb': { rutbe: 'Uzman Jandarma', baslangic: 'uzman jandarma olarak göreve başladım' },
  'asb-sb': { rutbe: 'Astsubay Kıdemli Çavuş', baslangic: 'astsubay olarak göreve başladım' },
  'muv-asb': { rutbe: 'Astsubay Çavuş', baslangic: 'sözleşmeli astsubay olarak göreve başladım' },
  'muv-sb': { rutbe: 'Teğmen', baslangic: 'sözleşmeli subay olarak göreve başladım' },
};
const IL = 'Kocaeli İl Jandarma Komutanlığı';
const GIRIS_BRANS: Record<string, { yer: string; asb: string; sb?: string; uzman?: string; okul?: string }> = {
  jandarma: { yer: 'Kartepe İlçe Jandarma Komutanlığına bağlı Uzunçiftlik Jandarma Karakol Komutanlığında', asb: 'asayiş tim komutanı olarak', sb: 'karakol komutanı olarak', uzman: 'asayiş timinde' },
  mebs: { yer: `${IL} Muhabere Elektronik ve Bilgi Sistemleri Şube Müdürlüğünde`, asb: 'bilgi sistemleri astsubayı olarak', sb: 'bilgi sistemlerinden sorumlu subay olarak' },
  havacilik: { yer: 'Van Jandarma Hava Grup Komutanlığında', asb: 'helikopter bakım astsubayı olarak', sb: 'helikopter pilotu olarak' },
  personel: { yer: `${IL} Personel Şube Müdürlüğünde`, asb: 'özlük işleri astsubayı olarak', sb: 'özlük işlerinden sorumlu subay olarak' },
  maliye: { yer: `${IL} Maliye Şube Müdürlüğünde`, asb: 'maaş ve ödeme işlerinden sorumlu astsubay olarak', sb: 'maaş ve ödeme işlerinden sorumlu subay olarak' },
  istihkam: { yer: `${IL} Lojistik Şube Müdürlüğünde`, asb: 'istihkam astsubayı olarak', sb: 'istihkam subayı olarak' },
  ikmal: { yer: `${IL} Lojistik Şube Müdürlüğünde`, asb: 'ikmal ve depo astsubayı olarak', sb: 'ikmal subayı olarak' },
  bakim: { yer: `${IL} Lojistik Şube Müdürlüğüne bağlı bakım onarım atölyesinde`, asb: 'araç bakım astsubayı olarak', sb: 'bakım onarımdan sorumlu subay olarak' },
  bando: { yer: 'Jandarma Genel Komutanlığı Bando Komutanlığında', asb: 'bando astsubayı olarak', sb: 'bando subayı olarak' },
  tabip: { yer: `${IL} revirinde`, asb: 'tabip olarak', sb: 'tabip olarak', okul: 'Tıp fakültesini' },
  dis_tabibi: { yer: `${IL} revirinde`, asb: 'diş tabibi olarak', sb: 'diş tabibi olarak', okul: 'Diş hekimliği fakültesini' },
  eczaci: { yer: `${IL} revirinde`, asb: 'eczacı olarak', sb: 'eczacı olarak', okul: 'Eczacılık fakültesini' },
  saglik: { yer: `${IL} revirinde`, asb: 'sağlık astsubayı olarak', sb: 'sağlık hizmetlerinden sorumlu subay olarak' },
  kimyager: { yer: 'Jandarma Kriminal Daire Başkanlığına bağlı bölge kriminal laboratuvarında', asb: 'kimyager olarak', sb: 'kimyager olarak', okul: 'Kimya bölümünü' },
  veteriner: { yer: 'Jandarma Köpek Eğitim Merkezi Komutanlığında', asb: 'veteriner olarak', sb: 'veteriner olarak', okul: 'Veteriner fakültesini' },
  muhendis: { yer: `${IL} Lojistik Şube Müdürlüğünde`, asb: 'mühendis olarak', sb: 'mühendis olarak', okul: 'Mühendislik fakültesini' },
};

export function girisSorusu(gecis: Gecis, brans: string, bransAd: string): MulakatSorusu {
  const h = HEDEF[gecis];
  const b = GIRIS_BRANS[brans] ?? { yer: `${IL} bünyesinde`, asb: `${bransAd} astsubayı olarak` };
  // Fakülte mezunu meslek branşları (tabip, eczacı, kimyager...) hep subaydır; astsubay/uzman gibi konuşturma.
  const meslek = !!b.okul;
  // Meslek branşı subaydır; hedef de subaylık (17 Ara denetimi: "Teğmen ... astsubay olmak istiyorum" çelişkisi).
  const hd = meslek ? HEDEF['muv-sb'] : h;
  const r = meslek ? GIRIS_RUTBE['muv-sb'] : GIRIS_RUTBE[gecis];
  const rol = meslek ? (b.sb ?? b.asb) : gecis === 'uzman-asb' ? (b.uzman ?? '') : gecis === 'muv-sb' ? (b.sb ?? `${bransAd} subayı olarak`) : b.asb;
  const okul = `${b.okul ?? 'Üniversiteyi'} bitirdikten sonra ${r.baslangic}.`;
  return {
    id: 'giris-tanit', konu: 'kisi', tur: 'tanitim', soru: GIRIS_SORUSU, takip: [],
    adimlar: ['Rütbeni, adını, branşını ve görev yerini söyle.', 'Eğitimini ve görev geçmişini bir iki cümlede topla.', 'Seni öne çıkaran bir işini kısaca örnekle.', `Neden ${hd} olmak istediğini söyleyip bitir.`],
    ornek: `Komutanım, ben ${r.rutbe} Ahmet Yılmaz, branşım ${bransAd}. ${okul} Şu an ${b.yer} ${rol ? `${rol} ` : ''}görev yapıyorum. Geçen yıl birliğimde yapılan denetimde sorumlu olduğum işin hazırlığını ekibimle ben yürüttüm ve eksiksiz tamamladık. Bu görevde ekip içinde sorumluluk almayı ve zor şartlarda sakin kalmayı öğrendim. Kendimi geliştirmeye devam etmek ve daha fazla sorumluluk almak için ${hd} olmak istiyorum. (Kendi rütbeni, görev yerini ve görevini söyle.)`,
    noktalar: [
      { ad: 'adını söylemek', kok: 'ad|ben |ismim' },
      // Branşın adını söyleyen de branşını söylemiş olur (18 Ara: "jandarma uzman çavuşuyum" eksik sayılıyordu).
      { ad: 'branşını söylemek', kok: ['branş', ...bransAd.toLocaleLowerCase('tr').split(/[^a-zçğıöşüâîû]+/).filter((w) => w.length >= 4).map((w) => w.slice(0, 6))].join('|') },
      { ad: 'görevinden söz etmek', kok: 'görev' },
      { ad: 'neden istediğini söylemek', kok: 'iste|isti|amac|amaç|hedef' },
    ],
  };
}

/** Kişinin kendi bilgileriyle açılış örneği. Girilen sözler eksiz kullanılır ki Türkçe ek hatası çıkmasın. */
export type TanitimBilgi = { ad: string; rutbe: string; okul: string; yil: string; yer: string; gorev: string; ozel: string; neden: string };
const nokta = (m: string) => (m.trim() ? (/[.!?]$/.test(m.trim()) ? m.trim() : `${m.trim()}.`) : '');
const buyuk = (m: string) => (m ? m[0].toLocaleUpperCase('tr') + m.slice(1) : m);
/**
 * TANITIM GİRDİSİNİ TEMİZLE (17 Ara, başkan: "bilmiyom yazdım, metne bilmiyom diye koymuş"). Yapay zekâ yok;
 * yalnız boş cevaplar atılır, kısaltmalar açılır, ad ve okul büyük harfle başlar. Kişinin bilgisi değiştirilmez.
 */
const BOS_CEVAP = /^(bilmiyorum|bilmiyom|bilmiyrm|bilmem|bilmiorum|yok|hiç|hic|yoktur|belli değil|bos|boş|x+|-+|\?+|\.+|yok ki|hatırlamıyorum|aklıma gelmiyor|geç|gec|pas)$/i;
export const bosCevapMi = (m: string) => BOS_CEVAP.test(m.trim().toLocaleLowerCase('tr').replace(/[.!?,\s]+$/g, ''));
const temiz = (m: string) => (bosCevapMi(m) ? '' : m.trim().replace(/\s+/g, ' '));
const kelimeBuyuk = (m: string) =>
  m
    .split(' ')
    .map((k) => (k.length <= 1 || /^(ve|ile|ilçe|il)$/.test(k) ? k : k[0].toLocaleUpperCase('tr') + k.slice(1)))
    .join(' ');
const KISALT: [RegExp, string][] = [
  [/(?<!\p{L})ast\.?(?!\p{L})/giu, 'astsubay'], [/(?<!\p{L})kd\.?(?!\p{L})/giu, 'kıdemli'], [/(?<!\p{L})üst\s*çvş\.?/giu, 'üstçavuş'], [/(?<!\p{L})baş\s*çvş\.?|(?<!\p{L})bçvş\.?/giu, 'başçavuş'],
  [/(?<!\p{L})çvş\.?/giu, 'çavuş'], [/(?<!\p{L})uzm\.?(?!\p{L})/giu, 'uzman'], [/(?<!\p{L})ütğm\.?/giu, 'üsteğmen'], [/(?<!\p{L})astğm\.?/giu, 'asteğmen'], [/(?<!\p{L})tğm\.?/giu, 'teğmen'],
  [/(?<!\p{L})yzb\.?/giu, 'yüzbaşı'], [/(?<!\p{L})söz\.?(?!\p{L})/giu, 'sözleşmeli'], [/(?<!\p{L})j\.?(?!\p{L})/giu, 'jandarma'], [/(?<!\p{L})önb\.?/giu, 'onbaşı'],
];
const rutbeYaz = (m: string) => kelimeBuyuk(KISALT.reduce((x, [r, y]) => x.replace(r, y), temiz(m).toLocaleLowerCase('tr')));
const okulYaz = (m: string) => kelimeBuyuk(temiz(m).replace(/(?<!\p{L})üni(?!\p{L})\.?|(?<!\p{L})üniv(?!\p{L})\.?/giu, 'Üniversitesi').replace(/(?<!\p{L})myo(?!\p{L})/giu, 'Meslek Yüksekokulu').replace(/(?<!\p{L})meb(?!\p{L})/giu, 'MEB'));
const gorevYaz = (m: string) =>
  temiz(m)
    .replace(/[.]$/, '')
    .replace(/\s+olarak$/i, '')
    .replace(/(?<!\p{L})(k|kom|kom\.|k\.)$/iu, 'komutanı')
    .replace(/(?<!\p{L})kh(?!\p{L})/giu, 'komutan yardımcısı')
    .toLocaleLowerCase('tr');
/** Tam cümle beklenen alan: en az üç kelime ve boş cevap değilse kullanılır. */
const cumle = (m: string) => {
  const x = temiz(m);
  return x.split(' ').length >= 3 ? buyuk(nokta(x)) : '';
};

// ---- SAÇMA GİRİŞ DENETİMİ (17 Ara, başkan: "ASD gibi saçma sapan şeyler de yazabilir, anlayan bir sistem kur") ----
// Yapay zekâ yok; telefonda çalışan kurallar. Her alan kendi anlamına göre denetlenir:
//  · klavye karalaması (asd, qwe, sdfg), aynı harf tekrarı (aaaa), ünlüsüz kelime (xvbn), 4+ ünsüz yan yana
//  · alanın türüne uygunluk: rütbede rütbe kelimesi, okulda okul kelimesi, yılda 1-40 arası sayı...
// Sorunlu alan metne GİRMEZ ve formda altına sebebi yazılır.
const UNLU = /[aeıioöuüâîû]/i;
const KLAVYE = ['qwertyuıopğü', 'asdfghjklşi', 'zxcvbnmöç', '1234567890'];
const kucuk = (m: string) => m.toLocaleLowerCase('tr');
/** Tek kelime karalama mı? */
export function karalamaMi(kelime: string): boolean {
  const w = kucuk(kelime).replace(/[^a-zçğıöşüâîû0-9]/g, '');
  if (!w) return false;
  if (/(.)\1\1/.test(w)) return true; // aaa
  if (/^(..)\1{2,}/.test(w)) return true; // asasas
  if (/[a-zçğıöşü]/.test(w) && w.length >= 2 && !UNLU.test(w)) return true; // ünlüsüz: xvb, sdfg
  if (/[^aeıioöuüâîû\d]{4,}/.test(w)) return true; // 4+ ünsüz yan yana
  if (w.length >= 3) {
    for (const sira of KLAVYE) {
      const ters = [...sira].reverse().join('');
      if (sira.includes(w) || ters.includes(w)) return true; // asd, qwe, ytrewq
      // kelimenin büyük kısmı klavye sırası mı (asdfk, qwer1)
      for (let i = 0; i + 4 <= w.length; i++) if (sira.includes(w.slice(i, i + 4)) || ters.includes(w.slice(i, i + 4))) return true;
    }
  }
  return false;
}
const kelimeler = (m: string) => temiz(m).split(/\s+/).filter(Boolean);
/** Metnin kelimelerinin çoğu gerçek kelimeye benziyor mu? */
const anlamliMi = (m: string, oran = 1) => {
  const k = kelimeler(m).filter((x) => /[a-zçğıöşüâîû]/i.test(x));
  if (!k.length) return false;
  const iyi = k.filter((x) => !karalamaMi(x)).length;
  return iyi / k.length >= oran;
};
const RUTBE_KELIME = /(astsubay|çavuş|cavus|çvş|başçavuş|onbaşı|uzman|erbaş|teğmen|tğm|yüzbaşı|yzb|binbaşı|yarbay|albay|subay|memur|sözleşmeli|er\b|jandarma|kd|ast\b|bçvş|ütğm|astğm|kıdemli)/i;
const OKUL_KELIME = /(üniversite|üni\b|univ|lise|yüksekokul|myo|akademi|okul|fakülte|enstitü|meslek|harp|aöf|açıköğretim|açık öğretim|önlisans|ön lisans|lisans|koleji|kolej|imam hatip|anadolu|mesleki|bölümü)/i;
const BIRLIK_KELIME = /(karakol|komutanl|bölük|tabur|alay|tugay|tümen|şube|müdürl|başkanl|merkez|ilçe|grup|tim|garnizon|okul|birli|karargâh|karargah|jandarma|sahil|istasyon|üs\b|filo|kışla|eğitim|lojistik|bakım|asayiş|trafik|komando|hudut|sınır|bölge)/i;

export type AlanSonuc = { kullan: boolean; uyari: string | null };
/** Bir alanın metne girip girmeyeceği ve formda altına yazılacak uyarı. */
export function tanitimAlan(k: keyof TanitimBilgi, m: string): AlanSonuc {
  const x = m.trim();
  if (!x) return { kullan: false, uyari: null };
  const red = (uyari: string): AlanSonuc => ({ kullan: false, uyari });
  if (bosCevapMi(x)) return red('Bu cevap metne girmez. Bilmiyorsan boş bırak.');
  switch (k) {
    case 'yil': {
      if (!/^\d+$/.test(x)) return red('Yalnız rakam yaz, örneğin 6.');
      const n = Number(x);
      return n >= 1 && n <= 40 ? { kullan: true, uyari: null } : red('1 ile 40 arasında bir sayı yaz.');
    }
    case 'rutbe':
      if (!anlamliMi(rutbeYaz(x)) || !RUTBE_KELIME.test(kucuk(rutbeYaz(x)))) return red('Rütbeni tanıyamadık. Aşağıdan seç ya da tam yaz, örneğin Astsubay Kıdemli Çavuş.');
      return { kullan: true, uyari: null };
    case 'ad': {
      const k2 = kelimeler(x);
      if (/\d/.test(x) || k2.length < 2 || k2.length > 5 || k2.some((w) => w.replace(/[^a-zçğıöşüâîû]/gi, '').length < 2) || !anlamliMi(x))
        return red('Adını ve soyadını yaz, örneğin Ahmet Yılmaz.');
      return { kullan: true, uyari: null };
    }
    case 'okul':
      if (!anlamliMi(okulYaz(x)) || !OKUL_KELIME.test(kucuk(okulYaz(x)))) return red('Okulunun adını tam yaz, örneğin Kocaeli Üniversitesi ya da Jandarma Astsubay Meslek Yüksekokulu.');
      return { kullan: true, uyari: null };
    case 'yer':
      if (!anlamliMi(x)) return red('Görev yerini tanıyamadık. Birliğinin adını yaz, örneğin Uzunçiftlik Jandarma Karakol Komutanlığı.');
      if (!BIRLIK_KELIME.test(kucuk(x))) return red('Yalnız il ya da ilçe adı yetmez. Birliğinin adını yaz, örneğin Kartepe İlçe Jandarma Komutanlığı.');
      return { kullan: true, uyari: null };
    case 'gorev':
      if (!anlamliMi(gorevYaz(x)) || /\d{2,}/.test(x)) return red('Görevini tanıyamadık. Unvanını yaz, örneğin asayiş tim komutanı.');
      return { kullan: true, uyari: null };
    case 'ozel':
    case 'neden':
      if (!anlamliMi(x, 0.8)) return red('Bu yazı anlaşılmıyor, metne girmez. Ne yaptığını düz bir cümleyle anlat.');
      if (kelimeler(x).length < 4) return red('Bunu en az birkaç kelimelik tam bir cümleyle yaz, yoksa metne girmez.');
      return { kullan: true, uyari: null };
  }
  return { kullan: true, uyari: null };
}
export const tanitimUyari = (k: keyof TanitimBilgi, m: string) => tanitimAlan(k, m).uyari;
/** Metne girecek hâli: sorunlu alanlar boşaltılır. */
export function tanitimSuz(t: TanitimBilgi): TanitimBilgi {
  const o = { ...t };
  (Object.keys(o) as (keyof TanitimBilgi)[]).forEach((k) => {
    if (!tanitimAlan(k, o[k]).kullan) o[k] = '';
  });
  return o;
}

export function ozelTanitim(ham: TanitimBilgi, gecis: Gecis, bransAd: string, brans?: string): string {
  const t = tanitimSuz(ham);
  // Meslek branşı (tabip, eczacı...) subaydır; hedefi de subaylıktır.
  const h = brans && GIRIS_BRANS[brans]?.okul ? HEDEF['muv-sb'] : HEDEF[gecis];
  const okul = okulYaz(t.okul);
  const yer = kelimeBuyuk(temiz(t.yer).replace(/[.]$/, ''));
  const gorev = gorevYaz(t.gorev);
  const neden = cumle(t.neden);
  const p = [
    [rutbeYaz(t.rutbe), kelimeBuyuk(temiz(t.ad))].some(Boolean) ? `Komutanım, ben ${[rutbeYaz(t.rutbe), kelimeBuyuk(temiz(t.ad))].filter(Boolean).join(' ')}.` : 'Komutanım,',
    `Branşım ${bransAd}.`,
    okul ? `${okul} mezunuyum.` : '',
    /^\d+$/.test(t.yil.trim()) && Number(t.yil.trim()) > 0 ? `${Number(t.yil.trim())} yıldır görevdeyim.` : '',
    yer ? `Görev yerim ${yer}.` : '',
    gorev ? `${yer ? 'Burada' : 'Şu an'} ${gorev} olarak görev yapıyorum.` : '',
    cumle(t.ozel),
    neden || `Kendimi geliştirmeye devam etmek ve daha fazla sorumluluk almak için ${h} olmak istiyorum.`,
  ];
  return p.filter(Boolean).join(' ');
}

/** Açılıştan sonra komisyonun araya girdiği ek sorular (premium, 17 Ara). Biri rastgele sorulur. */
export const GIRIS_TAKIP = [
  'Kaç yıldır bu görevdesin? En çok neyi öğrendin?',
  'Anlattığın o işte senin payın tam olarak neydi?',
  'Görev yerinde seni en çok zorlayan olay neydi?',
];

/** Zarftan ÇIKMAYAN sorular: açılış ve kapanış soruları yerinde sorulur (17 Ara: ilk soru "sonunda sormak istediğin" çıkmıştı). */
export const ZARFTAN_CIKMAZ = new Set(['z-dusun-12', 'z-kisi-12']);
