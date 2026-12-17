/**
 * MÜLAKAT HAZIRLIK İÇERİĞİ (16 Ara 2026). Kaynaklar ve dayanaklar: docs/MULAKAT_ARASTIRMA.md.
 * Puan başlıkları resmî formdan / yönetmelikten; Anayasa parçaları mevzuat.gov.tr metninden aynen.
 * Kartlar ve örnek cevaplar bizim hazırladığımız çalışma kartlarıdır: ÇIKMIŞ SORU DEĞİLDİR, öyle yazılmaz.
 */
export type Gecis = 'uzman-asb' | 'asb-sb' | 'muv-asb' | 'muv-sb';
export type Tur = 'tanitim' | 'metin' | 'liderlik' | 'gundem' | 'gelisim';

export type Kart = {
  id: string;
  tur: Tur;
  soru: string;
  /** Adayın önce okuyacağı parça. */
  parca?: { metin: string; kaynak: string };
  adimlar: string[];
  ornek: string;
  takip: string[];
};

export type Olcut = { k: string; ad: string; puan: number; sor: string };

export type GecisBilgi = {
  k: Gecis;
  ad: string;
  kisa: string;
  hedef: 'astsubay' | 'subay';
  form: 'muvazzaf' | 'kart';
  gecme: number;
  usul: string[];
  agirlik: string;
  dayanak: string;
};

const KART_USUL = [
  'Soruların yazılı olduğu kartlardan birini çekersin.',
  'Düşünmen ve anlatman için süre verilir. Yönetmelik bu sürenin kaç dakika olduğunu yazmıyor.',
  'Anlattıktan sonra komisyon aynı konuda sana soru sorabilir.',
  'Komisyon üyeleri puanı ayrı ayrı verir. Üyelerden biri psikologdur.',
];
const MUV_USUL = [
  'Heyet en az 3, en çok 5 kişidir.',
  'Üyeler birbirinden ayrı puan verir, notun bu puanların ortalamasıdır.',
  'Formda sekiz başlık vardır. Kendini tanıtman, kısa bir metni okuyup özetlemen ve gündemden bir konuyu yorumlaman beklenir.',
];

export const GECISLER: GecisBilgi[] = [
  { k: 'uzman-asb', ad: 'Uzman erbaş ya da uzman jandarmadan astsubaylığa', kisa: 'Astsubaylığa geçiş', hedef: 'astsubay', form: 'kart', gecme: 60, usul: KART_USUL, agirlik: 'Sıralamada yazılı sınav %40, mülakat %30, fiziki yeterlilik %20, vücut kitle indeksi %10 sayılır.', dayanak: 'JSGA Eğitim Merkezi Komutanlığı Temin Yönetmeliği, madde 37 ve 38' },
  { k: 'asb-sb', ad: 'Astsubaylıktan subaylığa', kisa: 'Subaylığa geçiş', hedef: 'subay', form: 'kart', gecme: 60, usul: KART_USUL, agirlik: 'Sıralamada ALES %40, mülakat %30, fiziki yeterlilik %20, vücut kitle indeksi %10 sayılır.', dayanak: 'JSGA Eğitim Merkezi Komutanlığı Temin Yönetmeliği, madde 16 ve 17' },
  { k: 'muv-asb', ad: 'Sözleşmeli astsubaylıktan muvazzaf astsubaylığa', kisa: 'Muvazzaf astsubaylık', hedef: 'astsubay', form: 'muvazzaf', gecme: 70, usul: MUV_USUL, agirlik: 'Başarı sırasında yazılı sınav %55, mülakat %30, fiziki yeterlilik %15 sayılır.', dayanak: 'Sözleşmeli Subay ve Astsubay Yönetmeliği, EK-Ç Mülakat Değerlendirme Formu' },
  { k: 'muv-sb', ad: 'Sözleşmeli subaylıktan muvazzaf subaylığa', kisa: 'Muvazzaf subaylık', hedef: 'subay', form: 'muvazzaf', gecme: 70, usul: MUV_USUL, agirlik: 'Başarı sırasında yazılı sınav %55, mülakat %30, fiziki yeterlilik %15 sayılır.', dayanak: 'Sözleşmeli Subay ve Astsubay Yönetmeliği, EK-Ç Mülakat Değerlendirme Formu' },
];

export const OLCUTLER: Record<GecisBilgi['form'], Olcut[]> = {
  muvazzaf: [
    { k: 'tavir', ad: 'Görünüş, tavır ve kendini tanıtma', puan: 20, sor: 'Dik durdun mu, kendini sırayla ve duraksamadan tanıttın mı?' },
    { k: 'anlama', ad: 'Anlama, muhakeme ve anlatma', puan: 20, sor: 'Parçaya bakmadan, kendi cümlelerinle özetledin mi?' },
    { k: 'liderlik', ad: 'Liderlik', puan: 10, sor: 'Ne yaptığını sırayla ve gerekçesiyle söyledin mi?' },
    { k: 'gundem', ad: 'Genel kültür ve gündem', puan: 10, sor: 'Konuyu hem özetledin hem yorumladın mı?' },
    { k: 'gelisim', ad: 'Kendini geliştirme gayreti', puan: 10, sor: 'Gerçekten bildiğin bir gelişmeyi örnek verdin mi?' },
    { k: 'turkce', ad: 'Türkçeyi doğru kullanma', puan: 10, sor: 'Cümlelerin tamamlandı mı, "ııı" ve "şey" az mıydı?' },
    { k: 'beden', ad: 'Beden dili', puan: 10, sor: 'Göz teması kurdun mu, ellerin sakin miydi?' },
    { k: 'ikna', ad: 'İkna kabiliyeti', puan: 10, sor: 'Söylediğini bir gerekçeyle destekledin mi?' },
  ],
  kart: [
    { k: 'bilgi', ad: 'Konu hakkında bilgi', puan: 20, sor: 'Söylediklerin doğru ve konuya uygun muydu?' },
    { k: 'kavrama', ad: 'İsteneni kavrama', puan: 20, sor: 'Kartta sorulanın tamamına cevap verdin mi?' },
    { k: 'ozguven', ad: 'Özgüven', puan: 20, sor: 'Sesin titremeden, sonuna kadar anlattın mı?' },
    { k: 'ifade', ad: 'İfade etme yeteneği', puan: 20, sor: 'Giriş, gelişme ve sonuç sırasını korudun mu?' },
    { k: 'beden', ad: 'Beden dili', puan: 20, sor: 'Göz teması kurdun mu, ellerin sakin miydi?' },
  ],
};

export const TURLER: { k: Tur; ad: string; ikon: 'account-tie-outline' | 'book-open-page-variant-outline' | 'compass-outline' | 'newspaper-variant-outline' | 'lightbulb-on-outline'; istenen: string; yontem: string[]; hata: string }[] = [
  {
    k: 'tanitim', ad: 'Kendini tanıtma', ikon: 'account-tie-outline',
    istenen: 'Kim olduğunu, nerede görev yaptığını ve neden burada olduğunu kısa ve düzenli anlatman.',
    yontem: ['Rütbeni, adını, branşını ve görev yerini söyle.', 'Eğitimini ve görev geçmişini tek cümlede topla.', 'Seni öne çıkaran bir işini somut örnekle anlat.', 'Neden bu mülakatta olduğunu söyleyip bitir.'],
    hata: 'Ezberlenmiş metni tek tonda okumak. Komisyon araya girip soru sorduğunda ezber bozulur.',
  },
  {
    k: 'metin', ad: 'Parça okuma ve özetleme', ikon: 'book-open-page-variant-outline',
    istenen: 'Kısa bir parçayı okuyup ana fikrini kendi cümlelerinle anlatman.',
    yontem: ['Parçayı bir kez baştan sona oku.', 'Kendine "bu parça tek cümlede ne diyor?" diye sor.', 'Önce ana fikri, sonra iki destekleyici bilgiyi söyle.', 'Günlük hayattan ya da görevden bir örnekle bitir.'],
    hata: 'Parçadaki cümleleri sırayla tekrar etmek. Senden istenen özet ve yorumdur.',
  },
  {
    k: 'liderlik', ad: 'Liderlik ve ani durum', ikon: 'compass-outline',
    istenen: 'Beklenmedik bir durumda sakin kalıp doğru sırayla hareket ettiğini göstermen.',
    yontem: ['Önce can güvenliğini sağla.', 'Durumu anla ve üstüne bildir.', 'Görev dağıt, kimin ne yapacağını söyle.', 'Sonucu takip et ve çıkardığın dersi anlat.'],
    hata: 'Her işi tek başına yapan kahraman gibi anlatmak. Liderlik, ekibi doğru çalıştırmaktır.',
  },
  {
    k: 'gundem', ad: 'Gündem ve genel kültür', ikon: 'newspaper-variant-outline',
    istenen: 'Son dönemden bir konuyu özetleyip kendi yorumunu katman.',
    yontem: ['Ne olduğunu iki cümlede söyle.', 'Neden önemli olduğunu açıkla.', 'Ülkemize ya da görevimize etkisini söyle.', 'Ölçülü bir yorumla bitir.'],
    hata: 'Siyasi tartışmaya girmek ya da emin olmadığın rakamı söylemek.',
  },
  {
    k: 'gelisim', ad: 'Kendini geliştirme', ikon: 'lightbulb-on-outline',
    istenen: 'Güvenlik, savunma sanayisi ya da branşınla ilgili bir gelişmeyi bilip yorumlaman.',
    yontem: ['Takip ettiğin gelişmeyi adıyla söyle.', 'Ne işe yaradığını basitçe anlat.', 'Kendi görevine nasıl katkı sağlayacağını söyle.', 'Kendini geliştirmek için ne yaptığını ekle.'],
    hata: '"Teknolojiyi takip ediyorum" deyip tek bir örnek verememek. Arkasından mutlaka soru gelir.',
  },
];

