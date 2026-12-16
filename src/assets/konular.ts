// ÜRETİLİR: scratchpad/gk/uret.py (elle düzenleme). Genel Kültür konuları; kaynak mevzuat.gov.tr 2709.
import type { KartSoru } from './kart-sorulari';

export type MetinKart = { no: number; baslik: string; tarih: string; metin: string; civi: string; /** Kovadaki yol; yoksa kart yazıyla gösterilir. */ gorsel: string | null };
export type GenelKonu = { kod: string; ad: string; grup: string; kartlar: MetinKart[]; /** Konu, doğru cevap, karıştırılan. */ karisan: [string, string, string][]; sorular: (KartSoru & { kart: number })[] };

export const GENEL_KONU_LISTESI: GenelKonu[] = [
 {
  "kod": "any1",
  "ad": "Anayasanın Temel Esasları",
  "grup": "Türkiye Cumhuriyeti Anayasası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Başlangıç ve Anayasanın Üstünlüğü",
    "tarih": "Başlangıç, madde 11 ve 176",
    "metin": "Görseldeki ulu ağacın gövdesi, Anayasayı simgeler. Kökler ise başlangıç bölümüdür, çünkü Anayasanın dayandığı temel görüş ve ilkeler burada yazar. Kök ağaçtan ayrı düşünülemez. Başlangıç bölümü de bu yüzden Anayasa metnine dâhildir.\nBuna karşılık maddelerin kenarındaki başlıklar metinden sayılmaz. Ağacın dalları, kanunları temsil eder. Bir dal gövdeden beslenmezse kurur, Anayasaya aykırı bir kanun da ayakta kalamaz. Buna Anayasanın üstünlüğü denir.\nAnayasa yalnız vatandaşı bağlamaz. Yasama, yürütme ve yargı organları ile idare makamları da ona uymak zorundadır. Başlangıç bölümünde millet iradesinin mutlak üstünlüğü, kuvvetler ayrımı ve laiklik yer alır. Cumhurbaşkanlığı hükûmet sistemi ise bu bölümde geçmez.",
    "civi": "Başlangıç bölümü Anayasanın köküdür ve metne dâhildir. Kökü sökülen ağaç nasıl yaşamazsa, Anayasaya aykırı kanun da yaşamaz.",
    "gorsel": null
   },
   {
    "no": 2,
    "baslik": "Cumhuriyetin Nitelikleri",
    "tarih": "Madde 1 ve 2",
    "metin": "Anayasanın birinci maddesi, Türkiye Devletinin bir Cumhuriyet olduğunu söyler. İkinci madde ise bu Cumhuriyetin nasıl bir devlet olduğunu anlatır. Görseldeki yapının altı sütunu, bu altı niteliği simgeler.\nDevlet insan haklarına saygılıdır ve Atatürk milliyetçiliğine bağlıdır. Ayrıca demokratik, laik ve sosyal bir hukuk devletidir. Sütunların bastığı temel ise başlangıç bölümündeki ilkelerdir. Bu sütunlardan sosyal devlet, muhtaç olanı korur ve gelir dağılımında adaleti gözetir.\nHukuk devletinde yönetenler de kurallara uyar. Laik devlet ise din işlerini devlet işlerine karıştırmaz ve herkesin inancına eşit mesafede durur. Sosyalist devlet ya da bölgeli devlet diye bir nitelik yoktur. Sosyal ile sosyalist kelimeleri birbirine benzer, ama anlamları farklıdır.",
    "civi": "Cumhuriyet altı sütun üzerinde durur ve bunlardan biri sosyal devlettir. Sütunlarda sosyalist yazmaz, kelimenin sonuna dikkat edin.",
    "gorsel": null
   },
   {
    "no": 3,
    "baslik": "Devletin Bütünlüğü ve Simgeleri",
    "tarih": "Madde 3",
    "metin": "Anayasanın üçüncü maddesine göre Türkiye Devleti, ülkesi ve milletiyle bölünmez bir bütündür. Kalenin üzerine kurulduğu yekpare kaya, bu bütünlüğü anlatır. Kayada tek bir çatlak yoktur, çünkü ülke ve millet birbirinden ayrılamaz. Boşluk doldurma sorusunda doğru cevap ülkesi ve milletiyle sözüdür, toprağıyla ya da rejimiyle değildir.\nGörseldeki Ankara Kalesi, başkentin Ankara olduğunu hatırlatır. Kalenin burcundaki bayrak, beyaz ay yıldızlı al bayraktır ve şekli kendi kanununda gösterilir. Kapıdaki levha, devletin dilinin Türkçe olduğunu bildirir. Bandonun çaldığı marş ise İstiklal Marşı'dır. Yani bu tek maddede bütünlük, dil, bayrak, millî marş ve başkent birlikte düzenlenir.",
    "civi": "Ülke ve millet, kalenin altındaki kaya gibi tek parçadır. Ankara Kalesi'ne bakınca dili, bayrağı, marşı ve başkenti birlikte hatırlayın.",
    "gorsel": null
   },
   {
    "no": 4,
    "baslik": "Değiştirilemeyecek Hükümler",
    "tarih": "Madde 4",
    "metin": "Anayasanın ilk üç maddesi değiştirilemez ve değiştirilmesi teklif bile edilemez. Çelik kasanın içindeki üç levha, bu üç maddeyi simgeler. Birinci levha devletin şeklinin Cumhuriyet olduğunu söyler.\nİkinci levhada Cumhuriyetin nitelikleri yazar. Üçüncü levhada ise bütünlük, dil, bayrak, millî marş ve başkent vardır. Kasanın önünde bekleyen nöbetçi dördüncü maddedir, çünkü bu yasağı koyan odur.\nKasanın dışındaki dosyalar ise değiştirilebilir. Örneğin milletvekili sayısı, seçim dönemi ve hükûmet sistemi Anayasa değişikliğiyle değişebilir. Türk Bayrağı Kanunu da sıradan bir kanundur ve Meclis onu değiştirebilir. Değiştirilemeyen şey, bayrağın şekli kanununda gösterilen ay yıldızlı al bayrak olduğudur.",
    "civi": "Kasada üç madde vardır, kapısında dördüncü madde nöbet tutar. Bayrak kasanın içindedir, Bayrak Kanunu ise dışarıda kalır.",
    "gorsel": null
   },
   {
    "no": 5,
    "baslik": "Egemenlik ve Üç Yetki",
    "tarih": "Madde 6, 7, 8 ve 9",
    "metin": "Egemenlik, kayıtsız şartsız milletindir. Görseldeki pınar milleti simgeler, çünkü bütün yetkiler bu kaynaktan doğar. Pınarın suyu üç değirmeni döndürür.\nBirinci değirmen yasamadır. Kanun yapma yetkisi Türkiye Büyük Millet Meclisinindir ve başkasına devredilemez. İkinci değirmen yürütmedir.\nBu yetki ve görevi Cumhurbaşkanı, Anayasaya ve kanunlara uygun olarak kullanır. Üçüncü değirmen yargıdır. Yargı yetkisini bağımsız ve tarafsız mahkemeler, Türk milleti adına kullanır.\nÜç değirmenin aynı hizada durması önemlidir. Kuvvetler ayrımı bir üstünlük sıralaması değildir, medeni bir iş bölümü ve iş birliğidir. Egemenlik hiçbir kişiye, zümreye veya sınıfa bırakılamaz. Kaynağını Anayasadan almayan bir devlet yetkisini de kimse kullanamaz.",
    "civi": "Su tek kaynaktan, yani milletten gelir ve üç değirmeni döndürür. Değirmenler aynı hizadadır, hiçbiri öbüründen üstün değildir.",
    "gorsel": null
   },
   {
    "no": 6,
    "baslik": "Kanun Önünde Eşitlik",
    "tarih": "Madde 10",
    "metin": "Herkes dil, ırk, renk, cinsiyet, siyasi düşünce, felsefi inanç, din ve mezhep ayrımı gözetilmeden kanun önünde eşittir. Görseldeki geniş kapıdan herkes aynı sırayla geçer. Yandaki ayrıcalıklı kapı ise örülmüştür, çünkü hiçbir kişiye, aileye, zümreye veya sınıfa imtiyaz tanınamaz. Merdivenin yanındaki rampa, bazı kişiler için alınan özel tedbirleri simgeler.\nÇocuklar, yaşlılar ve engelliler için alınacak tedbirler eşitliğe aykırı sayılmaz. Harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler de bu kapsamdadır. Yoksullar ise bu maddede sayılmamıştır. Kadınlar ve erkekler eşit haklara sahiptir ve devlet bu eşitliği hayata geçirmekle yükümlüdür. Bu madde temel haklar bölümünde değil, Anayasanın genel esaslar kısmında yer alır.",
    "civi": "Rampa yapmak ayrıcalık değildir, kapıyı herkese açmaktır. Ayrıcalıklı kapı ise örülüdür, çünkü imtiyaz yasaktır.",
    "gorsel": null
   },
   {
    "no": 7,
    "baslik": "Devletin Temel Amaç ve Görevleri",
    "tarih": "Madde 5",
    "metin": "Beşinci madde devlete üç büyük iş verir ve görsel bu üç işi birlikte anlatır. Birinci iş korumaktır. Şehri çeviren surlar, milletin bağımsızlığının ve bütünlüğünün korunmasını simgeler.\nÜlkenin bölünmezliği, Cumhuriyet ve demokrasi de bu surların içindedir. İkinci iş sağlamaktır. Surların içindeki bahçe, kişilerin ve toplumun refahını, huzurunu ve mutluluğunu anlatır.\nÜçüncü iş engelleri kaldırmaktır. Yoldaki kayaları kaldıran işçiler, kişinin haklarını sınırlayan siyasal, ekonomik ve sosyal engelleri kaldıran devleti simgeler. Böylece insanın maddi ve manevi varlığını geliştirmesi için yol açılır. Piyasadaki ürünlerin en düşük ve en yüksek satış fiyatını belirlemek ise bu maddede sayılan görevlerden biri değildir.",
    "civi": "Devlet korur, sağlar ve engeli kaldırır. Suru, bahçeyi ve yoldan kaldırılan kayayı sırayla gözünüzün önüne getirin.",
    "gorsel": null
   }
  ],
  "karisan": [
   [
    "Anayasa metnine dâhil olan bölüm",
    "Başlangıç",
    "Madde kenar başlıkları"
   ],
   [
    "Cumhuriyetin niteliği",
    "Sosyal devlet",
    "Sosyalist devlet"
   ],
   [
    "Değiştirilmesi yasak olan",
    "Bayrağın ay yıldızlı al bayrak olması",
    "Türk Bayrağı Kanunu"
   ],
   [
    "Değiştirme yasağını koyan madde",
    "Madde 4",
    "Madde 3"
   ],
   [
    "Yasama yetkisinin sahibi",
    "Türkiye Büyük Millet Meclisi",
    "Cumhurbaşkanı"
   ],
   [
    "Özel tedbir alınabilecekler arasında sayılan",
    "Engelliler",
    "Yoksullar"
   ],
   [
    "Kanun önünde eşitliğin yeri",
    "Genel esaslar",
    "Temel haklar ve ödevler"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ANY1-001",
    "kart": 4,
    "soru": "1982 Anayasası'na göre değiştirilemeyecek ve değiştirilmesi teklif edilemeyecek hükümler aşağıdaki maddelerin hangisinde birlikte verilmiştir?",
    "siklar": [
     "Yalnız 1",
     "1 ve 2",
     "1, 2 ve 3",
     "2, 3 ve 4",
     "1, 2, 3, 4 ve 5"
    ],
    "dogru": 2,
    "aciklama": "Dördüncü madde, ilk üç maddenin değiştirilmesini yasaklar. Yasak listesinde kendi numarasını saymaz.",
    "kaynak": "Anayasa madde 4",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-002",
    "kart": 4,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisinin değiştirilmesi yasaklanmamıştır?",
    "siklar": [
     "Başkentin Ankara olması",
     "Devletin dilinin Türkçe olması",
     "Devletin şeklinin Cumhuriyet olması",
     "Millî marşın İstiklal Marşı olması",
     "Milletvekili sayısının altı yüz olması"
    ],
    "dogru": 4,
    "aciklama": "Milletvekili sayısı 75. maddededir ve Anayasa değişikliğiyle değiştirilebilir. Öbür dört hüküm ilk üç maddede yer alır, değiştirilmeleri teklif bile edilemez.",
    "kaynak": "Anayasa madde 4 ve 75",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-003",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nda Cumhuriyetin nitelikleri arasında sayılmamıştır?",
    "siklar": [
     "Laik devlet",
     "Sosyalist devlet",
     "Demokratik devlet",
     "İnsan haklarına saygılı devlet",
     "Atatürk milliyetçiliğine bağlı devlet"
    ],
    "dogru": 1,
    "aciklama": "Anayasada geçen nitelik sosyal devlettir. Sosyal devlet muhtaç olanı korur, sosyalist devlet ise ayrı bir ekonomik düzeni anlatır.",
    "kaynak": "Anayasa madde 2",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-004",
    "kart": 1,
    "soru": "1982 Anayasası'nın başlangıç bölümü ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Anayasa metnine dâhildir.",
     "Anayasanın birinci maddesini oluşturur.",
     "Değiştirilmesi teklif edilemeyen hükümlerden biri olarak sayılmıştır.",
     "Yalnız tarihî bir açıklamadır, hukuki değeri yoktur.",
     "Anayasanın geçici hükümleri arasında yer alır."
    ],
    "dogru": 0,
    "aciklama": "176. maddeye göre başlangıç bölümü Anayasa metnine dâhildir. Madde kenar başlıkları ise metinden sayılmaz.",
    "kaynak": "Anayasa madde 176",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-005",
    "kart": 3,
    "soru": "\"Türkiye Devleti, … bölünmez bir bütündür.\" 1982 Anayasası'nın 3. maddesinde boş bırakılan yere aşağıdakilerden hangisi gelir?",
    "siklar": [
     "toprağı ve bayrağıyla",
     "devleti ve rejimiyle",
     "milleti ve Meclisiyle",
     "ülkesi ve milletiyle",
     "ülkesi ve başkentiyle"
    ],
    "dogru": 3,
    "aciklama": "Üçüncü madde devletin bütünlüğünü ülke ve millet üzerinden kurar.",
    "kaynak": "Anayasa madde 3",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-006",
    "kart": 5,
    "soru": "1982 Anayasası'na göre yargı yetkisini Türk milleti adına aşağıdakilerden hangisi kullanır?",
    "siklar": [
     "Türkiye Büyük Millet Meclisi",
     "Bağımsız ve tarafsız mahkemeler",
     "Cumhurbaşkanı",
     "Adalet Bakanlığı",
     "Hâkimler ve Savcılar Kurulu"
    ],
    "dogru": 1,
    "aciklama": "Dokuzuncu madde yargı yetkisini bağımsız ve tarafsız mahkemelere verir. Hâkimler ve Savcılar Kurulu yargılama yapmaz, hâkim ve savcıların özlük işlerine bakar.",
    "kaynak": "Anayasa madde 9",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-007",
    "kart": 6,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi için alınacak tedbirlerin eşitlik ilkesine aykırı sayılmayacağı açıkça belirtilmemiştir?",
    "siklar": [
     "Çocuklar",
     "Yaşlılar",
     "Yoksullar",
     "Gaziler",
     "Harp şehitlerinin yetimleri"
    ],
    "dogru": 2,
    "aciklama": "Onuncu madde çocukları, yaşlıları, özürlüleri, harp ve vazife şehitlerinin dul ve yetimlerini, malul ve gazileri sayar. Yoksullar bu listede yoktur.",
    "kaynak": "Anayasa madde 10",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-008",
    "kart": 1,
    "soru": "\"Kanunlar Anayasaya aykırı olamaz.\" hükmü aşağıdaki ilkelerden hangisini ifade eder?",
    "siklar": [
     "Anayasanın üstünlüğü",
     "Kuvvetler ayrımı",
     "Egemenliğin devredilemezliği",
     "Kanun önünde eşitlik",
     "Kanunların geriye yürümezliği"
    ],
    "dogru": 0,
    "aciklama": "On birinci madde Anayasayı bütün kanunların üstüne koyar. Aykırı kanun Anayasa Mahkemesince iptal edilebilir.",
    "kaynak": "Anayasa madde 11",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-009",
    "kart": 7,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nın 5. maddesinde sayılan devletin temel amaç ve görevlerinden biri değildir?",
    "siklar": [
     "Cumhuriyeti ve demokrasiyi korumak",
     "Kişilerin refah, huzur ve mutluluğunu sağlamak",
     "Temel hakları sınırlayan ekonomik engelleri kaldırmaya çalışmak",
     "Türk milletinin bağımsızlığını korumak",
     "Piyasadaki ürünlerin en düşük ve en yüksek fiyatını belirlemek"
    ],
    "dogru": 4,
    "aciklama": "Beşinci madde koruma, sağlama ve engelleri kaldırma görevlerini sayar. Fiyat belirlemekten söz etmez.",
    "kaynak": "Anayasa madde 5",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-010",
    "kart": 5,
    "soru": "Yasama yetkisi ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na uygundur?",
    "siklar": [
     "Cumhurbaşkanı ile Türkiye Büyük Millet Meclisi birlikte kullanır.",
     "Meclisin kararıyla bir yıl süreyle Cumhurbaşkanına devredilebilir.",
     "Olağanüstü hâllerde yargı organlarına geçer.",
     "Türkiye Büyük Millet Meclisinindir ve devredilemez.",
     "Halkoylamasıyla bir kurula bırakılabilir."
    ],
    "dogru": 3,
    "aciklama": "Yedinci maddeye göre yasama yetkisi Türk milleti adına Türkiye Büyük Millet Meclisinindir. Madde, bu yetkinin devredilemeyeceğini açıkça söyler.",
    "kaynak": "Anayasa madde 7",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-011",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nın başlangıç bölümünde yer alan hususlardan biri değildir?",
    "siklar": [
     "Millet iradesinin mutlak üstünlüğü",
     "Kuvvetler ayrımının medeni bir iş bölümü olduğu",
     "Din duygularının devlet işlerine karıştırılamayacağı",
     "Cumhurbaşkanlığı hükûmet sisteminin kabul edilmiş olması",
     "Yurtta sulh, cihanda sulh inancı"
    ],
    "dogru": 3,
    "aciklama": "Hükûmet sistemi başlangıç bölümünde geçmez. Yürütme yetkisinin kime ait olduğu 8. ve 104. maddelerde düzenlenir.",
    "kaynak": "Anayasa madde Başlangıç",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-012",
    "kart": 2,
    "soru": "Gelir dağılımında adaleti sağlamak ve toplumun muhtaç kesimlerinin yaşam koşullarını iyileştirmek, Cumhuriyetin aşağıdaki niteliklerinden hangisiyle doğrudan ilgilidir?",
    "siklar": [
     "Sosyal devlet",
     "Laik devlet",
     "Hukuk devleti",
     "Demokratik devlet",
     "Atatürk milliyetçiliğine bağlı devlet"
    ],
    "dogru": 0,
    "aciklama": "Sosyal devlet, zayıf olanı korur ve herkese insanca bir yaşam sağlamaya çalışır.",
    "kaynak": "Anayasa madde 2",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-013",
    "kart": 4,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Türkiye Büyük Millet Meclisi tarafından değiştirilebilir?",
    "siklar": [
     "Devletin şekli",
     "Devletin dili",
     "Türk Bayrağı Kanunu",
     "Millî marş",
     "Başkent"
    ],
    "dogru": 2,
    "aciklama": "Üçüncü madde bayrağın şeklini ayrı bir kanuna bırakır. Bu kanun ilk üç madde arasında olmadığı için Meclis tarafından değiştirilebilir.",
    "kaynak": "Anayasa madde 3 ve 4",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-014",
    "kart": 6,
    "soru": "\"Kanun önünde eşitlik\" ilkesi 1982 Anayasası'nın aşağıdaki bölümlerinden hangisinde düzenlenmiştir?",
    "siklar": [
     "Kişinin hakları ve ödevleri",
     "Siyasi haklar ve ödevler",
     "Sosyal ve ekonomik haklar ve ödevler",
     "Cumhuriyetin temel organları",
     "Genel esaslar"
    ],
    "dogru": 4,
    "aciklama": "Eşitlik 10. maddededir ve Anayasanın birinci kısmı olan genel esaslar içinde yer alır. Temel haklar kısmı 12. maddeyle başlar.",
    "kaynak": "Anayasa madde 10",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-015",
    "kart": 5,
    "soru": "Egemenlik ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na aykırıdır?",
    "siklar": [
     "Egemenlik kayıtsız şartsız milletindir.",
     "Egemenliğin kullanılması, kanunla belirli bir zümreye bırakılabilir.",
     "Millet, egemenliğini yetkili organları eliyle kullanır.",
     "Hiç kimse kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz.",
     "Egemenliğin kullanılması hiçbir kişiye bırakılamaz."
    ],
    "dogru": 1,
    "aciklama": "Altıncı madde, egemenliğin kullanılmasının hiçbir surette bir kişiye, zümreye veya sınıfa bırakılamayacağını söyler. Kanun çıkarmak bu yasağı ortadan kaldırmaz.",
    "kaynak": "Anayasa madde 6",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-016",
    "kart": 5,
    "soru": "1982 Anayasası'nın başlangıç bölümüne göre kuvvetler ayrımı aşağıdakilerden hangisini ifade eder?",
    "siklar": [
     "Medeni bir iş bölümü ve iş birliğini",
     "Yasamanın yürütme ve yargıdan üstün olmasını",
     "Yürütmenin öbür organları denetlemesini",
     "Yargının yasama yetkisini paylaşmasını",
     "Devlet organlarının yetkilerini birbirine devretmesini"
    ],
    "dogru": 0,
    "aciklama": "Başlangıç bölümü, kuvvetler ayrımının organlar arasında bir üstünlük sıralaması olmadığını belirtir. Üstünlük ancak Anayasa ve kanunlardadır.",
    "kaynak": "Anayasa madde Başlangıç",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-017",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nın 3. maddesinde düzenlenen hususlardan biri değildir?",
    "siklar": [
     "Devletin dili",
     "Devletin bayrağı",
     "Millî marş",
     "Devletin yönetim şekli",
     "Başkent"
    ],
    "dogru": 3,
    "aciklama": "Devletin şeklinin Cumhuriyet olduğu 1. maddede yazar. Üçüncü madde bütünlüğü, dili, bayrağı, millî marşı ve başkenti düzenler.",
    "kaynak": "Anayasa madde 1 ve 3",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-018",
    "kart": 1,
    "soru": "Anayasa hükümlerinin bağlayıcılığı ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Yalnız vatandaşları bağlar.",
     "Yasama, yürütme ve yargı organları ile idareyi, kuruluşları ve kişileri bağlar.",
     "Yalnız yürütme organını ve idareyi bağlar.",
     "Yasama organını bağlamaz, çünkü kanunları o yapar.",
     "Yargı organlarını bağlamaz, çünkü mahkemeler bağımsızdır."
    ],
    "dogru": 1,
    "aciklama": "On birinci maddeye göre Anayasa herkesi bağlar. Mahkemelerin bağımsız olması Anayasanın dışında oldukları anlamına gelmez.",
    "kaynak": "Anayasa madde 11",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-019",
    "kart": 6,
    "soru": "1982 Anayasası'na göre kadın erkek eşitliği ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Kadınlar ve erkekler eşit haklara sahiptir.",
     "Devlet bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür.",
     "Cinsiyet, ayrım gözetilemeyecek sebepler arasında sayılmıştır.",
     "İdare makamları işlemlerinde eşitlik ilkesine uymak zorundadır.",
     "Bu eşitliği sağlamak için alınan tedbirler eşitlik ilkesine aykırı sayılır."
    ],
    "dogru": 4,
    "aciklama": "Anayasa, kadın erkek eşitliğini sağlamak için alınacak tedbirlerin eşitlik ilkesine aykırı yorumlanamayacağını açıkça belirtir.",
    "kaynak": "Anayasa madde 10",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY1-020",
    "kart": 2,
    "soru": "1982 Anayasası'nda \"insan haklarına saygılı, Atatürk milliyetçiliğine bağlı, demokratik, laik ve sosyal bir hukuk devleti\" ifadesiyle aşağıdakilerden hangisi açıklanmaktadır?",
    "siklar": [
     "Devletin bütünlüğü",
     "Devletin temel amaç ve görevleri",
     "Cumhuriyetin nitelikleri",
     "Egemenliğin kullanılması",
     "Anayasanın bağlayıcılığı"
    ],
    "dogru": 2,
    "aciklama": "Bu ifade, kenar başlığı Cumhuriyetin nitelikleri olan ikinci maddeden alınmıştır.",
    "kaynak": "Anayasa madde 2",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "any2",
  "ad": "Temel Haklar ve Ödevler",
  "grup": "Türkiye Cumhuriyeti Anayasası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Temel Hakların Niteliği ve Bölümleri",
    "tarih": "Madde 12 ve 16",
    "metin": "Herkes kişiliğine bağlı, dokunulmaz, devredilmez ve vazgeçilmez haklara sahiptir. Yani kimse hürriyetini satamaz ve ondan tümüyle vazgeçemez. Görseldeki üç katlı konak, hakların Anayasadaki üç bölümünü gösterir.\nBirinci katta kişinin hakları vardır. Konut dokunulmazlığı, mülkiyet, dernek kurma ve toplantı hakkı bu kattadır. İkinci katta sosyal ve ekonomik haklar bulunur. Eğitim, sağlık, çalışma, sendika ve ailenin korunması burada yer alır.\nÜçüncü katta ise siyasi haklar ve ödevler durur. Vatandaşlık, seçme, siyasi parti, dilekçe, vatan hizmeti ve vergi bu katta düzenlenir. Toplantı ve gösteri yürüyüşü siyasi hak gibi görünür, ama birinci kattadır. Yabancıların hakları ise milletlerarası hukuka uygun olarak kanunla sınırlanabilir.",
    "civi": "Konağın ilk katı kişiye, ikinci katı topluma, üçüncü katı devlete bakar. Toplantı hakkını üst katta aramayın, o birinci kattadır.",
    "gorsel": null
   },
   {
    "no": 2,
    "baslik": "Temel Hakların Sınırlanması",
    "tarih": "Madde 13 ve 14",
    "metin": "Görseldeki bahçıvan, bir gül ağacını buduyor. Budama, hakkın sınırlanmasını simgeler. Bahçıvanın elindeki tek makas kanundur, çünkü temel haklar ancak kanunla sınırlanabilir. Yönetmelik ya da genelge bu işi yapamaz.\nBahçıvan ağacın gövdesine dokunmaz. Bu da hakkın özüne dokunulamayacağını anlatır. Budanacak dallar önceden işaretlenmiştir, çünkü sınırlama yalnız Anayasanın ilgili maddesinde yazan sebebe dayanabilir. Bahçıvan gereğinden fazla dal da kesmez.\nBuna ölçülülük ilkesi denir. Sınırlama ayrıca Anayasanın sözüne ve ruhuna, demokratik toplum düzenine ve laik Cumhuriyetin gereklerine aykırı olamaz. Hakların kötüye kullanılması da yasaktır. Hiç kimse bir hakkı, devletin bölünmez bütünlüğünü bozmak için kullanamaz.",
    "civi": "Hak, gül ağacı gibi yalnız kanun makasıyla ve ölçüyle budanır. Gövde kesilirse hakkın özü gitmiş olur ve bu yasaktır.",
    "gorsel": null
   },
   {
    "no": 3,
    "baslik": "Hakların Durdurulması ve Dokunulamayan Haklar",
    "tarih": "Madde 15",
    "metin": "Görseldeki fırtına üç durumu simgeler. Bunlar savaş, seferberlik ve olağanüstü hâldir. Yalnız bu durumlarda temel hakların kullanılması kısmen veya tamamen durdurulabilir.\nBu sırada milletlerarası hukuktan doğan yükümlülükler ihlal edilemez ve durumun gerektirdiği ölçü aşılamaz. Ekonomik kriz ya da seçim dönemi tek başına böyle bir sebep değildir. Ancak fırtına ne kadar sert olursa olsun, taş sığınağın içindeki dört kandil sönmez. Birinci kandil yaşama hakkı ile maddi ve manevi varlığın bütünlüğüdür.\nİkincisi, kimsenin inancını ve düşüncesini açıklamaya zorlanamamasıdır. Üçüncüsü, suç ve cezaların geçmişe yürütülememesidir. Dördüncüsü ise suçsuzluk karinesidir. Savaş hukukuna uygun fiiller sonucu meydana gelen ölümler yaşama hakkının istisnasıdır.",
    "civi": "Fırtına savaş, seferberlik ve olağanüstü hâldir, dört kandil ise sönmez. Yaşam, inanç, geçmişe yürümezlik ve suçsuzluk bu kandillerdir.",
    "gorsel": null
   },
   {
    "no": 4,
    "baslik": "Kişi Hürriyeti ve Güvenliği",
    "tarih": "Madde 19",
    "metin": "Bir kişi ancak hâkim kararıyla tutuklanabilir. Hâkim kararı olmadan yakalama ise yalnız suçüstünde veya gecikmesinde sakınca bulunan hâllerde yapılır. Yakalanan kişi hâkim önüne belli bir süre içinde çıkarılır.\nGörseldeki iki yol bu süreleri gösterir. Tek kişinin yürüdüğü yolda kırk sekiz saatlik bir saat vardır. Tek başına işlenen suçta süre en geç kırk sekiz saattir.\nKalabalığın yürüdüğü yolda ise dört yapraklı bir takvim asılıdır. Toplu işlenen suçlarda süre en çok dört gündür. Yoldaki araç, en yakın mahkemeye gönderme süresini simgeler.\nBu süre hesaba katılmaz. Yakalama, kişinin yakınlarına derhâl bildirilir. Bu süreler olağanüstü hâlde ve savaşta uzatılabilir. Hukuka aykırı işlem gören kişinin zararını ise devlet öder.",
    "civi": "Tek kişi için saat, kalabalık için takvim işler. Saat kırk sekizi, takvim dört günü gösterir.",
    "gorsel": null
   },
   {
    "no": 5,
    "baslik": "Özel Hayat, Konut ve Haberleşme",
    "tarih": "Madde 20, 21 ve 22",
    "metin": "Üç hakkın kapısını açan ortak anahtar, hâkim kararıdır. Görseldeki evin kapısında bu anahtar durur. Üst araması, konuta girme ve haberleşmeyi dinleme kural olarak bu kararla yapılır.\nGecikmesinde sakınca bulunan hâllerde yedek bir anahtar vardır. Bu anahtar, kanunla yetkili kılınmış merciin yazılı emridir. Sözlü emir yetmez. Yedek anahtar kullanılınca iki saat çalışmaya başlar.\nBirinci saat yirmi dört saati gösterir, çünkü karar bu süre içinde hâkimin onayına sunulur. İkinci saat kırk sekiz saati gösterir, çünkü hâkim kararını bu süre içinde açıklar. Hâkim açıklamazsa el koyma kendiliğinden kalkar. Herkes kişisel verilerinin korunmasını, düzeltilmesini ve silinmesini de isteyebilir.",
    "civi": "Asıl anahtar hâkim kararıdır, yedek anahtar ise yazılı emirdir. Yedek anahtarı kullanan yirmi dört saatte sunar, hâkim kırk sekiz saatte açıklar.",
    "gorsel": null
   },
   {
    "no": 6,
    "baslik": "Suç ve Cezalara İlişkin Esaslar",
    "tarih": "Madde 36, 37 ve 38",
    "metin": "Görseldeki adliye binasına çıkan her basamak bir güvenceyi anlatır. Birinci basamak kanuniliktir. İşlendiği zaman suç sayılmayan bir fiilden dolayı kimseye ceza verilemez.\nİkinci basamak suçsuzluk karinesidir. Suçluluğu hükmen sabit oluncaya kadar kimse suçlu sayılamaz. Üçüncü basamak susma güvencesidir.\nKimse kendisini veya kanunda gösterilen yakınlarını suçlamaya zorlanamaz. Dördüncü basamak temiz delildir, çünkü kanuna aykırı elde edilen bulgu delil sayılmaz. Beşinci basamak şahsiliktir.\nBabanın suçundan oğul sorumlu tutulamaz. Kapıdaki tabela ise kanuni hâkim güvencesini simgeler. Davaya bakacak mahkeme, olaydan sonra değil önceden kanunla belirlenir. Anayasaya göre ölüm cezası ve genel müsadere cezası verilemez.",
    "civi": "Adliyeye beş basamakla çıkılır ve kapıda mahkemenin adı önceden yazılıdır. Olaydan sonra mahkeme kurulmaz, buna kanuni hâkim güvencesi denir.",
    "gorsel": null
   },
   {
    "no": 7,
    "baslik": "İzin Almadan Kullanılan Haklar",
    "tarih": "Madde 28, 29, 33, 34 ve 51",
    "metin": "Görseldeki meydana açılan bütün kapılar açıktır ve önlerinde izin soran kimse yoktur. Birinci kapı dernek kapısıdır. Herkes izin almadan dernek kurabilir ve hiç kimse derneğe üye olmaya zorlanamaz.\nİkinci kapı toplantı kapısıdır. Toplantı ve gösteri yürüyüşü izinsiz düzenlenir, ama silahsız ve saldırısız olmak zorundadır. Kapının önündeki silah bırakma kutusu bunu hatırlatır.\nÜçüncü kapı basın kapısıdır. Basın hürdür ve sansür edilemez. Basımevi kurmak için izin ya da mali teminat istenemez.\nDördüncü kapı ise sendika kapısıdır. Dernek kanunda öngörülen hâllerde hâkim kararıyla kapatılır. İzin gerekmemesi, denetim olmadığı anlamına gelmez. Bu haklar Anayasadaki sebeplerle ve kanunla sınırlanabilir.",
    "civi": "Dernek, toplantı, basın ve sendika kapıları izin sormadan açılır. Yalnız toplantıya silahla girilmez.",
    "gorsel": null
   },
   {
    "no": 8,
    "baslik": "Seçme ve Seçilme Hakkı",
    "tarih": "Madde 67",
    "metin": "On sekiz yaşını dolduran her Türk vatandaşı oy kullanabilir. Görseldeki sandık, seçimin ilkelerini hatırlatır. Perdeli kabin gizli oyu, sandık başındaki kalabalık ise genel oyu simgeler.\nHerkesin elinde tek zarf vardır, çünkü oylar eşittir. Seçim ayrıca serbest ve tek derecelidir. Oy gizli verilir, sayım ve döküm ise açık yapılır. Görselin kenarında bekleyen üç kişi oy kullanamaz.\nBunlar silah altındaki er ve erbaşlar, askerî öğrenciler ve kasıtlı suçtan ceza infaz kurumunda bulunan hükümlülerdir. Taksirli suçtan hüküm giyenler ve tutuklular ise oy kullanabilir. Subay ve astsubaylar da bu yasağın dışındadır. Seçim kanunlarında yapılan değişiklik, yürürlüğe girdiği tarihten itibaren bir yıl içindeki seçimlerde uygulanmaz.",
    "civi": "Oy gizli atılır, sayım açık yapılır. Er, erbaş, askerî öğrenci ve kasıtlı suç hükümlüsü sandığın kenarında bekler.",
    "gorsel": null
   },
   {
    "no": 9,
    "baslik": "Siyasi Partiler",
    "tarih": "Madde 68 ve 69",
    "metin": "Siyasi partiler, demokratik hayatın vazgeçilmez unsurlarıdır ve önceden izin alınmadan kurulur. Parti üyesi olmak için on sekiz yaşını doldurmak gerekir. Görseldeki parti binasının kapısında bekleyenler, üye olamayan kişilerdir.\nBunlar hâkimler, savcılar, yüksek yargı mensupları, memurlar, Silahlı Kuvvetler mensupları ve yükseköğretim öncesi öğrencileridir. Binanın anahtarı ise Anayasa Mahkemesindedir. Partiyi kapatma davasını Yargıtay Cumhuriyet Başsavcısı açar, kararı Anayasa Mahkemesi verir. Mahkeme, kapatma yerine partiyi devlet yardımından yoksun da bırakabilir.\nİki karar için de toplantıya katılan üyelerin üçte iki oyu gerekir. Partiler ticaret yapamaz. Yabancı devletten yardım alan parti ise temelli kapatılır. Partilerin mali denetimini de Anayasa Mahkemesi yapar.",
    "civi": "Davayı Yargıtay Cumhuriyet Başsavcısı açar, anahtarı Anayasa Mahkemesi çevirir. Anahtarın dönmesi için üçte iki oy gerekir.",
    "gorsel": null
   },
   {
    "no": 10,
    "baslik": "Vatandaşlık ve Dilekçe Hakkı",
    "tarih": "Madde 66 ve 74",
    "metin": "Türk devletine vatandaşlık bağıyla bağlı olan herkes Türktür. Türk babanın veya Türk ananın çocuğu da Türktür. Vatana bağlılıkla bağdaşmayan bir eylemde bulunmadıkça hiçbir Türk vatandaşlıktan çıkarılamaz.\nÇıkarma kararına karşı yargı yolu açıktır. Görseldeki postane, vatandaşın devlete ulaştığı üç pencereyi gösterir. Birinci pencere dilekçedir.\nDilekçe yazılı verilir ve sonucu gecikmeden yazılı bildirilir. Türkiye'de oturan yabancılar da karşılıklılık şartıyla bu pencereyi kullanır. İkinci pencere bilgi edinmedir.\nÜçüncü pencere kamu denetçisidir. Bu son iki haktan herkes yararlanır. Kamu Denetçiliği Kurumu, Türkiye Büyük Millet Meclisi Başkanlığına bağlıdır. Kamu Başdenetçisini de Meclis, gizli oyla dört yıl için seçer.",
    "civi": "Devlete üç pencereden ulaşılır, bunlar dilekçe, bilgi edinme ve kamu denetçisidir. Kamu denetçisi Cumhurbaşkanına değil, Meclis Başkanlığına bağlıdır.",
    "gorsel": null
   }
  ],
  "karisan": [
   [
    "Toplantı ve gösteri yürüyüşü hakkının bölümü",
    "Kişinin hakları ve ödevleri",
    "Siyasi haklar ve ödevler"
   ],
   [
    "Temel hakları sınırlayan işlem",
    "Kanun",
    "Yönetmelik"
   ],
   [
    "Tek başına işlenen suçta hâkim önüne çıkarma süresi",
    "En geç 48 saat",
    "En çok 4 gün"
   ],
   [
    "Toplu suçta hâkim önüne çıkarma süresi",
    "En çok 4 gün",
    "48 saat"
   ],
   [
    "Yazılı emrin hâkim onayına sunulma süresi",
    "24 saat",
    "48 saat"
   ],
   [
    "Oy kullanabilen",
    "Tutuklu",
    "Kasıtlı suçtan hükümlü"
   ],
   [
    "Parti kapatma kararını veren",
    "Anayasa Mahkemesi",
    "Yargıtay"
   ],
   [
    "Kamu Denetçiliği Kurumunun bağlı olduğu makam",
    "Meclis Başkanlığı",
    "Cumhurbaşkanlığı"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ANY2-001",
    "kart": 4,
    "soru": "1982 Anayasası'na göre tek başına suç işlediği gerekçesiyle yakalanan kişi, en yakın mahkemeye gönderilmesi için gerekli süre hariç en geç ne kadar süre içinde hâkim önüne çıkarılır?",
    "siklar": [
     "12 saat",
     "24 saat",
     "48 saat",
     "3 gün",
     "4 gün"
    ],
    "dogru": 2,
    "aciklama": "Anayasanın 19. maddesine göre bu süre tek kişi için en geç 48 saattir. Dört günlük süre toplu işlenen suçlar içindir.",
    "kaynak": "Anayasa madde 19",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-002",
    "kart": 2,
    "soru": "1982 Anayasası'na göre temel hak ve hürriyetler aşağıdakilerden hangisiyle sınırlanabilir?",
    "siklar": [
     "Kanunla",
     "Yönetmelikle",
     "Genelgeyle",
     "Cumhurbaşkanlığı kararıyla",
     "Mahkeme içtihadıyla"
    ],
    "dogru": 0,
    "aciklama": "On üçüncü madde sınırlamanın ancak kanunla yapılabileceğini söyler. Ayrıca hakkın özüne dokunulamaz.",
    "kaynak": "Anayasa madde 13",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-003",
    "kart": 3,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisinde temel hak ve hürriyetlerin kullanılması durdurulabilir?",
    "siklar": [
     "Seçim döneminde",
     "Hükûmet değişikliğinde",
     "Bütçe görüşmelerinde",
     "Seferberlik hâlinde",
     "Meclisin tatilde olduğu dönemde"
    ],
    "dogru": 3,
    "aciklama": "On beşinci madde üç durum sayar. Bunlar savaş, seferberlik ve olağanüstü hâldir.",
    "kaynak": "Anayasa madde 15",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-004",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nda siyasi haklar ve ödevler bölümünde düzenlenmemiştir?",
    "siklar": [
     "Dilekçe hakkı",
     "Toplantı ve gösteri yürüyüşü düzenleme hakkı",
     "Vatan hizmeti",
     "Kamu hizmetlerine girme hakkı",
     "Bilgi edinme hakkı"
    ],
    "dogru": 1,
    "aciklama": "Toplantı ve gösteri yürüyüşü hakkı 34. maddededir ve kişinin hakları bölümünde yer alır. Öbür dördü siyasi haklar ve ödevler bölümündedir.",
    "kaynak": "Anayasa madde 34",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-005",
    "kart": 8,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi seçimlerde oy kullanabilir?",
    "siklar": [
     "Silah altındaki er",
     "Silah altındaki erbaş",
     "Askerî öğrenci",
     "Kasıtlı suçtan ceza infaz kurumunda bulunan hükümlü",
     "Tutukevinde bulunan tutuklu"
    ],
    "dogru": 4,
    "aciklama": "Tutuklu hakkında kesinleşmiş bir hüküm yoktur, bu yüzden oy kullanabilir. Öbür dört grubun oy kullanamayacağı 67. maddede yazar.",
    "kaynak": "Anayasa madde 67",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-006",
    "kart": 9,
    "soru": "1982 Anayasası'na göre bir siyasi partinin devlet yardımından kısmen veya tamamen yoksun bırakılmasına aşağıdakilerden hangisi karar verir?",
    "siklar": [
     "Yargıtay",
     "Anayasa Mahkemesi",
     "Sayıştay",
     "Yüksek Seçim Kurulu",
     "Cumhurbaşkanı"
    ],
    "dogru": 1,
    "aciklama": "Anayasa Mahkemesi, fiillerin ağırlığına göre temelli kapatma yerine bu kararı verebilir.",
    "kaynak": "Anayasa madde 69",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-007",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi olağanüstü hâlde bile dokunulamayan haklar arasında yer almaz?",
    "siklar": [
     "Seyahat hürriyeti",
     "Kişinin yaşama hakkı",
     "Suç ve cezaların geçmişe yürütülememesi",
     "Suçluluğu mahkeme kararıyla saptanıncaya kadar suçlu sayılmama",
     "Düşüncesini açıklamaya zorlanamama"
    ],
    "dogru": 0,
    "aciklama": "On beşinci madde dokunulamayacak hakları sayar. Seyahat hürriyeti bu listede olmadığı için olağanüstü hâlde durdurulabilir.",
    "kaynak": "Anayasa madde 15",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-008",
    "kart": 5,
    "soru": "Gecikmesinde sakınca bulunan hâlde yetkili merciin yazılı emriyle konutta yapılan el koyma, 1982 Anayasası'na göre kaç saat içinde görevli hâkimin onayına sunulur?",
    "siklar": [
     "6 saat",
     "12 saat",
     "48 saat",
     "24 saat",
     "72 saat"
    ],
    "dogru": 3,
    "aciklama": "Karar 24 saat içinde hâkimin onayına sunulur. Hâkim de kararını el koymadan itibaren 48 saat içinde açıklar.",
    "kaynak": "Anayasa madde 21",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-009",
    "kart": 6,
    "soru": "\"Hiç kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz.\" hükmü aşağıdakilerden hangisini ifade eder?",
    "siklar": [
     "Suçsuzluk karinesi",
     "Ceza sorumluluğunun şahsiliği",
     "Kanuni hâkim güvencesi",
     "Hâkimlik teminatı",
     "İspat hakkı"
    ],
    "dogru": 2,
    "aciklama": "Davaya bakacak mahkeme olaydan önce kanunla belirlenmiş olmalıdır. Kişiye özel, olağanüstü mahkeme kurulamaz.",
    "kaynak": "Anayasa madde 37",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-010",
    "kart": 10,
    "soru": "1982 Anayasası'na göre Kamu Denetçiliği Kurumu aşağıdakilerden hangisine bağlıdır?",
    "siklar": [
     "Cumhurbaşkanlığına",
     "Adalet Bakanlığına",
     "Sayıştay Başkanlığına",
     "Devlet Denetleme Kuruluna",
     "Türkiye Büyük Millet Meclisi Başkanlığına"
    ],
    "dogru": 4,
    "aciklama": "Kurum, idarenin işleyişiyle ilgili şikâyetleri Meclis Başkanlığına bağlı olarak inceler. Cumhurbaşkanlığına bağlı olan Devlet Denetleme Kuruludur.",
    "kaynak": "Anayasa madde 74",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-011",
    "kart": 7,
    "soru": "1982 Anayasası'na göre toplantı ve gösteri yürüyüşü düzenleme hakkı ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Yalnız siyasi partilere tanınmıştır.",
     "Valinin yazılı izniyle kullanılır.",
     "Yalnız Türk vatandaşlarına tanınmıştır.",
     "Önceden izin almadan, silahsız ve saldırısız olarak kullanılır.",
     "Hiçbir sebeple sınırlanamaz."
    ],
    "dogru": 3,
    "aciklama": "Otuz dördüncü madde bu hakkı herkese tanır ve izin şartı aramaz. Ancak hak, sayılan sebeplerle ve kanunla sınırlanabilir.",
    "kaynak": "Anayasa madde 34",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-012",
    "kart": 4,
    "soru": "1982 Anayasası'na göre toplu olarak işlenen suçlarda yakalanan kişi en çok kaç gün içinde hâkim önüne çıkarılır?",
    "siklar": [
     "1",
     "4",
     "2",
     "3",
     "7"
    ],
    "dogru": 1,
    "aciklama": "Toplu suçlarda süre en çok dört gündür. En yakın mahkemeye gönderme süresi buna eklenmez.",
    "kaynak": "Anayasa madde 19",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-013",
    "kart": 6,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi verilemeyecek cezalar arasında sayılmıştır?",
    "siklar": [
     "Adli para cezası",
     "Süreli hapis cezası",
     "Genel müsadere cezası",
     "Müebbet hapis cezası",
     "Kısa süreli hapis cezası"
    ],
    "dogru": 2,
    "aciklama": "Otuz sekizinci maddeye göre ölüm cezası ve genel müsadere cezası verilemez. Genel müsadere, kişinin bütün mal varlığına el konulmasıdır.",
    "kaynak": "Anayasa madde 38",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-014",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nda sosyal ve ekonomik haklar ve ödevler bölümünde düzenlenmiştir?",
    "siklar": [
     "Eğitim ve öğrenim hakkı",
     "Konut dokunulmazlığı",
     "Vergi ödevi",
     "Mülkiyet hakkı",
     "Dernek kurma hürriyeti"
    ],
    "dogru": 0,
    "aciklama": "Eğitim ve öğrenim hakkı 42. maddededir ve sosyal haklar bölümündedir. Konut, mülkiyet ve dernek kişi haklarında, vergi ödevi ise siyasi haklar ve ödevler bölümündedir.",
    "kaynak": "Anayasa madde 42",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-015",
    "kart": 9,
    "soru": "1982 Anayasası'na göre siyasi partilerin kapatılması davasını aşağıdakilerden hangisi açar?",
    "siklar": [
     "Adalet Bakanı",
     "Danıştay Başsavcısı",
     "Sayıştay Başkanı",
     "İçişleri Bakanı",
     "Yargıtay Cumhuriyet Başsavcısı"
    ],
    "dogru": 4,
    "aciklama": "Davayı Yargıtay Cumhuriyet Başsavcısı açar. Kararı ise Anayasa Mahkemesi kesin olarak verir.",
    "kaynak": "Anayasa madde 69",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-016",
    "kart": 2,
    "soru": "1982 Anayasası'na göre temel hak ve hürriyetlerin sınırlanması ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Sınırlama, ilgili maddede belirtilen sebeplere dayanmalıdır.",
     "Gerekli görülürse hakkın özüne dokunulabilir.",
     "Sınırlama ölçülülük ilkesine aykırı olamaz.",
     "Sınırlama ancak kanunla yapılabilir.",
     "Sınırlama demokratik toplum düzeninin gereklerine aykırı olamaz."
    ],
    "dogru": 1,
    "aciklama": "Hakkın özüne hiçbir gerekçeyle dokunulamaz. Öbür dört ifade 13. maddede yer alan şartlardır.",
    "kaynak": "Anayasa madde 13",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-017",
    "kart": 8,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi seçimlere hâkim olan ilkelerden biri değildir?",
    "siklar": [
     "Genel oy",
     "Eşit oy",
     "Açık oy",
     "Tek dereceli seçim",
     "Açık sayım ve döküm"
    ],
    "dogru": 2,
    "aciklama": "Oy gizli verilir, sayım ve döküm açık yapılır. İki kelimenin yeri kolayca karışır.",
    "kaynak": "Anayasa madde 67",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-018",
    "kart": 8,
    "soru": "Seçim kanunlarında yapılan değişiklikler, 1982 Anayasası'na göre yürürlüğe girdikten sonra ne kadar süre içinde yapılacak seçimlerde uygulanmaz?",
    "siklar": [
     "1 yıl",
     "3 ay",
     "6 ay",
     "18 ay",
     "2 yıl"
    ],
    "dogru": 0,
    "aciklama": "Bu kural, seçime az kala oyunun kurallarının değiştirilmesini önler.",
    "kaynak": "Anayasa madde 67",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-019",
    "kart": 5,
    "soru": "1982 Anayasası'na göre haberleşmenin engellenmesi kural olarak aşağıdakilerden hangisine bağlıdır?",
    "siklar": [
     "Valinin yazılı emrine",
     "Cumhuriyet savcısının sözlü emrine",
     "Kolluk amirinin kararına",
     "Bakanlık genelgesine",
     "Hâkim kararına"
    ],
    "dogru": 4,
    "aciklama": "Kural hâkim kararıdır. Yetkili merciin yazılı emri yalnız gecikmesinde sakınca bulunan hâllerde yeterlidir.",
    "kaynak": "Anayasa madde 22",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-020",
    "kart": 10,
    "soru": "Türk vatandaşlığı ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na aykırıdır?",
    "siklar": [
     "Türk ananın çocuğu Türktür.",
     "Türk babanın çocuğu Türktür.",
     "Vatandaşlık, kanunun gösterdiği şartlarla kazanılır.",
     "Vatandaşlıktan çıkarma kararlarına karşı yargı yolu kapalıdır.",
     "Devlete vatandaşlık bağıyla bağlı olan herkes Türktür."
    ],
    "dogru": 3,
    "aciklama": "Altmış altıncı madde, vatandaşlıktan çıkarma ile ilgili karar ve işlemlere karşı yargı yolunun kapatılamayacağını söyler.",
    "kaynak": "Anayasa madde 66",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-021",
    "kart": 7,
    "soru": "Basın hürriyeti ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na uygundur?",
    "siklar": [
     "Basımevi kurmak izin alma şartına bağlanamaz.",
     "Basın, Meclis kararıyla sansür edilebilir.",
     "Basımevi kurmak için mali teminat yatırılır.",
     "Süreli yayın çıkarmak için bakanlıktan izin alınır.",
     "Basın hürriyeti hiçbir sebeple sınırlanamaz."
    ],
    "dogru": 0,
    "aciklama": "Yirmi sekizinci maddeye göre basın hürdür ve sansür edilemez. Basımevi kurmak için izin ya da mali teminat istenemez, ama hürriyet Anayasadaki sebeplerle sınırlanabilir.",
    "kaynak": "Anayasa madde 28",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-022",
    "kart": 9,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi siyasi partilere üye olabilir?",
    "siklar": [
     "Cumhuriyet savcısı",
     "Astsubay",
     "Sayıştay üyesi",
     "Memur statüsündeki kamu görevlisi",
     "On sekiz yaşını doldurmuş bir işçi"
    ],
    "dogru": 4,
    "aciklama": "Üye olamayacaklar 68. maddede sayılır. İşçiler bu listede yoktur, on sekiz yaşını doldurunca üye olabilirler.",
    "kaynak": "Anayasa madde 68",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-023",
    "kart": 6,
    "soru": "Aşağıdakilerden hangisi 1982 Anayasası'nın suç ve cezalara ilişkin esaslarıyla bağdaşmaz?",
    "siklar": [
     "Kanuna aykırı elde edilen bulgunun delil sayılmaması",
     "Suçluluğu hükmen sabit olana kadar kişinin suçlu sayılmaması",
     "Suçlunun yakınlarının da cezadan sorumlu tutulması",
     "Kişinin kendisini suçlayan beyana zorlanmaması",
     "Cezanın ancak kanunla konulması"
    ],
    "dogru": 2,
    "aciklama": "Ceza sorumluluğu şahsidir. Herkes yalnız kendi fiilinden sorumlu olur.",
    "kaynak": "Anayasa madde 38",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-024",
    "kart": 10,
    "soru": "1982 Anayasası'na göre Kamu Başdenetçisi ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Cumhurbaşkanı tarafından beş yıl için atanır.",
     "Türkiye Büyük Millet Meclisi tarafından dört yıl için seçilir.",
     "Yargıtay Genel Kurulunca altı yıl için seçilir.",
     "Halk tarafından dört yıl için seçilir.",
     "Hâkimler ve Savcılar Kurulunca beş yıl için seçilir."
    ],
    "dogru": 1,
    "aciklama": "Kamu Başdenetçisini Meclis gizli oyla seçer ve görev süresi dört yıldır.",
    "kaynak": "Anayasa madde 74",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY2-025",
    "kart": 4,
    "soru": "1982 Anayasası'na göre hâkim kararı olmadan yakalama aşağıdaki hâllerden hangisinde yapılabilir?",
    "siklar": [
     "Kişinin borcunu ödememesi hâlinde",
     "Kişinin kimliğini evde unutması hâlinde",
     "Şikâyetçinin ısrar etmesi hâlinde",
     "Suçüstü hâlinde",
     "Kişinin daha önce hüküm giymiş olması hâlinde"
    ],
    "dogru": 3,
    "aciklama": "Hâkim kararı olmadan yakalama, ancak suçüstünde veya gecikmesinde sakınca bulunan hâllerde yapılabilir. Şartlarını kanun gösterir.",
    "kaynak": "Anayasa madde 19",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "any3",
  "ad": "Yasama",
  "grup": "Türkiye Cumhuriyeti Anayasası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Meclisin Kuruluşu ve Seçimi",
    "tarih": "Madde 75, 76, 77 ve 78",
    "metin": "Türkiye Büyük Millet Meclisi, genel oyla seçilen altı yüz milletvekilinden oluşur. Görseldeki Meclis binasının önünde iki sandık yan yana durur. Çünkü Meclis seçimi ile Cumhurbaşkanlığı seçimi beş yılda bir, aynı günde yapılır.\nKapıdaki on sekiz yazısı, milletvekili seçilme yaşını gösterir. Aday en az ilkokul mezunu olmalı ve askerlikle ilişiği bulunmamalıdır. Hâkim, memur ve Silahlı Kuvvetler mensupları görevden çekilmeden aday olamaz. Takvimin üzerindeki kılıç, savaşı simgeler.\nSavaş sebebiyle seçim yapılamazsa Meclis, seçimi bir yıl geriye bırakabilir. Boş koltuklar ise ara seçimi anlatır. Ara seçim, genel seçimden otuz ay geçmeden yapılamaz. Boşalan üyelikler yüzde beşi bulursa üç ay içinde ara seçim yapılır.",
    "civi": "Altı yüz vekil ve Cumhurbaşkanı, beş yılda bir aynı günde seçilir. İki sandığı yan yana gördüğünüzde bu kuralı hatırlayın.",
    "gorsel": null
   },
   {
    "no": 2,
    "baslik": "Yasama Sorumsuzluğu ve Dokunulmazlığı",
    "tarih": "Madde 80 ve 83",
    "metin": "Milletvekili, seçildiği bölgeyi değil bütün milleti temsil eder. Görseldeki vekil bu yüzden iki ayrı zırh taşır. Birinci zırh sorumsuzluktur ve kürsüdeki mikrofonu örter.\nVekil, Meclis çalışmalarındaki oyundan ve sözünden dolayı hiçbir zaman sorumlu tutulamaz. Bu zırhı kimse çıkaramaz. İkinci zırh dokunulmazlıktır ve vekilin omzundaki pelerindir. Suç işlediği ileri sürülen vekil, Meclis kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz.\nPelerini Meclis çıkarabilir, yani dokunulmazlık kaldırılabilir. Ağır cezayı gerektiren suçüstü hâli de bu korumanın dışındadır. Verilmiş ceza, üyelik bitince yerine getirilir ve bu sürede zamanaşımı işlemez. Siyasi parti grupları dokunulmazlık konusunda karar alamaz.",
    "civi": "Mikrofonu örten zırh çıkmaz, çünkü sözden sorumluluk doğmaz. Omuzdaki pelerini ise Meclis kaldırabilir.",
    "gorsel": null
   },
   {
    "no": 3,
    "baslik": "Milletvekilliğinin Düşmesi",
    "tarih": "Madde 84, 85 ve 106",
    "metin": "Görseldeki Meclis sırasından dört kişi ayrılıyor ve her biri ayrı bir sebebi anlatır. Birincisi istifa dilekçesi taşır. Başkanlık Divanı istifanın geçerli olduğunu tespit eder, kararı Genel Kurul verir.\nİkincisinin elinde mahkeme kararı vardır. Kesin hüküm veya kısıtlanma kararı Genel Kurula bildirilince üyelik düşer, ayrıca oylama yapılmaz. Üçüncüsü başka bir iş çantası taşır. Vekillikle bağdaşmayan işi sürdürmekte ısrar ederse Genel Kurul gizli oyla karar verir.\nDördüncüsünün sandalyesi boştur. Özürsüz olarak bir ay içinde toplam beş birleşim günü gelmeyen vekilin üyeliği, salt çoğunluğun oyuyla düşürülebilir. Bakan ya da Cumhurbaşkanı yardımcısı olan vekilin üyeliği de sona erer. Partisinden ayrılan vekilin üyeliği ise düşmez.",
    "civi": "İstifa, kesin hüküm, yasak iş ve devamsızlık vekilliği düşürür. Parti rozetini çıkaran vekil ise yerinde oturmaya devam eder.",
    "gorsel": null
   },
   {
    "no": 4,
    "baslik": "Meclisin Görev ve Yetkileri",
    "tarih": "Madde 87, 90 ve 92",
    "metin": "Görseldeki büyük masada Meclisin önüne gelen işler durur. Kalın defter kanunu simgeler. Meclis kanun koyar, değiştirir ve kaldırır.\nPara kalıbı, para basılmasına Meclisin karar verdiğini gösterir. Terazinin yanındaki kese bütçedir ve bütçeyi kabul eden de Meclistir. Kılıç, savaş ilanı kararını anlatır.\nYabancı ülkelere asker gönderilmesine izin vermek de Meclisin işidir. Açık kapı affı simgeler. Genel ve özel af için üye tamsayısının beşte üçü, yani üç yüz altmış oy gerekir.\nMasadaki antlaşmaya ise dikkat edin. Meclis, milletlerarası antlaşmanın onaylanmasını uygun bulur. Antlaşmayı onaylayan ve yayımlayan ise Cumhurbaşkanıdır. Meclis tatildeyken ülke ani saldırıya uğrarsa, silahlı kuvvet kullanılmasına Cumhurbaşkanı da karar verebilir.",
    "civi": "Antlaşmayı Meclis uygun bulur, Cumhurbaşkanı onaylar. Af için ise masada üç yüz altmış oy aranır.",
    "gorsel": null
   },
   {
    "no": 5,
    "baslik": "Kanunun Yolculuğu",
    "tarih": "Madde 88 ve 89",
    "metin": "Görseldeki tren, tekliften yayıma kadar giden kanunu simgeler. Trenin kalktığı istasyonda yalnız milletvekilleri vardır, çünkü kanun teklif etmeye onlar yetkilidir. Bakanlar ya da Cumhurbaşkanı kanun teklif edemez. İkinci istasyon Meclistir.\nKanun burada görüşülür ve kabul edilir. Üçüncü istasyon Cumhurbaşkanlığıdır ve duvarında on beş gün yazar. Cumhurbaşkanı kanunu bu süre içinde yayımlar ya da gerekçesiyle geri gönderir. Geri dönen treni Meclis, üye tamsayısının salt çoğunluğuyla yani üç yüz bir oyla aynen kabul edebilir.\nO zaman Cumhurbaşkanı kanunu yayımlar. Kırmızı vagon bütçe kanunudur ve geri gönderilemez. Son istasyon Resmî Gazetedir. Meclis geri gelen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı onu yeniden geri gönderebilir.",
    "civi": "Kanun treni yalnız vekillerin istasyonundan kalkar. Cumhurbaşkanlığında en çok on beş gün bekler ve bütçe vagonu geri dönmez.",
    "gorsel": null
   },
   {
    "no": 6,
    "baslik": "Toplantı ve Karar Yeter Sayısı",
    "tarih": "Madde 94, 95 ve 96",
    "metin": "Görseldeki Meclisin iki kapısı vardır. Birinci kapı toplantı kapısıdır ve üzerinde iki yüz yazar. Meclis, altı yüz üyenin en az üçte biriyle toplanır.\nİkinci kapı karar kapısıdır ve üzerinde yüz elli bir yazar. Meclis, kural olarak toplantıya katılanların salt çoğunluğuyla karar verir. Ancak bu sayı, üye tamsayısının dörtte birinin bir fazlasından az olamaz. Altı yüzün dörtte biri yüz ellidir, bir fazlası yüz elli birdir.\nKürsüdeki Meclis Başkanı elini kaldırmaz, çünkü Başkan oy kullanamaz. Siyasi parti grupları Başkanlık için aday da gösteremez. Duvardaki yirmi sandalye ise grup kurma şartını anlatır. Bir partinin Mecliste grup kurabilmesi için en az yirmi üyesi olmalıdır.",
    "civi": "Toplantı kapısında iki yüz, karar kapısında yüz elli bir yazar. Grup kurmak için de yirmi sandalye gerekir.",
    "gorsel": null
   },
   {
    "no": 7,
    "baslik": "Bilgi Edinme ve Denetim Yolları",
    "tarih": "Madde 98",
    "metin": "Meclis yürütmeyi dört yolla denetler. Görseldeki çalışma odasında bu dört yolun araçları durur. Büyüteç Meclis araştırmasını simgeler.\nBu yol, belli bir konuda bilgi edinmek için yapılan incelemedir. Yuvarlak masa genel görüşmedir. Toplumu ilgilendiren bir konu burada Genel Kurulca konuşulur.\nMühürlü dosya Meclis soruşturmasıdır. Bu yol yalnız Cumhurbaşkanı yardımcıları ve bakanlar hakkında işletilir. Zarf ise yazılı sorudur.\nYazılı soru da yardımcılara ve bakanlara sorulur, en geç on beş gün içinde cevaplanır. Cumhurbaşkanına yazılı soru sorulamaz. Çöp kutusundaki kâğıtta gensoru yazar. Gensoru ve sözlü soru 2017 değişikliğiyle Anayasadan çıkarıldı.",
    "civi": "Büyüteç, masa, dosya ve zarf Meclisin dört denetim yoludur. Gensoru ise artık çöp kutusundadır.",
    "gorsel": null
   },
   {
    "no": 8,
    "baslik": "Anayasanın Değiştirilmesi",
    "tarih": "Madde 175",
    "metin": "Görseldeki dağa üç kampla çıkılır ve her kampta bir sayı yazar. İlk kampta iki yüz yazar. Değişikliği, Meclis üye tamsayısının en az üçte biri yazıyla teklif eder.\nİkinci kampta üç yüz altmış yazar. Teklifin kabulü için en az beşte üç çoğunluk gerekir. Oylama gizlidir ve teklif Genel Kurulda iki defa görüşülür. Üç yüz altmış ile dört yüz arasında oy alan değişiklik, Meclise geri gönderilmezse halkoyuna sunulur.\nÜçüncü kampta dört yüz yazar. Üçte iki çoğunlukla kabul edilen değişiklikte halkoyu zorunlu değildir, Cumhurbaşkanı dilerse sunar. Dağın tepesindeki sandık halkoylamasını simgeler. Değişikliğin yürürlüğe girmesi için geçerli oyların yarısından çoğunun kabul olması gerekir.",
    "civi": "Anayasa dağına iki yüz, üç yüz altmış ve dört yüz kamplarından çıkılır. Dört yüze ulaşamayan değişiklik halkın önüne gider.",
    "gorsel": null
   }
  ],
  "karisan": [
   [
    "Meclisin toplantı yeter sayısı",
    "Üye tamsayısının üçte biri",
    "Üye tamsayısının salt çoğunluğu"
   ],
   [
    "Karar yeter sayısının alt sınırı",
    "151",
    "150"
   ],
   [
    "Anayasa değişikliği teklifi",
    "Üçte bir, yani 200 üye",
    "Beşte üç, yani 360 üye"
   ],
   [
    "Genel ve özel af kararı",
    "Beşte üç, yani 360 oy",
    "Üçte iki, yani 400 oy"
   ],
   [
    "Milletlerarası antlaşmayı onaylayan",
    "Cumhurbaşkanı",
    "Türkiye Büyük Millet Meclisi"
   ],
   [
    "Kanun teklif etmeye yetkili olan",
    "Milletvekilleri",
    "Bakanlar"
   ],
   [
    "Vekilliği düşüren",
    "Bir ayda beş birleşim günü özürsüz gelmemek",
    "Partiden ayrılmak"
   ],
   [
    "Meclisin denetim yolu",
    "Yazılı soru",
    "Gensoru"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ANY3-001",
    "kart": 1,
    "soru": "1982 Anayasası'na göre Türkiye Büyük Millet Meclisi kaç milletvekilinden oluşur ve seçimler kaç yılda bir yapılır?",
    "siklar": [
     "450 milletvekili, 5 yıl",
     "550 milletvekili, 4 yıl",
     "550 milletvekili, 5 yıl",
     "600 milletvekili, 5 yıl",
     "600 milletvekili, 4 yıl"
    ],
    "dogru": 3,
    "aciklama": "Milletvekili sayısı 2017 değişikliğiyle altı yüze çıkarıldı. Meclis ve Cumhurbaşkanlığı seçimleri beş yılda bir aynı günde yapılır.",
    "kaynak": "Anayasa madde 75 ve 77",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-002",
    "kart": 7,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Türkiye Büyük Millet Meclisinin bilgi edinme ve denetim yollarından biri değildir?",
    "siklar": [
     "Yazılı soru",
     "Gensoru",
     "Genel görüşme",
     "Meclis araştırması",
     "Meclis soruşturması"
    ],
    "dogru": 1,
    "aciklama": "Gensoru 2017 değişikliğiyle kaldırıldı. Bugün geçerli dört yol araştırma, genel görüşme, soruşturma ve yazılı sorudur.",
    "kaynak": "Anayasa madde 98",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-003",
    "kart": 8,
    "soru": "Anayasa değişikliği tekliflerinin Türkiye Büyük Millet Meclisinde kabul edilebilmesi için en az kaç oy gerekir?",
    "siklar": [
     "360",
     "200",
     "301",
     "400",
     "450"
    ],
    "dogru": 0,
    "aciklama": "Kabul için üye tamsayısının beşte üçü gerekir. Altı yüzün beşte üçü 360'tır.",
    "kaynak": "Anayasa madde 175",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-004",
    "kart": 3,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi milletvekilliğinin düşme veya sona erme sebeplerinden biri değildir?",
    "siklar": [
     "Bakan olarak atanmak",
     "Kesin hüküm giymek",
     "Vekillikle bağdaşmayan işi sürdürmekte ısrar etmek",
     "Bir ay içinde toplam beş birleşim günü özürsüz gelmemek",
     "Üyesi olduğu siyasi partiden ayrılmak"
    ],
    "dogru": 4,
    "aciklama": "Partisinden ayrılan vekil bağımsız olarak görevine devam eder. Öbür dört durum 84. ve 106. maddelerde sayılır.",
    "kaynak": "Anayasa madde 84 ve 106",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-005",
    "kart": 6,
    "soru": "1982 Anayasası'na göre Türkiye Büyük Millet Meclisinin karar yeter sayısı hiçbir şekilde aşağıdakilerden hangisinden az olamaz?",
    "siklar": [
     "Üye tamsayısının üçte biri",
     "Üye tamsayısının salt çoğunluğu",
     "Üye tamsayısının dörtte birinin bir fazlası",
     "Üye tamsayısının beşte biri",
     "Üye tamsayısının dörtte biri"
    ],
    "dogru": 2,
    "aciklama": "Altı yüzün dörtte biri 150'dir. Bir fazlası olan 151, alınacak her kararın alt sınırıdır.",
    "kaynak": "Anayasa madde 96",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-006",
    "kart": 4,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Türkiye Büyük Millet Meclisinin görev ve yetkilerinden biri değildir?",
    "siklar": [
     "Milletlerarası antlaşmaları onaylamak",
     "Para basılmasına karar vermek",
     "Savaş ilanına karar vermek",
     "Bütçe kanun teklifini kabul etmek",
     "Genel af ilanına karar vermek"
    ],
    "dogru": 0,
    "aciklama": "Meclis yalnız antlaşmanın onaylanmasını uygun bulur. Antlaşmayı onaylayan ve yayımlayan Cumhurbaşkanıdır.",
    "kaynak": "Anayasa madde 87 ve 104",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-007",
    "kart": 5,
    "soru": "1982 Anayasası'na göre kanun teklif etmeye aşağıdakilerden hangisi yetkilidir?",
    "siklar": [
     "Cumhurbaşkanı",
     "Bakanlar",
     "Cumhurbaşkanı yardımcıları",
     "Milletvekilleri",
     "Yüksek mahkemeler"
    ],
    "dogru": 3,
    "aciklama": "Seksen sekizinci maddeye göre kanun teklif etme yetkisi milletvekillerinindir.",
    "kaynak": "Anayasa madde 88",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-008",
    "kart": 2,
    "soru": "Milletvekilinin Meclis çalışmalarındaki oy ve sözlerinden dolayı sorumlu tutulamaması aşağıdakilerden hangisiyle ifade edilir?",
    "siklar": [
     "Yasama dokunulmazlığı",
     "Yasama sorumsuzluğu",
     "Kanuni hâkim güvencesi",
     "Suçsuzluk karinesi",
     "İdari vesayet"
    ],
    "dogru": 1,
    "aciklama": "Sorumsuzluk oy ve sözü korur ve kaldırılamaz. Dokunulmazlık ise suç isnadına karşı korur ve Meclis kararıyla kaldırılabilir.",
    "kaynak": "Anayasa madde 83",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-009",
    "kart": 5,
    "soru": "Cumhurbaşkanı, Türkiye Büyük Millet Meclisince kabul edilen kanunları kaç gün içinde yayımlar veya geri gönderir?",
    "siklar": [
     "7",
     "10",
     "30",
     "45",
     "15"
    ],
    "dogru": 4,
    "aciklama": "Seksen dokuzuncu madde yayımlama ve geri gönderme için aynı süreyi verir, bu süre on beş gündür.",
    "kaynak": "Anayasa madde 89",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-010",
    "kart": 6,
    "soru": "1982 Anayasası'na göre Türkiye Büyük Millet Meclisi, üye tamsayısının en az ne kadarıyla toplanır?",
    "siklar": [
     "Dörtte biri",
     "Beşte biri",
     "Üçte biri",
     "Yarısı",
     "Beşte üçü"
    ],
    "dogru": 2,
    "aciklama": "Toplantı yeter sayısı üçte birdir, yani altı yüz üyeden en az iki yüzüdür.",
    "kaynak": "Anayasa madde 96",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-011",
    "kart": 2,
    "soru": "Yasama dokunulmazlığı ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Siyasi parti grupları bu konuda görüşme yapıp karar alabilir.",
     "Ağır cezayı gerektiren suçüstü hâli kapsam dışındadır.",
     "Üyelik süresince zamanaşımı işlemez.",
     "Ceza hükmünün yerine getirilmesi üyeliğin sona ermesine bırakılır.",
     "Yeniden seçilen vekil hakkında soruşturma, dokunulmazlığın yeniden kaldırılmasına bağlıdır."
    ],
    "dogru": 0,
    "aciklama": "Seksen üçüncü madde, Meclisteki siyasi parti gruplarının dokunulmazlık konusunda görüşme yapmasını ve karar almasını yasaklar.",
    "kaynak": "Anayasa madde 83",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-012",
    "kart": 4,
    "soru": "1982 Anayasası'na göre genel ve özel af ilanına aşağıdaki çoğunluklardan hangisiyle karar verilir?",
    "siklar": [
     "Toplantıya katılanların salt çoğunluğu",
     "Üye tamsayısının salt çoğunluğu",
     "Üye tamsayısının üçte ikisi",
     "Üye tamsayısının beşte üçü",
     "Üye tamsayısının dörtte üçü"
    ],
    "dogru": 3,
    "aciklama": "Af kararı için 360 oy gerekir. Cumhurbaşkanı ise yalnız sürekli hastalık, sakatlık ve kocama sebebiyle cezayı hafifletir veya kaldırır.",
    "kaynak": "Anayasa madde 87",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-013",
    "kart": 3,
    "soru": "İstifa eden milletvekilinin milletvekilliğinin düşmesine aşağıdakilerden hangisi karar verir?",
    "siklar": [
     "Cumhurbaşkanı",
     "Türkiye Büyük Millet Meclisi Genel Kurulu",
     "Meclis Başkanı",
     "Yüksek Seçim Kurulu",
     "Anayasa Mahkemesi"
    ],
    "dogru": 1,
    "aciklama": "İstifanın geçerli olduğunu Başkanlık Divanı tespit eder. Üyeliğin düşmesine ise Genel Kurul karar verir.",
    "kaynak": "Anayasa madde 84",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-014",
    "kart": 7,
    "soru": "Belli bir konuda bilgi edinmek için yapılan inceleme, aşağıdaki denetim yollarından hangisidir?",
    "siklar": [
     "Meclis soruşturması",
     "Genel görüşme",
     "Yazılı soru",
     "Gensoru",
     "Meclis araştırması"
    ],
    "dogru": 4,
    "aciklama": "Araştırma bilgi edinmek için yapılır. Soruşturma ise Cumhurbaşkanı yardımcıları ve bakanların sorumluluğuyla ilgilidir.",
    "kaynak": "Anayasa madde 98",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-015",
    "kart": 8,
    "soru": "1982 Anayasası'nın değiştirilmesi, Türkiye Büyük Millet Meclisi üye tamsayısının en az ne kadarı tarafından teklif edilebilir?",
    "siklar": [
     "Beşte biri",
     "Dörtte biri",
     "Üçte biri",
     "Yarısı",
     "Beşte üçü"
    ],
    "dogru": 2,
    "aciklama": "Teklif için en az iki yüz üyenin imzası gerekir. Kabul için ise beşte üç çoğunluk aranır.",
    "kaynak": "Anayasa madde 175",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-016",
    "kart": 1,
    "soru": "Savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmezse Türkiye Büyük Millet Meclisi seçimleri ne kadar süreyle geriye bırakabilir?",
    "siklar": [
     "1 yıl",
     "3 ay",
     "6 ay",
     "18 ay",
     "2 yıl"
    ],
    "dogru": 0,
    "aciklama": "Erteleme kararını Meclis verir. Sebep ortadan kalkmazsa aynı usulle işlem tekrarlanabilir.",
    "kaynak": "Anayasa madde 78",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-017",
    "kart": 5,
    "soru": "Cumhurbaşkanının geri gönderme yetkisi aşağıdaki kanunlardan hangisini kapsamaz?",
    "siklar": [
     "Af kanununu",
     "Seçim kanununu",
     "Vergi kanununu",
     "Bütçe kanununu",
     "Anayasa değişikliğine ilişkin kanunu"
    ],
    "dogru": 3,
    "aciklama": "Seksen dokuzuncu maddeye göre bütçe kanunları geri gönderilemez. Anayasa değişikliğine ilişkin kanun ise 175. maddeye göre geri gönderilebilir.",
    "kaynak": "Anayasa madde 89",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-018",
    "kart": 6,
    "soru": "1982 Anayasası'na göre Türkiye Büyük Millet Meclisinde siyasi parti grubu kurabilmek için en az kaç üye gerekir?",
    "siklar": [
     "10",
     "20",
     "15",
     "25",
     "30"
    ],
    "dogru": 1,
    "aciklama": "Doksan beşinci madde grubun en az yirmi üyeden meydana geleceğini söyler.",
    "kaynak": "Anayasa madde 95",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-019",
    "kart": 8,
    "soru": "Anayasa değişikliğine ilişkin kanun 380 oyla kabul edilmiş ve Cumhurbaşkanı kanunu Meclise iade etmemiştir. 1982 Anayasası'na göre bundan sonra aşağıdakilerden hangisi yapılır?",
    "siklar": [
     "Kanun doğrudan yürürlüğe girer.",
     "Teklif reddedilmiş sayılır.",
     "Kanun Anayasa Mahkemesinin onayına gönderilir.",
     "Teklif üçüncü kez görüşülür.",
     "Kanun halkoyuna sunulmak üzere yayımlanır."
    ],
    "dogru": 4,
    "aciklama": "380 oy beşte üçten fazla, üçte ikiden azdır. Bu aralıkta kalan değişiklik halkoyuna sunulur.",
    "kaynak": "Anayasa madde 175",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-020",
    "kart": 7,
    "soru": "Yazılı soru ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Cumhurbaşkanına sorulur, en geç otuz günde cevaplanır.",
     "Yalnız siyasi parti grupları sorabilir, sözlü cevaplanır.",
     "Cumhurbaşkanı yardımcıları ve bakanlara sorulur, en geç on beş günde cevaplanır.",
     "Valilere sorulur, en geç yedi günde cevaplanır.",
     "Yüksek mahkeme başkanlarına sorulur, en geç bir ayda cevaplanır."
    ],
    "dogru": 2,
    "aciklama": "Doksan sekizinci maddeye göre soruyu milletvekilleri yazılı olarak sorar. Muhatabı Cumhurbaşkanı yardımcıları ve bakanlardır.",
    "kaynak": "Anayasa madde 98",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-021",
    "kart": 1,
    "soru": "1982 Anayasası'na göre milletvekili seçilebilmek için doldurulması gereken yaş aşağıdakilerden hangisidir?",
    "siklar": [
     "18",
     "21",
     "25",
     "30",
     "40"
    ],
    "dogru": 0,
    "aciklama": "Milletvekili seçilme yaşı on sekizdir. Kırk yaş şartı Cumhurbaşkanı adayları içindir.",
    "kaynak": "Anayasa madde 76",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-022",
    "kart": 2,
    "soru": "\"Türkiye Büyük Millet Meclisi üyeleri … temsil ederler.\" 1982 Anayasası'nın 80. maddesinde boş bırakılan yere aşağıdakilerden hangisi gelir?",
    "siklar": [
     "seçildikleri bölgeyi",
     "üyesi oldukları partiyi",
     "kendilerini seçenleri",
     "bütün milleti",
     "seçildikleri ili ve milleti"
    ],
    "dogru": 3,
    "aciklama": "Vekil, seçildiği bölgeyi ya da kendisini seçenleri değil bütün milleti temsil eder.",
    "kaynak": "Anayasa madde 80",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-023",
    "kart": 4,
    "soru": "Türk Silahlı Kuvvetlerinin yabancı ülkelere gönderilmesine izin verme yetkisi 1982 Anayasası'na göre kural olarak aşağıdakilerden hangisine aittir?",
    "siklar": [
     "Millî Savunma Bakanlığına",
     "Türkiye Büyük Millet Meclisine",
     "Millî Güvenlik Kuruluna",
     "Genelkurmay Başkanlığına",
     "Dışişleri Bakanlığına"
    ],
    "dogru": 1,
    "aciklama": "Doksan ikinci madde bu yetkiyi Meclise verir. Meclis tatildeyken ani saldırı olursa kuvvet kullanılmasına Cumhurbaşkanı da karar verebilir.",
    "kaynak": "Anayasa madde 92",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-024",
    "kart": 3,
    "soru": "Milletvekilinin devamsızlık sebebiyle üyeliğinin düşürülebilmesi için, bir ay içinde toplam kaç birleşim günü özürsüz veya izinsiz katılmaması gerekir?",
    "siklar": [
     "3",
     "7",
     "10",
     "15",
     "5"
    ],
    "dogru": 4,
    "aciklama": "Durumu Başkanlık Divanı tespit eder. Genel Kurul, üye tamsayısının salt çoğunluğuyla karar verebilir.",
    "kaynak": "Anayasa madde 84",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY3-025",
    "kart": 6,
    "soru": "Türkiye Büyük Millet Meclisi Başkanı ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na uygundur?",
    "siklar": [
     "Siyasi parti grupları tarafından aday gösterilir.",
     "Cumhurbaşkanı tarafından atanır.",
     "Oylamalarda oy kullanamaz.",
     "Açık oyla seçilir.",
     "Yalnız en çok üyesi olan partiden seçilir."
    ],
    "dogru": 2,
    "aciklama": "Başkan gizli oyla seçilir ve oy kullanamaz. Siyasi parti grupları Başkanlık için aday gösteremez.",
    "kaynak": "Anayasa madde 94",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "any4",
  "ad": "Yürütme",
  "grup": "Türkiye Cumhuriyeti Anayasası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Cumhurbaşkanının Seçimi",
    "tarih": "Madde 101, 103 ve 116",
    "metin": "Cumhurbaşkanını doğrudan halk seçer. Görseldeki merdivenin ilk basamakları adaylık şartlarını gösterir. Aday Türk vatandaşı olmalı, kırk yaşını doldurmalı ve yükseköğrenim yapmış olmalıdır. Milletvekili seçilme yeterliliği de aranır.\nBir partiye üye olmak ise şart değildir. Adayı siyasi parti grupları ya da en az yüz bin seçmen gösterebilir. Son genel seçimde toplam oyların en az yüzde beşini alan partiler de aday çıkarabilir. Merdivenin iki katlı olması, seçimin iki tur olabileceğini anlatır.\nİlk oylamada geçerli oyların salt çoğunluğu aranır. Kimse bu çoğunluğu alamazsa, izleyen ikinci pazar günü en çok oy alan iki aday yarışır. Görev süresi beş yıldır ve bir kişi en fazla iki defa seçilebilir. Cumhurbaşkanı Meclis önünde andiçerek göreve başlar.",
    "civi": "Kırk yaş, yükseköğrenim ve yüz bin imza merdivenin basamaklarıdır. Tepeye beş yıllığına ve en fazla iki defa çıkılır.",
    "gorsel": null
   },
   {
    "no": 2,
    "baslik": "Cumhurbaşkanının Görev ve Yetkileri",
    "tarih": "Madde 104",
    "metin": "Cumhurbaşkanı devletin başıdır ve yürütme yetkisi ona aittir. Görseldeki makam masasının üç çekmecesi bu yetkileri ayırır. Birinci çekmece yasamayla ilgilidir. Cumhurbaşkanı kanunları yayımlar, geri gönderir ve Anayasa Mahkemesinde iptal davası açar.\nİkinci çekmece yürütmeyle ilgilidir. Yardımcılarını, bakanları ve üst kademe yöneticileri atar. Milletlerarası antlaşmaları onaylar ve millî güvenlik politikalarını belirler. Üçüncü çekmece yargıyla ilgilidir.\nAnayasa Mahkemesine, Danıştaya ve Hâkimler ve Savcılar Kuruluna üye seçer. Sürekli hastalık, sakatlık ve kocama sebebiyle cezayı hafifletir veya kaldırır. Genel ve özel af ise bu masada yoktur, çünkü o yetki Meclisindir. Yargıtay ve Sayıştay üyelerini de Cumhurbaşkanı seçmez.",
    "civi": "Üç çekmecede yayımlama, atama ve üye seçme vardır. Genel af bu masada bulunmaz, onu Meclisin masasında arayın.",
    "gorsel": null
   },
   {
    "no": 3,
    "baslik": "Cumhurbaşkanlığı Kararnamesi",
    "tarih": "Madde 104",
    "metin": "Cumhurbaşkanı, yürütme yetkisine ilişkin konularda kararname çıkarabilir. Görseldeki geminin rotası bu kararnameyi simgeler ve denizde gidemeyeceği üç yer vardır. Birinci yasak bölge haklardır.\nTemel haklar, kişi hakları ve siyasi haklar kararnameyle düzenlenemez. Sosyal ve ekonomik haklar ise bu yasağın dışındadır. İkinci yasak bölge, Anayasanın yalnız kanunla düzenlenmesini istediği konulardır.\nÜçüncü yasak bölge, kanunda açıkça düzenlenmiş konulardır. Limandaki büyük fener kanunu simgeler. Kararname ile kanun çelişirse kanun uygulanır.\nMeclis aynı konuda kanun çıkarırsa kararname hükümsüz hâle gelir. Bakanlıklar kararnameyle kurulur ve kaldırılır. Kararnameler Resmî Gazetede yayımlanır. Bunların denetimini Anayasa Mahkemesi yapar.",
    "civi": "Kararname gemisi, kanun fenerine göre yol alır. Fenerle rota çelişirse her zaman fener, yani kanun geçerlidir.",
    "gorsel": null
   },
   {
    "no": 4,
    "baslik": "Yardımcılar, Bakanlar ve Vekâlet",
    "tarih": "Madde 106",
    "metin": "Cumhurbaşkanı bir veya daha fazla yardımcı atayabilir. Yardımcıları ve bakanları, milletvekili seçilme yeterliliği olanlar arasından atar ve görevden alır. Bu kişiler Cumhurbaşkanına karşı sorumludur. Görseldeki iki anahtar vekâleti simgeler.\nKüçük anahtar geçici ayrılma içindir. Cumhurbaşkanı hastalanırsa ya da yurt dışına çıkarsa yardımcısı vekâlet eder. Büyük anahtar makamın boşalması içindir. Bu durumda da yardımcı vekâlet eder ve kırk beş gün içinde seçim yapılır.\nMeclis Başkanı ise vekâlet etmez, çünkü bu kural 2017 değişikliğiyle kalktı. Meclis kapısında bırakılan rozet, bakan olan vekili anlatır. Milletvekili, bakan ya da yardımcı olarak atanırsa vekilliği sona erer. Yardımcılar ve bakanlar Meclis önünde andiçer.",
    "civi": "Anahtar her zaman Cumhurbaşkanı yardımcısındadır. Makam boşalırsa kapı kırk beş gün içinde sandıkla yeniden açılır.",
    "gorsel": null
   },
   {
    "no": 5,
    "baslik": "Cumhurbaşkanının Cezai Sorumluluğu",
    "tarih": "Madde 105",
    "metin": "Cumhurbaşkanı hakkında bir suç iddiası varsa soruşturmayı Meclis başlatır. Görseldeki üç demir kapı bu yolu anlatır ve her kapıda bir sayı yazar. Birinci kapı önergedir ve üç yüz bir imza ister. Bu sayı üye tamsayısının salt çoğunluğudur.\nİkinci kapı soruşturma açılmasıdır ve üç yüz altmış gizli oy ister. Bu sayı beşte üçtür. Soruşturmayı on beş kişilik bir komisyon yapar. Üçüncü kapı Yüce Divana sevktir ve dört yüz gizli oy ister.\nBu sayı üçte ikidir. Koridorun sonundaki salon Yüce Divandır ve burada Anayasa Mahkemesi yargılama yapar. Yargılama üç ay içinde tamamlanır, bir defalık üç ay ek süre verilebilir. Yardımcılar ve bakanlar için de görevleriyle ilgili suçlarda aynı sayılar geçerlidir.",
    "civi": "Önerge üç yüz bir, soruşturma üç yüz altmış, sevk dört yüz oy ister. Kapılar ilerledikçe kilit ağırlaşır.",
    "gorsel": null
   },
   {
    "no": 6,
    "baslik": "Başkomutanlık ve Millî Güvenlik Kurulu",
    "tarih": "Madde 117 ve 118",
    "metin": "Başkomutanlık, Meclisin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil edilir. Savaşta bu görevleri Cumhurbaşkanı adına Genelkurmay Başkanı yerine getirir. Görseldeki uzun masa Millî Güvenlik Kuruludur. Masanın başında Cumhurbaşkanı oturur.\nYanında Cumhurbaşkanı yardımcıları vardır. Masada dört bakan bulunur. Bunlar Adalet, Millî Savunma, İçişleri ve Dışişleri bakanlarıdır. Karşı tarafta Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri komutanları oturur.\nKapıda kalanlar Kurul üyesi değildir. Meclis Başkanı, Ulaştırma Bakanı ve Jandarma Genel Komutanı üyeler arasında yoktur. Kurul tavsiye kararı alır ve bunu Cumhurbaşkanına bildirir. Cumhurbaşkanı katılamazsa toplantıya yardımcısı başkanlık eder.",
    "civi": "Masada dört bakan ve dört komutan vardır. Meclis Başkanı ile Jandarma Genel Komutanı bu masada oturmaz.",
    "gorsel": null
   },
   {
    "no": 7,
    "baslik": "Olağanüstü Hâl",
    "tarih": "Madde 119",
    "metin": "Olağanüstü hâli Cumhurbaşkanı ilan eder. Savaş, seferberlik, ayaklanma, yaygın şiddet, tabii afet, tehlikeli salgın ve ağır ekonomik bunalım bu sebepler arasındadır. Görseldeki kum saati süreyi simgeler ve üzerinde altı ay yazar.\nCumhurbaşkanı, yurdun tamamında ya da bir bölgesinde en çok altı ay için ilan edebilir. Karar aynı gün Resmî Gazetede yayımlanır ve aynı gün Meclisin onayına sunulur. Meclis süreyi kısaltabilir, uzatabilir ya da olağanüstü hâli kaldırabilir.\nKüçük kum saati uzatmadır ve üzerinde dört ay yazar. Uzatma, Cumhurbaşkanının talebiyle her defasında en çok dört aydır. Savaşta bu sınır aranmaz. Bu dönemde çıkan kararnameler üç ay içinde Mecliste karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
    "civi": "İlan altı ay, uzatma dört ay, kararnamenin Meclisteki süresi üç aydır. Altı, dört ve üçü küçülen kum saatleri gibi sıralayın.",
    "gorsel": null
   },
   {
    "no": 8,
    "baslik": "İdarenin Kuruluşu",
    "tarih": "Madde 123, 125, 126, 127 ve 129",
    "metin": "İdare, kuruluş ve görevleriyle bir bütündür. Merkezden yönetim ve yerinden yönetim esaslarına dayanır. Görseldeki iki kol bu iki esası anlatır.\nBirinci kol merkezi idaredir. Türkiye illere, iller de diğer kademeli bölümlere ayrılır. Bu ayrımda coğrafya durumu, ekonomik şartlar ve kamu hizmetinin gerekleri dikkate alınır. Nüfus ise sayılmaz.\nİllerin idaresi yetki genişliğine dayanır. İkinci kol mahallî idarelerdir. İl, belediye ve köy halkının ortak ihtiyaçlarını karşılarlar ve seçimleri beş yılda bir yapılır.\nİki kolu bağlayan ip idari vesayettir. Merkez, mahallî idareleri bu yetkiyle denetler. İdarenin her türlü eylem ve işlemine karşı yargı yolu açıktır. Savunması alınmadan memura disiplin cezası verilemez.",
    "civi": "İllerde yetki genişliği, belediyede idari vesayet vardır. Vali merkezin uzanan elidir, belediye ise ipin öbür ucudur.",
    "gorsel": null
   }
  ],
  "karisan": [
   [
    "Cumhurbaşkanına vekâlet eden",
    "Cumhurbaşkanı yardımcısı",
    "Meclis Başkanı"
   ],
   [
    "Olağanüstü hâl ilanının süresi",
    "En çok 6 ay",
    "En çok 4 ay"
   ],
   [
    "Olağanüstü hâlin her uzatılması",
    "En çok 4 ay",
    "En çok 6 ay"
   ],
   [
    "Yüce Divana sevk çoğunluğu",
    "Üçte iki, yani 400 oy",
    "Beşte üç, yani 360 oy"
   ],
   [
    "Kararname ile kanun çelişirse uygulanan",
    "Kanun",
    "Cumhurbaşkanlığı kararnamesi"
   ],
   [
    "Millî Güvenlik Kurulu üyesi",
    "Adalet Bakanı",
    "Meclis Başkanı"
   ],
   [
    "İllerin idaresinin dayandığı esas",
    "Yetki genişliği",
    "İdari vesayet"
   ],
   [
    "Cumhurbaşkanının üye seçtiği yer",
    "Danıştay",
    "Sayıştay"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ANY4-001",
    "kart": 1,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Cumhurbaşkanı seçilebilmek için aranan şartlardan biri değildir?",
    "siklar": [
     "Kırk yaşını doldurmuş olmak",
     "Yükseköğrenim yapmış olmak",
     "Bir siyasi partiye üye olmak",
     "Türk vatandaşı olmak",
     "Milletvekili seçilme yeterliliğine sahip olmak"
    ],
    "dogru": 2,
    "aciklama": "Yüz birinci madde parti üyeliği şartı koymaz. Partisiz bir kişi de yüz bin seçmenin teklifiyle aday olabilir.",
    "kaynak": "Anayasa madde 101",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-002",
    "kart": 7,
    "soru": "Olağanüstü hâl ilanı ile ilgili aşağıdakilerden hangisi 1982 Anayasası'na uygundur?",
    "siklar": [
     "Cumhurbaşkanı ilan eder, karar aynı gün Meclisin onayına sunulur.",
     "Meclis ilan eder, karar Cumhurbaşkanının onayına sunulur.",
     "İçişleri Bakanı ilan eder, karar valilere bildirilir.",
     "Millî Güvenlik Kurulu ilan eder, karar bir ay sonra yayımlanır.",
     "Genelkurmay Başkanı ilan eder, karar Anayasa Mahkemesine sunulur."
    ],
    "dogru": 0,
    "aciklama": "Yüz on dokuzuncu maddeye göre ilan yetkisi Cumhurbaşkanınındır. Karar verildiği gün yayımlanır ve aynı gün Meclise sunulur.",
    "kaynak": "Anayasa madde 119",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-003",
    "kart": 6,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Millî Güvenlik Kurulu üyelerinden biri değildir?",
    "siklar": [
     "Adalet Bakanı",
     "Dışişleri Bakanı",
     "Genelkurmay Başkanı",
     "Deniz Kuvvetleri Komutanı",
     "Türkiye Büyük Millet Meclisi Başkanı"
    ],
    "dogru": 4,
    "aciklama": "Kurulda Cumhurbaşkanı, yardımcıları, dört bakan, Genelkurmay Başkanı ve üç kuvvet komutanı bulunur. Meclis Başkanı üye değildir.",
    "kaynak": "Anayasa madde 118",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-004",
    "kart": 4,
    "soru": "1982 Anayasası'na göre Cumhurbaşkanı yurt dışına çıktığında kendisine aşağıdakilerden hangisi vekâlet eder?",
    "siklar": [
     "Meclis Başkanı",
     "Cumhurbaşkanı yardımcısı",
     "Dışişleri Bakanı",
     "İçişleri Bakanı",
     "Anayasa Mahkemesi Başkanı"
    ],
    "dogru": 1,
    "aciklama": "2017 değişikliğinden sonra vekâlet görevi Cumhurbaşkanı yardımcısına verildi.",
    "kaynak": "Anayasa madde 106",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-005",
    "kart": 3,
    "soru": "Cumhurbaşkanlığı kararnamesi ile kanunda farklı hükümler bulunursa 1982 Anayasası'na göre aşağıdakilerden hangisi uygulanır?",
    "siklar": [
     "Kararname hükümleri",
     "Sonra yayımlanan metnin hükümleri",
     "Anayasa Mahkemesinin seçeceği hükümler",
     "Kanun hükümleri",
     "İlgili bakanlığın belirleyeceği hükümler"
    ],
    "dogru": 3,
    "aciklama": "Kanun, kararnameden üstündür. Meclis aynı konuda kanun çıkarırsa kararname hükümsüz kalır.",
    "kaynak": "Anayasa madde 104",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-006",
    "kart": 5,
    "soru": "Cumhurbaşkanının Yüce Divana sevk edilmesine Türkiye Büyük Millet Meclisi aşağıdaki çoğunluklardan hangisiyle karar verebilir?",
    "siklar": [
     "Üye tamsayısının üçte ikisi",
     "Üye tamsayısının üçte biri",
     "Üye tamsayısının salt çoğunluğu",
     "Üye tamsayısının beşte üçü",
     "Toplantıya katılanların üçte ikisi"
    ],
    "dogru": 0,
    "aciklama": "Sevk kararı için dört yüz gizli oy gerekir. Soruşturma açılması için aranan beşte üç çoğunluk ise üç yüz altmış oydur.",
    "kaynak": "Anayasa madde 105",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-007",
    "kart": 7,
    "soru": "1982 Anayasası'na göre Cumhurbaşkanı olağanüstü hâli en çok ne kadar süre için ilan edebilir?",
    "siklar": [
     "1 ay",
     "3 ay",
     "4 ay",
     "6 ay",
     "1 yıl"
    ],
    "dogru": 3,
    "aciklama": "İlan süresi en çok altı aydır. Meclis süreyi her defasında en çok dört ay uzatabilir.",
    "kaynak": "Anayasa madde 119",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-008",
    "kart": 2,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Cumhurbaşkanının üye seçtiği kurumlardan biridir?",
    "siklar": [
     "Yargıtay",
     "Hâkimler ve Savcılar Kurulu",
     "Sayıştay",
     "Yüksek Seçim Kurulu",
     "Uyuşmazlık Mahkemesi"
    ],
    "dogru": 1,
    "aciklama": "Cumhurbaşkanı, Hâkimler ve Savcılar Kuruluna dört üye seçer. Anayasa Mahkemesine ve Danıştaya da üye seçer.",
    "kaynak": "Anayasa madde 159",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-009",
    "kart": 8,
    "soru": "1982 Anayasası'na göre illerin idaresi aşağıdaki esaslardan hangisine dayanır?",
    "siklar": [
     "İdari vesayet",
     "Yerinden yönetim",
     "Yetki genişliği",
     "Yetki devri",
     "Özerklik"
    ],
    "dogru": 2,
    "aciklama": "Yetki genişliği, merkeze ait bazı kararları valinin merkez adına alabilmesidir. İdari vesayet ise merkezin mahallî idareler üzerindeki denetim yetkisidir.",
    "kaynak": "Anayasa madde 126",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-010",
    "kart": 3,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi olağan dönemde Cumhurbaşkanlığı kararnamesiyle düzenlenebilir?",
    "siklar": [
     "Kişi hürriyeti ve güvenliği",
     "Seçme ve seçilme hakkı",
     "Suç ve cezalar",
     "Siyasi partilerin kapatılması",
     "Bakanlıkların kurulması ve kaldırılması"
    ],
    "dogru": 4,
    "aciklama": "Yüz altıncı maddeye göre bakanlıklar kararnameyle kurulur ve kaldırılır. Kişi hakları, siyasi haklar ve cezalar ise kararnameyle düzenlenemez.",
    "kaynak": "Anayasa madde 104 ve 106",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-011",
    "kart": 1,
    "soru": "1982 Anayasası'na göre Cumhurbaşkanlığına en az kaç seçmen aday gösterebilir?",
    "siklar": [
     "10.000",
     "100.000",
     "50.000",
     "200.000",
     "500.000"
    ],
    "dogru": 1,
    "aciklama": "Yüz bin seçmen dışında siyasi parti grupları da aday gösterebilir. Son genel seçimde oyların en az yüzde beşini alan partiler de bu hakka sahiptir.",
    "kaynak": "Anayasa madde 101",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-012",
    "kart": 4,
    "soru": "Cumhurbaşkanlığı makamının herhangi bir nedenle boşalması hâlinde kaç gün içinde Cumhurbaşkanı seçimi yapılır?",
    "siklar": [
     "15",
     "30",
     "60",
     "45",
     "90"
    ],
    "dogru": 3,
    "aciklama": "Yenisi seçilene kadar Cumhurbaşkanı yardımcısı vekâlet eder.",
    "kaynak": "Anayasa madde 106",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-013",
    "kart": 6,
    "soru": "1982 Anayasası'na göre savaşta Başkomutanlık görevlerini Cumhurbaşkanı adına aşağıdakilerden hangisi yerine getirir?",
    "siklar": [
     "Genelkurmay Başkanı",
     "Millî Savunma Bakanı",
     "Kara Kuvvetleri Komutanı",
     "Cumhurbaşkanı yardımcısı",
     "Meclis Başkanı"
    ],
    "dogru": 0,
    "aciklama": "Başkomutanlık Meclisin manevi varlığından ayrılamaz ve onu Cumhurbaşkanı temsil eder. Savaşta görevleri Genelkurmay Başkanı yerine getirir.",
    "kaynak": "Anayasa madde 117",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-014",
    "kart": 2,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Cumhurbaşkanının görev ve yetkilerinden biri değildir?",
    "siklar": [
     "Milletlerarası antlaşmaları onaylamak",
     "Kanunları yayımlamak",
     "Üst kademe kamu yöneticilerini atamak",
     "Millî güvenlik politikalarını belirlemek",
     "Genel af ilan etmek"
    ],
    "dogru": 4,
    "aciklama": "Genel ve özel af ilanına Meclis karar verir. Cumhurbaşkanı yalnız sürekli hastalık, sakatlık ve kocama sebebiyle kişilerin cezasını hafifletir veya kaldırır.",
    "kaynak": "Anayasa madde 87 ve 104",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-015",
    "kart": 8,
    "soru": "1982 Anayasası'na göre Türkiye'nin merkezi idare bakımından bölümlere ayrılmasında aşağıdakilerden hangisi dikkate alınacak ölçütler arasında sayılmamıştır?",
    "siklar": [
     "Coğrafya durumu",
     "Ekonomik şartlar",
     "Nüfus",
     "Kamu hizmetlerinin gerekleri",
     "Coğrafya durumu ile ekonomik şartlar birlikte"
    ],
    "dogru": 2,
    "aciklama": "Yüz yirmi altıncı madde üç ölçüt sayar. Bunlar coğrafya durumu, ekonomik şartlar ve kamu hizmetlerinin gerekleridir.",
    "kaynak": "Anayasa madde 126",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-016",
    "kart": 7,
    "soru": "Olağanüstü hâl sırasında çıkarılan Cumhurbaşkanlığı kararnameleri, kural olarak kaç ay içinde Türkiye Büyük Millet Meclisinde görüşülüp karara bağlanır?",
    "siklar": [
     "3",
     "1",
     "2",
     "4",
     "6"
    ],
    "dogru": 0,
    "aciklama": "Bu süre içinde karara bağlanmayan kararname kendiliğinden yürürlükten kalkar. Meclisin savaş veya mücbir sebeple toplanamaması bunun istisnasıdır.",
    "kaynak": "Anayasa madde 119",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-017",
    "kart": 5,
    "soru": "Cumhurbaşkanı hakkında bir suç işlediği iddiasıyla soruşturma açılması, Türkiye Büyük Millet Meclisinde en az kaç üyenin vereceği önergeyle istenebilir?",
    "siklar": [
     "120",
     "200",
     "301",
     "360",
     "400"
    ],
    "dogru": 2,
    "aciklama": "Önerge için üye tamsayısının salt çoğunluğu gerekir. Altı yüz üyeli Mecliste bu sayı 301'dir.",
    "kaynak": "Anayasa madde 105",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-018",
    "kart": 8,
    "soru": "Mahallî idarelerle ilgili aşağıdakilerden hangisi 1982 Anayasası'na aykırıdır?",
    "siklar": [
     "Karar organları seçmenler tarafından seçilir.",
     "Seçimleri dört yılda bir yapılır.",
     "Merkezi idare bunlar üzerinde idari vesayet yetkisine sahiptir.",
     "İl, belediye veya köy halkının ortak ihtiyaçlarını karşılarlar.",
     "Kamu tüzel kişiliğine sahiptirler."
    ],
    "dogru": 1,
    "aciklama": "Yüz yirmi yedinci maddeye göre mahallî idarelerin seçimleri beş yılda bir yapılır.",
    "kaynak": "Anayasa madde 127",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-019",
    "kart": 1,
    "soru": "1982 Anayasası'na göre Cumhurbaşkanının görev süresi ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Dört yıldır ve bir kişi en fazla iki defa seçilebilir.",
     "Beş yıldır ve bir kişi yalnız bir defa seçilebilir.",
     "Yedi yıldır ve bir kişi yalnız bir defa seçilebilir.",
     "Beş yıldır ve bir kişi en fazla iki defa seçilebilir.",
     "Beş yıldır ve seçilme sayısında sınır yoktur."
    ],
    "dogru": 3,
    "aciklama": "Kural 101. maddededir. İkinci dönemde seçimleri Meclis yenilerse Cumhurbaşkanı bir defa daha aday olabilir.",
    "kaynak": "Anayasa madde 101 ve 116",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY4-020",
    "kart": 4,
    "soru": "1982 Anayasası'na göre Cumhurbaşkanı yardımcıları ve bakanlarla ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Cumhurbaşkanı tarafından atanırlar.",
     "Cumhurbaşkanına karşı sorumludurlar.",
     "Meclis önünde andiçerler.",
     "Milletvekili seçilme yeterliliğine sahip olmalıdırlar.",
     "Milletvekili olanlar vekillik görevini de sürdürür."
    ],
    "dogru": 4,
    "aciklama": "Milletvekili, bakan ya da Cumhurbaşkanı yardımcısı olarak atanırsa üyeliği sona erer. İki görev birlikte yürütülemez.",
    "kaynak": "Anayasa madde 106",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "any5",
  "ad": "Yargı",
  "grup": "Türkiye Cumhuriyeti Anayasası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Mahkemelerin Bağımsızlığı",
    "tarih": "Madde 138 ve 141",
    "metin": "Kalın cam duvarın içindeki hâkim, dışarıdan etkilenmeden çalışmayı simgeler. Hâkim yalnız Anayasaya, kanuna ve hukuka bakar, sonra vicdani kanaatine göre hüküm verir. Duvarın dışındaki telefon, zarf ve megafon ona ulaşamaz.\nÇünkü hiçbir makam veya kişi hâkime emir ve talimat veremez, genelge gönderemez, tavsiyede bile bulunamaz. Görülmekte olan bir dava hakkında Mecliste soru sorulamaz ve görüşme yapılamaz. Karar çıktıktan sonra ise herkes ona uyar.\nYasama, yürütme ve idare, mahkeme kararını değiştiremez ve yerine getirilmesini geciktiremez. Duvarın cam olmasının da bir anlamı vardır. Duruşmalar kural olarak herkese açıktır, böylece adaletin nasıl dağıtıldığı görülür. Yalnız genel ahlak veya kamu güvenliği kesin olarak gerektirirse kapalı duruşma yapılır.",
    "civi": "Hâkim cam duvarın içindedir, dışarıdaki herkes onu görür ama kimse ona talimat veremez. Karar çıkınca bütün devlet o karara uyar.",
    "gorsel": null
   },
   {
    "no": 2,
    "baslik": "Hâkimlik ve Savcılık Teminatı",
    "tarih": "Madde 139 ve 140",
    "metin": "Fırtınada yerinden oynamayan çapalı kürsü, bu teminatı simgeler. Hâkim verdiği karar yüzünden işini kaybetmekten korkarsa bağımsız kalamaz. Bu yüzden hâkimler ve savcılar azledilemez. Kendileri istemedikçe, Anayasada gösterilen yaştan önce emekli de edilemezler.\nBu yaş altmış beştir. Görev yaptıkları mahkeme kaldırılsa bile aylıklarını ve öbür özlük haklarını almaya devam ederler. Teminatın üç istisnası vardır. Meslekten çıkarılmayı gerektiren bir suçtan hüküm giyenler bunların ilkidir.\nSağlık bakımından görev yapamayacağı kesin olarak anlaşılanlar ve meslekte kalması uygun görülmeyenler de teminattan yararlanamaz. Son olarak bir ayrımı bilmek gerekir. Hâkimler ve savcılar, yalnız idari görevleri yönünden Adalet Bakanlığına bağlıdır. Hüküm verirken hiçbir yere bağlı değildirler.",
    "civi": "Hâkimin kürsüsü çapayla yere bağlıdır, mahkemesi kaldırılsa bile aylığı kesilmez. Kendisi istemedikçe altmış beş yaşından önce emekli edilemez.",
    "gorsel": null
   },
   {
    "no": 3,
    "baslik": "Anayasa Mahkemesinin Kuruluşu",
    "tarih": "Madde 146, 147 ve 149",
    "metin": "Mahkeme on beş üyeden oluşur. Salondaki on beş koltuktan üçü Meclisin, on ikisi Cumhurbaşkanının seçtiği üyeleri simgeler. Meclis iki üyeyi Sayıştaydan, bir üyeyi ise baro başkanlarının gösterdiği avukatlar arasından seçer.\nÜye olmak için kırk beş yaşını doldurmak gerekir. Kum saati, üyelerin görev süresini anlatır. Bir üye on iki yıl görev yapar ve ikinci kez seçilemez. Altmış beş yaşını dolduran üye ise süresi bitmese de emekli olur.\nMahkemenin başkanını ve iki başkanvekilini üyeler kendi aralarından gizli oyla seçer. Bu kişiler dört yıl görev yapar ve yeniden seçilebilir. Sınavda bu iki süre birbirine karıştırılır. Üyelik on iki yıldır ve tekrarı yoktur, başkanlık ise dört yıldır ve tekrarı vardır.",
    "civi": "On beş koltuğun üçünü Meclis, on ikisini Cumhurbaşkanı doldurur. Üye koltukta on iki yıl oturur ve bir daha o koltuğa dönemez.",
    "gorsel": null
   },
   {
    "no": 4,
    "baslik": "İptal Davası ve İtiraz Yolu",
    "tarih": "Madde 150, 151, 152 ve 153",
    "metin": "Görseldeki iki kapı, bu iki yolu simgeler. Birinci kapı iptal davasıdır. Bu kapının anahtarı üç yerde bulunur. Dava açma hakkı Cumhurbaşkanına, Mecliste en çok üyesi olan iki siyasi parti grubuna ve üye tamsayısının en az beşte birine aittir.\nBeşte bir, yüz yirmi milletvekili eder. Bu hak, kanunun Resmî Gazete'de yayımlanmasından başlayarak altmış gün sonra düşer. İkinci kapı itiraz yoludur. Bir davaya bakan mahkeme, uygulayacağı kanunu Anayasaya aykırı görürse dosyayı Anayasa Mahkemesine gönderir ve davayı geri bırakır.\nAnayasa Mahkemesi beş ay içinde karar verir. İptal edilen kanun, kararın Resmî Gazete'de yayımlandığı gün yürürlükten kalkar. Mahkeme isterse bu tarihi en çok bir yıl erteleyebilir. İptal kararları geriye yürümez.",
    "civi": "Birinci kapı altmış gün açık kalır ve anahtarı üç yerde durur. İkinci kapıyı ise davaya bakan mahkeme açar.",
    "gorsel": null
   },
   {
    "no": 5,
    "baslik": "Bireysel Başvuru ve Yüce Divan",
    "tarih": "Madde 148",
    "metin": "Merdivenin tepesindeki vatandaş, bireysel başvuruyu simgeler. Temel hakkı kamu gücü tarafından çiğnenen herkes bu yola gidebilir. Hak hem Anayasada hem de Avrupa İnsan Hakları Sözleşmesi'nde yer almalıdır.\nMerdivenin basamakları ise olağan kanun yollarını temsil eder. Başvurucu önce bütün basamakları çıkar, yani olağan yolları tüketir. Yüksek kürsü, Mahkemenin Yüce Divan görevini anlatır. Cumhurbaşkanı, Meclis Başkanı, bakanlar ve yüksek yargı üyeleri görev suçlarından dolayı burada yargılanır.\nGenelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanları da Yüce Divana çıkar. Jandarma Genel Komutanı ve Sahil Güvenlik Komutanı ise bu maddede sayılmaz. Sınavda bu ayrım sorulabilir. Yüce Divanda savcılık görevini Cumhuriyet Başsavcısı veya Cumhuriyet Başsavcıvekili yapar.",
    "civi": "Vatandaş Anayasa Mahkemesine merdivenle çıkar, hiçbir basamağı atlayamaz. Yüce Divanda Genelkurmay Başkanı ve üç kuvvet komutanı yargılanır, Jandarma Genel Komutanı sayılmaz.",
    "gorsel": null
   },
   {
    "no": 6,
    "baslik": "Yargıtay, Danıştay ve Uyuşmazlık Mahkemesi",
    "tarih": "Madde 154, 155 ve 158",
    "metin": "Görseldeki iki demir yolu, yargının iki kolunu simgeler. Birinci yol adli yargıdır. Hırsızlık, boşanma, alacak gibi davalar bu yoldan gider ve son istasyonu Yargıtaydır.\nİkinci yol idari yargıdır. Vatandaşın idareye karşı açtığı davalar bu yoldan gider ve son istasyonu Danıştaydır. Bazen bir dosyanın hangi yola gireceği belli olmaz. Makasın başındaki görevli, bu durumda kararı veren Uyuşmazlık Mahkemesini anlatır.\nBu mahkeme, adli ve idari yargı arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer. Başkanlığını ise Anayasa Mahkemesinin kendi üyeleri arasından görevlendirdiği üye yapar. Yargıtay üyelerinin tamamını Hâkimler ve Savcılar Kurulu seçer. Danıştay üyelerinin dörtte üçünü bu Kurul, dörtte birini Cumhurbaşkanı seçer.",
    "civi": "Adli dosyanın son istasyonu Yargıtay, idari dosyanın son istasyonu Danıştaydır. Yol karışırsa makası Uyuşmazlık Mahkemesi çevirir.",
    "gorsel": null
   },
   {
    "no": 7,
    "baslik": "Hâkimler ve Savcılar Kurulu ile Sayıştay",
    "tarih": "Madde 142, 159 ve 160",
    "metin": "Yuvarlak masanın çevresindeki on üç sandalye, Kurulun on üç üyesini simgeler. Kurul iki daire hâlinde çalışır ve başkanı Adalet Bakanıdır. Hâkim ve savcıları mesleğe kabul eden, atayan ve disiplin cezası veren yer burasıdır. Dört üyeyi Cumhurbaşkanı, yedi üyeyi Meclis dört yıl için seçer.\nKurulun kararlarına karşı yargı yolu kapalıdır. Bunun tek istisnası meslekten çıkarma cezasıdır. Masanın yanındaki büyük hesap defteri ise Sayıştayı anlatır. Sayıştay, kamu idarelerinin gelir ve giderini Meclis adına denetler.\nAnayasa Sayıştayı yüksek mahkemeler arasında saymaz. Son olarak askerî yargıyı hatırlamak gerekir. Bugün disiplin mahkemeleri dışında askerî mahkeme kurulamaz. Bunun istisnası savaş hâlidir.",
    "civi": "Masada on üç sandalye vardır ve başında Adalet Bakanı oturur. Sayıştay ise defteri Meclis adına açar.",
    "gorsel": null
   }
  ],
  "karisan": [
   [
    "Anayasa Mahkemesi üye sayısı",
    "15",
    "13"
   ],
   [
    "Hâkimler ve Savcılar Kurulu üye sayısı",
    "13",
    "15"
   ],
   [
    "Anayasa Mahkemesi üyeliğinin süresi",
    "12 yıl, bir kez",
    "4 yıl"
   ],
   [
    "İptal davası açma süresi",
    "60 gün",
    "30 gün"
   ],
   [
    "İtiraz yolunda Anayasa Mahkemesinin karar süresi",
    "5 ay",
    "6 ay"
   ],
   [
    "Meclisten iptal davası açabilecek en az üye",
    "Beşte bir, yani 120",
    "Üçte bir, yani 200"
   ],
   [
    "Yüce Divanda yargılanan",
    "Genelkurmay Başkanı",
    "Jandarma Genel Komutanı"
   ],
   [
    "Hâkimler ve Savcılar Kurulu Başkanı",
    "Adalet Bakanı",
    "Yargıtay Birinci Başkanı"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ANY5-001",
    "kart": 3,
    "soru": "1982 Anayasası'na göre Anayasa Mahkemesi kaç üyeden kurulur?",
    "siklar": [
     "11",
     "15",
     "13",
     "17",
     "21"
    ],
    "dogru": 1,
    "aciklama": "Üç üyeyi Meclis, on iki üyeyi Cumhurbaşkanı seçer. On üç sayısı Hâkimler ve Savcılar Kurulunun üye sayısıdır.",
    "kaynak": "Anayasa madde 146",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-002",
    "kart": 4,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi Anayasa Mahkemesinde doğrudan iptal davası açabilir?",
    "siklar": [
     "Türkiye Büyük Millet Meclisi Başkanı",
     "Yargıtay Cumhuriyet Başsavcısı",
     "Türkiye Barolar Birliği Başkanı",
     "Üye tamsayısının en az beşte biri tutarındaki milletvekilleri",
     "Mecliste grubu bulunan bütün siyasi partiler"
    ],
    "dogru": 3,
    "aciklama": "Bu hak Cumhurbaşkanına, en fazla üyeye sahip iki siyasi parti grubuna ve üye tamsayısının en az beşte birine aittir.",
    "kaynak": "Anayasa madde 150",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-003",
    "kart": 5,
    "soru": "1982 Anayasası'na göre aşağıdakilerden hangisi görevleriyle ilgili suçlardan dolayı Yüce Divanda yargılananlar arasında sayılmamıştır?",
    "siklar": [
     "Jandarma Genel Komutanı",
     "Genelkurmay Başkanı",
     "Deniz Kuvvetleri Komutanı",
     "Hava Kuvvetleri Komutanı",
     "Kara Kuvvetleri Komutanı"
    ],
    "dogru": 0,
    "aciklama": "148. madde Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanlarını sayar. Jandarma Genel Komutanı bu maddede yer almaz.",
    "kaynak": "Anayasa madde 148",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-004",
    "kart": 7,
    "soru": "1982 Anayasası'na göre Hâkimler ve Savcılar Kurulunun Başkanı aşağıdakilerden hangisidir?",
    "siklar": [
     "Cumhurbaşkanı",
     "Yargıtay Birinci Başkanı",
     "Adalet Bakanı",
     "Danıştay Başkanı",
     "Anayasa Mahkemesi Başkanı"
    ],
    "dogru": 2,
    "aciklama": "Kurulun yönetimi ve temsili Adalet Bakanına aittir. Bakan, dairelerin çalışmalarına ise katılamaz.",
    "kaynak": "Anayasa madde 159",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-005",
    "kart": 1,
    "soru": "1982 Anayasası'nın mahkemelerin bağımsızlığıyla ilgili hükümlerine göre aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Hâkimler vicdani kanaatlerine göre hüküm verir.",
     "Hiçbir makam hâkimlere genelge gönderemez.",
     "İdare, mahkeme kararlarına uymak zorundadır.",
     "Yürütme organı mahkeme kararlarını değiştiremez.",
     "Görülmekte olan bir dava hakkında Mecliste görüşme yapılabilir."
    ],
    "dogru": 4,
    "aciklama": "Görülmekte olan bir dava hakkında Mecliste soru sorulamaz, görüşme yapılamaz ve herhangi bir beyanda bulunulamaz.",
    "kaynak": "Anayasa madde 138",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-006",
    "kart": 6,
    "soru": "1982 Anayasası'na göre idari mahkemelerce verilen kararların son inceleme mercii aşağıdakilerden hangisidir?",
    "siklar": [
     "Yargıtay",
     "Danıştay",
     "Sayıştay",
     "Uyuşmazlık Mahkemesi",
     "Anayasa Mahkemesi"
    ],
    "dogru": 1,
    "aciklama": "İdari yargının son inceleme mercii Danıştaydır. Adliye mahkemelerinin kararlarını ise Yargıtay inceler.",
    "kaynak": "Anayasa madde 155",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-007",
    "kart": 2,
    "soru": "1982 Anayasası'na göre hâkimler ve savcılar kaç yaşını bitirinceye kadar görev yapar?",
    "siklar": [
     "60",
     "62",
     "67",
     "65",
     "70"
    ],
    "dogru": 3,
    "aciklama": "Hâkimler ve savcılar altmış beş yaşını bitirinceye kadar hizmet görür. Kendileri istemedikçe bu yaştan önce emekliye ayrılamazlar.",
    "kaynak": "Anayasa madde 140",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-008",
    "kart": 4,
    "soru": "Doğrudan iptal davası açma hakkı, kanunun Resmî Gazete'de yayımlanmasından başlayarak kaç gün sonra düşer?",
    "siklar": [
     "60",
     "10",
     "15",
     "30",
     "90"
    ],
    "dogru": 0,
    "aciklama": "Esas bakımından dava süresi altmış gündür. Şekil bozukluğuna dayalı iptal davası ise on gün içinde açılmalıdır.",
    "kaynak": "Anayasa madde 148 ve 151",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-009",
    "kart": 3,
    "soru": "Anayasa Mahkemesi üyelerinin görev süresiyle ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Dört yıl için seçilirler ve yeniden seçilebilirler.",
     "Beş yıl için seçilirler ve bir kimse iki defa seçilebilir.",
     "On iki yıl için seçilirler ve bir kimse iki defa seçilemez.",
     "Dokuz yıl için seçilirler ve bir kimse iki defa seçilemez.",
     "On iki yıl için seçilirler ve yeniden seçilebilirler."
    ],
    "dogru": 2,
    "aciklama": "Dört yıllık süre Mahkemenin Başkanı ve başkanvekilleri içindir ve onlar yeniden seçilebilir. Üyelik ise on iki yıldır ve tekrarlanmaz.",
    "kaynak": "Anayasa madde 146 ve 147",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-010",
    "kart": 5,
    "soru": "Anayasa Mahkemesine bireysel başvuruda bulunabilmek için aşağıdakilerden hangisi şarttır?",
    "siklar": [
     "Meclis Dilekçe Komisyonuna başvurulmuş olması",
     "Baro başkanlığından izin alınmış olması",
     "Kamu Denetçiliği Kurumundan karar alınmış olması",
     "Avrupa İnsan Hakları Mahkemesine başvurulmuş olması",
     "Olağan kanun yollarının tüketilmiş olması"
    ],
    "dogru": 4,
    "aciklama": "148. madde yalnız olağan kanun yollarının tüketilmesini şart koşar. Avrupa İnsan Hakları Mahkemesine başvuru, bundan sonraki aşamadır.",
    "kaynak": "Anayasa madde 148",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-011",
    "kart": 6,
    "soru": "Adli ve idari yargı mercileri arasındaki görev uyuşmazlığını 1982 Anayasası'na göre aşağıdakilerden hangisi kesin olarak çözer?",
    "siklar": [
     "Yargıtay Genel Kurulu",
     "Danıştay Genel Kurulu",
     "Anayasa Mahkemesi",
     "Uyuşmazlık Mahkemesi",
     "Hâkimler ve Savcılar Kurulu"
    ],
    "dogru": 3,
    "aciklama": "Uyuşmazlık Mahkemesi görev ve hüküm uyuşmazlıklarına bakar. Başkanlığını, Anayasa Mahkemesinin görevlendirdiği kendi üyesi yapar.",
    "kaynak": "Anayasa madde 158",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-012",
    "kart": 7,
    "soru": "Hâkimler ve Savcılar Kurulunun aşağıdaki kararlarından hangisine karşı yargı yoluna başvurulabilir?",
    "siklar": [
     "Atama ve nakletme",
     "Meslekten çıkarma cezası",
     "Kadro dağıtma",
     "Geçici yetki verme",
     "Birinci sınıfa ayırma"
    ],
    "dogru": 1,
    "aciklama": "159. maddeye göre Kurulun meslekten çıkarma cezası dışındaki kararlarına karşı yargı mercilerine başvurulamaz.",
    "kaynak": "Anayasa madde 159",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-013",
    "kart": 1,
    "soru": "1982 Anayasası'na göre duruşmaların kapalı yapılmasına aşağıdaki hâllerden hangisinde karar verilebilir?",
    "siklar": [
     "Kamu güvenliği kesin olarak gerekli kıldığında",
     "Taraflardan biri istediğinde",
     "Dava çok sayıda sanıklı olduğunda",
     "Savcı uygun gördüğünde",
     "Duruşma salonu yetersiz kaldığında"
    ],
    "dogru": 0,
    "aciklama": "Kapalı duruşma için genel ahlakın veya kamu güvenliğinin bunu kesin olarak gerekli kılması aranır. Kural, duruşmanın herkese açık olmasıdır.",
    "kaynak": "Anayasa madde 141",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-014",
    "kart": 4,
    "soru": "Bir davaya bakmakta olan mahkemenin itiraz yoluyla yaptığı başvuruda Anayasa Mahkemesi kararını kaç ay içinde verir?",
    "siklar": [
     "2",
     "3",
     "5",
     "6",
     "12"
    ],
    "dogru": 2,
    "aciklama": "Bu süre içinde karar verilmezse mahkeme davayı yürürlükteki kanuna göre sonuçlandırır.",
    "kaynak": "Anayasa madde 152",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-015",
    "kart": 7,
    "soru": "1982 Anayasası'na göre Sayıştay ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Kamu idarelerinin gelir ve giderlerini Cumhurbaşkanı adına denetler.",
     "Vergi uyuşmazlığında kararı Danıştay kararından üstün tutulur.",
     "Kesin hükümlerine karşı idari yargı yoluna başvurulabilir.",
     "Mahallî idarelerin hesapları denetimi dışında kalır.",
     "Kamu idarelerinin gelir ve giderlerini Meclis adına denetler."
    ],
    "dogru": 4,
    "aciklama": "Sayıştay denetimi Meclis adına yapar. Vergi konusunda Danıştay kararları esas alınır, kesin hükümlerine karşı idari yargıya gidilemez ve mahallî idareleri de denetler.",
    "kaynak": "Anayasa madde 160",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-016",
    "kart": 3,
    "soru": "1982 Anayasası'na göre Türkiye Büyük Millet Meclisi Anayasa Mahkemesine kaç üye seçer?",
    "siklar": [
     "2",
     "3",
     "4",
     "7",
     "12"
    ],
    "dogru": 1,
    "aciklama": "Meclis iki üyeyi Sayıştaydan, bir üyeyi serbest avukatlar arasından seçer. Geri kalan on iki üyeyi Cumhurbaşkanı seçer.",
    "kaynak": "Anayasa madde 146",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-017",
    "kart": 2,
    "soru": "Hâkimlik ve savcılık teminatıyla ilgili aşağıdakilerden hangisi 1982 Anayasası'na aykırıdır?",
    "siklar": [
     "Mahkemesi kaldırılan hâkimin aylığı kesilir.",
     "Hâkimler ve savcılar azledilemez.",
     "İdari görevleri yönünden Adalet Bakanlığına bağlıdırlar.",
     "Kanunda belirtilenlerden başka görev alamazlar.",
     "Sağlık bakımından görev yapamayacağı kesinleşenler için istisna vardır."
    ],
    "dogru": 0,
    "aciklama": "139. maddeye göre mahkeme veya kadro kaldırılsa bile hâkim ve savcılar aylık, ödenek ve öbür özlük haklarından yoksun bırakılamaz.",
    "kaynak": "Anayasa madde 139",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-018",
    "kart": 6,
    "soru": "Danıştay üyelerinin seçimiyle ilgili olarak 1982 Anayasası'na göre aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Tamamını Hâkimler ve Savcılar Kurulu kendi belirlediği adaylar arasından seçer.",
     "Dörtte üçünü Cumhurbaşkanı, dörtte birini Hâkimler ve Savcılar Kurulu seçer.",
     "Yarısını Türkiye Büyük Millet Meclisi, yarısını Cumhurbaşkanı seçer.",
     "Dörtte üçünü Hâkimler ve Savcılar Kurulu, dörtte birini Cumhurbaşkanı seçer.",
     "Dörtte üçünü Türkiye Büyük Millet Meclisi, dörtte birini Danıştay Genel Kurulu seçer."
    ],
    "dogru": 3,
    "aciklama": "Yargıtay üyelerinin ise tamamını Hâkimler ve Savcılar Kurulu seçer. İki mahkeme bu yönüyle birbirinden ayrılır.",
    "kaynak": "Anayasa madde 154 ve 155",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-019",
    "kart": 4,
    "soru": "Anayasa Mahkemesinin iptal kararlarıyla ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "İptal kararları gerekçesi yazılmadan açıklanamaz.",
     "Kararlar Resmî Gazete'de hemen yayımlanır.",
     "İptal kararları geriye yürür.",
     "Yürürlük tarihi en çok bir yıl ertelenebilir.",
     "Kararlar gerçek ve tüzel kişileri bağlar."
    ],
    "dogru": 2,
    "aciklama": "153. madde iptal kararlarının geriye yürümeyeceğini söyler. Kanun, kararın yayımlandığı tarihte yürürlükten kalkar.",
    "kaynak": "Anayasa madde 153",
    "zorluk": "orta"
   },
   {
    "id": "GK-ANY5-020",
    "kart": 7,
    "soru": "Askerî mahkemelerle ilgili aşağıdakilerden hangisi 1982 Anayasası'nın yürürlükteki hükümlerine uygundur?",
    "siklar": [
     "Barışta, asker kişilerin işlediği bütün suçlara bakmak için kurulabilir.",
     "Olağanüstü hâlde, sivil kişileri de yargılamak üzere kurulabilir.",
     "Disiplin mahkemeleri dâhil hiçbir askerî mahkeme kurulamaz.",
     "Son inceleme yeri Askerî Yargıtay olmak üzere kurulabilir.",
     "Savaş hâlinde, asker kişilerin görevleriyle ilgili suçları için kurulabilir."
    ],
    "dogru": 4,
    "aciklama": "142. maddeye göre disiplin mahkemeleri dışında askerî mahkeme kurulamaz. Savaş hâli bunun istisnasıdır. Askerî Yargıtay 2017'de kaldırıldı.",
    "kaynak": "Anayasa madde 142",
    "zorluk": "orta"
   }
  ]
 }
];