const A = (n: number) => `Anayasa, madde ${n}`;

/** Bütün geçişlerde ortak kartlar. */
export const ORTAK_KARTLAR: Kart[] = [
  // --- KENDİNİ TANITMA ---
  { id: 't-guclu', tur: 'tanitim', soru: 'En güçlü yönün nedir? Görevinden bir örnekle anlat.',
    adimlar: ['Tek bir özellik seç.', 'Bu özelliği gösteren gerçek bir olay anlat.', 'Olayın sonucunu söyle.'],
    ornek: 'En güçlü yönüm planlı çalışmam. Birliğimde nöbet çizelgeleri sık sık değişiyordu ve bu yüzden karışıklık çıkıyordu. Haftalık bir çizelge hazırladım ve değişiklikleri tek bir yerden duyurmaya başladım. Karışıklık bitti, arkadaşlarım da izin günlerini önceden görebildi.',
    takip: ['Bu işi sana kim verdi, yoksa kendin mi başlattın?', 'Planın bozulduğunda ne yaptın?'] },
  { id: 't-zayif', tur: 'tanitim', soru: 'Geliştirmen gereken bir yönün var mı? Bunun için ne yapıyorsun?',
    adimlar: ['Gerçek ama göreve engel olmayan bir yön söyle.', 'Bunu nasıl fark ettiğini anlat.', 'Düzeltmek için ne yaptığını söyle.'],
    ornek: 'Eskiden bir işi başkasına vermek yerine kendim yapmaya çalışıyordum. Bunun hem beni yorduğunu hem de arkadaşlarımın öğrenmesini engellediğini gördüm. Artık işi bölüp görev veriyorum ve belli aralıklarla kontrol ediyorum. Hâlâ dikkat ettiğim bir konu ama eskisine göre çok daha iyiyim.',
    takip: ['Görev verdiğin kişi hata yaparsa ne yaparsın?'] },
  { id: 't-zorgorev', tur: 'tanitim', soru: 'Ailenden uzak, şartları zor bir yere görevlendirilsen ne düşünürsün?',
    adimlar: ['Görevin gereğini kabul ettiğini söyle.', 'Zorluğu inkâr etme.', 'Bu zorluğa nasıl hazırlandığını anlat.'],
    ornek: 'Bu mesleği seçerken yurdun her yerinde görev yapacağımı bilerek seçtim. Ailemden uzak kalmanın zor olduğunu kabul ediyorum, bunu ailemle de konuştum. Zor şartlarda insanı ayakta tutan şey düzenli bir hayat ve iyi bir ekip. Gittiğim yerde önce ekibimi ve bölgeyi tanımaya çalışırım.',
    takip: ['Ailevi bir sorunun görevini etkilerse ne yaparsın?'] },

  // --- OKUDUĞUNU ÖZETLEME (Anayasa: resmî metin, aynen) ---
  { id: 'm-ay2', tur: 'metin', soru: 'Parçayı oku. Cumhuriyetin niteliklerini kendi cümlelerinle anlat.',
    parca: { metin: 'Türkiye Cumhuriyeti, toplumun huzuru, milli dayanışma ve adalet anlayışı içinde, insan haklarına saygılı, Atatürk milliyetçiliğine bağlı, başlangıçta belirtilen temel ilkelere dayanan, demokratik, laik ve sosyal bir hukuk Devletidir.', kaynak: A(2) },
    adimlar: ['Ana fikir: Madde devletin nasıl bir devlet olduğunu sayar.', 'Demokratik, laik, sosyal ve hukuk devleti kavramlarını birer cümleyle açıkla.', 'Bu maddenin değiştirilemeyeceğini ekle (Anayasa, madde 4).'],
    ornek: 'Bu madde devletimizin karakterini anlatıyor. Demokratik olması, yönetimin halkın seçimine dayanması demektir. Laik olması, devletin din kurallarıyla yönetilmemesi ve herkesin inancının güvence altında olması demektir. Sosyal devlet ihtiyacı olan vatandaşını korur. Hukuk devletinde ise devletin kendisi de kurallara uyar. Bu yüzden biz de görevimizi yaparken yetkimizi kanundan alırız. Anayasanın dördüncü maddesine göre bu nitelikler değiştirilemez.',
    takip: ['Hukuk devleti senin görevinde ne anlama geliyor?', 'Değiştirilemeyen diğer maddeler hangileri?'] },
  { id: 'm-ay5', tur: 'metin', soru: 'Parçayı oku. Devletin temel görevlerini özetle.',
    parca: { metin: 'Devletin temel amaç ve görevleri, Türk milletinin bağımsızlığını ve bütünlüğünü, ülkenin bölünmezliğini, Cumhuriyeti ve demokrasiyi korumak, kişilerin ve toplumun refah, huzur ve mutluluğunu sağlamak; kişinin temel hak ve hürriyetlerini, sosyal hukuk devleti ve adalet ilkeleriyle bağdaşmayacak surette sınırlayan siyasal, ekonomik ve sosyal engelleri kaldırmaya, insanın maddi ve manevi varlığının gelişmesi için gerekli şartları hazırlamaya çalışmaktır.', kaynak: A(5) },
    adimlar: ['Görevleri ikiye ayır: devleti korumak ve insanı geliştirmek.', 'Her biri için bir örnek ver.', 'Jandarmanın bu görevdeki yerini söyle.'],
    ornek: 'Bu maddeye göre devletin iki büyük görevi var. Birincisi ülkeyi, Cumhuriyeti ve demokrasiyi korumak. İkincisi insanın huzur içinde yaşamasını ve kendini geliştirmesini sağlamak. Yani devlet yalnız güvenlikle ilgilenmez, vatandaşın önündeki engelleri de kaldırmaya çalışır. Jandarma bu görevin içinde huzur ve güvenliği sağlar. İnsan kendini güvende hissetmezse eğitimden de çalışmaktan da tam yararlanamaz.',
    takip: ['Güvenlik ile özgürlük arasında denge nasıl kurulur?'] },
  { id: 'm-ay10', tur: 'metin', soru: 'Parçayı oku. Eşitlik ilkesini görevinden bir örnekle anlat.',
    parca: { metin: 'Herkes, dil, ırk, renk, cinsiyet, siyasi düşünce, felsefi inanç, din, mezhep ve benzeri sebeplerle ayırım gözetilmeksizin kanun önünde eşittir. (...) Devlet organları ve idare makamları bütün işlemlerinde kanun önünde eşitlik ilkesine uygun olarak hareket etmek zorundadırlar.', kaynak: `${A(10)} (kısaltıldı)` },
    adimlar: ['Ana fikir: Kanun herkese aynı uygulanır.', 'Bu kuralın devlet görevlilerini de bağladığını söyle.', 'Görevinden bir örnek ver.'],
    ornek: 'Madde, kanunun kişiye göre değişmeyeceğini söylüyor. İnsanın dili, inancı, düşüncesi ya da cinsiyeti ona farklı davranmak için sebep olamaz. Bu kural en çok bizi ilgilendiriyor, çünkü vatandaş devleti bizim davranışımızda görüyor. Yol kontrolünde tanıdığım birine başka, tanımadığım birine başka davranırsam bu ilkeyi çiğnemiş olurum.',
    takip: ['Çocuklar ve engelliler için alınan özel tedbirler eşitliğe aykırı mıdır?'] },
  { id: 'm-ay137', tur: 'metin', soru: 'Parçayı oku. Kanuna aykırı bir emir alan kamu görevlisi ne yapar, anlat.',
    parca: { metin: 'Kamu hizmetlerinde herhangi bir sıfat ve suretle çalışmakta olan kimse, üstünden aldığı emri, yönetmelik, Cumhurbaşkanlığı kararnamesi, kanun veya Anayasa hükümlerine aykırı görürse, yerine getirmez ve bu aykırılığı o emri verene bildirir. Ancak, üstü emrinde ısrar eder ve bu emrini yazı ile yenilerse, emir yerine getirilir; bu halde, emri yerine getiren sorumlu olmaz. Konusu suç teşkil eden emir, hiçbir suretle yerine getirilmez; yerine getiren kimse sorumluluktan kurtulamaz. Askeri hizmetlerin görülmesi ve acele hallerde kamu düzeni ve kamu güvenliğinin korunması için kanunla gösterilen istisnalar saklıdır.', kaynak: A(137) },
    adimlar: ['Aykırı emir ile konusu suç olan emri birbirinden ayır.', 'Aykırı emirde izlenecek sırayı söyle: bildir, yazılı yenilenirse yap.', 'Konusu suç olan emrin hiçbir şekilde yapılmayacağını vurgula.', 'Kanundaki istisnaların saklı olduğunu ekle.'],
    ornek: 'Burada iki farklı durum var. Emir mevzuata aykırıysa önce yerine getirmem ve aykırılığı emri verene bildiririm. Üstüm ısrar edip emri yazıyla yenilerse yerine getiririm, bu durumda sorumluluk bana ait olmaz. Ancak emrin konusu suçsa yazılı olması da bir şeyi değiştirmez, o emri hiçbir şekilde yapmam. Madde, askerî hizmetler ve acele hâller için kanundaki istisnaların saklı olduğunu da söylüyor.',
    takip: ['Emrin suç olup olmadığından emin değilsen ne yaparsın?', 'Bunu üstüne nasıl söylersin?'] },
  { id: 'm-kongre', tur: 'metin', soru: 'Parçayı oku. Erzurum ve Sivas kongrelerinin Millî Mücadele’deki önemini anlat.',
    parca: { metin: 'Erzurum Kongresi 23 Temmuz 1919’da toplandı. Bölgesel bir kongre olmasına rağmen yurdun bütününü ilgilendiren kararlar aldı. Millî sınırlar içinde vatanın bir bütün olduğu ve bölünemeyeceği burada açıklandı. 4 Eylül 1919’da toplanan Sivas Kongresi bu kararları bütün ülke adına benimsedi ve yurttaki direniş cemiyetlerini Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adı altında birleştirdi.', kaynak: 'Mevzu çalışma metni' },
    adimlar: ['Erzurum: bölgesel toplandı, ülke için karar aldı.', 'Sivas: kararları bütün yurda yaydı ve cemiyetleri birleştirdi.', 'Sonuç: Dağınık direniş tek elde toplandı.'],
    ornek: 'Bu iki kongre, dağınık direnişin tek bir mücadeleye dönüşmesini anlatıyor. Erzurum Kongresi doğu illeri için toplandı ama vatanın bölünemeyeceğini söyleyerek bütün ülkeyi ilgilendiren kararlar aldı. Sivas Kongresi de bu kararları bütün yurt adına kabul etti ve ayrı ayrı çalışan cemiyetleri birleştirdi. Bence buradan çıkan ders birlikte hareket etmenin gücüdür.',
    takip: ['Manda ve himaye fikrine karşı nasıl bir tutum alındı?', 'Bu mücadelenin liderlik yönü sana ne öğretiyor?'] },
  { id: 'm-halk', tur: 'metin', soru: 'Parçayı oku. Halkçılık ilkesini bugünkü görevinle ilişkilendir.',
    parca: { metin: 'Halkçılık ilkesi, hiçbir kişiye, aileye ya da sınıfa ayrıcalık tanınmamasını ister. Bütün vatandaşlar kanun önünde eşittir ve devlet hizmetlerinden aynı şekilde yararlanır. 1925’te aşar vergisinin kaldırılması köylünün üzerindeki ağır yükü hafifletmiş, 1934’te kadınlara milletvekili seçme ve seçilme hakkı tanınmıştır.', kaynak: 'Mevzu çalışma metni' },
    adimlar: ['İlkeyi bir cümleyle açıkla: ayrıcalık yok, eşitlik var.', 'Parçadaki iki örneği söyle.', 'Görevinle bağını kur.'],
    ornek: 'Halkçılık, kimseye ayrıcalık tanınmaması ve devletin herkese aynı hizmeti vermesi demektir. Aşar vergisinin kaldırılması köylüyü rahatlattı, kadınlara seçme ve seçilme hakkı verilmesi de eşitliği güçlendirdi. Biz de kırsalda vatandaşa en yakın devlet görevlisiyiz. Karakola gelen kişinin kim olduğuna bakmadan aynı ilgiyi göstermek bu ilkenin bugünkü karşılığıdır.',
    takip: ['Halkçılık ile cumhuriyetçilik arasında nasıl bir bağ var?'] },

  // --- LİDERLİK ---
  { id: 'l-kaza', tur: 'liderlik', soru: 'Devriye sırasında yaralıların olduğu bir trafik kazasıyla karşılaştın. Ekibin küçük, çevrede kalabalık toplanıyor. Ne yaparsın?',
    adimlar: ['Olay yerini ikinci bir kazaya karşı güvene al.', 'Sağlık ekibini iste ve üstüne bildir.', 'Görev dağıt: yaralı, trafik, kalabalık.', 'İzleri koru ve olanı kayda geçir.'],
    ornek: 'Önce aracımızı ve uyarı işaretlerini kullanarak ikinci bir kazayı önlerim. Aynı anda 112’ye haber verir, durumu üstüme bildiririm. Bir arkadaşımı yaralıların yanına, birini trafiğe, birini de kalabalığa yönlendiririm. Yaralıları tehlike yoksa yerinden oynatmam. Sağlık ekibi gelince bilgi verir, delillerin korunmasını sağlarım. Böyle bir anda ekibin sakin kalması için benim sakin ve kısa konuşmam gerekir.',
    takip: ['Vatandaşlardan biri yaralıyı taşımaya kalkarsa ne yaparsın?', 'Ekibinden biri paniklerse ne yaparsın?'] },
  { id: 'l-anlasmazlik', tur: 'liderlik', soru: 'Ekibinden iki arkadaş kavgalı ve bu durum görevi etkilemeye başladı. Ne yaparsın?',
    adimlar: ['İkisini de ayrı ayrı dinle.', 'Sorunu kişiden ayır, göreve etkisini anlat.', 'Ortak bir çözüm ve sınır koy.', 'Takip et, düzelmezse üstüne bildir.'],
    ornek: 'Önce ikisini ayrı ayrı dinlerim, çünkü herkesin önünde konuşmak sorunu büyütür. Taraf tutmadan, bu durumun görevi ve arkadaşlarının güvenliğini nasıl etkilediğini anlatırım. Sonra ikisini bir araya getirip nasıl çalışacaklarını konuşuruz. Birkaç gün yakından takip ederim. Düzelmezse durumu saklamam, üstüme bildiririm ve görev yerleriyle ilgili öneri sunarım.',
    takip: ['Biri senin yakın arkadaşınsa ne değişir?'] },
  { id: 'l-afet', tur: 'liderlik', soru: 'Görev bölgende sel oldu, yol kapandı ve telsizle zor haberleşiyorsun. Yanında altı kişi var. Nasıl başlarsın?',
    adimlar: ['Ekibinin güvenliğini ve sayısını kontrol et.', 'En çok yardıma ihtiyacı olanları belirle.', 'Görevleri ikişerli gruplara ver.', 'Haberleşme için ikinci bir yol kur.'],
    ornek: 'Önce kendi ekibimin sağlam olduğundan emin olurum, çünkü yaralanan ekip kimseye yardım edemez. Sonra muhtardan ya da köy halkından yaşlıların, hastaların ve çocukların nerede olduğunu öğrenirim. Ekibi ikişerli ayırırım ve kimseyi tek başına göndermem. Telsiz zor çekiyorsa yüksek bir noktaya bir arkadaşımı haberci olarak yerleştiririm. Her yarım saatte bir toplanıp durumu yeniler, ulaştığım her bilgiyi üstüme iletirim.',
    takip: ['Vatandaş, evini terk etmek istemezse ne yaparsın?', 'İki yerden aynı anda yardım istenirse nasıl seçersin?'] },
  { id: 'l-hata', tur: 'liderlik', soru: 'Verdiğin bir kararın yanlış olduğunu görev sırasında fark ettin. Ne yaparsın?',
    adimlar: ['Hatayı hemen kabul et.', 'Zararı durduracak yeni kararı ver.', 'Ekibe ve üstüne açıkça söyle.', 'Sonra nedenini konuş ve ders çıkar.'],
    ornek: 'Yanlışta ısrar etmek, yanlış karardan daha tehlikelidir. Fark ettiğim anda ekibi durdurur, yeni kararı kısa ve açık söylerim. Üstüme durumu olduğu gibi bildiririm. Görev bitince ekiple oturup neyi gözden kaçırdığımı konuşurum. Ekibim hatamı sakladığımı görürse kendi hatalarını da benden saklar.',
    takip: ['Buna benzer bir hatanı anlatır mısın?'] },

  // --- GÜNDEM ---
  { id: 'g-secim', tur: 'gundem', soru: 'Son bir ayda takip ettiğin bir haberi özetle ve yorumla.',
    adimlar: ['Mülakattan önceki hafta üç haber seç: biri Türkiye, biri dünya, biri güvenlik.', 'Her haberi iki cümlede özetle.', 'Haberin kaynağını ve tarihini bil.', 'Yorumunu siyasi tartışmaya girmeden yap.'],
    ornek: 'Son dönemde takip ettiğim haber, 6 Şubat depremlerinden sonra yapılan kalıcı konutların hak sahiplerine teslim edilmesi. Haberi resmî kaynaklardan ve güvendiğim haber kuruluşlarından takip ettim. Bu konuyu önemsiyorum, çünkü afetten sonra insanların yeniden düzenli bir hayata dönmesi bölgenin huzurunu da güvenliğini de doğrudan etkiliyor. Bence buradan çıkan ders, binaların depreme dayanıklı yapılmasının ve denetimin ne kadar önemli olduğu. (Haberi mülakattan önceki günlerde resmî kaynaktan ya da güvendiğin bir haber kuruluşundan seç.)',
    takip: ['Bu haberi nereden okudun?', 'Aynı konuda karşı görüş ne söylüyor?'] },
  { id: 'g-siber', tur: 'gundem', soru: 'Siber güvenlik bir ülke için neden önemlidir?',
    adimlar: ['Hangi sistemlerin internete bağlı olduğunu söyle.', 'Bir saldırının sonucunu örnekle.', 'Kişisel sorumluluğu ekle.'],
    ornek: 'Bugün elektrik, bankacılık, hastane ve haberleşme sistemleri bilgisayarlarla çalışıyor. Bu sistemlere yapılan bir saldırı, silah kullanılmadan günlük hayatı durdurabilir. Bu yüzden siber güvenlik artık ülke güvenliğinin bir parçasıdır. İşin bir kısmı uzmanların görevi ama bir kısmı da bizim elimizde. Güçlü şifre kullanmak, tanımadığımız bağlantıyı açmamak ve görev bilgisini sosyal medyada paylaşmamak bunun başında gelir.',
    takip: ['Görev bilgisi sosyal medyada paylaşılırsa ne olur?', 'Sen hangi önlemleri alıyorsun?'] },
  { id: 'g-deprem', tur: 'gundem', soru: 'Türkiye’nin depreme hazırlığı hakkında ne düşünüyorsun?',
    adimlar: ['Ülkemizin deprem kuşağında olduğunu söyle.', 'Hazırlığı üçe ayır: bina, eğitim, müdahale.', 'Jandarmanın afetteki rolünü anlat.'],
    ornek: 'Ülkemizin büyük bölümü deprem tehlikesi altında. 6 Şubat 2023 depremleri bize hazırlığın ne kadar önemli olduğunu acı bir şekilde gösterdi. Bence hazırlık sağlam binayla başlar, vatandaşın eğitimiyle devam eder ve hızlı müdahaleyle tamamlanır. Jandarma kırsalda çoğu zaman ilk ulaşan ekiplerden biridir. Bu yüzden arama kurtarma ve ilk yardım eğitiminin canlı tutulması çok değerlidir.',
    takip: ['Deprem anında birliğinde ilk ne yaparsın?'] },
  { id: 'g-savunma', tur: 'gundem', soru: 'Savunma sanayisinde yerli üretim neden önemlidir?',
    adimlar: ['Dışa bağımlılığın riskini söyle.', 'Bildiğin bir yerli ürünü örnek ver.', 'Ekonomiye ve güvenliğe katkısını ekle.'],
    ornek: 'Bir ülke kullandığı sistemin parçasını başka ülkeden alıyorsa, en zor gününde o parçayı bulamayabilir. Yerli üretim bu bağımlılığı azaltır. İnsansız hava araçları bunun en bilinen örneğidir, çünkü sahada keşif ve gözetleme yaparken personeli tehlikeden uzak tutar. Ayrıca bu üretim mühendis yetiştirir ve ülkeye gelir sağlar.',
    takip: ['Bu ürünlerden birini görevinde kullandın mı?', 'Bir ürün yerli diye hemen tercih edilmeli mi?'] },

  // --- GELİŞİM ---
  { id: 'k-iha', tur: 'gelisim', soru: 'İnsansız hava araçları kolluk görevini nasıl değiştirdi?',
    adimlar: ['Ne işe yaradığını söyle: keşif, arama, gözetleme.', 'Bir kullanım örneği ver.', 'Sınırını da söyle: hava şartı, mahremiyet, mevzuat.'],
    ornek: 'İnsansız hava araçları, personeli tehlikeye atmadan geniş bir alanı görmemizi sağlıyor. Örneğin kaybolan bir kişiyi aramada günler sürecek bir alan çok daha kısa sürede taranabiliyor. Öte yandan her işi çözmüyor. Kötü havada kullanımı zorlaşıyor ve görüntü alırken özel hayatın gizliliğine dikkat etmek gerekiyor. Ben bu yüzden aracı, sahadaki personelin yerine geçen değil ona yardım eden bir imkân olarak görüyorum.',
    takip: ['Elde edilen görüntü delil olarak nasıl korunur?'] },
  { id: 'k-yz', tur: 'gelisim', soru: 'Yapay zekâ güvenlik alanında nasıl kullanılabilir? Riski var mı?',
    adimlar: ['Bir yararını söyle.', 'Bir riskini söyle.', 'Son kararın insanda kalması gerektiğini anlat.'],
    ornek: 'Yapay zekâ çok sayıda görüntü ya da kaydın içinden aranan bilgiyi bulmayı hızlandırabilir. Riski ise yanlış sonuç vermesi ve sahte ses ya da görüntü üretmek için kullanılabilmesidir. Bu yüzden çıkan sonucu kesin bilgi saymamak, başka kaynaktan doğrulamak gerekir. İnsanın hakkını etkileyen kararı mutlaka yetkili bir insan vermelidir.',
    takip: ['Sahte bir videoyu nasıl anlarsın?', 'Görev bilgisini yapay zekâ uygulamasına yazmak doğru mu?'] },
  { id: 'k-kendin', tur: 'gelisim', soru: 'Son bir yılda kendini geliştirmek için ne yaptın?',
    adimlar: ['Gerçekten yaptığın bir şeyi söyle: kurs, kitap, belge, spor.', 'Ne öğrendiğini anlat.', 'Görevinde nasıl kullandığını ekle.'],
    ornek: 'Bu yıl sınava hazırlanırken her gün bir saatimi mevzuata ayırdım. Kanun maddelerini yalnız ezberlemek yerine görevde karşıma çıkan olaylarla eşleştirdim. Bunun faydasını tutanak yazarken gördüm, çünkü artık hangi işlemi neye dayanarak yaptığımı daha açık yazabiliyorum. Sırada ilk yardım eğitimimi yenilemek var.',
    takip: ['En son okuduğun kitap ne anlatıyor?', 'Öğrendiğin bir bilgiyi arkadaşlarına aktardın mı?'] },
];

/** Geçişe özel kartlar. */
export const GECIS_KARTLARI: Record<Gecis, Kart[]> = {
  'uzman-asb': [
    { id: 'x-ua-neden', tur: 'tanitim', soru: 'Neden astsubay olmak istiyorsun?',
      adimlar: ['Bugünkü görevinde ne öğrendiğini söyle.', 'Astsubaylıkta neyin değişeceğini bildiğini göster.', 'Maaş ya da rahatlık yerine sorumluluktan söz et.'],
      ornek: 'Uzman olarak sahayı ve personelin yaşadığı sorunları yakından tanıdım. Artık yalnız verilen işi yapan değil, küçük bir ekibi hazırlayan ve ondan sorumlu olan kişi olmak istiyorum. Astsubaylığın subay ile erbaş ve erler arasında köprü olduğunu biliyorum. Uzmanlıkta kazandığım tecrübenin bu köprüde işe yarayacağına inanıyorum.',
      takip: ['Astsubay olunca eski arkadaşlarına emir vereceksin, zorlanır mısın?', 'Kazanamazsan ne yaparsın?'] },
    { id: 'x-ua-arkadas', tur: 'liderlik', soru: 'Astsubay oldun. Eskiden birlikte uzmanlık yaptığın arkadaşın verdiğin görevi ağırdan alıyor. Ne yaparsın?',
      adimlar: ['Baş başa konuş.', 'Beklentini açıkça söyle.', 'Herkese aynı davran.', 'Devam ederse kuralı işlet.'],
      ornek: 'Önce baş başa konuşur, arkadaşlığımızın sürdüğünü ama görevde herkese eşit davranmak zorunda olduğumu söylerim. Görevi neden zamanında istediğimi de açıklarım. Tekrar ederse başkasına hangi kuralı uyguluyorsam ona da onu uygularım. Birine ayrıcalık tanırsam bütün ekibin güvenini kaybederim.',
      takip: ['Arkadaşın sana küserse ne yaparsın?'] },
  ],
  'asb-sb': [
    { id: 'x-as-neden', tur: 'tanitim', soru: 'Astsubay olarak görevine devam edebilecekken neden subay olmak istiyorsun?',
      adimlar: ['Astsubaylığı küçümseme.', 'Subaylıkta planlama ve sorumluluğun büyüdüğünü söyle.', 'Tecrübenin sana ne kazandırdığını anlat.'],
      ornek: 'Astsubaylık bana uygulamayı, personeli ve malzemeyi öğretti, bu görevden gurur duyuyorum. Subaylıkta ise işin planlama tarafında ve daha geniş bir birliğin sorumluluğunda yer almak istiyorum. Sahada alınan bir kararın alt kademede nasıl karşılandığını bilen biri olarak daha gerçekçi planlar yapabileceğime inanıyorum.',
      takip: ['Subay ile astsubayın görev farkını anlat.', 'Senden kıdemli bir astsubay kararını yanlış bulursa ne yaparsın?'] },
    { id: 'x-as-kidem', tur: 'liderlik', soru: 'Yeni subay olarak atandığın birlikte tecrübeli bir astsubay, planının uygulanamayacağını söylüyor. Ne yaparsın?',
      adimlar: ['Gerekçesini dinle.', 'Planı bilgiyle yeniden değerlendir.', 'Kararı sen ver ve sorumluluğunu al.', 'Kararı ekibe açıkla.'],
      ornek: 'Önce nedenini sorarım, çünkü o bölgeyi ve personeli benden iyi tanıyor olabilir. Haklıysa planı değiştirir ve bunu ekibin önünde söylemekten çekinmem. Haklı bulmazsam gerekçemi açıklar, kararı ben veririm. Görüş almak zayıflık değildir ama kararın sorumluluğu bana aittir.',
      takip: ['Kararın yanlış çıkarsa ne söylersin?'] },
  ],
  'muv-asb': [
    { id: 'x-ma-neden', tur: 'tanitim', soru: 'Neden muvazzaf astsubay olmak istiyorsun?',
      adimlar: ['Sözleşmeli dönemde yaptıklarını özetle.', 'Mesleği kalıcı olarak seçtiğini söyle.', 'Birliğe ne katacağını anlat.'],
      ornek: 'Sözleşmeli görevim boyunca bu mesleğin bana uygun olduğunu yaşayarak gördüm. Ekibimin eğitiminde ve malzemenin takibinde sorumluluk aldım. Artık bu mesleği uzun vadeli yapmak, tecrübemi benden sonra gelenlere aktarmak istiyorum. Muvazzaflığı bir güvence olduğu kadar daha uzun bir sorumluluk olarak görüyorum.',
      takip: ['Sözleşmeli dönemde yaptığın en önemli iş neydi?', 'Muvazzaf olunca çalışman değişecek mi?'] },
    { id: 'x-ma-egitim', tur: 'liderlik', soru: 'Ekibine yeni katılan personel görevi öğrenmekte zorlanıyor ve arkadaşları ondan şikâyetçi. Ne yaparsın?',
      adimlar: ['Nerede zorlandığını bul.', 'Yanına tecrübeli birini ver.', 'Küçük hedefler koy.', 'İlerlemeyi takip et.'],
      ornek: 'Önce onunla konuşup tam olarak nerede zorlandığını anlarım. Yanına sabırlı ve tecrübeli bir arkadaş veririm. Görevi küçük parçalara böler, her parçayı öğrendiğinde bir sonrakine geçerim. Ekibe de herkesin bir ilk günü olduğunu hatırlatırım. Güvenlikle ilgili konularda ise öğrenmeden onu yalnız bırakmam.',
      takip: ['Bütün çabana rağmen düzelmezse ne yaparsın?'] },
  ],
  'muv-sb': [
    { id: 'x-ms-neden', tur: 'tanitim', soru: 'Neden muvazzaf subay olmak istiyorsun?',
      adimlar: ['Sözleşmeli dönemde yaptıklarını özetle.', 'Mesleği kalıcı olarak seçtiğini söyle.', 'Uzun vadede ne yapmak istediğini anlat.'],
      ornek: 'Sözleşmeli subay olarak görev yaparken hem personel hem plan sorumluluğu aldım. Bu süre bana mesleği gerçekten tanıma fırsatı verdi ve kararım netleşti. Kısa süreli değil, uzun vadeli düşünerek çalışmak istiyorum. Başlattığım işin sonucunu görmek ve birlikte çalıştığım personeli yetiştirmek benim için önemli.',
      takip: ['Sözleşmeli dönemde aldığın en zor karar neydi?', 'On yıl sonra kendini nerede görüyorsun?'] },
    { id: 'x-ms-yetki', tur: 'liderlik', soru: 'Aynı anda iki görev geldi ve personelin ikisine birden yetmiyor. Nasıl karar verirsin?',
      adimlar: ['Can güvenliğini ilgilendiren işi öne al.', 'Üstüne durumu ve önerini bildir.', 'Personeli yeteneğine göre böl.', 'Ertelediğin işi unutma, zaman ver.'],
      ornek: 'Önce hangisinin insan hayatını ya da güvenliği ilgilendirdiğine bakarım, o iş öne geçer. Üstüme yalnız sorunu değil, önerimi de bildiririm. Personeli tecrübesine göre bölerim ve ikinci iş için gerçekçi bir saat veririm. Her ikisini yarım yapmaktansa birini tam yapıp öbürünü sıraya koymak daha doğrudur.',
      takip: ['Üstün ikisini de hemen isterse ne yaparsın?'] },
  ],
};

type BransVeri = { gorev: string; durum: string; durumAdim: string[]; durumOrnek: string; gelisme: string; gelismeOrnek: string };

/** Branşa özel üçer kart bu veriden kurulur. */
const BRANS: Record<string, BransVeri> = {
  jandarma: {
    gorev: 'Karakolda asayiş ve devriye görevlerini yürütüyoruz. Suçu önlüyor, suç işlenince delilleri koruyup adli kolluk görevini yapıyoruz. Vatandaşa yardım da işimizin temelidir.',
    durum: 'Aile içi şiddet ihbarına gittin. Kapıyı açan kişi "Yanlış anlaşılma olmuş, bir şey yok" diyor. Ne yaparsın?',
    durumAdim: ['Hemen ayrılma, mağduru yalnız başına dinle.', 'Can güvenliğini ve sağlık durumunu kontrol et.', 'Üstüne, Cumhuriyet savcısına ve mülki amire bilgi ver.', 'Gerekli koruma tedbirini ve tutanağı tamamla.'],
    durumOrnek: 'Kapıdaki sözle yetinmem. Evdekileri ayrı ayrı dinlerim, çünkü mağdur karşısındaki kişinin yanında konuşamayabilir. Yaralanma varsa sağlık ekibini çağırırım. Durumu üstüme, Cumhuriyet savcısına ve mülki amire bildirir, 6284 sayılı Kanun kapsamında koruyucu ve önleyici tedbir kararı için gereğini yaparım. Gördüğümü ve duyduğumu tutanağa olduğu gibi yazarım.',
    gelisme: 'suçla mücadelede sayısal delillerin ve kamera kayıtlarının kullanılması',
    gelismeOrnek: 'Artık birçok olayda telefon kayıtları, kamera görüntüleri ve konum bilgileri delil oluyor. Bu bilgiler doğru toplanmazsa mahkemede işe yaramaz. Ben de olay yerinde hangi kameraların bulunduğunu hemen not etmeye ve kayıtların silinmeden istenmesine dikkat ediyorum.',
  },
  mebs: {
    gorev: 'MEBS branşında birliklerin muhabere ve bilgi sistemlerini kurup çalışır tutuyoruz. Haberleşme kesilirse emir de bilgi de yerine ulaşmaz.',
    durum: 'Görev sürerken telsiz haberleşmesi kesildi. Sahada ekipler var. Ne yaparsın?',
    durumAdim: ['Yedek haberleşme yoluna geç.', 'Komutana durumu bildir.', 'Arızayı sırayla ara: güç, anten, cihaz, kanal.', 'Arızayı ve çözümü kayda geçir.'],
    durumOrnek: 'Önce arızayı aramaya değil, ekiplerle yeniden bağlantı kurmaya bakarım. Planlanmış yedek kanala ya da yedek cihaza geçerim ve komutana durumu bildiririm. Bağlantı sağlanınca arızayı basitten zora doğru ararım: güç kaynağı, kablo, anten, cihaz ayarı. Haberleşme geri gelince nedenini yazarım ki aynı sorun tekrar etmesin.',
    gelisme: 'kriptolu haberleşme ve siber güvenlik',
    gelismeOrnek: 'Haberleşmenin kesilmemesi kadar dinlenmemesi de önemli. Bu yüzden kriptolu haberleşme ve ağ güvenliğindeki gelişmeleri takip ediyorum. Ancak en güçlü sistem bile cihazın yanında yazılı bırakılan bir şifreyle açılabilir. Bu nedenle kullanıcı eğitimini teknik önlem kadar önemli buluyorum.',
  },
  havacilik: {
    gorev: 'Havacılık branşında hava araçlarının güvenli ve göreve hazır şekilde uçmasını sağlıyoruz. Keşif, arama kurtarma ve taşıma görevleri bu hazırlığa bağlıdır.',
    durum: 'Acil bir görev için helikopter bekleniyor ama kontrolde küçük bir şüphe gördün. Ne yaparsın?',
    durumAdim: ['Uçuşu durduracak bilgiyi hemen bildir.', 'Şüpheyi talimata göre kontrol et.', 'Acele baskısıyla kontrolü atlama.', 'Yedek aracı ya da seçeneği öner.'],
    durumOrnek: 'Görev ne kadar acil olursa olsun şüpheyi saklamam, hemen amirime bildiririm. Bakım talimatındaki kontrolü sırayla yaparım. Bu arada yedek araç ya da başka bir ulaşım seçeneği olup olmadığını sorarım. Havada çıkacak bir sorun hem ekibi hem yardım bekleyen kişiyi tehlikeye atar. Uçuş emniyetinde aceleye yer yoktur.',
    gelisme: 'insansız hava araçlarının keşif ve arama kurtarmada kullanılması',
    gelismeOrnek: 'İnsansız hava araçları helikopterin her işini yapmıyor ama keşif yükünü azaltıyor. Önce insansız araçla alanı taramak, sonra helikopteri doğru noktaya göndermek hem zamanı hem yakıtı korur. İki aracın aynı hava sahasında çalışması ise iyi bir eşgüdüm gerektirir.',
  },
  personel: {
    gorev: 'Personel branşında atama, izin, sicil ve özlük işlemlerini yürütüyoruz. Yaptığımız her kayıt bir arkadaşımızın hakkını ilgilendirir.',
    durum: 'Bir personelin özlük işleminde hata yapıldığını ve hak kaybı olabileceğini fark ettin. Ne yaparsın?',
    durumAdim: ['Kaydı belgeyle doğrula.', 'Amirine bildir.', 'Düzeltme işlemini süresi içinde başlat.', 'İlgili personele bilgi ver.'],
    durumOrnek: 'Önce belgeleri karşılaştırıp hatadan emin olurum. Hata bana ait olsa bile saklamam, amirime bildiririm. Mevzuattaki süreyi kontrol eder ve düzeltme işlemini hemen başlatırım. İlgili personele de ne olduğunu ve ne yapıldığını açıkça söylerim. Sonra aynı hatanın başka dosyalarda olup olmadığına bakarım.',
    gelisme: 'personel işlemlerinin elektronik ortama taşınması ve kişisel verilerin korunması',
    gelismeOrnek: 'İşlemlerin elektronik yapılması hem zamanı kısaltıyor hem kaybolan evrak sorununu azaltıyor. Buna karşılık personelin sağlık, aile ve sicil bilgileri tek yerde toplanıyor. Bu yüzden kimin hangi bilgiyi görebildiği iyi ayarlanmalı. Ben de ekranımı açık bırakmamaya ve bilgiyi yalnız yetkili kişiyle paylaşmaya dikkat ediyorum.',
  },
  maliye: {
    gorev: 'Maliye branşında bütçenin, maaşın ve ödemelerin mevzuata uygun yürümesini sağlıyoruz. Devletin parasını korumak bize emanettir.',
    durum: 'Yıl sonuna yakın, belgesi eksik bir ödemenin hemen yapılması isteniyor. Ne yaparsın?',
    durumAdim: ['Eksik belgeyi açıkça söyle.', 'Dayanağı olan kuralı göster.', 'Eksiği hızla tamamlamanın yolunu öner.', 'Belge tamamlanmadan ödeme yapma.'],
    durumOrnek: 'Eksik belgeyle ödeme yapamayacağımı saygılı bir dille söyler, dayandığı kuralı gösteririm. Yalnız "olmaz" demem, eksik belgenin en kısa sürede nasıl tamamlanacağını da anlatırım. Gerekirse belgeyi hazırlayacak birimle kendim görüşürüm. Acele, kamu zararını haklı çıkarmaz.',
    gelisme: 'elektronik belge ve elektronik ödeme sistemleri',
    gelismeOrnek: 'Elektronik belge sayesinde bir ödemenin hangi aşamada olduğu ve kimin onayladığı görülebiliyor. Bu, denetimi kolaylaştırıyor. Ancak sisteme yanlış girilen bilgi de hızla yayılıyor. Bu yüzden ben onaydan önce tutarı ve hesabı belgeyle ikinci kez karşılaştırıyorum.',
  },
  istihkam: {
    gorev: 'İstihkam branşında yol, geçiş, tahkimat ve yapım işleriyle birliğin hareketini ve korunmasını sağlıyoruz. Afette de yolu açan ekiplerden biriyiz.',
    durum: 'Çalışma alanında iş makinesinin yakınında şüpheli bir cisim görüldü. Ne yaparsın?',
    durumAdim: ['Çalışmayı durdur ve alanı boşalt.', 'Cisme dokunma, dokundurma.', 'Uzman ekibi iste ve üstüne bildir.', 'Alan temizlenmeden işe dönme.'],
    durumOrnek: 'Makineyi hemen durdurur, personeli güvenli mesafeye alırım. Cisme kimsenin yaklaşmasına izin vermem ve telsizle üstüme bildirip uzman ekip isterim. Girişi kapatır, vatandaş varsa uzaklaştırırım. Uzman ekip temiz demeden çalışmayı başlatmam. İşin gecikmesi telafi edilir ama can kaybı telafi edilmez.',
    gelisme: 'uzaktan kumandalı robotların ve ölçümde insansız araçların kullanılması',
    gelismeOrnek: 'Tehlikeli bir cisme insan yerine uzaktan kumandalı bir robotun yaklaşması personelin hayatını koruyor. Arazi ölçümünde de havadan alınan görüntü işi hızlandırıyor. Ben bu araçların doğru kullanılması için personelin düzenli eğitim almasını en az aracın kendisi kadar önemli buluyorum.',
  },
  ikmal: {
    gorev: 'İkmal branşında birliğin ihtiyacı olan malzemeyi doğru zamanda ve doğru yerde bulunduruyoruz. Depodaki kayıt ile raftaki malzeme aynı olmalıdır.',
    durum: 'Sayımda kayıtta görünen malzemenin bir kısmı depoda yok. Ne yaparsın?',
    durumAdim: ['Sayımı ikinci kişiyle tekrarla.', 'Giriş ve çıkış belgelerini karşılaştır.', 'Amirine yazılı bildir.', 'Sonuca göre işlem yap ve önlem öner.'],
    durumOrnek: 'Önce sayımı başka bir arkadaşla tekrar ederim, çünkü hata benden de kaynaklanabilir. Sonra giriş ve çıkış belgelerine bakarım. Fark devam ediyorsa kaydı kendiliğimden düzeltmem, amirime yazılı bildiririm. Sonuç ortaya çıkınca depoya giriş düzeni için öneri sunarım.',
    gelisme: 'karekod ile stok takibi',
    gelismeOrnek: 'Malzemenin karekodla takip edilmesi sayımı hızlandırıyor ve elle yazım hatasını azaltıyor. Hangi malzemenin ne zaman biteceği de önceden görülebiliyor. Yine de sistemdeki sayının doğruluğu, malzemeyi okutan kişinin dikkatine bağlı. Bu yüzden ara sayımların sürmesi gerektiğini düşünüyorum.',
  },
  bakim: {
    gorev: 'Bakım branşında araç, silah ve teçhizatı göreve hazır tutuyoruz. Zamanında yapılan bakım, görev sırasındaki arızayı önler.',
    durum: 'Sabah göreve çıkacak araçta fren sorunu buldun. Yedek parça da yok. Ne yaparsın?',
    durumAdim: ['Aracı göreve verme.', 'Durumu hemen bildir.', 'Başka araç ya da parça seçeneği bul.', 'Arızayı kayda geçir.'],
    durumOrnek: 'Freni sorunlu aracı hiçbir şekilde göreve çıkarmam. Bunu hemen amirime bildiririm ki plan değiştirilebilsin. Başka bir araç ya da yakın birlikten parça bulma seçeneklerini sunarım. Arızayı kayda geçirir, aynı tip araçlarda da aynı kontrolü yaparım.',
    gelisme: 'arızayı önceden haber veren elektronik teşhis sistemleri',
    gelismeOrnek: 'Yeni araçlarda arıza çıkmadan önce uyarı veren elektronik sistemler var. Bu sayede parça bozulmadan değiştirilebiliyor. Ancak cihazın gösterdiği hata kodu her zaman asıl nedeni söylemiyor. Ben bu yüzden cihaz bilgisini gözle ve elle yapılan kontrolle birlikte kullanıyorum.',
  },
  bando: {
    gorev: 'Bando branşında törenlerde ve halkla buluşulan etkinliklerde kurumu temsil ediyoruz. Disiplin ve birlikte hareket işimizin temelidir.',
    durum: 'Törene bir saat kala önemli bir icracı hastalandı. Ne yaparsın?',
    durumAdim: ['Arkadaşının sağlığını sağla.', 'Bandonun şefine bildir.', 'Görevi bölüştür ya da eser sırasını değiştir.', 'Kısa bir prova yap.'],
    durumOrnek: 'Önce arkadaşımın sağlık desteği almasını sağlarım. Durumu hemen şefimize bildiririm. Bölümünü başka bir icracının üstlenip üstlenemeyeceğine, olmazsa eser sırasını değiştirmeye bakarız. Kalan sürede yalnız değişen kısmın provasını yaparız. Törende dinleyicinin bir eksiklik hissetmemesi için sakin kalmak gerekir.',
    gelisme: 'sayısal nota ve ses kayıt sistemleri',
    gelismeOrnek: 'Sayısal nota arşivi sayesinde bir eserin bütün bölümlerine hızla ulaşabiliyoruz. Provaları kaydedip dinlemek de hatayı daha kolay gösteriyor. Ben kendi kayıtlarımı düzenli dinliyorum, çünkü çalarken duymadığım hatayı dinlerken fark ediyorum.',
  },
  tabip: {
    gorev: 'Tabip olarak personelin sağlığını koruyor, hastalık ve yaralanmada ilk müdahaleyi yönetiyoruz. Sağlıklı personel, göreve hazır birlik demektir.',
    durum: 'Aynı birlikten kısa sürede çok sayıda kişi mide bulantısı ve ishalle geldi. Ne yaparsın?',
    durumAdim: ['Ağır durumdakileri ayır ve tedaviye başla.', 'Ortak yiyecek ve suyu araştır.', 'Komutanı ve sağlık makamlarını bilgilendir.', 'Numune alınmasını sağla, yayılmayı önle.'],
    durumOrnek: 'Önce hastaları durumlarına göre ayırır, ağır olanlara hemen müdahale ederim. Aynı anda ne yediklerini ve içtiklerini sorarım. Ortak bir kaynaktan şüphelenirsem o yiyeceğin ve suyun kullanımını durdurmak için komutanı bilgilendiririm. Numune alınmasını ve sağlık makamlarına bildirim yapılmasını sağlarım. Yeni hasta gelip gelmediğini izlerim.',
    gelisme: 'uzaktan sağlık hizmeti',
    gelismeOrnek: 'Uzaktan sağlık hizmeti, hastaneye uzak birliklerde uzman görüşüne hızlı ulaşmayı sağlayabilir. Yine de muayenenin yerini her zaman tutmaz. Hastanın bilgilerinin güvenli iletilmesi de şarttır. Ben bu imkânı, hastayı nereye ve ne kadar hızlı göndereceğimize karar verirken yararlı buluyorum.',
  },
  dis_tabibi: {
    gorev: 'Diş tabibi olarak personelin ağız ve diş sağlığını koruyoruz. Görevde başlayan bir diş ağrısı, personelin dikkatini ve gücünü düşürür.',
    durum: 'Uzun süreli göreve çıkacak personelde tedavi edilmemiş ciddi bir diş sorunu buldun. Ne yaparsın?',
    durumAdim: ['Riski personele açıkla.', 'Görevden önce yapılabilecek tedaviyi belirle.', 'Komutana yalnız göreve etkisini bildir.', 'Takip planı yap.'],
    durumOrnek: 'Sorunun görev sırasında ağrıya ya da iltihaba dönüşebileceğini personele anlatırım. Süre yetiyorsa tedaviyi öne alırım. Yetmiyorsa geçici tedaviyi yapar, dönüş için randevu planlarım. Komutana hastalığın ayrıntısını değil, göreve uygunluk durumunu bildiririm. Sağlık bilgisinin gizliliğini korumak da görevimizdir.',
    gelisme: 'ağız içi dijital ölçü ve görüntüleme',
    gelismeOrnek: 'Dijital ölçü hem hastanın konforunu artırıyor hem tedavi süresini kısaltabiliyor. Ancak teknoloji ne kadar gelişirse gelişsin koruyucu hekimlik önde gelir. Ben düzenli muayene ve doğru fırçalama eğitiminin birliklerde daha çok işe yarayacağını düşünüyorum.',
  },
  eczaci: {
    gorev: 'Eczacı olarak ilacın doğru saklanmasını, doğru kişiye ve doğru dozda ulaşmasını sağlıyoruz. Stok takibi de hasta güvenliğinin parçasıdır.',
    durum: 'Soğukta saklanması gereken ilaçların dolabı gece arızalanmış. Ne yaparsın?',
    durumAdim: ['İlaçları ayır ve kullanımını durdur.', 'Sıcaklık kaydına ve süreye bak.', 'Üretici bilgisine göre karar ver.', 'Amirine bildir, tutanak tut ve yedek plan yap.'],
    durumOrnek: 'İlk iş olarak ilaçları ayırır ve sonuç belli olana kadar kimseye vermem. Sıcaklık kayıtlarından ne kadar süre hangi sıcaklıkta kaldıklarını öğrenirim. Üreticinin saklama bilgisine göre karar veririm, şüphe varsa kullanmam. Durumu amirime bildirir, kayda geçirir ve acil ihtiyaç için yedek ilaç isterim.',
    gelisme: 'ilaç takip sistemi ve karekod',
    gelismeOrnek: 'Karekodlu ilaç takibi, sahte ya da tarihi geçmiş ilacın hastaya ulaşmasını zorlaştırıyor. Bir ilaç geri çağrıldığında da hangi kutunun nerede olduğu bulunabiliyor. Ben bunu yalnız stok işi olarak değil, doğrudan hasta güvenliği olarak görüyorum.',
  },
  saglik: {
    gorev: 'Sağlık branşında ilk yardım, hasta bakımı ve sahada tıbbi destek görevlerini yürütüyoruz. Yaralıya ulaşan ilk eğitimli kişi çoğu zaman biziz.',
    durum: 'Sahada aynı anda üç yaralı var ve malzemen sınırlı. Nasıl hareket edersin?',
    durumAdim: ['Önce olay yerinin güvenliğine bak.', 'Yaralıları aciliyetine göre sırala.', 'Hayati tehlikeyi durduracak müdahaleyi yap.', 'Destek ve tahliye iste.'],
    durumOrnek: 'Önce ortamın güvenli olduğundan emin olurum. Sonra en çok bağırana değil, hayati tehlikesi en yüksek olana giderim. Şiddetli kanaması ya da solunum sorunu olan önceliklidir. Yanımdaki personele baskı uygulamak gibi basit görevler veririm ve tahliye isterim. Malzemeyi de bu sıraya göre kullanırım.',
    gelisme: 'sahada kanama durdurma malzemeleri ve simülasyonla eğitim',
    gelismeOrnek: 'Turnike gibi kanama durdurucu malzemeler doğru kullanılırsa hayat kurtarıyor. Yanlış kullanılırsa zarar da verebiliyor. Bu yüzden gerçeğe yakın senaryolarla yapılan eğitimi çok değerli buluyorum. Ben de elimin alışkanlığını kaybetmemek için uygulamaları düzenli tekrar ediyorum.',
  },
  kimyager: {
    gorev: 'Kimyager olarak numunelerin incelenmesinde ve tehlikeli maddelerin güvenli yönetiminde görev alıyoruz. Raporumuz bir davanın sonucunu etkileyebilir.',
    durum: 'Laboratuvara gelen delil paketinin mührünün açılmış olduğunu gördün. Ne yaparsın?',
    durumAdim: ['Paketi işleme alma.', 'Durumu fotoğrafla ve tutanakla tespit et.', 'Amirine ve gönderen makama bildir.', 'Verilecek talimata göre devam et.'],
    durumOrnek: 'Paketi açmadan önce olduğu gibi fotoğraflar, yanımda bir görevli varken tutanak tutarım. Delilin kimden kime geçtiği belli olmalıdır, bu zincir bozulursa sonuç tartışmalı hâle gelir. Amirime ve gönderen makama bildirir, talimat gelene kadar paketi güvenli yerde tutarım. İncelemeyi yapıp sorunu sonradan söylemek doğru olmaz.',
    gelisme: 'taşınabilir analiz cihazları',
    gelismeOrnek: 'Taşınabilir cihazlar, şüpheli maddenin ne olabileceği konusunda olay yerinde hızlı bir ön bilgi veriyor. Bu bilgi personelin korunması için çok önemli. Ancak ön sonuç kesin sonuç değildir. Kesin karar için laboratuvar incelemesinin yapılması gerektiğini her zaman vurguluyorum.',
  },
  veteriner: {
    gorev: 'Veteriner olarak görev köpeklerinin ve atların sağlığını, ayrıca gıda güvenliğini koruyoruz. Sağlıklı bir görev köpeği ekibin parçasıdır.',
    durum: 'Yarın göreve çıkacak arama köpeğinde halsizlik ve ateş var. Ne yaparsın?',
    durumAdim: ['Köpeği muayene et ve dinlendir.', 'Bulaşıcı hastalık ihtimaline karşı ayır.', 'Göreve uygun olmadığını bildir.', 'Yedek köpek ve takip planı öner.'],
    durumOrnek: 'Önce muayenesini yapar ve bulaşıcı bir hastalık ihtimaline karşı onu diğerlerinden ayırırım. Göreve uygun olmadığını komutana açıkça söylerim, çünkü hasta köpek doğru arama yapamaz ve ekip ona güvenerek yanılabilir. Yedek köpek görevlendirilmesini öneririm. Bakıcısından son günlerdeki beslenmesini ve davranışını öğrenirim.',
    gelisme: 'hayvandan insana geçen hastalıkların erken takibi',
    gelismeOrnek: 'Hayvandan insana geçen hastalıklar insan, hayvan ve çevre sağlığının birbirine bağlı olduğunu gösteriyor. Bu yaklaşıma tek sağlık deniyor. Kırsalda görev yapan jandarma, toplu hayvan ölümü gibi işaretleri ilk görenlerden olabilir. Bu bilginin hızla ilgili kuruma ulaşması hastalığın yayılmasını önler.',
  },
  muhendis: {
    gorev: 'Mühendis olarak yapım, bakım ve teknik projelerin doğru ve güvenli yürümesini sağlıyoruz. Hatalı bir hesap hem parayı hem insan hayatını tehlikeye atar.',
    durum: 'Kontrol ettiğin bir yapım işinde projeye uymayan malzeme kullanıldığını gördün. Yüklenici "aynı işi görür" diyor. Ne yaparsın?',
    durumAdim: ['İlgili kısmın çalışmasını durdur.', 'Durumu fotoğraf ve tutanakla belgele.', 'Amirine bildir.', 'Şartnameye uygun çözüm iste.'],
    durumOrnek: 'Sözle verilen güvence yeterli değildir, ölçüm ve belge gerekir. O bölümdeki çalışmayı durdurur, malzemeyi fotoğraflar ve tutanağa geçiririm. Amirime bildirir, şartnameye uygun malzemeyle değiştirilmesini isterim. Yapılan kısım güvenliği etkiliyorsa test isterim. Süre uzasa da yanlış malzemeyi kabul etmem.',
    gelisme: 'yapı projelerinin üç boyutlu ortak model üzerinde hazırlanması',
    gelismeOrnek: 'Projenin ortak bir model üzerinde hazırlanması, tesisat ile taşıyıcı sistemin çakışması gibi hataları sahaya inmeden gösteriyor. Böylece yeniden yapma maliyeti azalıyor. Modelin işe yaraması için herkesin güncel bilgi girmesi gerekir. Ben sahadaki değişikliğin projeye işlenmesini bu yüzden takip ediyorum.',
  },
};

export function bransKartlari(slug: string, ad: string): Kart[] {
  const b = BRANS[slug];
  if (!b) return [];
  return [
    { id: `b-${slug}-gorev`, tur: 'tanitim', soru: `Branşının görevini, bilmeyen birine anlatır gibi anlat. (${ad})`,
      adimlar: ['Branşının ne iş yaptığını tek cümlede söyle.', 'Bu iş olmazsa ne aksayacağını anlat.', 'Kendi yaptığın bir işi örnek ver.'],
      ornek: `${b.gorev} Ben de bu görevin içinde kendi sorumluluğumdaki işi eksiksiz yapmaya çalışıyorum. (Buraya kendi yaptığın bir işi ekle.)`,
      takip: ['Branşında karşılaştığın en büyük zorluk nedir?', 'Branşında bir şeyi değiştirebilsen neyi değiştirirdin?'] },
    { id: `b-${slug}-durum`, tur: 'liderlik', soru: b.durum, adimlar: b.durumAdim, ornek: b.durumOrnek, takip: ['Bu kararını üstün onaylamazsa ne yaparsın?', 'Böyle bir durumu önceden önlemek için ne yaparsın?'] },
    { id: `b-${slug}-gelisme`, tur: 'gelisim', soru: `Branşınla ilgili bir gelişmeyi anlat ve yorumla. Örnek konu: ${b.gelisme}.`,
      adimlar: ['Gelişmeyi basitçe anlat.', 'Yararını söyle.', 'Sınırını ya da riskini ekle.', 'Kendi görevinle bağını kur.'],
      ornek: b.gelismeOrnek, takip: ['Bunu nereden takip ediyorsun?', 'Birliğinde nasıl uygulanabilir?'] },
  ];
}

/** Seçilen geçiş ve branşın bütün kartları; kişiye özel olanlar başta. */
export function kartlar(gecis: Gecis, brans: string, bransAd: string): Kart[] {
  return [...GECIS_KARTLARI[gecis], ...bransKartlari(brans, bransAd), ...ORTAK_KARTLAR];
}

export const MULAKAT_GUNU: string[] = [
  'Selam verirken ve otururken birliğinde öğrendiğin usulü uygula.',
  'Soruyu sonuna kadar dinle, iki saniye düşün, sonra başla.',
  'Bilmediğin soruda tahmin yürütme. "Bu konuda bilgim yok, öğrenirim" demek uydurmaktan iyidir.',
  'Soruyu soran üyeye bakarak başla, anlatırken öbür üyelere de bak.',
  'Cevabını bir iki dakikada topla. Uzayan cevap dağılır.',
  'Kimliğini, istenen belgeleri ve kıyafetini bir gece önceden hazırla.',
];
