// ÜRETİLİR: scratchpad/gk/uret.py (elle düzenleme). Genel Kültür konuları; Anayasa'nın kaynağı mevzuat.gov.tr 2709.
import type { KartSoru } from './kart-sorulari';

export type MetinKart = { no: number; baslik: string; tarih: string; metin: string; civi: string; /** Kovadaki yol; yoksa kart yazıyla gösterilir. */ gorsel: string | null };
export type GenelKonu = { kod: string; ad: string; grup: string; kartlar: MetinKart[]; /** Konu, doğru cevap, karıştırılan. */ karisan: [string, string, string][]; sorular: (KartSoru & { kart: number })[] };

export const GENEL_KONU_LISTESI: GenelKonu[] = [
 {
  "kod": "tur1",
  "ad": "Ses Bilgisi",
  "grup": "Türkçe ve Dil Bilgisi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Ünlüler ve Ünsüzler",
    "tarih": "Alfabe ve sesler",
    "metin": "Alfabemizde yirmi dokuz harf vardır. Bunların sekizi ünlü, yirmi biri ünsüzdür. Ünlüler a, e, ı, i, o, ö, u, ü harfleridir. Ünlüler tek başına söylenebilir.\nÜnsüzleri söylemek için ise bir ünlünün yardımı gerekir. Ünlüler önce kalın ve ince diye ayrılır. Kalın ünlüler a, ı, o, u harfleridir. İnce ünlüler e, i, ö, ü harfleridir.\nBir de ağzın biçimine bakılır. Düz ünlüler a, e, ı, i harfleridir. Yuvarlak ünlüler o, ö, u, ü harfleridir, çünkü söylerken dudak yuvarlaklaşır. Aynada o derseniz dudağınızın yuvarlandığını görürsünüz.\nÜnsüzler de sert ve yumuşak diye ikiye ayrılır. Sert ünsüzleri \"Fıstıkçı Şahap\" sözü ezberletir. Bu sözdeki f, s, t, k, ç, ş, h, p harfleri serttir. Bu ayrım, sonraki ses olaylarının hepsinde işimize yarar.",
    "civi": "Türkçede sekiz ünlü vardır ve bunlar kalın ile ince diye dörder dörder ayrılır. Fıstıkçı Şahap'ın tezgâhını gördüğünüzde sekiz sert ünsüzü hatırlayın.",
    "gorsel": "tck/gk/tur1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Büyük ve Küçük Ünlü Uyumu",
    "tarih": "Ünlü uyumları",
    "metin": "Büyük ünlü uyumu kalınlık ve inceliğe bakar. Sözcüğün ilk ünlüsü kalınsa öbürleri de kalın olur, inceyse öbürleri de ince olur. Yani a, ı, o, u bir takımdır, e, i, ö, ü öbür takımdır. Takımlar karışırsa uyum bozulur.\nÇocuklar ve gözlük sözcükleri uyar, kitap ve kalem sözcükleri uymaz. Küçük ünlü uyumu ise dudağın biçimine bakar. Düz ünlüden sonra yalnız düz ünlü gelir. Yuvarlak ünlüden sonra ya dar yuvarlak u, ü ya da düz geniş a, e gelir.\nYağmur ve çamur sözcükleri bu yüzden küçük uyuma aykırıdır, çünkü düz ünlüden sonra yuvarlak ünlü gelmiştir. Bazı ekler uyumu hiç dinlemez. Yeşilimtırak sözcüğündeki ek, sabahki sözcüğündeki ki ve koşarken sözcüğündeki ken böyledir. Tek heceli sözcükte ve birleşik sözcükte uyum aranmaz.",
    "civi": "Büyük uyum kalınla inceyi, küçük uyum düzle yuvarlağı ayırır. İki halat takımını gördüğünüzde takımlar karışınca uyumun bozulduğunu hatırlayın.",
    "gorsel": "tck/gk/tur1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Ünlü Düşmesi ve Ünlü Daralması",
    "tarih": "Ünlüyle ilgili ses olayları",
    "metin": "İki heceli bazı sözcükler ünlüyle başlayan ek alınca ikinci hecedeki dar ünlü düşer. Burun sözcüğü burnum olur, oğul sözcüğü oğlum olur. Ağız, omuz, alın ve şehir sözcükleri de böyle davranır.\nBuna ünlü düşmesi denir, hece düşmesi de denir. Kayıp sözcüğü ile olmak eylemi birleşince kaybolmak olur ve burada da ünlü düşer. Ünlü daralması ise yor ekiyle ilgilidir.\nSonu a veya e ile biten eyleme yor gelince o geniş ünlü daralır. Bekle eylemi bekliyor olur, anla eylemi anlıyor olur. Demek ve yemek eylemleri diyor ve yiyor biçimini alır.\nSoruyu çözmenin kolay yolu kökü bulmaktır. Kökte olan ünlü yok olduysa düşme vardır. Kökteki a veya e değişip ı, i, u, ü olduysa daralma vardır. Okuyor sözcüğünde daralma yoktur, çünkü kök zaten oku biçimindedir.",
    "civi": "Burun burnum olunca ünlü düşer, bekle bekliyor olunca ünlü daralır. Önce kökü yazın, sonra neyin değiştiğine bakın.",
    "gorsel": "tck/gk/tur1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Ünsüz Yumuşaması",
    "tarih": "Sert ünsüzün yumuşaması",
    "metin": "Sözcüğün sonunda p, ç, t, k harflerinden biri varsa ve sözcük ünlüyle başlayan ek alırsa bu sert harf yumuşar. Harf p ise b olur, ç ise c olur, t ise d olur, k ise ğ veya g olur. Kitap sözcüğü kitabım olur, ağaç sözcüğü ağacı olur.\nKanat sözcüğü kanadı olur, çocuk sözcüğü çocuğu olur. Renk sözcüğü rengi olur. Harflerin sırasını aklınızda tutmak için \"çok kitap\" diye değil, \"Pınar Çayı Taze Koyar\" diye söyleyin. Baş harfler p, ç, t, k olur.\nHer sözcük yumuşamaz. Tek heceli sözcüklerin çoğu direnir. Saç saçı, top topu, süt sütü olur.\nYabancı kökenli bazı sözcükler de yumuşamaz. Hukuk hukuku, sanat sanatı, millet milleti olur. Özel adlarda yumuşama söyleyişte kalır, yazıya geçmez. Zonguldak'ı biçiminde yazarız, ama yumuşatarak okuruz.",
    "civi": "Sonda p, ç, t, k varsa ve ünlü gelirse b, c, d, ğ olur. Pınar çayı taze koyar sözünü hatırlayın.",
    "gorsel": "tck/gk/tur1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Ünsüz Benzeşmesi",
    "tarih": "Sertleşme",
    "metin": "Buna ünsüz sertleşmesi de denir. Sözcüğün sonunda sert bir ünsüz varsa c, d, g ile başlayan ek de sertleşir. Harf c ise ç olur, d ise t olur, g ise k olur.\nKitap sözcüğüne da eki gelince kitapta olur. Ağaç sözcüğüne dan gelince ağaçtan olur. Süt sözcüğüne cü gelince sütçü olur. Seç eylemine gin gelince seçkin olur.\nSert ünsüzler yine Fıstıkçı Şahap sözündedir. Rakamların ve kısaltmaların ekinde de aynı kural işler. Saat beşte deriz, çünkü beş sözcüğü ş ile biter. Yılın 1940'ta biçiminde yazılması da bundandır, çünkü kırk sözcüğü k ile biter.\nYumuşama ile karıştırmayın. Yumuşamada sözcüğün son harfi değişir. Benzeşmede ise ekin ilk harfi değişir. Bu olay bitişik yazılan eklerde görülür, ayrı yazılan de sözcüğünde görülmez.",
    "civi": "Yumuşamada sözcüğün sonu, benzeşmede ekin başı değişir. Sütçü güğümünü gördüğünüzde süt ile cü ekinin sütçü olduğunu hatırlayın.",
    "gorsel": "tck/gk/tur1_5.webp"
   },
   {
    "no": 6,
    "baslik": "Ünsüz Düşmesi, Türemesi ve Kaynaştırma",
    "tarih": "Diğer ses olayları",
    "metin": "K ile biten bazı sözcükler cık veya al gibi bir ek alınca k düşer. Küçük sözcüğü küçücük olur, yüksek sözcüğü yükselmek olur, ufak sözcüğü ufacık olur. Buna ünsüz düşmesi denir. Ünsüz türemesinde ise tam tersi olur ve bir harf çoğalır.\nHis sözcüğü etmek ile birleşince hissetmek olur. Hak sözcüğü hakkım, zan sözcüğü zannetmek olur. Af sözcüğü de affetmek olur. Kaynaştırma, iki ünlü yan yana gelince araya harf girmesidir.\nBu harfler y, ş, s, n harfleridir ve \"yaşasın\" sözcüğü bunları ezberletir. Kapı sözcüğü kapıyı, iki sözcüğü ikişer, oda sözcüğü odası olur. Araba sözcüğü de arabanın olur. Soruda harf eksilmişse düşme, aynı harf ikilenmişse türeme, iki ünlünün arasına harf girmişse kaynaştırma vardır.",
    "civi": "Küçük küçücük olunca harf düşer, his hissetmek olunca harf türer. Kaynaştırma harflerini yaşasın sözcüğü saklar.",
    "gorsel": "tck/gk/tur1_6.webp"
   }
  ],
  "karisan": [
   [
    "Oğul, oğlum",
    "Ünlü düşmesi",
    "Ünsüz düşmesi"
   ],
   [
    "Kitap, kitabım",
    "Ünsüz yumuşaması",
    "Ünsüz benzeşmesi"
   ],
   [
    "Kitap, kitapta",
    "Ünsüz benzeşmesi",
    "Ünsüz yumuşaması"
   ],
   [
    "Bekle, bekliyor",
    "Ünlü daralması",
    "Ünlü düşmesi"
   ],
   [
    "His, hissetmek",
    "Ünsüz türemesi",
    "Kaynaştırma"
   ],
   [
    "Küçük, küçücük",
    "Ünsüz düşmesi",
    "Ünlü düşmesi"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TUR1-001",
    "kart": 1,
    "soru": "Türkçede kaç ünlü harf vardır?",
    "siklar": [
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    "dogru": 3,
    "aciklama": "Ünlüler a, e, ı, i, o, ö, u, ü harfleridir.",
    "kaynak": "Ünlüler ve Ünsüzler",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-002",
    "kart": 1,
    "soru": "Aşağıdaki ünlülerden hangisi kalın ve düz bir ünlüdür?",
    "siklar": [
     "ı",
     "i",
     "o",
     "ü",
     "u"
    ],
    "dogru": 0,
    "aciklama": "Ünlü ı, kalın ve düzdür. Ünlü i ince, o ve u yuvarlak, ü ise ince ve yuvarlaktır.",
    "kaynak": "Ünlüler ve Ünsüzler",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-003",
    "kart": 2,
    "soru": "Aşağıdaki sözcüklerden hangisi büyük ünlü uyumuna uymaz?",
    "siklar": [
     "gözlük",
     "çocuklar",
     "kalem",
     "pencere",
     "yıldızlı"
    ],
    "dogru": 2,
    "aciklama": "Kalem sözcüğünde kalın a ünlüsünden sonra ince e ünlüsü gelmiştir.",
    "kaynak": "Büyük ve Küçük Ünlü Uyumu",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-004",
    "kart": 2,
    "soru": "Aşağıdaki sözcüklerden hangisi küçük ünlü uyumuna aykırıdır?",
    "siklar": [
     "bahçe",
     "soluk",
     "ördek",
     "kırmızı",
     "yağmur"
    ],
    "dogru": 4,
    "aciklama": "Düz a ünlüsünden sonra yuvarlak u ünlüsü gelmiştir. Bu, küçük ünlü uyumuna aykırıdır.",
    "kaynak": "Büyük ve Küçük Ünlü Uyumu",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-005",
    "kart": 3,
    "soru": "\"Burun, burnum\" ve \"oğul, oğlum\" örneklerinde görülen ses olayı aşağıdakilerden hangisidir?",
    "siklar": [
     "Ünsüz yumuşaması",
     "Ünlü düşmesi",
     "Ünlü daralması",
     "Ünsüz türemesi",
     "Ünsüz benzeşmesi"
    ],
    "dogru": 1,
    "aciklama": "Ünlüyle başlayan ek gelince ikinci hecedeki dar ünlü düşmüştür.",
    "kaynak": "Ünlü Düşmesi ve Ünlü Daralması",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-006",
    "kart": 3,
    "soru": "Aşağıdaki sözcüklerden hangisinde ünlü daralması vardır?",
    "siklar": [
     "bekliyor",
     "okuyor",
     "geliyor",
     "yürüyor",
     "seviniyor"
    ],
    "dogru": 0,
    "aciklama": "Kök bekle biçimindedir ve sondaki e, yor ekinden önce i olmuştur. Öbür sözcüklerin kökünde a veya e ile biten bir eylem yoktur.",
    "kaynak": "Ünlü Düşmesi ve Ünlü Daralması",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-007",
    "kart": 3,
    "soru": "\"Şehrin sokaklarında kaybolan çocuğu bulduk.\" cümlesinde ünlü düşmesine uğrayan kaç sözcük vardır?",
    "siklar": [
     "1",
     "3",
     "2",
     "4",
     "5"
    ],
    "dogru": 2,
    "aciklama": "Şehir sözcüğü şehrin, kayıp olmak eylemi kaybolan biçimini almıştır.",
    "kaynak": "Ünlü Düşmesi ve Ünlü Daralması",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-008",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde ünsüz yumuşaması vardır?",
    "siklar": [
     "Saçını yeni kestirmiş.",
     "Sütü masaya koymadı.",
     "Topu bahçeye attı.",
     "Ağacın gölgesinde dinlendik.",
     "Hukuku çok iyi bilir."
    ],
    "dogru": 3,
    "aciklama": "Ağaç sözcüğündeki ç harfi, ünlüyle başlayan ek gelince c olmuştur. Saç, süt, top ve hukuk sözcükleri ünlü alınca yumuşamaz.",
    "kaynak": "Ünsüz Yumuşaması",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-009",
    "kart": 4,
    "soru": "Aşağıdaki sözcüklerden hangisi ünlüyle başlayan bir ek aldığında ünsüz yumuşamasına uğramaz?",
    "siklar": [
     "dolap",
     "kanat",
     "ilaç",
     "bıçak",
     "sanat"
    ],
    "dogru": 4,
    "aciklama": "Sanat sözcüğü sanatı olur. Öbürleri dolabı, kanadı, ilacı ve bıçağı biçimini alır.",
    "kaynak": "Ünsüz Yumuşaması",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-010",
    "kart": 5,
    "soru": "Aşağıdaki sözcüklerden hangisinde ünsüz benzeşmesi vardır?",
    "siklar": [
     "simitler",
     "sütçü",
     "odunluk",
     "yolcu",
     "evden"
    ],
    "dogru": 1,
    "aciklama": "Süt sözcüğü sert t ile bittiği için cü eki çü olmuştur.",
    "kaynak": "Ünsüz Benzeşmesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-011",
    "kart": 5,
    "soru": "Aşağıdakilerin hangisinde ekin yazımı yanlıştır?",
    "siklar": [
     "Kitapta güzel bir söz okudum.",
     "1940'ta burada doğmuş.",
     "Otobüsten yeni indik.",
     "Tören saat beşde başladı.",
     "Sınıfta kimse kalmamış."
    ],
    "dogru": 3,
    "aciklama": "Beş sözcüğü sert ş ile biter. Doğru yazım beşte biçimindedir.",
    "kaynak": "Ünsüz Benzeşmesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-012",
    "kart": 6,
    "soru": "\"Küçücük\" sözcüğünde görülen ses olayı aşağıdakilerden hangisidir?",
    "siklar": [
     "Ünlü düşmesi",
     "Ünsüz türemesi",
     "Ünsüz düşmesi",
     "Ünlü daralması",
     "Ünsüz yumuşaması"
    ],
    "dogru": 2,
    "aciklama": "Küçük sözcüğü cük ekini alırken sondaki k harfi düşmüştür.",
    "kaynak": "Ünsüz Düşmesi, Türemesi ve Kaynaştırma",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-013",
    "kart": 6,
    "soru": "Aşağıdaki sözcüklerden hangisinde ünsüz türemesi vardır?",
    "siklar": [
     "affetmek",
     "kaybolmak",
     "sabretmek",
     "yardım etmek",
     "terk etmek"
    ],
    "dogru": 0,
    "aciklama": "Af sözcüğündeki f harfi ikilenmiştir. Kaybolmak ve sabretmek sözcüklerinde ise ünlü düşmesi vardır.",
    "kaynak": "Ünsüz Düşmesi, Türemesi ve Kaynaştırma",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-014",
    "kart": 6,
    "soru": "Aşağıdaki sözcüklerden hangisinde kaynaştırma harfi kullanılmıştır?",
    "siklar": [
     "evim",
     "sesi",
     "okulun",
     "yolu",
     "odası"
    ],
    "dogru": 4,
    "aciklama": "Oda sözcüğü ünlüyle bitiyor ve ek de ünlüyle başlıyor. Araya s harfi girmiştir.",
    "kaynak": "Ünsüz Düşmesi, Türemesi ve Kaynaştırma",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR1-015",
    "kart": 5,
    "soru": "\"Ağaçtan\" ve \"ağacı\" sözcüklerindeki ses olayları sırasıyla hangi seçenekte doğru verilmiştir?",
    "siklar": [
     "Ünsüz yumuşaması, ünsüz benzeşmesi",
     "Ünsüz benzeşmesi, ünsüz yumuşaması",
     "Ünlü düşmesi, ünsüz yumuşaması",
     "Ünsüz türemesi, ünlü daralması",
     "Ünsüz benzeşmesi, ünsüz düşmesi"
    ],
    "dogru": 1,
    "aciklama": "İlkinde ekin d harfi t olmuştur. İkincisinde sözcüğün ç harfi c olmuştur.",
    "kaynak": "Ünsüz Benzeşmesi",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tur2",
  "ad": "Yazım ve Noktalama",
  "grup": "Türkçe ve Dil Bilgisi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "De, Ki ve Mi'nin Yazımı",
    "tarih": "Ayrı mı, bitişik mi",
    "metin": "Önce de ile başlayalım. Bağlaç olan de ayrı yazılır ve cümleden çıkarılınca anlam bozulmaz. \"Ben de geldim\" cümlesinden de çıkarılırsa \"Ben geldim\" kalır ve cümle yaşar.\nEk olan de bitişik yazılır ve yer bildirir. \"Evde kaldım\" cümlesinden de çıkarılırsa cümle bozulur. Bağlaç olan de hiçbir zaman te biçimine girmez. Ki için de benzer bir yol vardır.\nSözcüğe ler eki getirmeyi deneyin. Sözcük anlamlı kalıyorsa ki bitişiktir. \"Seninki güzel\" sözü \"seninkiler güzel\" olabilir, öyleyse ki ektir. \"Bekledim ki gelsin\" cümlesinde bekledim kiler denemez, bu yüzden ki ayrıdır.\nKalıplaşan bazı sözcüklerde bağlaç bitişir. Oysaki, mademki, hâlbuki, belki, çünkü ve sanki bunlardandır. Soru eki mi ise her zaman ayrı yazılır. Kendinden sonra gelen ek mi ile birleşir ve \"geliyor musun\" biçiminde yazılır.",
    "civi": "De cümleden çıkınca anlam yaşıyorsa ayrı, bozuluyorsa bitişik yazılır. Soru eki mi her zaman ayrı durur.",
    "gorsel": "tck/gk/tur2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Büyük Harflerin Kullanımı",
    "tarih": "Özel adlar ve unvanlar",
    "metin": "Cümle ve özel ad büyük harfle başlar. Özel adla birlikte kullanılan unvan da büyük harfle başlar. \"Mustafa Kemal Paşa\" ve \"Ahmet Bey\" böyledir.\nAkrabalık bildiren sözcük ise küçük yazılır. \"Ayşe teyze\" biçiminde yazarız. Böyle bir sözcük lakap olmuşsa büyük yazılır ve Nene Hatun buna örnektir. Yer adlarında ikinci sözcük bir dağ, göl veya deniz türüyse o da büyük yazılır.\nVan Gölü ve Ağrı Dağı bu yüzden böyle yazılır. Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar. \"29 Ekim Perşembe\" yazarız, ama \"her ekim ayında\" derken küçük yazarız.\nYön adları bölge adının önündeyse büyüktür ve Doğu Anadolu buna örnektir. Adın sonundaysa küçüktür ve \"Türkiye'nin doğusu\" buna örnektir. Kurum adlarının her sözcüğü büyük başlar. Gezegen adı olarak Dünya, Güneş ve Ay da büyük yazılır.",
    "civi": "Yön adı bölgenin önündeyse büyük, arkasındaysa küçük yazılır. Belirli tarihteki ay ve gün adı da büyük harfle başlar.",
    "gorsel": "tck/gk/tur2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Birleşik Sözcükler ve Sayıların Yazımı",
    "tarih": "Bitişik mi, ayrı mı",
    "metin": "Etmek ve olmak eylemleri adla birleşince ses düşmesi ya da türemesi oluyorsa bitişik yazılır. Kaybolmak, sabretmek, affetmek ve hissetmek böyledir. Ses olayı yoksa ayrı yazılır.\nTerk etmek, yardım etmek ve fark etmek böyledir. Bilmek, vermek, kalmak, durmak, gelmek ve yazmak eylemleriyle kurulan tasvir eylemleri bitişiktir. Yapabilmek, gidivermek ve düşeyazmak bunlara örnektir. Anlamını tümüyle yitiren hayvan ve bitki adları da bitişiktir ve aslanağzı böyledir.\nSayılar yazıyla yazılınca her sözcük ayrı durur. Yüz yirmi beş biçiminde yazarız. Yalnız çek ve senette araya ekleme yapılmasın diye bitişik yazılır.\nÜleştirme sayıları rakamla değil yazıyla gösterilir. İkişer yazarız, 2'şer yazmayız. Sıra sayılarında nokta kullanılınca ek gelmez. Ya 5. yazılır ya da 5'inci yazılır.",
    "civi": "Ses olayı varsa bitişik, yoksa ayrı yazılır. Affetmek birleşir, terk etmek ayrı kalır.",
    "gorsel": "tck/gk/tur2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Virgül ve Noktalı Virgül",
    "tarih": "Sıralama ve ayırma",
    "metin": "Virgül, yan yana sıralanan eş görevli sözcükleri ayırır. \"Ekmek, peynir ve zeytin aldım\" cümlesinde görevi budur. Kısa sıralı cümleleri de virgül ayırır.\nUzun cümlede yüklemden uzak kalan özneyi belirtir. Seslenmeden sonra ve ara sözün başında ve sonunda da kullanılır. Anlam karışıklığını önlemek de virgülün işidir. \"Genç, doktora baktı\" ile \"Genç doktora baktı\" cümleleri aynı şeyi anlatmaz.\nNoktalı virgül ise daha güçlü bir ayırıcıdır. İçinde virgül bulunan grupları birbirinden ayırır. Erkek çocuklara Ali, Can; kız çocuklara Elif, Nur adı verilir dediğimizde iki grup ayrılmış olur.\nÖğeleri arasında virgül bulunan sıralı cümleleri de noktalı virgül ayırır. Sınavda iki işaretin görevi yan yana sorulur. Küçük parçalar için virgülü, büyük gruplar için noktalı virgülü düşünün. Ve, veya, ya da bağlaçlarından önce virgül konmaz.",
    "civi": "Virgül tek tek meyveleri, noktalı virgül meyve kasalarını ayırır. İçinde virgül olan grupları gördüğünüzde noktalı virgülü seçin.",
    "gorsel": "tck/gk/tur2_4.webp"
   },
   {
    "no": 5,
    "baslik": "İki Nokta, Üç Nokta ve Kısa Çizgi",
    "tarih": "Açıklama, eksiltme, birleştirme",
    "metin": "İki nokta, kendisinden sonra açıklama ya da örnek geleceğini gösterir. Alıntı cümleden önce de konur. Kapıyı açıp \"Buyurun, içeride şunlar var\" demek gibidir. Üç nokta ise sözün bitmediğini anlatır.\nYarım bırakılan cümlenin sonuna konur. Örneklerin sürdüğünü gösterir. Alıntıda atlanan yeri de belirtir. Söylenmek istenmeyen kaba sözün yerine de geçer.\nKısa çizgi, satır sonuna sığmayan sözcüğü böler. İki şey arasındaki ilişkiyi de gösterir. Ankara ile İstanbul arasındaki yolu \"Ankara-İstanbul yolu\" diye yazarız. Ara sözü ayırmak için de kullanılır.\nEylem kökünün sonuna da gelir ve \"oku-\" biçiminde yazılır. Uzun çizgi konuşmaların başında durur. Eğik çizgi ise tarih, adres ve şiir dizelerini yan yana yazarken kullanılır. Soruda \"birazdan sayacağım\" anlamı varsa iki nokta, \"devamı var\" anlamı varsa üç nokta doğrudur.",
    "civi": "İki nokta açıklama kapısını açar, üç nokta sözü yarım bırakır. Biri başlatır, öbürü tamamlamaz.",
    "gorsel": "tck/gk/tur2_5.webp"
   },
   {
    "no": 6,
    "baslik": "Kesme İşareti, Tırnak ve Ayraç",
    "tarih": "Ekleri ve sözleri ayırma",
    "metin": "Kesme işareti özel ada gelen çekim ekini ayırır. Ankara'da, Atatürk'ün ve Türkiye'yi biçiminde yazarız. Kısaltma ve sayılara gelen ekler de ayrılır.\nTBMM'nin ve 1923'te buna örnektir. Özel ada gelen yapım eki ise ayrılmaz. Ankaralı, Türkçe ve Atatürkçülük böyledir. Yapım ekinden sonra gelen öbür ekler de ayrılmaz ve Türkçenin biçiminde yazılır.\nKurum, kuruluş ve iş yeri adlarına gelen ek de kesmeyle ayrılmaz. Millî Eğitim Bakanlığına biçiminde yazarız. Sınavda en çok bu kural unutulur. Tırnak, başkasından aynen alınan sözü gösterir.\nÖnemi belirtilmek istenen sözcük de tırnağa alınabilir. Alıntı cümlenin noktası tırnağın içinde kalır. Ayraç, cümlenin yapısına girmeyen açıklamayı içine alır. Cümleden ayraç içini çıkarsanız cümle yine ayakta kalır.",
    "civi": "Özel ada gelen çekim eki kesmeyle ayrılır, kurum adına gelen ek ayrılmaz. Ankara'da ayrılır, Millî Eğitim Bakanlığına bitişir.",
    "gorsel": "tck/gk/tur2_6.webp"
   }
  ],
  "karisan": [
   [
    "Ben de geldim",
    "Ayrı, çünkü bağlaç",
    "Bitişik"
   ],
   [
    "Evde kaldım",
    "Bitişik, çünkü ek",
    "Ayrı"
   ],
   [
    "Affetmek, terk etmek",
    "İlki bitişik, ikincisi ayrı",
    "İkisi de bitişik"
   ],
   [
    "Millî Eğitim Bakanlığına",
    "Kesme konmaz",
    "Kesme konur"
   ],
   [
    "İçinde virgül olan grupları ayırmak",
    "Noktalı virgül",
    "Virgül"
   ],
   [
    "Türkçenin, Türkiye'nin",
    "İlkinde kesme yok, ikincisinde var",
    "İkisinde de kesme var"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TUR2-001",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde \"de\" sözcüğünün yazımı yanlıştır?",
    "siklar": [
     "Bu konuyu o da biliyor.",
     "Toplantı da herkes söz aldı.",
     "Yolda eski bir arkadaşımı gördüm.",
     "Kitabı da defteri de getirdi.",
     "Bahçede çocuklar oynuyor."
    ],
    "dogru": 1,
    "aciklama": "Toplantıda sözcüğündeki de ektir ve yer bildirir, bu yüzden bitişik yazılır.",
    "kaynak": "De, Ki ve Mi'nin Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-002",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde \"ki\" sözcüğünün yazımı yanlıştır?",
    "siklar": [
     "Seninki masanın üstünde.",
     "Akşamki yemek güzeldi.",
     "Öyle yoruldu ki uyuyakaldı.",
     "Duydumki yarın geliyormuş.",
     "Oysaki her şey hazırdı."
    ],
    "dogru": 3,
    "aciklama": "Bağlaç olan ki ayrı yazılır. Doğrusu \"Duydum ki\" biçimidir.",
    "kaynak": "De, Ki ve Mi'nin Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-003",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde soru eki doğru yazılmıştır?",
    "siklar": [
     "Bizimle gelecek misin?",
     "Bunu sende gördünmü?",
     "Yarın okul varmı?",
     "Haberi duydunuzmu?",
     "Kapıyı kapattınmı?"
    ],
    "dogru": 0,
    "aciklama": "Soru eki mi her zaman ayrı yazılır, kendinden sonraki ek ona bitişir.",
    "kaynak": "De, Ki ve Mi'nin Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-004",
    "kart": 2,
    "soru": "Aşağıdaki cümlelerin hangisinde büyük harf kullanımı yanlıştır?",
    "siklar": [
     "Van Gölü'nün suyu sodalıdır.",
     "Yarışma 29 Ekim Perşembe günü yapılacak.",
     "Doğu Anadolu'da kış uzun sürer.",
     "Yarın Ahmet Bey ile görüşeceğiz.",
     "Her Ekim ayında köye giderdik."
    ],
    "dogru": 4,
    "aciklama": "Belirli bir tarih bildirmeyen ay adları küçük harfle başlar.",
    "kaynak": "Büyük Harflerin Kullanımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-005",
    "kart": 2,
    "soru": "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?",
    "siklar": [
     "Ayşe teyze bize uğradı.",
     "Mustafa Kemal Paşa Samsun'a çıktı.",
     "Türkiye'nin Doğusu dağlıktır.",
     "Güneydoğu Anadolu'da hava ısındı.",
     "Ağrı Dağı karla kaplıydı."
    ],
    "dogru": 2,
    "aciklama": "Yön adı bölge adından sonra geldiğinde küçük harfle başlar.",
    "kaynak": "Büyük Harflerin Kullanımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-006",
    "kart": 3,
    "soru": "Aşağıdakilerin hangisinde birleşik eylemin yazımı yanlıştır?",
    "siklar": [
     "farketmek",
     "affetmek",
     "kaybolmak",
     "yardım etmek",
     "hissetmek"
    ],
    "dogru": 0,
    "aciklama": "Fark etmek birleşirken ses düşmesi ya da türemesi olmaz, bu yüzden ayrı yazılır.",
    "kaynak": "Birleşik Sözcükler ve Sayıların Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-007",
    "kart": 3,
    "soru": "Aşağıdaki sayıların hangisinin yazımı yanlıştır?",
    "siklar": [
     "Yarışmada 5'inci oldu.",
     "Binanın 3. katında oturuyor.",
     "Yüz yirmi beş kişi katıldı.",
     "Askerlere 2'şer elma verildi.",
     "Öğrenciler dörder dörder dizildi."
    ],
    "dogru": 3,
    "aciklama": "Üleştirme sayıları rakamla yazılmaz. Doğrusu ikişer biçimidir.",
    "kaynak": "Birleşik Sözcükler ve Sayıların Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-008",
    "kart": 3,
    "soru": "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?",
    "siklar": [
     "Merdivenden düşeyazdı.",
     "Bu işi tek başına yapa bilirsin.",
     "Beni hemen terk etti.",
     "Kapıyı açıverdi.",
     "Uzun süre bakakaldı."
    ],
    "dogru": 1,
    "aciklama": "Bilmek eylemiyle kurulan tasvir eylemi bitişik yazılır. Doğrusu yapabilirsin biçimidir.",
    "kaynak": "Birleşik Sözcükler ve Sayıların Yazımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-009",
    "kart": 4,
    "soru": "Öğeleri arasında virgül bulunan sıralı cümleleri birbirinden ayırmak için hangi noktalama işareti kullanılır?",
    "siklar": [
     "İki nokta",
     "Üç nokta",
     "Noktalı virgül",
     "Kısa çizgi",
     "Eğik çizgi"
    ],
    "dogru": 2,
    "aciklama": "Noktalı virgül, içinde virgül geçen grupları ve cümleleri ayırır.",
    "kaynak": "Virgül ve Noktalı Virgül",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-010",
    "kart": 4,
    "soru": "\"Yaşlı ( ) adama yardım etti.\" cümlesinde yardım edenin yaşlı bir kişi olduğunu anlatmak için ayraçlı yere hangi işaret konmalıdır?",
    "siklar": [
     "Nokta",
     "İki nokta",
     "Noktalı virgül",
     "Kesme işareti",
     "Virgül"
    ],
    "dogru": 4,
    "aciklama": "Virgül, yaşlı sözcüğünü özne yapar ve adama sözcüğünden ayırır.",
    "kaynak": "Virgül ve Noktalı Virgül",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-011",
    "kart": 5,
    "soru": "\"Çantasında şunlar vardı ( ) defter, kalem ve pusula.\" cümlesinde ayraçlı yere hangi işaret getirilmelidir?",
    "siklar": [
     "Virgül",
     "İki nokta",
     "Üç nokta",
     "Noktalı virgül",
     "Kısa çizgi"
    ],
    "dogru": 1,
    "aciklama": "İki nokta, kendisinden sonra açıklama ya da örnek geleceğini gösterir.",
    "kaynak": "İki Nokta, Üç Nokta ve Kısa Çizgi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-012",
    "kart": 5,
    "soru": "Aşağıdakilerden hangisi üç noktanın kullanıldığı yerlerden biri değildir?",
    "siklar": [
     "Tamamlanmamış cümlenin sonunu göstermek",
     "Alıntıda atlanan bölümü belirtmek",
     "Söylenmek istenmeyen sözün yerini tutmak",
     "Özel ada gelen ekleri ayırmak",
     "Benzer örneklerin sürdüğünü göstermek"
    ],
    "dogru": 3,
    "aciklama": "Özel ada gelen çekim ekini kesme işareti ayırır.",
    "kaynak": "İki Nokta, Üç Nokta ve Kısa Çizgi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-013",
    "kart": 6,
    "soru": "Aşağıdaki cümlelerin hangisinde kesme işareti yanlış kullanılmıştır?",
    "siklar": [
     "Millî Eğitim Bakanlığı'na dilekçe verdi.",
     "Atatürk'ün sözünü okudu.",
     "TBMM'nin açılışını izledik.",
     "Cumhuriyet 1923'te ilan edildi.",
     "İzmir'e taşındılar."
    ],
    "dogru": 0,
    "aciklama": "Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz.",
    "kaynak": "Kesme İşareti, Tırnak ve Ayraç",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-014",
    "kart": 6,
    "soru": "Aşağıdaki cümlelerin hangisinde yazım yanlışı yoktur?",
    "siklar": [
     "Ankara'lı bir arkadaşım var.",
     "Konya ya yarın gideceğiz.",
     "Atatürk'çülük dersine girdi.",
     "Samsunda iki gün kaldık.",
     "Türkçenin kuralları çok düzenlidir."
    ],
    "dogru": 4,
    "aciklama": "Yapım ekinden sonra gelen ekler kesmeyle ayrılmaz. Türkçe sözcüğü yapım eki almıştır.",
    "kaynak": "Kesme İşareti, Tırnak ve Ayraç",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR2-015",
    "kart": 6,
    "soru": "\"Komutan ( ) Hazırlanın ( ) dedi.\" cümlesinde aynen aktarılan sözü göstermek için ayraçlı yerlere hangi işaret konmalıdır?",
    "siklar": [
     "Kısa çizgi",
     "Kesme işareti",
     "Tırnak işareti",
     "Ayraç",
     "Eğik çizgi"
    ],
    "dogru": 2,
    "aciklama": "Başkasından aynen alınan söz tırnak içine alınır.",
    "kaynak": "Kesme İşareti, Tırnak ve Ayraç",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tur3",
  "ad": "Cümlenin Ögeleri",
  "grup": "Türkçe ve Dil Bilgisi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Yüklem",
    "tarih": "Temel öge",
    "metin": "Yüklem, cümlenin en temel ögesidir. Cümledeki işi, durumu veya yargıyı bildirir. Yüklem olmadan cümle kurulmaz.\nTek bir yüklem ise başlı başına cümle olabilir. \"Geldim\" dediğimizde karşımızdaki bizi anlar. Öge bulmaya her zaman yüklemden başlanır, çünkü öbür bütün sorular yükleme sorulur. Yüklem genellikle sondadır, ama her zaman sonda durmaz.\nYüklemi sonda olan cümleye kurallı cümle denir. \"Geçti buradan bir yolcu\" cümlesi ise devriktir, çünkü yüklem baştadır. Yüklem eylem olabilir, ad da olabilir.\n\"Hava soğuktu\" cümlesinin yüklemi soğuktu sözcüğüdür ve bu bir ad cümlesidir. Yüklem birden fazla sözcükten de oluşabilir. \"Bu iş gözümü korkuttu\" cümlesinde deyim bütün olarak yüklemdir ve bölünmez. Tamlamalar da bölünmeden alınır.",
    "civi": "Yüklem trenin lokomotifidir, çünkü bütün vagonlar ona bağlanır. Soruya yüklemi bularak başlayın.",
    "gorsel": "tck/gk/tur3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Özne",
    "tarih": "Kim, ne",
    "metin": "Özne, yüklemin bildirdiği işi yapan ya da o durumda bulunan ögedir. Bulmak için yükleme kim veya ne sorusu sorulur. \"Nöbetçi kapıyı açtı\" cümlesinde açan kim diye sorarız ve cevap nöbetçi olur.\nÖzne cümlede açıkça yazılıysa buna gerçek özne denir. Bazen özne yazılmaz ve yüklemin ekinden anlaşılır. \"Erken kalktık\" cümlesinde özne bizdir.\nBuna gizli özne denir. Bir de sözde özne vardır. İşi yapan belli değilse ve eylem edilgen ise işten etkilenen varlık özne yerine geçer.\n\"Kapı açıldı\" cümlesinde kapı sözde öznedir, çünkü kapı kendini açmamıştır. Özne hâl eki almaz, yani kapıyı veya kapıda biçimindeki sözcük özne olamaz. Sınavda nesne ile özne karıştırılır. Önce özneyi bulursanız nesneyi özne sanmazsınız.",
    "civi": "Kim açtı sorusunun cevabı öznedir. Kapı açıldı cümlesinde açan belli değildir, bu yüzden kapı sözde öznedir.",
    "gorsel": "tck/gk/tur3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Nesne",
    "tarih": "Neyi, kimi, ne",
    "metin": "Nesne, öznenin yaptığı işten etkilenen ögedir. İki çeşidi vardır. Belirtili nesne ı, i, u, ü ekini alır ve yükleme neyi veya kimi sorusu sorularak bulunur. \"Çocuk camı kırdı\" cümlesinde neyi kırdı diye sorarız ve cevap camı olur.\nBelirtisiz nesne ise ek almaz ve ne sorusuyla bulunur. \"Babam gazete okuyor\" cümlesinde ne okuyor diye sorarız ve cevap gazete olur. Burada bir tuzak vardır. Özne de ne sorusuna cevap verir.\nBu yüzden önce özneyi bulun, sonra nesneyi arayın. Her yüklem nesne almaz. Uyumak, gelmek ve gülmek eylemleri neyi sorusuna cevap vermez. Bunlara geçişsiz eylem denir.\nNesne alan eyleme ise geçişli denir. Ad cümlesinde de nesne aranmaz. Nesne ile dolaylı tümleci ekinden ayırabilirsiniz. Nesnenin eki yalnız ı, i, u, ü olur.",
    "civi": "Neyi kırdı sorusu belirtili nesneyi, ne okuyor sorusu belirtisiz nesneyi bulur. Önce özneyi ayırın, sonra nesneyi arayın.",
    "gorsel": "tck/gk/tur3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Dolaylı Tümleç",
    "tarih": "Nereye, nerede, nereden",
    "metin": "Buna yer tamlayıcısı da denir. İşin nereye yöneldiğini, nerede yapıldığını veya nereden çıktığını bildirir. Yükleme nereye, nerede, nereden, kime, kimde ve kimden soruları sorulur.\nBu ögenin belirgin bir işareti vardır. E, de veya den eklerinden birini alır. \"Otobüs garajdan çıktı\" cümlesinde garajdan dolaylı tümleçtir.\n\"Akıl akıldan üstündür\" cümlesinde de akıldan sözcüğü dolaylı tümleçtir. Bu ekleri alan her sözcük dolaylı tümleç değildir. \"Sevinçten ağladı\" cümlesinde niçin sorusunun cevabı verilir, bu yüzden sevinçten zarf tümlecidir.\nYön sözcüklerinde kural çok açıktır. İçeri, dışarı, aşağı ve yukarı sözcükleri ek almazsa zarf tümleci olur. \"İçeri girdi\" cümlesi böyledir. Ek alırsa dolaylı tümleç olur ve \"İçeriye girdi\" cümlesi buna örnektir.",
    "civi": "İçeri girdi cümlesinde zarf tümleci, içeriye girdi cümlesinde dolaylı tümleç vardır. Farkı yaratan şey küçük bir ektir.",
    "gorsel": "tck/gk/tur3_4.webp"
   },
   {
    "no": 5,
    "baslik": "Zarf Tümleci",
    "tarih": "Nasıl, ne zaman, niçin, ne kadar",
    "metin": "Zarf tümleci, yüklemin anlamını durum, zaman, sebep, miktar veya yön bakımından tamamlar. Yükleme nasıl, ne zaman, niçin ve ne kadar soruları sorulur. \"Koşarak geldi\" cümlesinde nasıl geldi diye sorarız ve cevap koşarak olur.\n\"Sabah yola çıktık\" cümlesinde ne zaman sorusunun cevabı sabahtır. \"Yorgunluktan uyuyakaldı\" cümlesinde niçin sorusunun cevabı yorgunluktandır. \"Çok çalıştı\" cümlesinde ise çok sözcüğü miktar bildirir.\nYön sözcükleri ek almadan kullanılırsa onlar da zarf tümleci olur. \"Yukarı çıktı\" cümlesi buna örnektir. Bir cümlede birden fazla zarf tümleci bulunabilir.\n\"Dün akşam sessizce ayrıldı\" cümlesinde iki tane vardır. Biri zamanı, öbürü durumu bildirir. Ekine değil, sorduğunuz sorunun cevabına bakın. Çünkü aynı ek bazen yer, bazen sebep anlatır.",
    "civi": "Nasıl, ne zaman, niçin ve ne kadar soruları zarf tümlecini bulur. Yer soruyorsanız dolaylı tümleci bulursunuz.",
    "gorsel": "tck/gk/tur3_5.webp"
   },
   {
    "no": 6,
    "baslik": "Ögelere Ayırma Yöntemi",
    "tarih": "Adım adım çözüm",
    "metin": "Önce yüklemi bulun. Sonra kim veya ne sorusuyla özneyi bulun. Üçüncü adımda neyi, kimi veya ne sorusuyla nesneyi arayın.\nDördüncü adımda nereye, nerede ve nereden sorularını sorun. En sonda nasıl, ne zaman ve niçin sorularını sorun. Bir örnek çözelim. \"Komutan dün birliği meydanda topladı\" cümlesinde yüklem topladı sözcüğüdür.\nToplayan komutandır, demek ki özne komutandır. Neyi topladı sorusunun cevabı birliği olur ve bu belirtili nesnedir. Nerede sorusunun cevabı meydanda olur ve bu dolaylı tümleçtir.\nNe zaman sorusunun cevabı dündür ve bu zarf tümlecidir. Tamlamaları ve deyimleri bölmeyin. \"Evin kapısı kırıldı\" cümlesinde özne yalnız kapı değildir, evin kapısı sözüdür. Şıkta sıralama istenirse ögeleri cümledeki yerlerine göre yazın.",
    "civi": "Yüklem, özne, nesne, yer, zaman sırasıyla sorun. Tamlamayı hiçbir zaman ortadan bölmeyin.",
    "gorsel": "tck/gk/tur3_6.webp"
   }
  ],
  "karisan": [
   [
    "İçeri girdi",
    "Zarf tümleci",
    "Dolaylı tümleç"
   ],
   [
    "İçeriye girdi",
    "Dolaylı tümleç",
    "Zarf tümleci"
   ],
   [
    "Kapı açıldı",
    "Kapı, sözde öznedir",
    "Kapı, nesnedir"
   ],
   [
    "Sevinçten ağladı",
    "Zarf tümleci",
    "Dolaylı tümleç"
   ],
   [
    "Gazete okuyor",
    "Belirtisiz nesne",
    "Özne"
   ],
   [
    "Cümlenin en temel ögesi",
    "Yüklem",
    "Özne"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TUR3-001",
    "kart": 1,
    "soru": "\"Hava bugün soğuktu.\" cümlesinin yüklemi aşağıdakilerden hangisidir?",
    "siklar": [
     "hava",
     "bugün",
     "soğuktu",
     "hava bugün",
     "bugün soğuktu"
    ],
    "dogru": 2,
    "aciklama": "Yargıyı bildiren sözcük soğuktu sözcüğüdür. Cümle, yüklemi ad olan bir ad cümlesidir.",
    "kaynak": "Yüklem",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-002",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerden hangisi devrik bir cümledir?",
    "siklar": [
     "Geçti buradan bir yolcu.",
     "Çocuklar bahçede oynuyor.",
     "Yarın köye gideceğiz.",
     "Bu kitabı çok sevdim.",
     "Nöbetçi kapıyı kapattı."
    ],
    "dogru": 0,
    "aciklama": "Yüklem olan geçti sözcüğü cümlenin başındadır.",
    "kaynak": "Yüklem",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-003",
    "kart": 2,
    "soru": "\"Camlar dün akşam silindi.\" cümlesinin öznesiyle ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Camlar sözcüğü gerçek öznedir.",
     "Cümlenin gizli öznesi vardır.",
     "Akşam sözcüğü öznedir.",
     "Camlar sözcüğü belirtisiz nesnedir.",
     "Camlar sözcüğü sözde öznedir."
    ],
    "dogru": 4,
    "aciklama": "Silen kişi belli değildir. İşten etkilenen camlar, özne yerine geçmiştir.",
    "kaynak": "Özne",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-004",
    "kart": 2,
    "soru": "Aşağıdaki cümlelerin hangisinde özne cümlede yazılmamış, yüklemin ekinden anlaşılmaktadır?",
    "siklar": [
     "Çiçekler erken açtı.",
     "Akşam eve geç döndük.",
     "Yağmur hızla yağıyor.",
     "Kardeşim yarın gelecek.",
     "Asker mektubu okudu."
    ],
    "dogru": 1,
    "aciklama": "Döndük yüklemindeki ek, öznenin biz olduğunu gösterir.",
    "kaynak": "Özne",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-005",
    "kart": 3,
    "soru": "\"Dedem her sabah gazete okur.\" cümlesindeki \"gazete\" sözcüğünün görevi aşağıdakilerden hangisidir?",
    "siklar": [
     "Özne",
     "Belirtili nesne",
     "Zarf tümleci",
     "Belirtisiz nesne",
     "Dolaylı tümleç"
    ],
    "dogru": 3,
    "aciklama": "Ne okur sorusunun cevabıdır ve hâl eki almamıştır.",
    "kaynak": "Nesne",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-006",
    "kart": 3,
    "soru": "Aşağıdaki cümlelerin hangisinde belirtili nesne vardır?",
    "siklar": [
     "Çocuk camı kırdı.",
     "Annem çorba pişirdi.",
     "Çocuk odasında uyudu.",
     "Yolcular otobüse bindi.",
     "Babam geç geldi."
    ],
    "dogru": 0,
    "aciklama": "Neyi kırdı sorusunun cevabı camı sözcüğüdür.",
    "kaynak": "Nesne",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-007",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde yön bildiren sözcük dolaylı tümleç görevindedir?",
    "siklar": [
     "Kedi yukarı tırmandı.",
     "Çocuklar dışarı çıktı.",
     "Yaşlı adam dışarıya baktı.",
     "Araba geri gitti.",
     "Asansör aşağı indi."
    ],
    "dogru": 2,
    "aciklama": "Dışarı sözcüğü yönelme eki alarak dolaylı tümleç olmuştur. Öbürleri ek almadığı için zarf tümlecidir.",
    "kaynak": "Dolaylı Tümleç",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-008",
    "kart": 4,
    "soru": "\"Akıl akıldan üstündür.\" cümlesinin ögeleri sırasıyla hangi seçenekte doğru verilmiştir?",
    "siklar": [
     "Özne, zarf tümleci, yüklem",
     "Özne, nesne, yüklem",
     "Zarf tümleci, özne, yüklem",
     "Özne, dolaylı tümleç, yüklem",
     "Nesne, dolaylı tümleç, yüklem"
    ],
    "dogru": 3,
    "aciklama": "Üstün olan ilk akıl sözcüğüdür ve öznedir. Akıldan sözcüğü ayrılma eki almış dolaylı tümleçtir.",
    "kaynak": "Dolaylı Tümleç",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-009",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde dolaylı tümleç yoktur?",
    "siklar": [
     "Kitabı rafa koydu.",
     "Sabah erkenden yola koyulduk.",
     "Bahçede iki ağaç var.",
     "Haberi komşudan öğrendim.",
     "Okuldan yeni döndü."
    ],
    "dogru": 1,
    "aciklama": "Yola koyulmak bir deyimdir ve bütün olarak yüklemdir. Sabah erkenden sözü zarf tümlecidir.",
    "kaynak": "Dolaylı Tümleç",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-010",
    "kart": 5,
    "soru": "\"Soğuktan elleri morarmıştı.\" cümlesindeki \"soğuktan\" sözcüğünün görevi aşağıdakilerden hangisidir?",
    "siklar": [
     "Dolaylı tümleç",
     "Özne",
     "Belirtili nesne",
     "Yüklem",
     "Zarf tümleci"
    ],
    "dogru": 4,
    "aciklama": "Niçin morarmıştı sorusunun cevabıdır. Yer değil, sebep bildirir.",
    "kaynak": "Zarf Tümleci",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-011",
    "kart": 5,
    "soru": "Aşağıdaki cümlelerin hangisinde zarf tümleci yüklemi durum yönünden tamamlamıştır?",
    "siklar": [
     "Yolcu sessizce oturdu.",
     "Dün köye gittik.",
     "Bugün çok çalıştı.",
     "Akşam misafir gelecek.",
     "Aşağı indi."
    ],
    "dogru": 0,
    "aciklama": "Nasıl oturdu sorusunun cevabı sessizce sözcüğüdür.",
    "kaynak": "Zarf Tümleci",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-012",
    "kart": 6,
    "soru": "\"Komutan birliği meydanda topladı.\" cümlesinin ögeleri sırasıyla hangi seçenekte doğru verilmiştir?",
    "siklar": [
     "Özne, dolaylı tümleç, belirtili nesne, yüklem",
     "Özne, belirtisiz nesne, zarf tümleci, yüklem",
     "Nesne, özne, dolaylı tümleç, yüklem",
     "Özne, belirtili nesne, zarf tümleci, yüklem",
     "Özne, belirtili nesne, dolaylı tümleç, yüklem"
    ],
    "dogru": 4,
    "aciklama": "Toplayan komutandır. Neyi sorusunun cevabı birliği, nerede sorusunun cevabı meydandadır.",
    "kaynak": "Ögelere Ayırma Yöntemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-013",
    "kart": 6,
    "soru": "\"Köyün eski çeşmesi dün onarıldı.\" cümlesinin öznesi aşağıdakilerden hangisidir?",
    "siklar": [
     "Çeşmesi",
     "Eski çeşmesi",
     "Köyün eski çeşmesi",
     "Dün",
     "Köyün"
    ],
    "dogru": 2,
    "aciklama": "Tamlamalar öge bulunurken bölünmez. Onarılan şey köyün eski çeşmesidir.",
    "kaynak": "Ögelere Ayırma Yöntemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-014",
    "kart": 6,
    "soru": "Bir cümleyi ögelerine ayırırken önce aşağıdakilerden hangisi bulunmalıdır?",
    "siklar": [
     "Özne",
     "Yüklem",
     "Belirtili nesne",
     "Zarf tümleci",
     "Dolaylı tümleç"
    ],
    "dogru": 1,
    "aciklama": "Öbür ögeleri bulduran bütün sorular yükleme sorulur.",
    "kaynak": "Ögelere Ayırma Yöntemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR3-015",
    "kart": 3,
    "soru": "Aşağıdaki cümlelerin hangisinin yüklemi nesne almaz?",
    "siklar": [
     "Annem yemek yaptı.",
     "Öğrenci soruyu çözdü.",
     "Usta duvarı boyadı.",
     "Bebek bütün gece uyudu.",
     "Çocuk şarkı söyledi."
    ],
    "dogru": 3,
    "aciklama": "Uyumak geçişsiz bir eylemdir. Neyi uyudu sorusu anlamlı olmaz.",
    "kaynak": "Nesne",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tur4",
  "ad": "Sözcükte ve Cümlede Anlam",
  "grup": "Türkçe ve Dil Bilgisi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Gerçek, Mecaz ve Terim Anlam",
    "tarih": "Sözcüğün anlamları",
    "metin": "Gerçek anlam, sözcüğün akla ilk gelen anlamıdır. \"Ocakta su kaynıyor\" cümlesinde kaynamak gerçek anlamdadır. Sözcük zamanla buna bağlı yeni anlamlar kazanabilir.\n\"Şişenin ağzı\" sözündeki ağız yan anlamdadır, çünkü biçim benzerliği sürer. Mecaz anlamda ise sözcük gerçek anlamından bütünüyle uzaklaşır. \"Bana çok soğuk davrandı\" cümlesinde hava ya da buz yoktur. Soğuk burada ilgisiz demektir.\nTerim anlam, bir bilim, sanat veya meslek dalına özgü anlamdır. \"Üçgenin iki kenarı eşittir\" cümlesinde kenar bir matematik terimidir. Doğru şıkkı bulmak için kendinize iki soru sorun.\nBu şeyi görebilir ya da dokunabilir miyim? Cevap evetse anlam çoğunlukla gerçektir. Bu söz yalnız bir meslekte mi böyle kullanılıyor? Cevap evetse sözcük terimdir.",
    "civi": "Elinizi yakan soğuk gerçektir, yüzünüze gülmeyen insanın soğukluğu mecazdır. Meslek dilindeki özel anlam ise terimdir.",
    "gorsel": "tck/gk/tur4_1.webp"
   },
   {
    "no": 2,
    "baslik": "Eş, Zıt, Yakın ve Sesteş Sözcükler",
    "tarih": "Sözcükler arası ilişki",
    "metin": "Yazılışı farklı, anlamı aynı olan sözcüklere eş anlamlı ya da anlamdaş denir. Siyah ile kara, öğrenci ile talebe, yıl ile sene böyledir. Bunlar cümlede birbirinin yerine geçebilir.\nYakın anlamlı sözcükler ise birbirine benzer, ama tam aynı değildir. Bıkmak ile usanmak buna örnektir. Zıt anlamlı sözcükler birbirinin karşıtıdır. Uzun ile kısa, gelmek ile gitmek zıttır.\nBurada bir tuzak vardır. Olumsuzluk zıtlık değildir. Gelmek sözcüğünün zıttı gelmemek değil, gitmektir. Sesteş sözcüklerin yazılışı aynıdır, ama anlamları arasında hiçbir bağ yoktur.\nYüz sözcüğü hem sayı hem çehredir. Gül hem çiçektir hem gülmek eylemidir. Anlamlar arasında bir bağ varsa sözcük sesteş değildir. Kapının kolu ile insanın kolu arasında benzerlik bulunur, bu yüzden kol sesteş sayılmaz.",
    "civi": "Sesteş sözcüklerin yalnız yazılışı aynıdır, anlamları birbirine yabancıdır. Gelmek sözcüğünün zıttı gitmektir, gelmemek değildir.",
    "gorsel": "tck/gk/tur4_2.webp"
   },
   {
    "no": 3,
    "baslik": "Deyim ve Atasözü",
    "tarih": "Kalıplaşmış sözler",
    "metin": "İkisi de kalıplaşmıştır ve sözcükleri değiştirilemez. Atasözü bir öğüt verir ya da genel bir kural söyler. Tam bir cümledir ve herkes için geçerlidir. \"Damlaya damlaya göl olur\" sözü böyledir.\nDeyim ise öğüt vermez, bir durumu etkili biçimde anlatır. \"Göz boyamak\" ve \"etekleri zil çalmak\" böyledir. Deyimler genellikle mek, mak ile biter ve kişiye göre çekilir. \"Eteklerim zil çaldı\" diyebiliriz.\nAtasözünü ise çekemeyiz. \"Damladım göl oldum\" demeyiz. Pratik yol şudur. Söz size ne yapmanız gerektiğini öğretiyorsa atasözüdür.\nYalnız bir hâli resmediyorsa deyimdir. Deyimlerin çoğu mecaz anlamlıdır. Hepsi mecaz değildir. \"Yükte hafif pahada ağır\" gibi bazı deyimler gerçek anlamını korur.",
    "civi": "Atasözü öğüt verir ve çekilmez, deyim bir hâli anlatır ve çekilir. Nine öğüdü duyduğunuzda atasözünü hatırlayın.",
    "gorsel": "tck/gk/tur4_3.webp"
   },
   {
    "no": 4,
    "baslik": "Neden, Amaç ve Koşul Cümleleri",
    "tarih": "Cümlede anlam ilişkisi",
    "metin": "Neden sonuç cümlesinde bir iş, daha önce olan bir sebepten doğar. \"Yağmur yağdığı için maç ertelendi\" cümlesinde yağmur yağmış ve sonuç ortaya çıkmıştır. Amaç sonuç cümlesinde ise iş bir hedef için yapılır.\nO hedef henüz gerçekleşmemiştir. \"Sınavı kazanmak için çalışıyor\" cümlesi böyledir. Ayırmak için cümleye amacıyla sözünü koyun. Cümle anlamlı kalıyorsa amaç vardır.\n\"Kazanmak amacıyla çalışıyor\" denebilir. \"Yağmur yağmak amacıyla\" denemez, çünkü orada neden vardır. Koşul cümlesinde bir işin olması başka bir işe bağlıdır.\n\"Erken gelirsen birlikte gideriz\" cümlesinde gitmek, erken gelmeye bağlanmıştır. Koşul anlamını genellikle sa, se eki verir. Ama üzere, yeter ki ve mi sözcükleri de koşul kurabilir. \"Akşam getirmek üzere alabilirsin\" cümlesi buna örnektir.",
    "civi": "Sebep geride kalmıştır, amaç ileride durur. Amacıyla sözü cümleye uyuyorsa amaç cümlesidir.",
    "gorsel": "tck/gk/tur4_4.webp"
   },
   {
    "no": 5,
    "baslik": "Öznel, Nesnel ve Örtülü Anlam",
    "tarih": "Cümlede yargı",
    "metin": "Nesnel yargı herkese göre aynıdır ve kanıtlanabilir. \"Ağrı Dağı 5137 metredir\" cümlesi nesneldir, çünkü ölçülebilir. Öznel yargı ise kişinin beğenisini ve duygusunu taşır. \"Ağrı Dağı çok etkileyicidir\" cümlesi özneldir, çünkü bunu herkes aynı biçimde düşünmeyebilir.\nGüzel, sıkıcı, harika ve en iyisi gibi sözler öznelliği ele verir. Örtülü anlam, cümlede açıkça söylenmeyen ama anlaşılan yargıdır. \"Ahmet de sınavı kazandı\" cümlesinden başkalarının da kazandığını anlarız. \"Artık geç kalmıyor\" cümlesinden eskiden geç kaldığını anlarız.\nDe, artık, yine, bile ve hâlâ sözcükleri örtülü anlamı taşır. Soruda çıkarılabilir yargı isteniyorsa cümlenin dışına taşmayın. Yazılmayan bir bilgiyi kendi hayalinizden eklemeyin. Cümle ne kadar diyorsa siz de o kadarını seçin.",
    "civi": "Metreyle ölçülen yargı nesnel, gönülle ölçülen yargı özneldir. De, artık ve bile sözcükleri örtülü anlamı fısıldar.",
    "gorsel": "tck/gk/tur4_5.webp"
   },
   {
    "no": 6,
    "baslik": "Paragrafta Anlam",
    "tarih": "Ana düşünce ve yardımcı düşünce",
    "metin": "Önce soru kökünü okuyun, sonra paragrafa geçin. Böylece metinde ne aradığınızı bilirsiniz. Konu, paragrafta neden söz edildiğidir.\nAna düşünce ise yazarın asıl söylemek istediğidir. Konuyu bir iki sözcük anlatır, ana düşünceyi bir cümle anlatır. Ana düşünce çoğu zaman ilk ya da son cümlede durur.\nAma, oysa, kısacası ve bu yüzden gibi sözlerden sonrasına dikkat edin, çünkü yazar asıl sözünü orada söyler. Değinilmemiştir diye soran sorularda şıkları tek tek metinde arayın ve bulduklarınızı eleyin. Akışı bozan cümlede konu birden değişir.\nBoşluk doldururken öncesini ve sonrasını birlikte okuyun. Olumsuz sorulara ayrıca dikkat edin. Hangisi söylenemez sorusunda doğru şıkkı görünce işaretleyen çok kişi vardır. Kendi bilginizi değil, yazarın söylediğini işaretleyin.",
    "civi": "Önce soruyu, sonra paragrafı okuyun. Yazar asıl sözünü çoğunlukla ilk ya da son cümlede söyler.",
    "gorsel": "tck/gk/tur4_6.webp"
   }
  ],
  "karisan": [
   [
    "Gelmek sözcüğünün zıttı",
    "Gitmek",
    "Gelmemek"
   ],
   [
    "Etekleri zil çalmak",
    "Deyim",
    "Atasözü"
   ],
   [
    "Kazanmak için çalışıyor",
    "Amaç sonuç",
    "Neden sonuç"
   ],
   [
    "Yağmur yağdığı için ertelendi",
    "Neden sonuç",
    "Amaç sonuç"
   ],
   [
    "Kapının kolu, insanın kolu",
    "Yan anlam",
    "Sesteş"
   ],
   [
    "Paragrafta neden söz edildiği",
    "Konu",
    "Ana düşünce"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TUR4-001",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde \"soğuk\" sözcüğü mecaz anlamda kullanılmıştır?",
    "siklar": [
     "Soğuk suyla elini yıkadı.",
     "Bizi kapıda soğuk bir bakışla karşıladı.",
     "Bu yıl kış çok soğuk geçti.",
     "Soğuk havada dışarı çıkmadı.",
     "Dolaptan soğuk ayran aldı."
    ],
    "dogru": 1,
    "aciklama": "Soğuk bakış ilgisiz, sevgisiz bakış demektir. Öbür cümlelerde ısı düşüklüğü anlatılır.",
    "kaynak": "Gerçek, Mecaz ve Terim Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-002",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde \"kenar\" sözcüğü terim anlamında kullanılmıştır?",
    "siklar": [
     "Arabayı yolun kenarına çekti.",
     "Kâğıdın kenarını kıvırdı.",
     "Denizin kenarında oturduk.",
     "Masanın kenarı çizilmiş.",
     "Karenin dört kenarı birbirine eşittir."
    ],
    "dogru": 4,
    "aciklama": "Kare ile birlikte kullanılan kenar sözcüğü bir geometri terimidir.",
    "kaynak": "Gerçek, Mecaz ve Terim Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-003",
    "kart": 2,
    "soru": "Yazılışları ve okunuşları farklı, anlamları aynı olan sözcüklere ne ad verilir?",
    "siklar": [
     "Eş anlamlı sözcükler",
     "Sesteş sözcükler",
     "Zıt anlamlı sözcükler",
     "Terim anlamlı sözcükler",
     "Yan anlamlı sözcükler"
    ],
    "dogru": 0,
    "aciklama": "Siyah ile kara, yıl ile sene eş anlamlıdır.",
    "kaynak": "Eş, Zıt, Yakın ve Sesteş Sözcükler",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-004",
    "kart": 2,
    "soru": "Aşağıdaki sözcüklerden hangisi sesteş bir sözcüktür?",
    "siklar": [
     "Kalem",
     "Masa",
     "Pencere",
     "Yüz",
     "Deniz"
    ],
    "dogru": 3,
    "aciklama": "Yüz sözcüğü hem sayıyı hem çehreyi hem de yüzmek eylemini karşılar. Bu anlamlar arasında bağ yoktur.",
    "kaynak": "Eş, Zıt, Yakın ve Sesteş Sözcükler",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-005",
    "kart": 2,
    "soru": "Aşağıdaki sözcük çiftlerinden hangisi zıt anlamlıdır?",
    "siklar": [
     "Gelmek, gelmemek",
     "Sağlam, sağlamsız",
     "Cömert, cimri",
     "Yıl, sene",
     "Bıkmak, usanmak"
    ],
    "dogru": 2,
    "aciklama": "Bir sözcüğün olumsuzu onun zıttı değildir. Cömert ile cimri birbirinin karşıtıdır.",
    "kaynak": "Eş, Zıt, Yakın ve Sesteş Sözcükler",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-006",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi atasözüdür?",
    "siklar": [
     "Göz boyamak",
     "Etekleri zil çalmak",
     "Ateş püskürmek",
     "Kulak misafiri olmak",
     "Sakla samanı, gelir zamanı."
    ],
    "dogru": 4,
    "aciklama": "Söz, tutumlu olmayı öğütler ve tam bir yargı bildirir. Öbürleri deyimdir.",
    "kaynak": "Deyim ve Atasözü",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-007",
    "kart": 3,
    "soru": "Aşağıdaki cümlelerin hangisinde deyim kullanılmıştır?",
    "siklar": [
     "Zili üç kez çaldı.",
     "Haberi duyunca etekleri zil çaldı.",
     "Eteğini terziye verdi.",
     "Okulun zili bozulmuş.",
     "Haberi radyodan duydu."
    ],
    "dogru": 1,
    "aciklama": "Etekleri zil çalmak, çok sevinmek anlamına gelen bir deyimdir.",
    "kaynak": "Deyim ve Atasözü",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-008",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde amaç sonuç ilişkisi vardır?",
    "siklar": [
     "Hasta olduğu için gelmedi.",
     "Yol kapalı olduğundan geri döndük.",
     "Sınava hazırlanmak için erken kalkıyor.",
     "Çok yorulduğu için uyudu.",
     "Elektrik kesildiği için film yarım kaldı."
    ],
    "dogru": 2,
    "aciklama": "Cümle hazırlanmak amacıyla biçiminde söylenebilir. Öbürlerinde gerçekleşmiş bir sebep vardır.",
    "kaynak": "Neden, Amaç ve Koşul Cümleleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-009",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde koşul anlamı vardır?",
    "siklar": [
     "Yarın getirmek üzere kitabı alabilirsin.",
     "Seni görmek üzere geldim.",
     "Güneş batmak üzere.",
     "Yağmurdan dolayı geç kaldık.",
     "Kitabı dün geri verdi."
    ],
    "dogru": 0,
    "aciklama": "Kitabı alma izni, yarın getirme koşuluna bağlanmıştır.",
    "kaynak": "Neden, Amaç ve Koşul Cümleleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-010",
    "kart": 5,
    "soru": "Aşağıdaki cümlelerden hangisi nesnel bir yargı bildirir?",
    "siklar": [
     "Van Gölü insana huzur verir.",
     "En güzel gün batımı Van'da izlenir.",
     "Van kahvaltısı çok lezzetlidir.",
     "Van Gölü, Türkiye'nin en büyük gölüdür.",
     "Van'ın havası başka yerde bulunmaz."
    ],
    "dogru": 3,
    "aciklama": "Göllerin yüz ölçümü ölçülebilir, bu yüzden yargı kanıtlanabilir.",
    "kaynak": "Öznel, Nesnel ve Örtülü Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-011",
    "kart": 5,
    "soru": "\"Ali artık sigara içmiyor.\" cümlesinden kesin olarak aşağıdakilerden hangisi çıkarılabilir?",
    "siklar": [
     "Ali hastalandığı için sigarayı bıraktı.",
     "Ali eskiden sigara içiyordu.",
     "Ali'nin arkadaşları da sigarayı bıraktı.",
     "Ali bir daha hiç sigara içmeyecek.",
     "Ali sigarayı doktor istediği için bıraktı."
    ],
    "dogru": 1,
    "aciklama": "Artık sözcüğü, durumun eskiden farklı olduğunu anlatır. Sebep ve gelecek hakkında bilgi yoktur.",
    "kaynak": "Öznel, Nesnel ve Örtülü Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-012",
    "kart": 5,
    "soru": "Aşağıdaki cümlelerden hangisi öznel bir yargıdır?",
    "siklar": [
     "Roman üç bölümden oluşuyor.",
     "Roman ilk kez 1925'te basıldı.",
     "Romanın kahramanı bir öğretmendir.",
     "Roman iki yüz kırk sayfadır.",
     "Romanın en başarılı bölümü son bölümdür."
    ],
    "dogru": 4,
    "aciklama": "Başarılı olma, okuyandan okuyana değişen bir beğeni yargısıdır.",
    "kaynak": "Öznel, Nesnel ve Örtülü Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-013",
    "kart": 6,
    "soru": "\"Kitap okumak sözcük dağarcığını genişletir. Düşünceleri düzenli anlatmayı öğretir. Kısacası okuyan insan kendini daha iyi ifade eder.\" parçasının ana düşüncesi aşağıdakilerden hangisidir?",
    "siklar": [
     "Kitap okumak boş zamanı değerlendirir.",
     "Sözcük dağarcığı yalnız okulda gelişir.",
     "Okumak, insanın kendini anlatma gücünü artırır.",
     "Herkes her gün kitap okumalıdır.",
     "Düzenli düşünen insanlar yazar olur."
    ],
    "dogru": 2,
    "aciklama": "Yazar kısacası sözünden sonra asıl yargısını söylemiştir.",
    "kaynak": "Paragrafta Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-014",
    "kart": 6,
    "soru": "\"(I) Zeytin ağacı uzun ömürlüdür. (II) Bin yıldan çok yaşayan örnekleri vardır. (III) Kuraklığa da dayanıklıdır. (IV) Kahvaltıda peynir yemek kemikleri güçlendirir. (V) Bu yüzden Akdeniz ikliminde yaygındır.\" parçasında anlatımın akışını bozan cümle hangisidir?",
    "siklar": [
     "I",
     "II",
     "III",
     "IV",
     "V"
    ],
    "dogru": 3,
    "aciklama": "Öbür cümleler zeytin ağacını anlatır. Dördüncü cümlede konu birden peynire geçmiştir.",
    "kaynak": "Paragrafta Anlam",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR4-015",
    "kart": 6,
    "soru": "Bir paragrafın konusu ile ana düşüncesi arasındaki fark aşağıdakilerin hangisinde doğru verilmiştir?",
    "siklar": [
     "Konu neden söz edildiğini, ana düşünce asıl söylenmek isteneni bildirir.",
     "Konu son cümlede, ana düşünce başlıkta bulunur.",
     "Konu yargı bildirir, ana düşünce tek sözcüktür.",
     "Konu yazarın görüşü, ana düşünce verdiği örnektir.",
     "Konu ile ana düşünce aynı şeydir."
    ],
    "dogru": 0,
    "aciklama": "Konu birkaç sözcükle, ana düşünce ise bir yargı cümlesiyle anlatılır.",
    "kaynak": "Paragrafta Anlam",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tur5",
  "ad": "Anlatım Bozuklukları",
  "grup": "Türkçe ve Dil Bilgisi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Gereksiz Sözcük Kullanımı",
    "tarih": "Anlama dayalı bozukluk",
    "metin": "Bir sözcük cümleden çıkarıldığında anlam daralmıyorsa o sözcük fazladır. \"Buz gibi soğuk suda yıkandık\" cümlesine bakalım. Buz gibi sözü zaten çok soğuk demektir.\nSoğuk sözcüğü ikinci kez söylenmiş olur. Doğrusu \"Buz gibi suda yıkandık\" biçimidir. \"Kendi özgeçmişini anlattı\" cümlesinde de kendi sözcüğü fazladır, çünkü özgeçmiş zaten kişinin kendi geçmişidir.\n\"Yaya yürüdü\" ve \"geri iade etti\" sözleri de aynı hatayı taşır. Yürümek yaya olur, iade etmek geri vermektir. \"Yaklaşık on kişi kadar\" sözünde hem yaklaşık hem kadar kullanılmıştır.\nBirini atmak gerekir. Bu soruları çözmek için şıklardaki sözcüğü cümleden çıkarıp okuyun. Anlam aynı kalıyorsa doğru yere bastınız demektir. Anlam eksiliyorsa sözcük gereklidir.",
    "civi": "Buz gibi su zaten soğuktur, soğuk sözcüğü fazladan yüktür. Çıkarınca anlam değişmiyorsa sözcük gereksizdir.",
    "gorsel": "tck/gk/tur5_1.webp"
   },
   {
    "no": 2,
    "baslik": "Yanlış Anlamda Kullanılan Sözcük",
    "tarih": "Sözcük seçimi",
    "metin": "Bazı sözcükler birbirine yakın durur, ama yerleri farklıdır. Sağlamak olumlu sonuçlar için kullanılır. \"Başarmamı sen sağladın\" diyebiliriz. \"Hata yapmamı sen sağladın\" diyemeyiz.\nKötü sonuçta neden olmak ya da yol açmak denir. Bunun tersi de yanlıştır. \"Başarılı olmasına neden oldu\" yerine \"başarılı olmasını sağladı\" denir. Şans ile olasılık da karıştırılır.\n\"Yağmur yağma şansı\" ifadesinde olasılık sözcüğü daha uygundur. \"Kaza geçirme şansı yüksek\" demek ise açıkça yanlıştır, çünkü şans iyi şeyler için söylenir. Azımsamak ile küçümsemek de farklıdır. Azımsamak sayıyla, küçümsemek değerle ilgilidir.\nEkili ile dikili sözcükleri de böyledir. Buğday ekilir, ağaç dikilir. Çekingen ile çekimser sözcükleri de ayrıdır. Çekingen utangaç demektir, çekimser ise oy kullanırken taraf tutmayan demektir.",
    "civi": "Sağlamak iyi sonuca, neden olmak kötü sonuca yakışır. Buğday ekilir, fidan dikilir.",
    "gorsel": "tck/gk/tur5_2.webp"
   },
   {
    "no": 3,
    "baslik": "Çelişen ve Yanlış Yerdeki Sözcük",
    "tarih": "Anlam belirsizliği",
    "metin": "Bir cümlede hem kesinlik hem olasılık bildiren söz bulunursa çelişki doğar. \"Kesinlikle gelebilir\" cümlesi böyledir. Kesinlikle sözü şüphe bırakmaz, gelebilir sözü ise şüphe taşır. \"Eminim belki unutmuştur\" cümlesinde de aynı hata vardır.\n\"Tam üç yıl kadar bekledi\" cümlesi de bozuktur, çünkü tam ile kadar birbirini yalanlar. İkinci sorun sözcüğün yeridir. \"Yeni işe başlayan memur geldi\" cümlesinde yeni olan iş midir, yoksa memur mu yeni başlamıştır? Doğrusu \"İşe yeni başlayan memur geldi\" biçimidir.\n\"Çok başım ağrıyor\" cümlesi de \"Başım çok ağrıyor\" olmalıdır. Zamir eksikliği de belirsizlik yaratır. \"Geldiğini duydum\" cümlesinde gelen sen misin, o mu belli değildir. Onun ya da senin sözcüğü eklenirse cümle düzelir.",
    "civi": "Kesinlikle ile belki aynı cümlede oturmaz. Sözcük, nitelediği sözcüğün hemen önünde durmalıdır.",
    "gorsel": "tck/gk/tur5_3.webp"
   },
   {
    "no": 4,
    "baslik": "Öge Eksikliği",
    "tarih": "Yapıya dayalı bozukluk",
    "metin": "Bu hata en çok sıralı ve bağlı cümlelerde görülür. İki yüklem vardır, ama ortak sanılan öge yalnız birine uyar. \"Onu çok sever ve her gün telefon ederdi\" cümlesini inceleyelim. Onu sever doğrudur.\nOnu telefon ederdi ise yanlıştır, çünkü telefon etmek kime diye sorar. Doğrusu \"Onu çok sever ve ona her gün telefon ederdi\" olur. Burada dolaylı tümleç eksiktir. Özne de eksik olabilir.\n\"Herkes ona kızıyor, konuşmak istemiyordu\" cümlesinde ikinci yüklem herkes sözcüğüne uymaz. Hiç kimse konuşmak istemiyordu demek gerekir. Yüklem eksikliği de vardır. \"Yemekleri az, çayı hiç içmedi\" cümlesinde yemek içilmez.\nAz yedi eklenmelidir. Çözüm yolu her yüklemi ayrı ayrı sınamaktır. Baştaki ögeyi iki yüklemin önüne de koyun ve sesli okuyun. Uymayan yerde eksik öge vardır.",
    "civi": "Baştaki ögeyi her yüklemin önüne ayrı ayrı koyun. Uymadığı yerde bir öge eksiktir.",
    "gorsel": "tck/gk/tur5_4.webp"
   },
   {
    "no": 5,
    "baslik": "Özne Yüklem Uyumu ve Çatı",
    "tarih": "Yapıya dayalı bozukluk",
    "metin": "Önce tekillik ve çoğulluk uyumuna bakalım. İnsan çoğul özneyse yüklem tekil de çoğul da olabilir. \"Çocuklar geldi\" ve \"Çocuklar geldiler\" doğrudur.\nHayvan, bitki ve cansız varlıklar çoğul özneyse yüklem tekil olur. \"Kuşlar uçtular\" yerine \"Kuşlar uçtu\" denir. Kişi uyumu da önemlidir. Öznede ben varsa yüklem biz olur.\n\"Ahmet ve ben gittim\" yanlıştır, doğrusu \"Ahmet ve ben gittik\" biçimidir. Öznede sen ve o varsa yüklem siz olur. Olumlu ve olumsuz uyum da vardır.\nHiçbiri ve hiç kimse sözleri olumsuz yüklem ister. Çatı uyuşmazlığında bir eylem etken, öbürü edilgen kalır. \"Kapıyı kapatıp gidildi\" cümlesi bozuktur. Ya \"Kapı kapatılıp gidildi\" ya da \"Kapıyı kapatıp gitti\" denmelidir.",
    "civi": "Kuşlar uçtu deriz, uçtular demeyiz. Ahmet ve ben varsa yüklem biz olur ve gittik deriz.",
    "gorsel": "tck/gk/tur5_5.webp"
   }
  ],
  "karisan": [
   [
    "Buz gibi soğuk su",
    "Gereksiz sözcük",
    "Yanlış yerde sözcük"
   ],
   [
    "Hata yapmamı sen sağladın",
    "Sözcük yanlış anlamda",
    "Gereksiz sözcük"
   ],
   [
    "Kesinlikle gelebilir",
    "Çelişen sözcükler",
    "Öge eksikliği"
   ],
   [
    "Onu sever, telefon ederdi",
    "Dolaylı tümleç eksik",
    "Özne eksik"
   ],
   [
    "Kapıyı kapatıp gidildi",
    "Çatı uyuşmazlığı",
    "Kişi uyuşmazlığı"
   ],
   [
    "Kuşlar uçtu, kuşlar uçtular",
    "Doğru olan uçtu",
    "Doğru olan uçtular"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TUR5-001",
    "kart": 1,
    "soru": "\"Buz gibi akan soğuk suda yüzümüzü yıkadık.\" cümlesindeki anlatım bozukluğu nasıl giderilir?",
    "siklar": [
     "\"Yüzümüzü\" yerine \"kendimizi\" denerek",
     "\"Soğuk\" sözcüğü cümleden çıkarılarak",
     "\"Akan\" sözcüğü sona alınarak",
     "Yüklem edilgen yapılarak",
     "Cümleye özne eklenerek"
    ],
    "dogru": 1,
    "aciklama": "Buz gibi sözü soğukluğu zaten anlatır.",
    "kaynak": "Gereksiz Sözcük Kullanımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-002",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde gereksiz sözcük kullanılmıştır?",
    "siklar": [
     "Aldığı kitabı geri verdi.",
     "Kitabı dün akşam bitirdi.",
     "Kitabını masada unutmuş.",
     "Aldığı kitabı geri iade etti.",
     "Kitabı bana da okudu."
    ],
    "dogru": 3,
    "aciklama": "İade etmek geri vermek demektir. Geri sözcüğü fazladır.",
    "kaynak": "Gereksiz Sözcük Kullanımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-003",
    "kart": 1,
    "soru": "Aşağıdaki cümlelerin hangisinde anlatım bozukluğu vardır?",
    "siklar": [
     "Yaklaşık yirmi kişi kadar geldi.",
     "Aşağı yukarı yirmi kişi geldi.",
     "Yirmi kişi kadar geldi.",
     "Yaklaşık yirmi kişi geldi.",
     "Yirmiye yakın kişi geldi."
    ],
    "dogru": 0,
    "aciklama": "Yaklaşık ile kadar aynı anlamı verir. Birinin atılması gerekir.",
    "kaynak": "Gereksiz Sözcük Kullanımı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-004",
    "kart": 2,
    "soru": "\"Bu şekilde bir hata yapmamı sen sağladın.\" cümlesindeki bozukluğun nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Gereksiz sözcük kullanılması",
     "Nesne eksikliği",
     "Sözcüğün yanlış anlamda kullanılması",
     "Çatı uyuşmazlığı",
     "Özne yüklem uyumsuzluğu"
    ],
    "dogru": 2,
    "aciklama": "Sağlamak olumlu sonuçlar için kullanılır. Burada neden oldun denmeliydi.",
    "kaynak": "Yanlış Anlamda Kullanılan Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-005",
    "kart": 2,
    "soru": "Aşağıdaki cümlelerin hangisinde sözcük yanlış anlamda kullanılmıştır?",
    "siklar": [
     "Çalışkanlığı kazanmasını sağladı.",
     "Yoğun sis kazaya yol açtı.",
     "Desteğiniz işi bitirmemizi sağladı.",
     "Buzlanma kazaya neden oldu.",
     "Dikkatsizliği kaza geçirmesini sağladı."
    ],
    "dogru": 4,
    "aciklama": "Kaza olumsuz bir sonuçtur. Kaza geçirmesine neden oldu denmelidir.",
    "kaynak": "Yanlış Anlamda Kullanılan Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-006",
    "kart": 2,
    "soru": "Aşağıdaki cümlelerin hangisinde anlatım bozukluğu vardır?",
    "siklar": [
     "Tarlaya buğday ekti.",
     "Yol boyuna çam fidanı dikti.",
     "Bahçeye on tane elma ağacı ekti.",
     "Bahçeye fasulye ekti.",
     "Saksıya gül dikti."
    ],
    "dogru": 2,
    "aciklama": "Ağaç ekilmez, dikilir.",
    "kaynak": "Yanlış Anlamda Kullanılan Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-007",
    "kart": 3,
    "soru": "Aşağıdaki cümlelerin hangisinde birbiriyle çelişen sözcükler vardır?",
    "siklar": [
     "Kesinlikle yarın gelebilir.",
     "Yarın mutlaka gelecek.",
     "Yarın belki gelir.",
     "Yarın gelme olasılığı var.",
     "Yarın geleceğinden eminim."
    ],
    "dogru": 0,
    "aciklama": "Kesinlikle sözü kesinlik, gelebilir sözü olasılık bildirir.",
    "kaynak": "Çelişen ve Yanlış Yerdeki Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-008",
    "kart": 3,
    "soru": "\"Yeni okula başlayan öğrenciler heyecanlıydı.\" cümlesinin doğru biçimi aşağıdakilerden hangisidir?",
    "siklar": [
     "Yeni okula başlayan yeni öğrenciler heyecanlıydı.",
     "Başlayan yeni okula öğrenciler heyecanlıydı.",
     "Yeni okula öğrenciler heyecanla başlayandı.",
     "Okula yeni başlayan öğrenciler heyecanlıydı.",
     "Okula başlayan öğrenciler yeni heyecanlıydı."
    ],
    "dogru": 3,
    "aciklama": "Yeni sözcüğü başlayan sözcüğünü niteler, bu yüzden onun hemen önüne gelmelidir.",
    "kaynak": "Çelişen ve Yanlış Yerdeki Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-009",
    "kart": 3,
    "soru": "\"Tam iki saat kadar bekledik.\" cümlesindeki bozukluğun nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Nesnenin eksik olması",
     "Çelişen sözcüklerin bir arada kullanılması",
     "Kişi uyumsuzluğu",
     "Çatı uyuşmazlığı",
     "Yüklemin eksik olması"
    ],
    "dogru": 1,
    "aciklama": "Tam sözcüğü kesinlik, kadar sözcüğü yaklaşıklık bildirir.",
    "kaynak": "Çelişen ve Yanlış Yerdeki Sözcük",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-010",
    "kart": 4,
    "soru": "\"Kardeşini çok sever ve her gün telefon ederdi.\" cümlesindeki anlatım bozukluğunun nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Gereksiz sözcük kullanımı",
     "Çelişen sözcükler",
     "Kişi uyumsuzluğu",
     "Sözcüğün yanlış yerde olması",
     "Dolaylı tümleç eksikliği"
    ],
    "dogru": 4,
    "aciklama": "İkinci cümleye ona sözcüğü eklenmelidir. Telefon etmek kime sorusuna cevap ister.",
    "kaynak": "Öge Eksikliği",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-011",
    "kart": 4,
    "soru": "Aşağıdaki cümlelerin hangisinde öge eksikliğinden kaynaklanan bozukluk vardır?",
    "siklar": [
     "Bizi sever ve bize güvenirdi.",
     "Bize güvenir ve her zaman desteklerdi.",
     "Bize güvenir ve bizi desteklerdi.",
     "Kitabı aldı ve okudu.",
     "Eve geldi ve hemen uyudu."
    ],
    "dogru": 1,
    "aciklama": "Desteklemek kimi sorusuna cevap ister. İkinci cümleye bizi nesnesi eklenmelidir.",
    "kaynak": "Öge Eksikliği",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-012",
    "kart": 4,
    "soru": "\"Yemekleri az, çayı hiç içmedi.\" cümlesi nasıl düzeltilir?",
    "siklar": [
     "\"Az\" sözcüğünden sonra \"yedi\" eklenerek",
     "\"Hiç\" sözcüğü çıkarılarak",
     "\"Çayı\" yerine \"çay\" denerek",
     "\"Yemekleri\" sözcüğü sona alınarak",
     "Yüklem çoğul yapılarak"
    ],
    "dogru": 0,
    "aciklama": "Yemek içilmez. İlk bölümün kendi yüklemine ihtiyacı vardır.",
    "kaynak": "Öge Eksikliği",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-013",
    "kart": 5,
    "soru": "Aşağıdaki cümlelerin hangisinde özne yüklem uyumsuzluğu vardır?",
    "siklar": [
     "Öğrenciler bahçede toplandılar.",
     "Kuşlar sabah erkenden öttü.",
     "Ahmet ve ben yola çıktık.",
     "Ağaçlar erken çiçek açtılar.",
     "Misafirler akşam geldi."
    ],
    "dogru": 3,
    "aciklama": "Bitki, hayvan ve cansız varlıklar çoğul özne olduğunda yüklem tekil olur.",
    "kaynak": "Özne Yüklem Uyumu ve Çatı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-014",
    "kart": 5,
    "soru": "\"Evin kapısını kilitleyip gidildi.\" cümlesindeki bozukluğun nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Gereksiz sözcük kullanımı",
     "Çelişen sözcükler",
     "Çatı uyuşmazlığı",
     "Sözcüğün yanlış anlamda kullanılması",
     "Tamlama yanlışlığı"
    ],
    "dogru": 2,
    "aciklama": "Kilitlemek etken, gidilmek edilgendir. İki eylemin çatısı aynı olmalıdır.",
    "kaynak": "Özne Yüklem Uyumu ve Çatı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TUR5-015",
    "kart": 5,
    "soru": "Aşağıdaki cümlelerin hangisi doğrudur?",
    "siklar": [
     "Ahmet ve ben dün gittim.",
     "Hiçbiri bu soruyu bildi.",
     "Sen ve ben yarın gideceksin.",
     "Kediler damda uyuyorlardı.",
     "Sen ve kardeşin yarın bize geleceksiniz."
    ],
    "dogru": 4,
    "aciklama": "Öznede sen ve üçüncü kişi varsa yüklem siz kişisine göre çekilir.",
    "kaynak": "Özne Yüklem Uyumu ve Çatı",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata1",
  "ad": "Birinci Dünya Savaşı ve Mondros",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Trablusgarp ve Balkan Savaşları",
    "tarih": "1911 - 1913",
    "metin": "İtalya 1911'de Osmanlı'nın Kuzey Afrika'daki son toprağı olan Trablusgarp'a saldırdı. Mustafa Kemal oraya gizlice gitti ve Tobruk ile Derne'de yerli halkı örgütledi. Bu savaş sürerken Balkan devletleri de Osmanlı'ya saldırdı.\nOsmanlı iki cephede birden savaşamadığı için İtalya ile Uşi Antlaşması'nı imzaladı. Trablusgarp İtalya'ya bırakıldı. On İki Ada ise Yunanistan almasın diye geçici olarak İtalya'ya verildi ve bir daha geri alınamadı. Birinci Balkan Savaşı ağır bir yenilgiyle bitti, Edirne bile elden çıktı.\nSonra Balkan devletleri toprak paylaşımında anlaşamadı ve Bulgaristan'la savaşa tutuştu. Osmanlı bu fırsatı kullandı ve İkinci Balkan Savaşı'nda Edirne'yi geri aldı. Sınavda bu fark sorulur. Edirne birinci savaşta kaybedildi, ikinci savaşta geri alındı.",
    "civi": "Balkanlarda birinci savaş Edirne'yi götürdü, ikinci savaş Edirne'yi geri getirdi. Selimiye Camii'ni gördüğünüzde bu gidiş ve dönüşü hatırlayın.",
    "gorsel": "tck/gk/ata1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Osmanlı Devleti Savaşa Giriyor",
    "tarih": "1914",
    "metin": "Avrupa 1914'te iki kampa ayrılmıştı. Almanya ve Avusturya-Macaristan İttifak Devletleri'ni, İngiltere, Fransa ve Rusya ise İtilaf Devletleri'ni oluşturuyordu. Osmanlı yalnız kalmak istemedi ve 2 Ağustos 1914'te Almanya ile gizli bir ittifak imzaladı.\nKısa süre sonra İngiliz donanmasından kaçan iki Alman gemisi Çanakkale Boğazı'na sığındı. Osmanlı bu gemileri satın aldığını açıkladı ve adlarını Yavuz ile Midilli koydu. Gemiler 29 Ekim 1914'te Karadeniz'e çıktı ve Rus limanlarını topa tuttu.\nRusya bunun üzerine Osmanlı'ya savaş ilan etti. Almanya'nın amacı, yeni cepheler açtırarak kendi yükünü hafifletmekti. İtalya'yı da dikkatle hatırlamak gerekir. İtalya savaştan önce İttifak tarafındaydı, ancak 1915'te İtilaf tarafına geçti.",
    "civi": "Osmanlı savaşa iki gemiyle girdi, biri Yavuz, öbürü Midilli'ydi. Karadeniz'den gelen top sesini savaşın başlangıcı olarak hatırlayın.",
    "gorsel": "tck/gk/ata1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Osmanlı'nın Savaştığı Cepheler",
    "tarih": "1914 - 1918",
    "metin": "Cepheler üç gruba ayrılır. Birinci grupta Osmanlı'nın saldırdığı cepheler vardır. Bunlar Kafkas ve Kanal cepheleridir. Kafkas Cephesi'nde binlerce askerimiz Sarıkamış'ta soğuktan şehit oldu.\nİkinci grupta toprağımızı savunduğumuz cepheler vardır. Çanakkale, Irak, Hicaz ve Yemen ile Suriye ve Filistin bu gruptadır. Irak Cephesi'nde Kutülamare'de bir İngiliz ordusu 29 Nisan 1916'da teslim alındı. Üçüncü grupta müttefiklerimize yardım için gittiğimiz cepheler vardır.\nGaliçya, Romanya ve Makedonya kendi sınırlarımızın dışındadır. Sınavda genellikle bu gruplama sorulur. Mustafa Kemal bu savaşta Çanakkale, Kafkas ve Suriye cephelerinde görev yaptı. Kafkas Cephesi'nde 1916'da Muş ve Bitlis'i Ruslardan geri aldı.",
    "civi": "Kafkas'a ve Kanal'a biz saldırdık, Galiçya'ya ise dostumuza yardıma gittik. Geri kalan cephelerde kendi toprağımızı savunduk.",
    "gorsel": "tck/gk/ata1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Çanakkale Cephesi",
    "tarih": "1915",
    "metin": "İtilaf Devletleri Boğaz'ı geçip İstanbul'u almak ve Rusya'ya yardım ulaştırmak istiyordu. Donanmaları 18 Mart 1915'te Boğaz'a girdi. Nusret mayın gemisinin gizlice döşediği mayınlar büyük zırhlıları batırdı.\nDenizden geçemeyen düşman, 25 Nisan 1915'te karaya asker çıkardı. Mustafa Kemal bu sırada 19. Tümen Komutanı'ydı. Askerine taarruzu değil ölmeyi emrettiğini söyledi ve Conkbayırı'nda düşmanı durdurdu.\nDaha sonra Anafartalar Grubu Komutanı oldu. Düşman sonunda yarımadayı boşalttı. Bu zaferin üç büyük sonucu vardır.\nRusya yardım alamadı ve bu durum orada ihtilalin çıkmasını kolaylaştırdı. Savaş uzadı. Bulgaristan da İttifak Devletleri'nin yanında savaşa katıldı. Mustafa Kemal'in adı ülkede duyuldu ve bu ün ona Millî Mücadele'de destek sağladı.",
    "civi": "Çanakkale önce denizde, sonra karada geçilmedi. Denizi Nusret'in mayınları, karayı ise Mustafa Kemal'in askerleri kapattı.",
    "gorsel": "tck/gk/ata1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Mondros Ateşkes Antlaşması",
    "tarih": "30 Ekim 1918",
    "metin": "Osmanlı Devleti savaştan bu belgeyle çekildi. Antlaşmayı Bahriye Nazırı Rauf Bey, Limni Adası'nda bir İngiliz zırhlısının içinde imzaladı. Antlaşmanın iki maddesi sınavda sık sorulur. Yedinci madde, İtilaf Devletleri'ne güvenliklerini tehdit eden bir durum çıkarsa istedikleri yeri işgal etme hakkı verdi.\nBu madde bütün yurdu işgale açık bıraktı. Yirmi dördüncü madde ise yalnız altı doğu ilini ilgilendiriyordu. Bu illerde karışıklık çıkarsa buralar işgal edilebilecekti. Asıl amaç, doğuda bir Ermenistan kurmaya zemin hazırlamaktı.\nAyrıca ordu terhis edildi, silahlar teslim edildi ve Boğazlar açıldı. Telgraf, telsiz ve demir yolları da İtilaf Devletleri'nin denetimine girdi. Böylece halkın haberleşmesi ve savunması güçleşti. Osmanlı Devleti bu antlaşmayla fiilen sona erdi.",
    "civi": "Yedinci madde bütün yurdun kapısını, yirmi dördüncü madde ise yalnız altı doğu ilinin kapısını açtı. Sayı büyüyünce alan küçülür diye aklınızda tutun.",
    "gorsel": "tck/gk/ata1_5.webp"
   },
   {
    "no": 6,
    "baslik": "İşgaller ve Cemiyetler",
    "tarih": "1918 - 1919",
    "metin": "Mondros'tan sonra işgal edilen ilk yer Musul oldu ve burayı İngilizler aldı. Yunanlar ise 15 Mayıs 1919'da İzmir'e çıktı. İzmir'in işgali halkı derinden sarstı ve millî bilinci uyandırdı. Ülkede üç tür cemiyet ortaya çıktı.\nYararlı cemiyetler kendi bölgesini savunmak için kuruldu. Trakya Paşaeli, İzmir Redd-i İlhak, Kilikyalılar ve Trabzon Muhafaza-i Hukuk bunlardandır. Bu cemiyetler önce bölgesel çalıştı, sonra Sivas Kongresi'nde tek çatı altında birleşti. Azınlıkların kurduğu cemiyetler toprak koparmak istiyordu.\nMavri Mira ve Pontus Rum, Yunan yanlısıydı. Hınçak ve Taşnak ise Ermenistan kurmayı amaçlıyordu. Millî varlığa düşman cemiyetler ise kurtuluşu başka devletlerde aradı. İngiliz Muhipleri ve Wilson Prensipleri cemiyetleri bunlara örnektir.",
    "civi": "İlk işgal edilen yer Musul'dur, halkı en çok ayağa kaldıran ise İzmir'in işgalidir. Saat Kulesi'ni gördüğünüzde millî bilincin uyanışını hatırlayın.",
    "gorsel": "tck/gk/ata1_6.webp"
   }
  ],
  "karisan": [
   [
    "Edirne'nin geri alındığı savaş",
    "İkinci Balkan Savaşı",
    "Birinci Balkan Savaşı"
   ],
   [
    "Trablusgarp Savaşı'nı bitiren antlaşma",
    "Uşi Antlaşması",
    "Londra Antlaşması"
   ],
   [
    "Bütün yurdu işgale açan Mondros maddesi",
    "7. madde",
    "24. madde"
   ],
   [
    "Altı doğu ilini ilgilendiren Mondros maddesi",
    "24. madde",
    "7. madde"
   ],
   [
    "Çanakkale deniz zaferi",
    "18 Mart 1915",
    "25 Nisan 1915"
   ],
   [
    "Mondros'tan sonra ilk işgal edilen yer",
    "Musul",
    "İzmir"
   ],
   [
    "Osmanlı'nın taarruz cephesi",
    "Kanal Cephesi",
    "Irak Cephesi"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA1-001",
    "kart": 1,
    "soru": "Osmanlı Devleti'nin Kuzey Afrika'daki son toprağını kaybetmesiyle sonuçlanan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Birinci Balkan Savaşı",
     "Trablusgarp Savaşı",
     "İkinci Balkan Savaşı",
     "Doksanüç Harbi",
     "Kırım Savaşı"
    ],
    "dogru": 1,
    "aciklama": "İtalya'ya karşı yapılan Trablusgarp Savaşı 1912'de Uşi Antlaşması'yla bitti ve Trablusgarp İtalya'ya bırakıldı.",
    "kaynak": "Trablusgarp ve Balkan Savaşları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-002",
    "kart": 1,
    "soru": "Osmanlı Devleti Edirne'yi aşağıdaki savaşlardan hangisi sırasında geri almıştır?",
    "siklar": [
     "Trablusgarp Savaşı",
     "Birinci Balkan Savaşı",
     "Birinci Dünya Savaşı",
     "İkinci Balkan Savaşı",
     "Çanakkale Savaşı"
    ],
    "dogru": 3,
    "aciklama": "Edirne Birinci Balkan Savaşı'nda kaybedildi. Balkan devletleri birbirine düşünce Osmanlı şehri geri aldı.",
    "kaynak": "Trablusgarp ve Balkan Savaşları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-003",
    "kart": 2,
    "soru": "Osmanlı Devleti'nin Birinci Dünya Savaşı'na fiilen girmesine yol açan olay aşağıdakilerden hangisidir?",
    "siklar": [
     "Yavuz ve Midilli'nin Rus limanlarını topa tutması",
     "İtilaf donanmasının Çanakkale Boğazı'na girmesi",
     "İngilizlerin Süveyş Kanalı'na asker yığması",
     "Rusların Sarıkamış'a doğru ilerlemesi",
     "İtalya'nın On İki Ada'yı işgal etmesi"
    ],
    "dogru": 0,
    "aciklama": "29 Ekim 1914'teki bu olaydan sonra Rusya, Osmanlı Devleti'ne savaş ilan etti.",
    "kaynak": "Osmanlı Devleti Savaşa Giriyor",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-004",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi Osmanlı Devleti'nin Birinci Dünya Savaşı'nda müttefiklerine yardım için savaştığı cephelerden biridir?",
    "siklar": [
     "Irak",
     "Kafkas",
     "Çanakkale",
     "Kanal",
     "Galiçya"
    ],
    "dogru": 4,
    "aciklama": "Galiçya, Romanya ve Makedonya yardım cepheleridir. Kafkas ve Kanal taarruz, Çanakkale ve Irak savunma cephesidir.",
    "kaynak": "Osmanlı'nın Savaştığı Cepheler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-005",
    "kart": 3,
    "soru": "Osmanlı Devleti Birinci Dünya Savaşı'nda aşağıdaki cephelerden hangilerinde taarruz amacıyla savaşmıştır?",
    "siklar": [
     "Çanakkale ve Irak",
     "Galiçya ve Romanya",
     "Kafkas ve Kanal",
     "Hicaz ve Yemen",
     "Suriye ve Filistin"
    ],
    "dogru": 2,
    "aciklama": "Bu iki cephede saldıran taraf Osmanlı Devleti'ydi. Çanakkale, Irak, Hicaz ve Suriye'de ise kendi toprağını savundu.",
    "kaynak": "Osmanlı'nın Savaştığı Cepheler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-006",
    "kart": 3,
    "soru": "İngiliz ordusunun 29 Nisan 1916'da teslim alındığı Kutülamare aşağıdaki cephelerden hangisindedir?",
    "siklar": [
     "Kanal Cephesi",
     "Irak Cephesi",
     "Kafkas Cephesi",
     "Suriye Cephesi",
     "Hicaz Cephesi"
    ],
    "dogru": 1,
    "aciklama": "Kutülamare, Bağdat'ın güneydoğusunda, Dicle kıyısındadır ve Irak Cephesi'nin en büyük başarısıdır.",
    "kaynak": "Osmanlı'nın Savaştığı Cepheler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-007",
    "kart": 4,
    "soru": "Çanakkale deniz savaşında İtilaf zırhlılarının batmasında önemli payı olan mayın gemisi aşağıdakilerden hangisidir?",
    "siklar": [
     "Nusret",
     "Yavuz",
     "Midilli",
     "Hamidiye",
     "Bandırma"
    ],
    "dogru": 0,
    "aciklama": "Nusret, 18 Mart'tan önce Boğaz'a gizlice mayın döşedi. Bandırma ise Mustafa Kemal Paşa'yı Samsun'a götüren vapurdur.",
    "kaynak": "Çanakkale Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-008",
    "kart": 4,
    "soru": "Aşağıdakilerden hangisi Çanakkale Zaferi'nin sonuçlarından biri değildir?",
    "siklar": [
     "Rusya'ya müttefik yardımının ulaşamaması",
     "Birinci Dünya Savaşı'nın uzaması",
     "Bulgaristan'ın İttifak Devletleri'ne katılması",
     "Osmanlı Devleti'nin savaştan galip ayrılması",
     "Mustafa Kemal'in ülke çapında tanınması"
    ],
    "dogru": 3,
    "aciklama": "Osmanlı Devleti Çanakkale'de kazandı, ancak savaşı müttefikleriyle birlikte kaybetti ve Mondros'u imzaladı.",
    "kaynak": "Çanakkale Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-009",
    "kart": 4,
    "soru": "Mustafa Kemal, kara savaşlarının başladığı 25 Nisan 1915'te aşağıdaki görevlerden hangisini yürütüyordu?",
    "siklar": [
     "9. Ordu Müfettişliği",
     "16. Kolordu Komutanlığı",
     "7. Ordu Komutanlığı",
     "Yıldırım Orduları Grup Komutanlığı",
     "19. Tümen Komutanlığı"
    ],
    "dogru": 4,
    "aciklama": "Çanakkale'de önce 19. Tümen'e, sonra Anafartalar Grubu'na komuta etti. Yıldırım Orduları Grup Komutanlığı savaşın son günlerindedir.",
    "kaynak": "Çanakkale Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-010",
    "kart": 5,
    "soru": "Mondros Ateşkes Antlaşması'nın İtilaf Devletleri'ne istedikleri stratejik yeri işgal etme hakkı veren maddesi aşağıdakilerden hangisidir?",
    "siklar": [
     "1. madde",
     "5. madde",
     "7. madde",
     "20. madde",
     "24. madde"
    ],
    "dogru": 2,
    "aciklama": "7. madde bütün yurdu işgale açık bıraktı. 24. madde yalnız altı doğu iliyle ilgilidir.",
    "kaynak": "Mondros Ateşkes Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-011",
    "kart": 5,
    "soru": "Mondros'un 24. maddesinin asıl amacı aşağıdakilerden hangisidir?",
    "siklar": [
     "Boğazların bütün devletlerin gemilerine açılmasını sağlamak",
     "Doğu Anadolu'da bir Ermenistan kurulmasına zemin hazırlamak",
     "Osmanlı ordusunun terhis edilmesini hızlandırmak",
     "Yunanistan'ın Batı Anadolu'ya yerleşmesini kolaylaştırmak",
     "Arap illerinin Osmanlı'dan ayrılmasını sağlamak"
    ],
    "dogru": 1,
    "aciklama": "Madde altı doğu ilinde karışıklık çıkarsa buraların işgal edilebileceğini söylüyordu ve Ermeni devletine hazırlıktı.",
    "kaynak": "Mondros Ateşkes Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-012",
    "kart": 5,
    "soru": "Mondros Ateşkes Antlaşması'nı Osmanlı Devleti adına imzalayan kişi aşağıdakilerden hangisidir?",
    "siklar": [
     "Rauf Bey",
     "Damat Ferit Paşa",
     "Tevfik Paşa",
     "İsmet Paşa",
     "Kâzım Karabekir Paşa"
    ],
    "dogru": 0,
    "aciklama": "Bahriye Nazırı Rauf Bey, yani Rauf Orbay, antlaşmayı Limni Adası'nda imzaladı.",
    "kaynak": "Mondros Ateşkes Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-013",
    "kart": 6,
    "soru": "Mondros Ateşkes Antlaşması'ndan sonra işgal edilen ilk yer aşağıdakilerden hangisidir?",
    "siklar": [
     "İzmir",
     "Antalya",
     "Adana",
     "İstanbul",
     "Musul"
    ],
    "dogru": 4,
    "aciklama": "İngilizler Musul'u Kasım 1918'de işgal etti. İzmir'in işgali 15 Mayıs 1919'dadır.",
    "kaynak": "İşgaller ve Cemiyetler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-014",
    "kart": 6,
    "soru": "Aşağıdakilerden hangisi millî varlığa düşman cemiyetlerden biridir?",
    "siklar": [
     "Trakya Paşaeli Cemiyeti",
     "İzmir Redd-i İlhak Cemiyeti",
     "Kilikyalılar Cemiyeti",
     "İngiliz Muhipleri Cemiyeti",
     "Trabzon Muhafaza-i Hukuk Cemiyeti"
    ],
    "dogru": 3,
    "aciklama": "İngiliz Muhipleri, yani İngiliz dostları, kurtuluşu İngiltere'nin korumasında aradı. Öbürleri yurdu savunan yararlı cemiyetlerdir.",
    "kaynak": "İşgaller ve Cemiyetler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA1-015",
    "kart": 6,
    "soru": "Aşağıdaki cemiyetlerden hangisi Doğu Anadolu'da bir Ermenistan kurmayı amaçlamıştır?",
    "siklar": [
     "Mavri Mira",
     "Pontus Rum",
     "Taşnak",
     "Etnik-i Eterya",
     "Teali-i İslam"
    ],
    "dogru": 2,
    "aciklama": "Hınçak ve Taşnak Ermeni cemiyetleridir. Mavri Mira, Pontus Rum ve Etnik-i Eterya Yunan ve Rum çıkarı için çalıştı.",
    "kaynak": "İşgaller ve Cemiyetler",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata2",
  "ad": "Büyük Millet Meclisi ve Cepheler",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Büyük Millet Meclisinin Açılışı",
    "tarih": "23 Nisan 1920",
    "metin": "Osmanlı Mebusan Meclisi, Ocak 1920'de Misak-ı Millî'yi kabul etmişti. İtilaf Devletleri buna tepki gösterdi ve 16 Mart 1920'de İstanbul'u resmen işgal etti. Mebusan Meclisi dağıldı. Artık milleti temsil eden bir meclis kalmamıştı.\nMustafa Kemal Paşa bunun üzerine Ankara'da yeni bir meclis toplanmasını istedi. Meclis 23 Nisan 1920'de açıldı ve egemenlik millete geçti. Bu Meclis üç yönüyle tanınır. Olağanüstü yetkilere sahipti, çünkü savaş koşullarında çalışıyordu.\nYasama ve yürütme gücünü kendinde topladı, buna güçler birliği denir. Meclis başkanı aynı zamanda hükûmetin de başıydı. Meclis, başkanlığa Mustafa Kemal Paşa'yı seçti. Padişahın durumunun kurtuluştan sonra kararlaştırılacağını bildirdi ve böylece birliği korudu.",
    "civi": "İstanbul'da kapanan meclis Ankara'da açıldı. Ulus'taki taş binayı gördüğünüzde egemenliğin saraydan millete geçtiğini hatırlayın.",
    "gorsel": "tck/gk/ata2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Ayaklanmalara Karşı Alınan Önlemler",
    "tarih": "1920",
    "metin": "İstanbul Hükûmeti ve İtilaf Devletleri halkı Meclise karşı kışkırttı. Şeyhülislam, Millî Mücadele'ye katılanları suçlayan bir fetva yayımladı. Anzavur, Bolu ve Düzce ile Yozgat ayaklanmaları bu ortamda çıktı.\nÇerkez Ethem gibi bazı Kuvayımilliye komutanları da düzenli orduya katılmak istemedi ve başkaldırdı. Meclis bunlara karşı önemli önlemler aldı. İlk olarak Hıyanet-i Vataniye Kanunu'nu çıkardı, yani vatana ihaneti cezalandırdı. Sonra hızlı karar veren İstiklal Mahkemelerini kurdu.\nAnkara Müftüsü Rıfat Efendi, İstanbul'un fetvasına karşı bir fetva hazırladı. Doğru haberin halka ulaşmasını ise Anadolu Ajansı sağladı. Dikkat edin, Anadolu Ajansı Meclis açılmadan önce, 6 Nisan 1920'de kurulmuştur. Ayaklanmalar, düşmanla savaşan Meclise zaman ve güç kaybettirdi.",
    "civi": "Ankara ayaklanmalara kanunla, mahkemeyle, fetvayla ve haberle karşılık verdi. Telgraf makinesini gördüğünüzde Anadolu Ajansı'nı hatırlayın.",
    "gorsel": "tck/gk/ata2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Sevr Antlaşması",
    "tarih": "10 Ağustos 1920",
    "metin": "Bu belge, Birinci Dünya Savaşı'ndan sonra Osmanlı Devleti'ne imzalatılan barış antlaşmasıdır. Antlaşma yurdu parçalıyordu. Doğu Trakya Yunanistan'a bırakılacak, İzmir'in yönetimi de ona verilecekti.\nDoğuda bir Ermenistan kurulacaktı. Boğazları uluslararası bir komisyon yönetecekti. Kapitülasyonlardan bütün müttefik devletler yararlanacaktı. Osmanlı ordusu da çok küçük bir kuvvete indirilecekti.\nFakat bu antlaşma hiç uygulanamadı. Çünkü Osmanlı anayasasına göre antlaşmayı Mebusan Meclisi'nin onaylaması gerekiyordu. Meclis ise kapalıydı.\nBu yüzden Sevr için ölü doğmuş antlaşma denir. Büyük Millet Meclisi de Sevr'i tanımadı ve imzalayanları vatan haini saydı. Sınavda Mondros ile Sevr karıştırılır. Mondros savaşı durduran bir ateşkestir, Sevr ise uygulanmayan bir barış antlaşmasıdır.",
    "civi": "Sevr ölü doğdu, çünkü onu onaylayacak bir meclis yoktu. Parçalanmış haritayı gördüğünüzde bu antlaşmanın hiç uygulanmadığını hatırlayın.",
    "gorsel": "tck/gk/ata2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Doğu Cephesi",
    "tarih": "1920",
    "metin": "Bu cephede Ermenilerle savaştık ve ordunun başında Kâzım Karabekir Paşa vardı. Onun komutasındaki 15. Kolordu, Mondros'tan sonra dağıtılmamıştı. Bu yüzden burada düzenli ordu savaştı. Ordumuz Sarıkamış'ı ve Kars'ı geri aldı.\nErmenistan barış istedi ve 3 Aralık 1920'de Gümrü Antlaşması imzalandı. Gümrü'nün önemi büyüktür. Büyük Millet Meclisinin uluslararası alanda imzaladığı ilk antlaşmadır ve ilk siyasi başarısıdır. Ermenistan bu antlaşmayla Sevr'den doğan isteklerinden vazgeçti.\nDoğu sınırı daha sonra iki antlaşmayla kesinleşti. Sovyet Rusya ile Moskova Antlaşması, ardından Kafkas cumhuriyetleriyle Kars Antlaşması yapıldı. Bugünkü doğu sınırımızın temelini bu antlaşmalar oluşturdu. Doğu Cephesi kapanınca buradaki birliklerin bir bölümü Batı Cephesi'ne gönderildi.",
    "civi": "Meclisin ilk savaş kazandığı cephe doğudur, ilk antlaşması da Gümrü'dür. Kars Kalesi'ni gördüğünüzde Kâzım Karabekir'i hatırlayın.",
    "gorsel": "tck/gk/ata2_4.webp"
   },
   {
    "no": 5,
    "baslik": "Güney Cephesi",
    "tarih": "1919 - 1921",
    "metin": "Bu cephede Fransızlarla ve onların silahlandırdığı Ermenilerle savaştık. Buranın en belirgin özelliği, düzenli ordunun bulunmamasıdır. Şehirleri halkın kurduğu Kuvayımilliye birlikleri savundu.\nMaraş'ta direnişi Sütçü İmam'ın attığı ilk kurşun başlattı. Urfa'da halk Fransızları şehirden çıkardı. Antep ise aylarca kuşatmaya dayandı ve Şahin Bey burada şehit düştü. Bu üç şehir, bugün adlarında taşıdıkları unvanları bu direnişle kazandı.\nFransa, Sakarya Zaferi'nden sonra savaşı bıraktı. 20 Ekim 1921'de Ankara Antlaşması'nı imzaladı ve güneyden çekildi. Böylece Hatay dışında bugünkü Suriye sınırı büyük ölçüde çizildi. Fransa, bu antlaşmayla Büyük Millet Meclisini resmen tanıyan ilk İtilaf devleti oldu.",
    "civi": "Doğuyu ordu, güneyi halk kurtardı. Antep'in bakırcı dükkânlarını gördüğünüzde kendi şehrini savunan halkı hatırlayın.",
    "gorsel": "tck/gk/ata2_5.webp"
   },
   {
    "no": 6,
    "baslik": "İnönü Savaşları",
    "tarih": "Ocak - Nisan 1921",
    "metin": "Bu savaşlar Batı Cephesi'nde Yunanlara karşı yapıldı. Cephenin komutanı İsmet Bey'di. Birinci İnönü, düzenli ordunun Batı Cephesi'ndeki ilk zaferidir ve Ocak 1921'de kazanıldı. Bu zaferin ardından birçok önemli gelişme yaşandı.\nYeni devletin ilk anayasası olan Teşkilat-ı Esasiye 20 Ocak 1921'de kabul edildi. İstiklal Marşı 12 Mart 1921'de kabul edildi. İtilaf Devletleri Londra'da bir konferans topladı ve Büyük Millet Meclisini de çağırdı. Sovyet Rusya ile 16 Mart 1921'de Moskova Antlaşması imzalandı.\nKonferanstan sonuç çıkmayınca Yunanlar yeniden saldırdı. İkinci İnönü bu saldırıya karşı kazanıldı ve 1 Nisan 1921'de bitti. Mustafa Kemal Paşa bu zaferden sonra İsmet Bey'i milletin makûs talihini yenmekle övdü. Makûs talih, ters giden kader anlamına gelir.",
    "civi": "Birinci İnönü'nün ardından anayasa, marş, Londra ve Moskova geldi. İkinci İnönü ise makûs talihi yendi.",
    "gorsel": "tck/gk/ata2_6.webp"
   },
   {
    "no": 7,
    "baslik": "Sakarya Meydan Savaşı",
    "tarih": "23 Ağustos - 13 Eylül 1921",
    "metin": "Temmuz 1921'de Kütahya ve Eskişehir Savaşları'nı kaybettik ve ordu Sakarya Irmağı'nın doğusuna çekildi. Meclis, 5 Ağustos 1921'de Mustafa Kemal Paşa'yı Başkomutan yaptı ve kendi yetkilerini geçici olarak ona verdi. Başkomutan, Tekâlif-i Milliye Emirleri'ni yayımladı.\nHalktan çorap, çarık, yiyecek ve taşıt gibi ihtiyaçlar istendi. Savaş yirmi iki gün yirmi iki gece sürdü. Başkomutan burada hattı müdafaa yoktur, sathı müdafaa vardır dedi.\nBununla bir çizginin değil, bütün vatanın savunulacağını anlattı. Zaferden sonra Meclis ona gazi unvanını ve mareşal rütbesini verdi. Sakarya, savunmadan taarruza geçtiğimiz dönüm noktasıdır. Ardından Kafkas cumhuriyetleriyle Kars, Fransa ile Ankara Antlaşması imzalandı.",
    "civi": "Sakarya'da son kez savunduk, bundan sonra taarruza hazırlandık. Irmağın kıyısındaki çorap ve çarık yığınını gördüğünüzde Tekâlif-i Milliye'yi hatırlayın.",
    "gorsel": "tck/gk/ata2_7.webp"
   },
   {
    "no": 8,
    "baslik": "Büyük Taarruz",
    "tarih": "26 Ağustos - 9 Eylül 1922",
    "metin": "Ordumuz Sakarya'dan sonra yaklaşık bir yıl hazırlandı. Çünkü savunma yapan bir orduyu taarruz edebilecek güce çıkarmak zaman ister. Hazırlık büyük bir gizlilikle yürütüldü.\nTaarruz 26 Ağustos 1922 sabahı Afyon'daki Kocatepe'den başladı. Düşman birliklerinin büyük kısmı 30 Ağustos'ta Dumlupınar'da yok edildi. Bu savaşı Mustafa Kemal Paşa bizzat yönettiği için adı Başkomutanlık Meydan Savaşı'dır.\nBaşkomutan, ordulara ilk hedeflerinin Akdeniz olduğunu bildirdi. Ordumuz 9 Eylül'de İzmir'e girdi. Batı Anadolu kısa sürede bütünüyle kurtuldu.\nBu zafer, Kurtuluş Savaşı'nın silahlı dönemini bitirdi. Sınavda iki tarihe dikkat edin. 26 Ağustos taarruzun başladığı, 30 Ağustos ise kesin zaferin kazanıldığı gündür. Bu yüzden Zafer Bayramı'nı 30 Ağustos'ta kutlarız.",
    "civi": "Taarruz Kocatepe'de başladı, Dumlupınar'da kazanıldı ve İzmir'e ulaştı. Haşhaş tarlalarını gördüğünüzde Afyon'dan başlayan yürüyüşü hatırlayın.",
    "gorsel": "tck/gk/ata2_8.webp"
   }
  ],
  "karisan": [
   [
    "Meclisin imzaladığı ilk antlaşma",
    "Gümrü Antlaşması",
    "Moskova Antlaşması"
   ],
   [
    "Düzenli ordunun batıdaki ilk zaferi",
    "Birinci İnönü Savaşı",
    "Sakarya Meydan Savaşı"
   ],
   [
    "Fransa ile güney sınırını çizen antlaşma",
    "Ankara Antlaşması",
    "Kars Antlaşması"
   ],
   [
    "Gazi unvanının verildiği zafer",
    "Sakarya Meydan Savaşı",
    "Büyük Taarruz"
   ],
   [
    "Kuvayımilliye'nin savunduğu cephe",
    "Güney Cephesi",
    "Doğu Cephesi"
   ],
   [
    "Kesin zaferin kazanıldığı gün",
    "30 Ağustos 1922",
    "26 Ağustos 1922"
   ],
   [
    "Uygulanmayan barış antlaşması",
    "Sevr",
    "Mondros"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA2-001",
    "kart": 1,
    "soru": "Birinci Büyük Millet Meclisinin yasama ve yürütme yetkilerini kendinde toplamasına ne ad verilir?",
    "siklar": [
     "Güçler ayrılığı",
     "Meşruti yönetim",
     "Güçler birliği",
     "Başkanlık sistemi",
     "Kabine sistemi"
    ],
    "dogru": 2,
    "aciklama": "Savaş koşullarında hızlı karar alınması için yetkiler Mecliste toplandı. Kabine sistemine Cumhuriyetin ilanıyla geçildi.",
    "kaynak": "Büyük Millet Meclisinin Açılışı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-002",
    "kart": 1,
    "soru": "Büyük Millet Meclisinin Ankara'da açılmasını hızlandıran olay aşağıdakilerden hangisidir?",
    "siklar": [
     "İstanbul'un resmen işgal edilmesi",
     "İzmir'in Yunanlarca işgal edilmesi",
     "Sevr Antlaşması'nın imzalanması",
     "Mondros Ateşkesi'nin imzalanması",
     "Londra Konferansı'nın toplanması"
    ],
    "dogru": 0,
    "aciklama": "İstanbul 16 Mart 1920'de işgal edilince Mebusan Meclisi dağıldı ve milleti temsil edecek yeni bir meclis gerekti.",
    "kaynak": "Büyük Millet Meclisinin Açılışı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-003",
    "kart": 2,
    "soru": "Büyük Millet Meclisinin ayaklanmalara karşı aldığı önlemler arasında aşağıdakilerden hangisi yer almaz?",
    "siklar": [
     "Hıyanet-i Vataniye Kanunu'nun çıkarılması",
     "İstiklal Mahkemelerinin kurulması",
     "İstanbul'un fetvasına karşı fetva hazırlatılması",
     "Ayaklanma bölgelerine askerî birlik gönderilmesi",
     "Tekâlif-i Milliye Emirleri'nin yayımlanması"
    ],
    "dogru": 4,
    "aciklama": "Tekâlif-i Milliye Emirleri ayaklanmalar için değil, Sakarya Savaşı öncesinde ordunun ihtiyaçlarını karşılamak için yayımlandı.",
    "kaynak": "Ayaklanmalara Karşı Alınan Önlemler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-004",
    "kart": 3,
    "soru": "Sevr Antlaşması'nın hukuken geçersiz sayılmasının nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Padişahın antlaşma görüşmelerine karşı çıkması",
     "Mebusan Meclisi tarafından onaylanmamış olması",
     "İtilaf Devletleri'nin antlaşmayı imzalamaması",
     "Osmanlı temsilcilerinin antlaşmayı imzalamaması",
     "Yunanistan'ın antlaşmadan çekilmesi"
    ],
    "dogru": 1,
    "aciklama": "Osmanlı anayasasına göre antlaşmanın Mebusan Meclisi'nce onaylanması gerekirdi. Meclis kapalı olduğu için Sevr yürürlüğe giremedi.",
    "kaynak": "Sevr Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-005",
    "kart": 4,
    "soru": "Büyük Millet Meclisinin uluslararası alanda imzaladığı ilk antlaşma aşağıdakilerden hangisidir?",
    "siklar": [
     "Kars Antlaşması",
     "Ankara Antlaşması",
     "Moskova Antlaşması",
     "Gümrü Antlaşması",
     "Lozan Antlaşması"
    ],
    "dogru": 3,
    "aciklama": "Ermenistan ile 3 Aralık 1920'de imzalandı ve Meclisin ilk siyasi başarısı oldu.",
    "kaynak": "Doğu Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-006",
    "kart": 4,
    "soru": "Kurtuluş Savaşı'nda Doğu Cephesi komutanı aşağıdakilerden hangisidir?",
    "siklar": [
     "Kâzım Karabekir Paşa",
     "Ali Fuat Paşa",
     "Refet Bey",
     "İsmet Bey",
     "Fevzi Paşa"
    ],
    "dogru": 0,
    "aciklama": "Kâzım Karabekir Paşa 15. Kolordu'nun başındaydı. İsmet Bey Batı Cephesi'ne komuta etti.",
    "kaynak": "Doğu Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-007",
    "kart": 5,
    "soru": "Güney Cephesi'nin Doğu Cephesi'nden farkı aşağıdakilerden hangisidir?",
    "siklar": [
     "Savaşın Yunan ordusuna karşı verilmesi",
     "Cephenin antlaşma imzalanmadan kapanması",
     "Savunmanın Kuvayımilliye birlikleriyle yapılması",
     "Komutanlığını İsmet Bey'in yapması",
     "Savaşın Büyük Taarruz'la bitmesi"
    ],
    "dogru": 2,
    "aciklama": "Güneyde düzenli ordu yoktu. Maraş, Urfa ve Antep'i halkın kurduğu birlikler savundu.",
    "kaynak": "Güney Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-008",
    "kart": 5,
    "soru": "20 Ekim 1921 tarihli Ankara Antlaşması aşağıdaki devletlerden hangisiyle imzalanmıştır?",
    "siklar": [
     "İngiltere",
     "İtalya",
     "Yunanistan",
     "Sovyet Rusya",
     "Fransa"
    ],
    "dogru": 4,
    "aciklama": "Fransa, Sakarya Zaferi'nden sonra bu antlaşmayla güneyden çekildi ve Büyük Millet Meclisini tanıdı.",
    "kaynak": "Güney Cephesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-009",
    "kart": 6,
    "soru": "Aşağıdakilerden hangisi Birinci İnönü Zaferi'nden sonraki gelişmelerden biri değildir?",
    "siklar": [
     "Londra Konferansı'nın toplanması",
     "Gümrü Antlaşması'nın imzalanması",
     "İstiklal Marşı'nın kabul edilmesi",
     "Moskova Antlaşması'nın imzalanması",
     "Teşkilat-ı Esasiye'nin kabul edilmesi"
    ],
    "dogru": 1,
    "aciklama": "Gümrü, 3 Aralık 1920'de Doğu Cephesi'nin sonucu olarak imzalandı. Öbürleri 1921'in ilk aylarındadır.",
    "kaynak": "İnönü Savaşları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-010",
    "kart": 6,
    "soru": "Mustafa Kemal Paşa \"Siz orada yalnız düşmanı değil, milletin makûs talihini de yendiniz.\" sözünü hangi savaştan sonra söylemiştir?",
    "siklar": [
     "Birinci İnönü Savaşı",
     "Sakarya Meydan Savaşı",
     "Kütahya-Eskişehir Savaşları",
     "İkinci İnönü Savaşı",
     "Başkomutanlık Meydan Savaşı"
    ],
    "dogru": 3,
    "aciklama": "Bu söz, İkinci İnönü Zaferi üzerine İsmet Bey'e çekilen telgrafta yer alır.",
    "kaynak": "İnönü Savaşları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-011",
    "kart": 7,
    "soru": "Ordunun ihtiyaçlarını karşılamak için Sakarya Savaşı'ndan önce yayımlanan emirler aşağıdakilerden hangisidir?",
    "siklar": [
     "Amasya Genelgesi",
     "Tekâlif-i Milliye Emirleri",
     "Misak-ı Millî",
     "Hıyanet-i Vataniye Kanunu",
     "Takrir-i Sükûn Kanunu"
    ],
    "dogru": 1,
    "aciklama": "Başkomutan Mustafa Kemal Paşa, Ağustos 1921'de bu emirlerle halktan giyecek, yiyecek ve taşıt istedi.",
    "kaynak": "Sakarya Meydan Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-012",
    "kart": 7,
    "soru": "\"Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.\" sözü hangi savaşla ilgilidir?",
    "siklar": [
     "Sakarya Meydan Savaşı",
     "Birinci İnönü Savaşı",
     "İkinci İnönü Savaşı",
     "Çanakkale Savaşı",
     "Büyük Taarruz"
    ],
    "dogru": 0,
    "aciklama": "Söz, bir çizginin değil bütün vatan yüzeyinin savunulacağını anlatır ve Sakarya'daki savunma anlayışını gösterir.",
    "kaynak": "Sakarya Meydan Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-013",
    "kart": 7,
    "soru": "Mustafa Kemal Paşa'ya gazi unvanı ve mareşal rütbesi aşağıdaki gelişmelerden hangisinden sonra verilmiştir?",
    "siklar": [
     "Çanakkale Zaferi",
     "Büyük Taarruz",
     "Birinci İnönü Zaferi",
     "Sakarya Zaferi",
     "Lozan Antlaşması"
    ],
    "dogru": 3,
    "aciklama": "Meclis, 19 Eylül 1921'de çıkardığı kanunla bu unvanı ve rütbeyi verdi.",
    "kaynak": "Sakarya Meydan Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-014",
    "kart": 8,
    "soru": "Büyük Taarruz aşağıdaki tarihlerin hangisinde başlamıştır?",
    "siklar": [
     "5 Ağustos 1921",
     "23 Ağustos 1921",
     "26 Ağustos 1922",
     "30 Ağustos 1922",
     "9 Eylül 1922"
    ],
    "dogru": 2,
    "aciklama": "30 Ağustos Başkomutanlık Meydan Savaşı'nın kazanıldığı, 9 Eylül ise İzmir'in kurtulduğu gündür.",
    "kaynak": "Büyük Taarruz",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA2-015",
    "kart": 8,
    "soru": "Başkomutanlık Meydan Savaşı aşağıdaki yerlerden hangisinde kazanılmıştır?",
    "siklar": [
     "Kocatepe",
     "Polatlı",
     "İnönü",
     "Haymana",
     "Dumlupınar"
    ],
    "dogru": 4,
    "aciklama": "Taarruz Kocatepe'den başladı, düşmanın büyük kısmı 30 Ağustos 1922'de Dumlupınar'da yok edildi.",
    "kaynak": "Büyük Taarruz",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata3",
  "ad": "Lozan ve Cumhuriyetin İlanı",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Mudanya Ateşkes Antlaşması",
    "tarih": "11 Ekim 1922",
    "metin": "Ordumuz İzmir'i kurtardıktan sonra Boğazlar'a yöneldi. İngilizlerle savaş ihtimali doğdu, ancak taraflar görüşmeyi seçti. Görüşmeler Marmara kıyısındaki Mudanya'da yapıldı ve bizi İsmet Paşa temsil etti. Yunanistan görüşmelere doğrudan katılmadı, adına İngiltere, Fransa ve İtalya konuştu.\nAntlaşma 11 Ekim 1922'de imzalandı. Bu antlaşmanın en önemli sonucu, Doğu Trakya'nın savaş yapılmadan geri alınmasıdır. Yunan askerleri bölgeyi on beş gün içinde boşalttı. İstanbul ve Boğazlar'ın yönetimi de Büyük Millet Meclisi Hükûmeti'ne bırakıldı.\nİtilaf askerleri ise barış imzalanana kadar İstanbul'da kalacaktı. Böylece Kurtuluş Savaşı'nın silahlı dönemi bitti ve diplomasi dönemi başladı. Sınavda Mondros ile Mudanya karıştırılır. Mondros bizi silahsız bıraktı, Mudanya ise zaferimizi belgeledi.",
    "civi": "Mudanya'da tek kurşun atılmadan Doğu Trakya geri alındı. Zeytin ağaçlarını ve sahildeki beyaz konağı gördüğünüzde bu kazancı hatırlayın.",
    "gorsel": "tck/gk/ata3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Saltanatın Kaldırılması",
    "tarih": "1 Kasım 1922",
    "metin": "İtilaf Devletleri, Lozan'daki barış görüşmelerine hem Ankara'yı hem de İstanbul Hükûmeti'ni çağırdı. Amaçları iki taraf arasında ayrılık çıkarmak ve bundan yararlanmaktı. Büyük Millet Meclisi bu oyunu bozdu ve 1 Kasım 1922'de saltanatı kaldırdı. Önce saltanat ile halifelik birbirinden ayrıldı.\nSaltanat kalktı, halifelik ise o gün için sürdü. Böylece Osmanlı Devleti resmen sona erdi ve Lozan'a yalnız Ankara'nın temsilcileri gitti. Son padişah Vahdettin 17 Kasım 1922'de bir İngiliz gemisiyle yurttan ayrıldı. Meclis, onun yerine Abdülmecit Efendi'yi halife seçti.\nAbdülmecit Efendi'nin yönetim yetkisi yoktu. Bu adım, laikliğe ve Cumhuriyete giden yolun ilk büyük aşamasıdır. Sınavda sıralama sorulur. Önce saltanat, sonra Cumhuriyetin ilanı, en son halifeliğin kaldırılması gelir.",
    "civi": "Saltanat kalktı ki Lozan'a tek ses gitsin. Boğaz'dan uzaklaşan gemiyi gördüğünüzde son padişahın ayrılışını hatırlayın.",
    "gorsel": "tck/gk/ata3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Lozan Barış Antlaşması",
    "tarih": "24 Temmuz 1923",
    "metin": "Görüşmeler 20 Kasım 1922'de İsviçre'de başladı ve Türk heyetine İsmet Paşa başkanlık etti. Ermeni yurdu ile kapitülasyonlar konusunda hiçbir taviz verilmeyecekti. Kapitülasyon, yabancılara tanınan ekonomik ve hukuki ayrıcalık demektir. Anlaşma sağlanamayınca görüşmeler 4 Şubat 1923'te kesildi, nisanda yeniden başladı.\nAntlaşma 24 Temmuz 1923'te imzalandı. Kapitülasyonlar bütünüyle kaldırıldı. Azınlıkların hepsi Türk vatandaşı sayıldı. Savaş tazminatına karşılık Karaağaç bize bırakıldı.\nBoğazlar ise başkanı Türk olan uluslararası bir komisyona verildi. Irak sınırı, yani Musul konusu çözülemedi ve sonraya kaldı. Lozan, yeni Türk devletinin bağımsızlığının bütün dünyaca tanındığı belgedir. Sevr'i geçersiz kılmıştır ve bugün de yürürlüktedir.",
    "civi": "Lozan'da kapitülasyon bitti, Musul ise çözülemeden kaldı. Alp Dağları'nın önündeki masayı gördüğünüzde bağımsızlığımızın tapusunu hatırlayın.",
    "gorsel": "tck/gk/ata3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Cumhuriyetin İlanı",
    "tarih": "29 Ekim 1923",
    "metin": "Saltanat kalkmıştı, ancak devletin adı ve başkanı belli değildi. Ekim 1923'te bir hükûmet bunalımı çıktı, çünkü bakanları Meclis tek tek seçiyordu ve anlaşma sağlanamıyordu. Mustafa Kemal Paşa çözüm olarak anayasa değişikliği hazırladı. Cumhuriyet 29 Ekim 1923'te ilan edildi.\nDevletin adı Türkiye Cumhuriyeti oldu. Meclis, Mustafa Kemal Paşa'yı ilk Cumhurbaşkanı seçti. İlk Başbakan İsmet Paşa, Cumhuriyetin ilk Meclis Başkanı ise Fethi Bey oldu. Meclis hükûmeti sisteminden kabine sistemine geçildi.\nKabine sisteminde Cumhurbaşkanı başbakanı seçer, başbakan da bakanlarını belirler. Ankara ise Cumhuriyetten önce, 13 Ekim 1923'te başkent yapılmıştı. Sınavda bu sıra sorulur. Önce başkent belirlendi, on altı gün sonra Cumhuriyet ilan edildi.",
    "civi": "Önce başkent Ankara, sonra Cumhuriyet geldi. Ekim ayında atılan top seslerini duyduğunuzda iki tarihi sırasıyla hatırlayın.",
    "gorsel": "tck/gk/ata3_4.webp"
   },
   {
    "no": 5,
    "baslik": "3 Mart 1924 Kanunları",
    "tarih": "3 Mart 1924",
    "metin": "Meclis aynı gün birkaç büyük adım attı ve bu adımların hepsi laik devlete hizmet etti. İlk adım halifeliğin kaldırılmasıdır. Osmanlı hanedanı da yurt dışına çıkarıldı.\nİkinci adım Tevhid-i Tedrisat Kanunu'dur, yani öğretimin birleştirilmesidir. Bu kanunla bütün okullar Millî Eğitim Bakanlığına bağlandı. Üçüncü adımda Şeriye ve Evkaf Vekâleti kaldırıldı. Bu bakanlığın din işlerini Diyanet İşleri Başkanlığı, vakıf işlerini Vakıflar Genel Müdürlüğü üstlendi.\nDördüncü adımda Erkân-ı Harbiye Vekâleti kaldırıldı ve yerine Genelkurmay Başkanlığı kuruldu. Böylece ordu hükûmetin içinden çıkarıldı ve siyasetten uzaklaştı. Sınavda bu kanunların aynı gün çıktığı sorulur. Medreseler de kısa süre sonra Tevhid-i Tedrisat Kanunu'na dayanılarak kapatıldı.",
    "civi": "3 Mart'ta dört kapı kapandı ve yerine dört yeni düzen geldi. Takvim yaprağı mart ayını gösterdiğinde halifeliği ve öğretim birliğini hatırlayın.",
    "gorsel": "tck/gk/ata3_5.webp"
   },
   {
    "no": 6,
    "baslik": "Çok Partili Hayat Denemeleri",
    "tarih": "1924 - 1930",
    "metin": "Cumhuriyetin ilk partisi Halk Fırkası'dır ve Mustafa Kemal Paşa tarafından 1923'te kuruldu. İlk muhalefet partisi ise Terakkiperver Cumhuriyet Fırkası'dır. Bu partiyi 1924'te Kâzım Karabekir, Rauf ve Ali Fuat gibi Millî Mücadele komutanları kurdu. 1925'te doğuda Şeyh Sait Ayaklanması çıktı.\nHükûmet, Takrir-i Sükûn Kanunu'nu çıkardı, yani huzuru sağlayan bir kanun getirdi. Parti bu ortamda kapatıldı. İkinci deneme 1930'da yapıldı. Fethi Bey, Mustafa Kemal Paşa'nın isteğiyle Serbest Cumhuriyet Fırkası'nı kurdu.\nRejim karşıtları partiye sızınca Fethi Bey partiyi kendisi kapattı. Kısa süre sonra Menemen Olayı yaşandı ve öğretmen Asteğmen Kubilay şehit edildi. Sınavda fark şudur. Birinci partiyi hükûmet, ikinci partiyi kendi kurucusu kapattı.",
    "civi": "Terakkiperver'i hükûmet, Serbest Fırka'yı kendi kurucusu kapattı. Çok partili düzene kalıcı geçiş için 1945'i beklemek gerekti.",
    "gorsel": "tck/gk/ata3_6.webp"
   }
  ],
  "karisan": [
   [
    "Doğu Trakya'yı savaşsız kazandıran antlaşma",
    "Mudanya",
    "Mondros"
   ],
   [
    "Lozan'da çözülemeyen konu",
    "Musul",
    "Kapitülasyonlar"
   ],
   [
    "Önce olan gelişme",
    "Ankara'nın başkent olması",
    "Cumhuriyetin ilanı"
   ],
   [
    "Halifeliğin kaldırıldığı tarih",
    "3 Mart 1924",
    "1 Kasım 1922"
   ],
   [
    "Cumhuriyetin ilk Başbakanı",
    "İsmet Paşa",
    "Fethi Bey"
   ],
   [
    "İlk muhalefet partisi",
    "Terakkiperver Cumhuriyet Fırkası",
    "Serbest Cumhuriyet Fırkası"
   ],
   [
    "Kurucusunun kapattığı parti",
    "Serbest Cumhuriyet Fırkası",
    "Terakkiperver Cumhuriyet Fırkası"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA3-001",
    "kart": 1,
    "soru": "Doğu Trakya'nın savaş yapılmadan geri alınmasını sağlayan antlaşma aşağıdakilerden hangisidir?",
    "siklar": [
     "Mondros Ateşkes Antlaşması",
     "Gümrü Antlaşması",
     "Mudanya Ateşkes Antlaşması",
     "Ankara Antlaşması",
     "Kars Antlaşması"
    ],
    "dogru": 2,
    "aciklama": "11 Ekim 1922'de imzalanan Mudanya ile Yunan askerleri Doğu Trakya'yı on beş günde boşalttı.",
    "kaynak": "Mudanya Ateşkes Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-002",
    "kart": 1,
    "soru": "Mudanya görüşmelerinde Büyük Millet Meclisi Hükûmeti'ni aşağıdakilerden hangisi temsil etmiştir?",
    "siklar": [
     "İsmet Paşa",
     "Fevzi Paşa",
     "Rauf Bey",
     "Kâzım Karabekir Paşa",
     "Refet Paşa"
    ],
    "dogru": 0,
    "aciklama": "Batı Cephesi Komutanı İsmet Paşa, hem Mudanya'da hem Lozan'da Türk tarafını temsil etti.",
    "kaynak": "Mudanya Ateşkes Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-003",
    "kart": 2,
    "soru": "Saltanatın 1 Kasım 1922'de kaldırılmasını hızlandıran gelişme aşağıdakilerden hangisidir?",
    "siklar": [
     "Sevr Antlaşması'nın imzalanması",
     "İzmir'in Yunanlardan geri alınması",
     "Ankara'nın başkent yapılması",
     "Terakkiperver Cumhuriyet Fırkası'nın kurulması",
     "Lozan görüşmelerine İstanbul Hükûmeti'nin de çağrılması"
    ],
    "dogru": 4,
    "aciklama": "İtilaf Devletleri iki hükûmeti çağırarak ayrılık çıkarmak istedi. Meclis saltanatı kaldırarak bu durumu önledi.",
    "kaynak": "Saltanatın Kaldırılması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-004",
    "kart": 2,
    "soru": "Saltanat kaldırıldıktan sonra Büyük Millet Meclisi tarafından halife seçilen kişi aşağıdakilerden hangisidir?",
    "siklar": [
     "Vahdettin",
     "Abdülmecit Efendi",
     "Mehmet Reşat",
     "Damat Ferit Paşa",
     "Tevfik Paşa"
    ],
    "dogru": 1,
    "aciklama": "Vahdettin yurttan ayrılınca Meclis Abdülmecit Efendi'yi halife seçti. Halifelik 3 Mart 1924'te kaldırıldı.",
    "kaynak": "Saltanatın Kaldırılması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-005",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi Lozan Barış Antlaşması'nda çözülemeyip sonraya bırakılmıştır?",
    "siklar": [
     "Kapitülasyonlar",
     "Azınlıklar",
     "Yunanistan sınırı",
     "Irak sınırı ve Musul",
     "Savaş tazminatı"
    ],
    "dogru": 3,
    "aciklama": "Musul konusu Türkiye ile İngiltere arasında görüşülmek üzere ertelendi ve 1926'da Ankara Antlaşması'yla sonuçlandı.",
    "kaynak": "Lozan Barış Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-006",
    "kart": 3,
    "soru": "Lozan görüşmelerine giden Türk heyetinden özellikle taviz vermemesi istenen iki konu aşağıdakilerden hangisidir?",
    "siklar": [
     "Ermeni yurdu ve kapitülasyonlar",
     "Boğazlar ve savaş tazminatı",
     "Musul ve nüfus değişimi",
     "Hatay ve Batı Trakya",
     "Osmanlı borçları ve yabancı okullar"
    ],
    "dogru": 0,
    "aciklama": "Bu iki konu tam bağımsızlıkla doğrudan ilgiliydi. Kapitülasyonlar bütünüyle kaldırıldı, Ermeni yurdu isteği de reddedildi.",
    "kaynak": "Lozan Barış Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-007",
    "kart": 3,
    "soru": "Lozan Barış Antlaşması'na göre Boğazların yönetimi ile ilgili aşağıdakilerden hangisi doğrudur?",
    "siklar": [
     "Bütünüyle Türkiye'nin yönetimine verilmiştir.",
     "İngiltere'nin tek başına yönetimine bırakılmıştır.",
     "Başkanı Türk olan uluslararası bir komisyona bırakılmıştır.",
     "Milletler Cemiyeti askerlerinin denetimine verilmiştir.",
     "Karadeniz'e kıyısı olan devletlere bırakılmıştır."
    ],
    "dogru": 2,
    "aciklama": "Boğazlar ancak 1936'da Montrö Sözleşmesi'yle bütünüyle Türk egemenliğine geçti.",
    "kaynak": "Lozan Barış Antlaşması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-008",
    "kart": 4,
    "soru": "Ekim 1923'te yaşanan hükûmet bunalımı aşağıdaki gelişmelerden hangisiyle çözülmüştür?",
    "siklar": [
     "Saltanatın kaldırılması",
     "Halifeliğin kaldırılması",
     "Seçimlerin yenilenmesi",
     "Halk Fırkası'nın kurulması",
     "Cumhuriyetin ilan edilmesi"
    ],
    "dogru": 4,
    "aciklama": "Cumhuriyetin ilanıyla kabine sistemine geçildi. Böylece bakanların Mecliste tek tek seçilmesinden doğan sıkıntı bitti.",
    "kaynak": "Cumhuriyetin İlanı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-009",
    "kart": 4,
    "soru": "Cumhuriyet döneminin ilk Başbakanı aşağıdakilerden hangisidir?",
    "siklar": [
     "Fethi Bey",
     "İsmet Paşa",
     "Rauf Bey",
     "Fevzi Paşa",
     "Celâl Bey"
    ],
    "dogru": 1,
    "aciklama": "Cumhurbaşkanı Mustafa Kemal Paşa, hükûmeti kurma görevini İsmet Paşa'ya verdi. Fethi Bey ise Meclis Başkanı seçildi.",
    "kaynak": "Cumhuriyetin İlanı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-010",
    "kart": 4,
    "soru": "Aşağıdaki gelişmelerin hangisi diğerlerinden önce gerçekleşmiştir?",
    "siklar": [
     "Lozan Antlaşması'nın imzalanması",
     "Cumhuriyetin ilan edilmesi",
     "Ankara'nın başkent olması",
     "Saltanatın kaldırılması",
     "Halifeliğin kaldırılması"
    ],
    "dogru": 3,
    "aciklama": "Sıra saltanat (1 Kasım 1922), Lozan (24 Temmuz 1923), başkent (13 Ekim 1923), Cumhuriyet (29 Ekim 1923) ve halifelik (3 Mart 1924) biçimindedir.",
    "kaynak": "Cumhuriyetin İlanı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-011",
    "kart": 5,
    "soru": "Aşağıdakilerden hangisi 3 Mart 1924'te kabul edilen kanunlardan biri değildir?",
    "siklar": [
     "Halifeliğin kaldırılması",
     "Türk Medeni Kanunu",
     "Tevhid-i Tedrisat Kanunu",
     "Şeriye ve Evkaf Vekâleti'nin kaldırılması",
     "Erkân-ı Harbiye Vekâleti'nin kaldırılması"
    ],
    "dogru": 1,
    "aciklama": "Türk Medeni Kanunu 17 Şubat 1926'da kabul edildi. Öbürleri aynı gün, 3 Mart 1924'te çıkarıldı.",
    "kaynak": "3 Mart 1924 Kanunları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-012",
    "kart": 5,
    "soru": "Ülkedeki bütün okulların Millî Eğitim Bakanlığına bağlanmasını sağlayan kanun aşağıdakilerden hangisidir?",
    "siklar": [
     "Takrir-i Sükûn Kanunu",
     "Teşvik-i Sanayi Kanunu",
     "Hıyanet-i Vataniye Kanunu",
     "Maarif Teşkilatı Hakkında Kanun",
     "Tevhid-i Tedrisat Kanunu"
    ],
    "dogru": 4,
    "aciklama": "Tevhid-i Tedrisat, öğretimin birleştirilmesi demektir ve eğitimdeki ikiliği kaldırmıştır.",
    "kaynak": "3 Mart 1924 Kanunları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-013",
    "kart": 6,
    "soru": "Cumhuriyet döneminin ilk muhalefet partisi aşağıdakilerden hangisidir?",
    "siklar": [
     "Terakkiperver Cumhuriyet Fırkası",
     "Serbest Cumhuriyet Fırkası",
     "Halk Fırkası",
     "Demokrat Parti",
     "Hürriyet ve İtilaf Fırkası"
    ],
    "dogru": 0,
    "aciklama": "Kâzım Karabekir ve arkadaşları tarafından 1924'te kuruldu, 1925'te kapatıldı.",
    "kaynak": "Çok Partili Hayat Denemeleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-014",
    "kart": 6,
    "soru": "Serbest Cumhuriyet Fırkası'nın kurucusu aşağıdakilerden hangisidir?",
    "siklar": [
     "Kâzım Karabekir",
     "Rauf Bey",
     "Ali Fuat Paşa",
     "Fethi Bey",
     "İsmet Paşa"
    ],
    "dogru": 3,
    "aciklama": "Fethi Bey, yani Ali Fethi Okyar, partiyi 1930'da kurdu ve aynı yıl kendisi kapattı.",
    "kaynak": "Çok Partili Hayat Denemeleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA3-015",
    "kart": 6,
    "soru": "Takrir-i Sükûn Kanunu aşağıdaki olaylardan hangisi üzerine çıkarılmıştır?",
    "siklar": [
     "Menemen Olayı",
     "İzmir Suikastı",
     "Şeyh Sait Ayaklanması",
     "Anzavur Ayaklanması",
     "Musul Sorunu"
    ],
    "dogru": 2,
    "aciklama": "Ayaklanma 1925'te doğuda çıktı. Hükûmet, düzeni sağlamak için Mart 1925'te bu kanunu çıkardı.",
    "kaynak": "Çok Partili Hayat Denemeleri",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata4",
  "ad": "İnkılaplar",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Hukuk Alanında İnkılaplar",
    "tarih": "1924 - 1937",
    "metin": "Osmanlı'da aynı konuya farklı mahkemeler farklı kurallarla bakıyordu. Cumhuriyet bu karışıklığa son verdi ve herkese aynı kanunu uyguladı. 1924 Anayasası 20 Nisan 1924'te kabul edildi. En önemli adım Türk Medeni Kanunu'dur.\nBu kanun 17 Şubat 1926'da kabul edildi ve İsviçre'den örnek alındı. Medeni Kanun evlenme, boşanma ve miras işlerini düzenler. Resmî nikâh zorunlu oldu, tek eşlilik esası geldi. Kadın mirasta ve tanıklıkta erkekle eşit oldu.\nCeza Kanunu İtalya'dan, Borçlar Kanunu yine İsviçre'den örnek alındı. Laiklik ise iki adımda yerleşti. 1928'de Anayasadan devletin dininin İslam olduğunu söyleyen ifade çıkarıldı. 5 Şubat 1937'de altı ilke Anayasaya girdi ve laiklik anayasal bir ilke oldu.",
    "civi": "Medeni Kanun İsviçre'den, Ceza Kanunu İtalya'dan geldi. Nikâh masasını gördüğünüzde İsviçre'yi hatırlayın.",
    "gorsel": "tck/gk/ata4_1.webp"
   },
   {
    "no": 2,
    "baslik": "Eğitim ve Kültür Alanında İnkılaplar",
    "tarih": "1924 - 1933",
    "metin": "İlk adım 3 Mart 1924'te atıldı ve bütün okullar tek çatı altında toplandı. Büyük değişim ise harflerle geldi. Yeni Türk harfleri 1 Kasım 1928'de kabul edildi.\nYeni yazıyı halka öğretmek için Millet Mektepleri açıldı. Mustafa Kemal Paşa kara tahtanın başına geçti ve başöğretmen unvanını aldı. Sonra tarih ve dil çalışmaları başladı.\nTürk Tarih Kurumu 1931'de, Türk Dil Kurumu 1932'de kuruldu. Türk Tarih Kurumunun amacı, Türk tarihini kendi kaynaklarından araştırmaktır. Türk Dil Kurumunun amacı ise Türkçeyi sadeleştirmek ve zenginleştirmektir.\nİkisi de milliyetçilik ilkesiyle ilgilidir. 1933'te üniversite reformu yapıldı ve Darülfünun kapatılıp İstanbul Üniversitesi kuruldu. Sınavda kurumların yılları karıştırılır. Önce tarih, bir yıl sonra dil kurumu gelir.",
    "civi": "Harf 1928'de, tarih 1931'de, dil 1932'de geldi. Önce yazıyı öğrendik, sonra tarihimizi, en son dilimizi araştırdık.",
    "gorsel": "tck/gk/ata4_2.webp"
   },
   {
    "no": 3,
    "baslik": "Toplumsal Alanda İnkılaplar",
    "tarih": "1925 - 1935",
    "metin": "Bu inkılapların amacı, toplumu çağdaş hayata uydurmak ve insanlar arasındaki ayrımları kaldırmaktı. Mustafa Kemal Paşa şapkayı halka ilk kez Kastamonu gezisinde tanıttı. Şapka Kanunu Kasım 1925'te çıktı. Aynı ay tekke, zaviye ve türbeler kapatıldı.\nAralık 1925'te ise miladi takvim ve uluslararası saat kabul edildi. 1931'de arşın ve okka bırakıldı, yerine metre ve kilogram geldi. Bu değişiklikler Batı ile ticareti kolaylaştırdı. Soyadı Kanunu 21 Haziran 1934'te kabul edildi.\nMeclis, Mustafa Kemal'e 24 Kasım 1934'te Atatürk soyadını verdi. Aynı ay ağa, paşa, hacı gibi lakap ve unvanlar kaldırıldı. Bu son adım halkçılıkla ilgilidir, çünkü insanları birbirine eşit kılar. 1935'te hafta tatili cumadan pazara alındı.",
    "civi": "Şapka Kastamonu'da tanıtıldı, aynı yıl takvim ve saat değişti. Sarımsak ve taş konakları gördüğünüzde Şapka İnkılabı'nı hatırlayın.",
    "gorsel": "tck/gk/ata4_3.webp"
   },
   {
    "no": 4,
    "baslik": "Kadın Hakları",
    "tarih": "1926 - 1934",
    "metin": "Kadın haklarını iki grupta düşünmek gerekir. Birinci grup toplumsal haklardır ve bunları 1926'daki Medeni Kanun sağladı. Kadın evlenmede, boşanmada ve mirasta eşitlik kazandı. Ancak Medeni Kanun siyasi hak vermedi.\nSınavdaki en büyük tuzak budur. İkinci grup siyasi haklardır ve üç adımda geldi. Kadınlar 1930'da belediye seçimlerine katılma hakkını aldı. 1933'te köyde muhtar seçme ve seçilme hakkı tanındı.\n5 Aralık 1934'te ise milletvekili seçme ve seçilme hakkı verildi. Kadınlar bu hakkı 1935 seçiminde kullandı ve Meclise girdi. Türk kadını bu hakkı Fransa ve İtalya gibi birçok Avrupa ülkesinden önce elde etti. Siyasi hakların verilmesi hem cumhuriyetçilikle hem halkçılıkla ilgilidir.",
    "civi": "Kadın önce belediyede, sonra köyde, en son Mecliste söz sahibi oldu. Yıllar 1930, 1933 ve 1934 diye merdiven gibi yükselir.",
    "gorsel": "tck/gk/ata4_4.webp"
   },
   {
    "no": 5,
    "baslik": "Ekonomi Alanında İnkılaplar",
    "tarih": "1923 - 1938",
    "metin": "Daha Cumhuriyet ilan edilmeden, Şubat 1923'te İzmir İktisat Kongresi toplandı. Kongrede Misak-ı İktisadi, yani ekonomi andı kabul edildi. Amaç, siyasi bağımsızlığı ekonomik bağımsızlıkla tamamlamaktı. 1925'te aşar vergisi kaldırıldı.\nAşar, köylünün ürününden onda bir alınan vergiydi. Bu adım halkçılıkla ilgilidir. Özel girişimi desteklemek için 1924'te İş Bankası kuruldu, 1927'de Teşvik-i Sanayi Kanunu çıkarıldı. Türk limanları arasında taşımacılık hakkı da yalnız Türk gemilerine verildi.\nBunu 1 Temmuz 1926'da yürürlüğe giren Kabotaj Kanunu sağladı. 1929 dünya bunalımı özel sektörü zora soktu. Devlet bu yüzden yatırımı kendisi üstlendi ve devletçilik uygulandı. Birinci Beş Yıllık Sanayi Planı yapıldı, Sümerbank, Etibank ve Maden Tetkik ve Arama Enstitüsü kuruldu.",
    "civi": "Aşar köylünün sırtından, kapitülasyon denizlerin üzerinden kalktı. 1 Temmuz'da limandaki bayraklı gemileri gördüğünüzde Kabotaj'ı hatırlayın.",
    "gorsel": "tck/gk/ata4_5.webp"
   }
  ],
  "karisan": [
   [
    "Medeni Kanun'un örnek alındığı ülke",
    "İsviçre",
    "İtalya"
   ],
   [
    "Ceza Kanunu'nun örnek alındığı ülke",
    "İtalya",
    "İsviçre"
   ],
   [
    "Türk Tarih Kurumunun kuruluşu",
    "1931",
    "1932"
   ],
   [
    "Laikliğin Anayasaya girmesi",
    "1937",
    "1928"
   ],
   [
    "Kadınların belediye seçimine katılma hakkı",
    "1930",
    "1934"
   ],
   [
    "Medeni Kanun'un kadına vermediği hak",
    "Seçme ve seçilme",
    "Mirasta eşitlik"
   ],
   [
    "Aşar vergisinin kaldırılması",
    "1925",
    "1923"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA4-001",
    "kart": 1,
    "soru": "1926'da kabul edilen Türk Medeni Kanunu aşağıdaki ülkelerden hangisinin kanunu örnek alınarak hazırlanmıştır?",
    "siklar": [
     "İtalya",
     "Fransa",
     "Almanya",
     "İsviçre",
     "Belçika"
    ],
    "dogru": 3,
    "aciklama": "Medeni Kanun ve Borçlar Kanunu İsviçre'den, Türk Ceza Kanunu ise İtalya'dan örnek alındı.",
    "kaynak": "Hukuk Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-002",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi Türk Medeni Kanunu'nun kadınlara sağladığı haklardan biri değildir?",
    "siklar": [
     "Mirasta eşitlik",
     "Milletvekili seçme ve seçilme",
     "Boşanma davası açabilme",
     "Tanıklıkta eşitlik",
     "Resmî nikâh güvencesi"
    ],
    "dogru": 1,
    "aciklama": "Medeni Kanun siyasi hak vermedi. Kadınlar milletvekili seçme ve seçilme hakkını 5 Aralık 1934'te kazandı.",
    "kaynak": "Hukuk Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-003",
    "kart": 1,
    "soru": "Laiklik ilkesi aşağıdaki yılların hangisinde Anayasaya girmiştir?",
    "siklar": [
     "1921",
     "1924",
     "1928",
     "1934",
     "1937"
    ],
    "dogru": 4,
    "aciklama": "1928'de devletin diniyle ilgili ifade çıkarıldı, laiklik ise öbür ilkelerle birlikte 5 Şubat 1937'de Anayasaya girdi.",
    "kaynak": "Hukuk Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-004",
    "kart": 2,
    "soru": "Yeni Türk harflerini halka öğretmek amacıyla açılan kurumlar aşağıdakilerden hangisidir?",
    "siklar": [
     "Millet Mektepleri",
     "Köy Enstitüleri",
     "Halkevleri",
     "İmam Hatip Mektepleri",
     "Darülfünun"
    ],
    "dogru": 0,
    "aciklama": "Harfler 1 Kasım 1928'de kabul edilince yetişkinlere okuma yazma öğretmek için Millet Mektepleri açıldı.",
    "kaynak": "Eğitim ve Kültür Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-005",
    "kart": 2,
    "soru": "Türk Tarih Kurumu ile Türk Dil Kurumunun kurulması öncelikle aşağıdaki ilkelerden hangisiyle ilgilidir?",
    "siklar": [
     "Devletçilik",
     "Laiklik",
     "Milliyetçilik",
     "Cumhuriyetçilik",
     "Halkçılık"
    ],
    "dogru": 2,
    "aciklama": "Millî tarih ve millî dil bilincini güçlendiren çalışmalar milliyetçilik ilkesinin uygulamalarıdır.",
    "kaynak": "Eğitim ve Kültür Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-006",
    "kart": 2,
    "soru": "1933 üniversite reformuyla kapatılan ve yerine İstanbul Üniversitesi kurulan kurum aşağıdakilerden hangisidir?",
    "siklar": [
     "Enderun",
     "Mekteb-i Mülkiye",
     "Darüşşafaka",
     "Mühendishane",
     "Darülfünun"
    ],
    "dogru": 4,
    "aciklama": "Darülfünun, Osmanlı'dan kalan yükseköğretim kurumuydu. Yerine çağdaş anlayışla İstanbul Üniversitesi kuruldu.",
    "kaynak": "Eğitim ve Kültür Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-007",
    "kart": 3,
    "soru": "Mustafa Kemal Paşa şapkayı halka ilk kez aşağıdaki illerden hangisinde tanıtmıştır?",
    "siklar": [
     "Sivas",
     "Kastamonu",
     "Samsun",
     "Konya",
     "Bursa"
    ],
    "dogru": 1,
    "aciklama": "Ağustos 1925'teki Kastamonu gezisinde tanıttı. Şapka Kanunu aynı yılın Kasım ayında çıktı.",
    "kaynak": "Toplumsal Alanda İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-008",
    "kart": 3,
    "soru": "1934'te ağa, hacı, paşa gibi lakap ve unvanların kaldırılması öncelikle aşağıdaki ilkelerden hangisiyle ilgilidir?",
    "siklar": [
     "Devletçilik",
     "Milliyetçilik",
     "Cumhuriyetçilik",
     "Halkçılık",
     "Laiklik"
    ],
    "dogru": 3,
    "aciklama": "Ayrıcalık gösteren unvanlar kalkınca insanlar toplum içinde eşit oldu. Eşitlik halkçılığın özüdür.",
    "kaynak": "Toplumsal Alanda İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-009",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi Batı ile ekonomik ilişkileri kolaylaştırmak amacı taşıyan inkılaplardan biridir?",
    "siklar": [
     "Uluslararası ölçülerin kabul edilmesi",
     "Tekke ve zaviyelerin kapatılması",
     "Soyadı Kanunu'nun çıkarılması",
     "Halifeliğin kaldırılması",
     "Türk Dil Kurumunun kurulması"
    ],
    "dogru": 0,
    "aciklama": "Metre ve kilogramın kabulü, takvim ve saat değişikliğiyle birlikte ticarette birlik sağladı.",
    "kaynak": "Toplumsal Alanda İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-010",
    "kart": 4,
    "soru": "Türk kadınları aşağıdaki haklardan hangisini ilk olarak kazanmıştır?",
    "siklar": [
     "Milletvekili seçme",
     "Milletvekili seçilme",
     "Belediye seçimlerine katılma",
     "Muhtar seçilme",
     "Köy ihtiyar heyetine seçilme"
    ],
    "dogru": 2,
    "aciklama": "Belediye hakkı 1930'da, köydeki haklar 1933'te, milletvekilliği hakkı 1934'te verildi.",
    "kaynak": "Kadın Hakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-011",
    "kart": 4,
    "soru": "Türk kadınına milletvekili seçme ve seçilme hakkı aşağıdaki yılların hangisinde tanınmıştır?",
    "siklar": [
     "1926",
     "1934",
     "1930",
     "1933",
     "1937"
    ],
    "dogru": 1,
    "aciklama": "Hak 5 Aralık 1934'te tanındı ve kadınlar 1935 seçiminde Meclise girdi.",
    "kaynak": "Kadın Hakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-012",
    "kart": 5,
    "soru": "Misak-ı İktisadi aşağıdaki toplantılardan hangisinde kabul edilmiştir?",
    "siklar": [
     "Sivas Kongresi",
     "Erzurum Kongresi",
     "Lozan Konferansı",
     "Londra Konferansı",
     "İzmir İktisat Kongresi"
    ],
    "dogru": 4,
    "aciklama": "Kongre Şubat ve Mart 1923'te toplandı ve millî ekonominin hedeflerini belirledi.",
    "kaynak": "Ekonomi Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-013",
    "kart": 5,
    "soru": "Türk limanları arasında yolcu ve yük taşıma hakkını yalnız Türk gemilerine veren düzenleme aşağıdakilerden hangisidir?",
    "siklar": [
     "Teşvik-i Sanayi Kanunu",
     "Montrö Boğazlar Sözleşmesi",
     "Takrir-i Sükûn Kanunu",
     "Kabotaj Kanunu",
     "Misak-ı İktisadi"
    ],
    "dogru": 3,
    "aciklama": "Kanun 1 Temmuz 1926'da yürürlüğe girdi. Bu gün Denizcilik ve Kabotaj Bayramı olarak kutlanır.",
    "kaynak": "Ekonomi Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-014",
    "kart": 5,
    "soru": "Aşağıdakilerden hangisi devletçilik ilkesinin uygulamalarından biridir?",
    "siklar": [
     "Birinci Beş Yıllık Sanayi Planı'nın hazırlanması",
     "Aşar vergisinin kaldırılması",
     "İş Bankasının kurulması",
     "Teşvik-i Sanayi Kanunu'nun çıkarılması",
     "Kabotaj Kanunu'nun kabul edilmesi"
    ],
    "dogru": 0,
    "aciklama": "Devlet 1930'lardan itibaren yatırımları kendisi planladı. İş Bankası ve Teşvik-i Sanayi Kanunu özel girişimi destekler.",
    "kaynak": "Ekonomi Alanında İnkılaplar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA4-015",
    "kart": 5,
    "soru": "1925'te kaldırılan ve köylünün ürününden alınan vergi aşağıdakilerden hangisidir?",
    "siklar": [
     "Cizye",
     "Haraç",
     "Aşar",
     "Ağnam",
     "Varlık vergisi"
    ],
    "dogru": 2,
    "aciklama": "Aşar onda bir oranında alınırdı. Kaldırılması köylüyü rahatlattı ve halkçılık ilkesine hizmet etti.",
    "kaynak": "Ekonomi Alanında İnkılaplar",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata5",
  "ad": "Atatürk İlkeleri",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Cumhuriyetçilik",
    "tarih": "Altı ilkeden biri",
    "metin": "Cumhuriyetçilik, devleti yönetenlerin millet tarafından seçilmesini savunur. Egemenlik bir kişiye ya da aileye değil, millete aittir. Bir insan babasından kalan tahta oturuyorsa orada cumhuriyet yoktur. Millet sandığa gidip yöneticisini seçiyorsa cumhuriyet vardır.\nBu ilkenin anahtar kelimeleri seçim, millî egemenlik, meclis ve anayasadır. Büyük Millet Meclisinin açılması, saltanatın kaldırılması ve Cumhuriyetin ilanı bu ilkeyle ilgilidir. Kadınlara siyasi hakların verilmesi ve siyasi partilerin kurulması da bu gruptadır. Sınavda cumhuriyetçilik ile halkçılık karıştırılır.\nSoruda yönetime katılmak anlatılıyorsa cevap cumhuriyetçiliktir. Soruda insanların kanun önünde eşit olması anlatılıyorsa cevap halkçılıktır. Bütünleyicisi millî egemenliktir. Millî egemenlik, son sözün millete ait olması demektir.",
    "civi": "Cumhuriyetçilik sandıkla başlar, çünkü yöneticiyi millet seçer. Seçim sandığını gördüğünüzde bu ilkeyi hatırlayın.",
    "gorsel": "tck/gk/ata5_1.webp"
   },
   {
    "no": 2,
    "baslik": "Milliyetçilik",
    "tarih": "Altı ilkeden biri",
    "metin": "Atatürk milliyetçiliği, aynı vatanda yaşayan insanları ortak bir bağda birleştirir. Bu bağ ortak dil, ortak tarih, ortak kültür ve birlikte yaşama isteğidir. Irka veya mezhebe dayanmaz.\nKendini Türk hisseden herkes bu milletin bir parçasıdır. Başka milletlerin haklarına da saygı duyar ve saldırgan değildir. Bu ilkenin anahtar kelimeleri millet, birlik, vatan ve dildir. Kurtuluş Savaşı'nın kazanılması, Misak-ı Millî ve kapitülasyonların kaldırılması bu ilkeyle ilgilidir.\nTürk Tarih Kurumu ile Türk Dil Kurumunun açılması da bu gruptadır. Kabotaj Kanunu da millî çıkarı koruduğu için milliyetçilikle bağlantılıdır. Bütünleyicisi millî birlik ve beraberlik ile millî bağımsızlıktır. Soruda dil, tarih veya vatan birliği geçiyorsa önce milliyetçiliği düşünün.",
    "civi": "Milliyetçilik soya değil, ortak dile, tarihe ve yaşama isteğine bakar. Aynı halayda el ele duran insanları gördüğünüzde bu ilkeyi hatırlayın.",
    "gorsel": "tck/gk/ata5_2.webp"
   },
   {
    "no": 3,
    "baslik": "Halkçılık",
    "tarih": "Altı ilkeden biri",
    "metin": "Halkçılık, kanun önünde herkesin eşit olmasını ister. Hiçbir kişiye, aileye veya sınıfa ayrıcalık tanımaz. Devletin hizmeti halkın tamamına ulaşmalıdır.\nBir köylü çocuğuyla bir paşa çocuğu aynı okula gidebiliyorsa bu halkçılıktır. Bu ilkenin anahtar kelimeleri eşitlik, adalet, dayanışma ve sosyal devlettir. Medeni Kanun'un kabulü, aşar vergisinin kaldırılması ve Soyadı Kanunu bu ilkeyle ilgilidir. Ağa ve paşa gibi unvanların kaldırılması ile Millet Mekteplerinin açılması da bu gruptadır.\nHalkçılık, cumhuriyetçilik ve milliyetçiliğin doğal sonucudur. Sınavda dikkat edilecek nokta şudur. Halkçılık yönetime katılmayı değil, hizmetten ve kanundan eşit yararlanmayı anlatır. Sınıf çatışmasını reddeder ve iş bölümüne dayalı dayanışmayı savunur.",
    "civi": "Halkçılık aynı sofraya oturmaktır, kimsenin sandalyesi öbüründen yüksek değildir. Uzun imece sofrasını gördüğünüzde eşitliği hatırlayın.",
    "gorsel": "tck/gk/ata5_3.webp"
   },
   {
    "no": 4,
    "baslik": "Devletçilik",
    "tarih": "Altı ilkeden biri",
    "metin": "Devletçilik, ekonomik kalkınmada devletin de görev almasını savunur. Cumhuriyetin ilk yıllarında halkın elinde fabrika kuracak para yoktu. 1929 dünya bunalımı durumu daha da zorlaştırdı. Devlet bu yüzden fabrikayı, demir yolunu ve madeni kendisi işletti.\nAncak özel sektörü yasaklamadı. Bu nokta sınavda çok önemlidir. Devletçilik, özel girişimin gücünün yetmediği yere devletin girmesidir. Buna karma ekonomi denir.\nAnahtar kelimeleri yatırım, plan, fabrika ve bankadır. Birinci Beş Yıllık Sanayi Planı, Sümerbank ve Etibankın kurulması bu ilkeyle ilgilidir. İş Bankası ile Teşvik-i Sanayi Kanunu ise özel girişimi destekler, bu yüzden devletçiliğe örnek sayılmaz. Bu ilke Türkiye'nin kendi ihtiyacından doğmuştur ve başka bir ülkeden alınmamıştır.",
    "civi": "Özel girişimin gücü yetmeyince fabrikayı devlet kurdu. Nazilli'deki basma fabrikasını gördüğünüzde devletçiliği hatırlayın.",
    "gorsel": "tck/gk/ata5_4.webp"
   },
   {
    "no": 5,
    "baslik": "Laiklik",
    "tarih": "Altı ilkeden biri",
    "metin": "Laiklik, din işleri ile devlet işlerinin birbirinden ayrılmasıdır. Devlet kanun yaparken din kurallarını değil, aklı ve bilimi esas alır. Laiklik dinsizlik demek değildir.\nTam tersine, herkesin inancını ve ibadetini güvence altına alır. Devlet bütün inançlara eşit uzaklıkta durur ve kimseyi inancı yüzünden zorlamaz. Anahtar kelimeleri akıl, bilim, vicdan özgürlüğü ve hoşgörüdür.\nSaltanatın ve halifeliğin kaldırılması, Tevhid-i Tedrisat Kanunu ve Medeni Kanun bu ilkeyle ilgilidir. Tekke ve zaviyelerin kapatılması da bu gruptadır. Laiklik 1937'de Anayasaya girdi.\nBütünleyicisi akılcılık ve bilimselliktir. Sınavda Türk Dil Kurumu laiklikle ilişkilendirilirse yanılmayın. O kurumun temelinde milliyetçilik vardır. Halifelik ise doğrudan laiklikle ilgilidir.",
    "civi": "Laiklik inancı yasaklamaz, inancı herkes için güvenceye alır. Aynı sokakta yan yana duran ibadethaneleri gördüğünüzde bu ilkeyi hatırlayın.",
    "gorsel": "tck/gk/ata5_5.webp"
   },
   {
    "no": 6,
    "baslik": "İnkılapçılık",
    "tarih": "Altı ilkeden biri",
    "metin": "İnkılapçılık, eskiyen ve ihtiyacı karşılamayan kurumları kaldırıp yerine yenisini koymaktır. Bu ilke yapılan inkılapları hem korur hem geliştirir. Yani bir defa değişip durmaz, çağa uymaya devam eder. Bu yüzden ona dinamik ilke denir.\nBir telefonun sürekli güncellenmesini düşünün. Güncellenmeyen telefon bir süre sonra iş göremez, devlet de böyledir. Anahtar kelimeleri çağdaşlaşma, yenilik, gelişme ve Batılılaşmadır. Harf İnkılabı, Şapka Kanunu ile takvim, saat ve ölçülerin değişmesi doğrudan bu ilkeyle ilgilidir.\nAslında bütün inkılaplar inkılapçılıkla bağlantılıdır. Bütünleyicisi çağdaşlaşma ve batılılaşmadır. Soruda durağan kalmamak, sürekli yenilenmek veya çağın gereğine uymak geçiyorsa cevap inkılapçılıktır. Bu ilke, öbür ilkelerin de donup kalmasını önler.",
    "civi": "İnkılapçılık durmayan bir saattir, çünkü çağ değiştikçe o da ilerler. Eski çarşıdaki saatçi dükkânını gördüğünüzde sürekli yenilenmeyi hatırlayın.",
    "gorsel": "tck/gk/ata5_6.webp"
   },
   {
    "no": 7,
    "baslik": "İlkeleri Ayırt Etme ve Bütünleyici İlkeler",
    "tarih": "Karışan ilkeler",
    "metin": "Altı ilke 5 Şubat 1937'de Anayasaya girdi. Bu ilkelerin yanında bütünleyici ilkeler vardır. Millî egemenlik, millî bağımsızlık, millî birlik ve beraberlik bunlardandır.\nYurtta sulh cihanda sulh, akılcılık ve bilimsellik, çağdaşlaşma ile insan sevgisi de bu gruptadır. Soruyu çözerken kendinize tek bir soru sorun. Metin ne istiyor? Millet yöneticisini seçiyorsa cumhuriyetçiliktir.\nOrtak dil ve tarih anlatılıyorsa milliyetçiliktir. Herkes eşit deniyorsa halkçılıktır. Devlet fabrika kuruyorsa devletçiliktir.\nDin ve devlet işleri ayrılıyorsa laikliktir. Sürekli yenilik isteniyorsa inkılapçılıktır. Bir inkılap birden çok ilkeyle ilgili olabilir. Böyle bir soruda öncelikle sözüne dikkat edin ve en doğrudan bağı seçin.",
    "civi": "Seçim, millet, eşitlik, fabrika, akıl ve yenilik kelimelerini sırayla ezberleyin. Her kelime, altı ilkeden birinin anahtarıdır.",
    "gorsel": "tck/gk/ata5_7.webp"
   }
  ],
  "karisan": [
   [
    "Seçim ve yönetime katılma",
    "Cumhuriyetçilik",
    "Halkçılık"
   ],
   [
    "Kanun önünde eşitlik",
    "Halkçılık",
    "Cumhuriyetçilik"
   ],
   [
    "Türk Dil Kurumunun kurulması",
    "Milliyetçilik",
    "Laiklik"
   ],
   [
    "Halifeliğin kaldırılması",
    "Laiklik",
    "Milliyetçilik"
   ],
   [
    "Beş Yıllık Sanayi Planı",
    "Devletçilik",
    "Halkçılık"
   ],
   [
    "Sürekli yenilenme",
    "İnkılapçılık",
    "Devletçilik"
   ],
   [
    "Devletçilikte özel sektörün yeri",
    "Özel sektör de vardır",
    "Özel sektör yasaktır"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA5-001",
    "kart": 1,
    "soru": "\"Egemenlik kayıtsız şartsız milletindir.\" sözü öncelikle aşağıdaki ilkelerden hangisiyle ilgilidir?",
    "siklar": [
     "Cumhuriyetçilik",
     "Halkçılık",
     "Devletçilik",
     "Milliyetçilik",
     "İnkılapçılık"
    ],
    "dogru": 0,
    "aciklama": "Söz, yönetme gücünün millete ait olduğunu anlatır. Millî egemenlik cumhuriyetçiliğin bütünleyicisidir.",
    "kaynak": "Cumhuriyetçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-002",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi doğrudan cumhuriyetçilik ilkesiyle ilgilidir?",
    "siklar": [
     "Kabotaj Kanunu'nun çıkarılması",
     "Aşar vergisinin kaldırılması",
     "Sümerbankın kurulması",
     "Saltanatın kaldırılması",
     "Türk Tarih Kurumunun kurulması"
    ],
    "dogru": 3,
    "aciklama": "Saltanatın kaldırılmasıyla yönetim bir ailenin elinden alındı ve millete geçti.",
    "kaynak": "Cumhuriyetçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-003",
    "kart": 2,
    "soru": "Atatürk milliyetçiliği ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Ortak dil ve kültüre dayanır.",
     "Başka milletlerin haklarına saygı duyar.",
     "Irk birliğini milletin temel şartı sayar.",
     "Birlikte yaşama isteğini önemser.",
     "Millî birlik ve beraberliği güçlendirir."
    ],
    "dogru": 2,
    "aciklama": "Atatürk milliyetçiliği ırka dayanmaz. Kendini Türk milletinin bir parçası sayan herkesi kapsar.",
    "kaynak": "Milliyetçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-004",
    "kart": 2,
    "soru": "Türk Dil Kurumunun kurulması ve dilin sadeleştirilmesi öncelikle aşağıdaki ilkelerden hangisiyle ilgilidir?",
    "siklar": [
     "Laiklik",
     "Halkçılık",
     "Cumhuriyetçilik",
     "Devletçilik",
     "Milliyetçilik"
    ],
    "dogru": 4,
    "aciklama": "Ortak dil, milleti birbirine bağlayan en güçlü unsurlardan biridir.",
    "kaynak": "Milliyetçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-005",
    "kart": 3,
    "soru": "Aşağıdaki gelişmelerden hangisi öncelikle halkçılık ilkesiyle ilgilidir?",
    "siklar": [
     "Halifeliğin kaldırılması",
     "Aşar vergisinin kaldırılması",
     "Cumhuriyetin ilan edilmesi",
     "Etibankın kurulması",
     "Yeni takvimin kabul edilmesi"
    ],
    "dogru": 1,
    "aciklama": "Aşar köylünün sırtındaki ağır bir yüktü. Kaldırılması toplumsal adaleti güçlendirdi.",
    "kaynak": "Halkçılık",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-006",
    "kart": 3,
    "soru": "Toplumda hiçbir kişiye, aileye veya sınıfa ayrıcalık tanınmaması aşağıdaki ilkelerden hangisinin gereğidir?",
    "siklar": [
     "Devletçilik",
     "Milliyetçilik",
     "Halkçılık",
     "İnkılapçılık",
     "Cumhuriyetçilik"
    ],
    "dogru": 2,
    "aciklama": "Ayrıcalığın reddi ve kanun önünde eşitlik halkçılığın tanımıdır.",
    "kaynak": "Halkçılık",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-007",
    "kart": 4,
    "soru": "Devletçilik ilkesiyle ilgili aşağıdakilerden hangisi söylenebilir?",
    "siklar": [
     "Özel girişimin yetersiz kaldığı alanlarda devletin yatırım yapmasını öngörür.",
     "Özel mülkiyetin ve özel girişimin tamamen kaldırılmasını öngörür.",
     "Ekonominin bütünüyle yabancı sermayeye bırakılmasını öngörür.",
     "Devletin ekonomiye hiçbir biçimde karışmamasını öngörür.",
     "Yalnız tarım alanında devlet yatırımı yapılmasını öngörür."
    ],
    "dogru": 0,
    "aciklama": "Devletçilik özel girişimi yasaklamaz. Devlet ile özel sektörün birlikte yer aldığı karma ekonomiyi savunur.",
    "kaynak": "Devletçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-008",
    "kart": 4,
    "soru": "Aşağıdakilerden hangisi devletçilik ilkesinin uygulamalarından biridir?",
    "siklar": [
     "İş Bankasının kurulması",
     "Medeni Kanun'un kabul edilmesi",
     "Teşvik-i Sanayi Kanunu'nun çıkarılması",
     "Aşar vergisinin kaldırılması",
     "Sümerbankın kurulması"
    ],
    "dogru": 4,
    "aciklama": "Sümerbank 1933'te devletin sanayi yatırımlarını yürütmek için kuruldu.",
    "kaynak": "Devletçilik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-009",
    "kart": 5,
    "soru": "Aşağıdakilerden hangisi laiklik ilkesinin sonuçlarından biri değildir?",
    "siklar": [
     "Din ve vicdan özgürlüğünün güvenceye alınması",
     "Kanunların akla ve bilime göre yapılması",
     "Devletin bütün inançlara eşit uzaklıkta durması",
     "Vatandaşların dinî inançlarının yasaklanması",
     "Eğitimin çağdaş esaslara göre düzenlenmesi"
    ],
    "dogru": 3,
    "aciklama": "Laiklik inancı yasaklamaz, herkesin inancını özgürce yaşamasını güvence altına alır.",
    "kaynak": "Laiklik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-010",
    "kart": 5,
    "soru": "Aşağıdaki inkılaplardan hangisi doğrudan laiklik ilkesiyle ilgilidir?",
    "siklar": [
     "Kabotaj Kanunu'nun kabulü",
     "Halifeliğin kaldırılması",
     "Ölçülerin değiştirilmesi",
     "Türk Tarih Kurumunun kurulması",
     "Soyadı Kanunu'nun kabulü"
    ],
    "dogru": 1,
    "aciklama": "Halifeliğin kaldırılmasıyla dinî makamın devlet içindeki etkisi sona erdi.",
    "kaynak": "Laiklik",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-011",
    "kart": 6,
    "soru": "Atatürk ilkelerinden hangisi, yapılan yeniliklerin korunmasını ve çağın gereklerine göre geliştirilmesini öngörür?",
    "siklar": [
     "Laiklik",
     "İnkılapçılık",
     "Devletçilik",
     "Halkçılık",
     "Milliyetçilik"
    ],
    "dogru": 1,
    "aciklama": "İnkılapçılık durağan değildir. Bu yüzden dinamik ilke olarak bilinir.",
    "kaynak": "İnkılapçılık",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-012",
    "kart": 6,
    "soru": "Harf, takvim ve ölçü değişiklikleri öncelikle aşağıdaki ilkelerden hangisiyle ilgilidir?",
    "siklar": [
     "Cumhuriyetçilik",
     "Devletçilik",
     "Milliyetçilik",
     "İnkılapçılık",
     "Halkçılık"
    ],
    "dogru": 3,
    "aciklama": "Eskiyen kurumun yerine çağdaş olanın konması inkılapçılığın özüdür.",
    "kaynak": "İnkılapçılık",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-013",
    "kart": 7,
    "soru": "Aşağıdakilerden hangisi Atatürk'ün bütünleyici ilkelerinden biridir?",
    "siklar": [
     "Millî egemenlik",
     "Laiklik",
     "Halkçılık",
     "Devletçilik",
     "Milliyetçilik"
    ],
    "dogru": 0,
    "aciklama": "Altı temel ilkenin yanında millî egemenlik, millî bağımsızlık, barışçılık ve çağdaşlaşma gibi bütünleyici ilkeler vardır.",
    "kaynak": "İlkeleri Ayırt Etme ve Bütünleyici İlkeler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-014",
    "kart": 7,
    "soru": "Altı Atatürk ilkesi aşağıdaki yılların hangisinde Anayasaya girmiştir?",
    "siklar": [
     "1923",
     "1924",
     "1937",
     "1928",
     "1934"
    ],
    "dogru": 2,
    "aciklama": "5 Şubat 1937'de yapılan değişiklikle ilkeler Anayasada yer aldı.",
    "kaynak": "İlkeleri Ayırt Etme ve Bütünleyici İlkeler",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA5-015",
    "kart": 7,
    "soru": "Aşağıdaki inkılap ve ilke eşleştirmelerinden hangisi yanlıştır?",
    "siklar": [
     "Cumhuriyetin ilanı - cumhuriyetçilik",
     "Soyadı Kanunu - halkçılık",
     "Türk Tarih Kurumunun kurulması - milliyetçilik",
     "Harf İnkılabı - inkılapçılık",
     "Etibankın kurulması - laiklik"
    ],
    "dogru": 4,
    "aciklama": "Etibank madenleri işletmek için devletçe kuruldu ve devletçilik ilkesiyle ilgilidir.",
    "kaynak": "İlkeleri Ayırt Etme ve Bütünleyici İlkeler",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "ata6",
  "ad": "Atatürk Dönemi Dış Politika",
  "grup": "Atatürk İlkeleri ve İnkılap Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Lozan'dan Kalan Sorunlar",
    "tarih": "1923 - 1930",
    "metin": "İlk sorun nüfus değişimidir. Türkiye'deki Rumlar ile Yunanistan'daki Türkler yer değiştirecekti. İstanbul Rumları ile Batı Trakya Türkleri bu değişimin dışında tutuldu.\nYunanistan, İstanbul'da daha çok Rum bırakmak istediği için anlaşmazlık çıktı. Sorun 10 Haziran 1930'da imzalanan antlaşmayla çözüldü. İkinci sorun yabancı okullardır. Türkiye bu okulların tarih, coğrafya ve Türkçe derslerini Türk öğretmenlerle okutmasını istedi.\nFransa itiraz etti, ancak Türkiye bunu iç işi saydı ve geri adım atmadı. Üçüncü sorun Osmanlı borçlarıdır. Borçlar, Osmanlı'dan ayrılan devletlerle paylaşıldı.\nAlacaklıların başında Fransa geliyordu. Türkiye kendi payını taksitle ödedi ve son taksiti 1954'te bitirdi. Sınavda ülke eşleştirmesi sorulur. Nüfus değişimi Yunanistan'la, borç ve okul sorunu ise özellikle Fransa'yla yaşandı.",
    "civi": "Komşuyla nüfusu, Fransa'yla okulu ve borcu konuştuk. Göç sandıklarını gördüğünüzde Yunanistan'la yapılan nüfus değişimini hatırlayın.",
    "gorsel": "tck/gk/ata6_1.webp"
   },
   {
    "no": 2,
    "baslik": "Musul Sorunu",
    "tarih": "5 Haziran 1926",
    "metin": "Musul, Misak-ı Millî sınırları içindeydi ve petrol bakımından zengindi. İngiltere bu bölgeyi bırakmak istemedi. Lozan'da anlaşma sağlanamayınca konu iki ülkenin görüşmesine bırakıldı.\nİstanbul'da yapılan Haliç Konferansı'ndan da sonuç çıkmadı. Sorun Milletler Cemiyetine gitti. Türkiye o sırada bu kuruluşun üyesi değildi, İngiltere ise etkili bir üyeydi. Karar bu yüzden aleyhimize çıktı.\nAynı günlerde doğuda Şeyh Sait Ayaklanması yaşandı ve ordunun eli zayıfladı. Sonunda 5 Haziran 1926'da Ankara Antlaşması imzalandı. Musul, İngiliz yönetimindeki Irak'a kaldı.\nTürkiye'ye petrol gelirinin yüzde onu yirmi beş yıl süreyle verilecekti. Bugünkü Irak sınırımız bu antlaşmayla çizildi. Sınavda iki Ankara Antlaşması karıştırılır. 1921'deki Fransa ile, 1926'daki İngiltere ile yapıldı.",
    "civi": "Musul, Misak-ı Millî'den verilen bir tavizdir. Petrol kuyusunu gördüğünüzde İngiltere'yi ve 1926 yılını hatırlayın.",
    "gorsel": "tck/gk/ata6_2.webp"
   },
   {
    "no": 3,
    "baslik": "Milletler Cemiyeti ve Balkan Antantı",
    "tarih": "1932 - 1934",
    "metin": "Türkiye dış politikada yurtta sulh cihanda sulh ilkesini izledi. Milletler Cemiyeti barışı korumak için kurulmuştu, bugünkü Birleşmiş Milletlere benzer. Türkiye bu kuruluşa kendisi başvurmadı, davet edildi ve 18 Temmuz 1932'de üye oldu. Bu davet, ülkemizin barışçı tutumuna duyulan güveni gösterir.\nO yıllarda Almanya ve İtalya yayılmaya hazırlanıyordu. Balkan ülkeleri sınırlarını korumak için birleşti. Balkan Antantı 9 Şubat 1934'te Atina'da imzalandı. Üyeleri Türkiye, Yunanistan, Romanya ve Yugoslavya'dır.\nBulgaristan komşularından toprak istediği için katılmadı. Arnavutluk da İtalya'nın etkisiyle dışarıda kaldı. Antant, batı sınırımızın güvenliğini sağladı. Sınavda genellikle üye olmayan ülke sorulur ve cevap Bulgaristan'dır.",
    "civi": "Balkan Antantı'nda Bulgaristan yoktur, çünkü komşularından toprak istiyordu. Antant batı sınırımızı, Sadabat ise doğu sınırımızı korudu.",
    "gorsel": "tck/gk/ata6_3.webp"
   },
   {
    "no": 4,
    "baslik": "Montrö Boğazlar Sözleşmesi",
    "tarih": "20 Temmuz 1936",
    "metin": "Lozan, Boğazların yönetimini uluslararası bir komisyona vermişti ve burada asker bulundurmamız yasaktı. Bu durum egemenliğimizi sınırlıyordu. 1930'larda dünya silahlanmaya başladı.\nTürkiye bu değişikliği gösterdi ve sözleşmenin yeniden görüşülmesini istedi. İsteğini silahla değil, hukuk yoluyla dile getirdi. Montrö Sözleşmesi 20 Temmuz 1936'da imzalandı. Boğazlar Komisyonu kaldırıldı ve yetkileri Türkiye'ye geçti.\nTürkiye Boğazların iki yakasında asker bulundurma hakkı kazandı. Ticaret gemileri barış zamanında serbestçe geçecekti. Savaş gemilerinin geçişine ise sınırlama getirildi.\nTürkiye kendisi savaştaysa geçiş konusunda istediği gibi davranabilir. Böylece Lozan'daki eksik giderildi. Sınavda fark şöyle sorulur. Lozan'da Boğazlar komisyondadır, Montrö'de ise Türkiye'dedir.",
    "civi": "Lozan Boğazları komisyona, Montrö Türkiye'ye verdi. Kız Kulesi'nin önünden geçen gemileri gördüğünüzde bu anahtarı hatırlayın.",
    "gorsel": "tck/gk/ata6_4.webp"
   },
   {
    "no": 5,
    "baslik": "Sadabat Paktı",
    "tarih": "8 Temmuz 1937",
    "metin": "Türkiye, batı sınırını Balkan Antantı ile güvenceye aldı. Sıra doğu sınırına geldi. O yıllarda İtalya Habeşistan'a saldırmıştı ve Orta Doğu ülkeleri de kaygılıydı. Türkiye, İran, Irak ve Afganistan bir araya geldi.\nPakt 8 Temmuz 1937'de Tahran'daki Sadabat Sarayı'nda imzalandı ve adını bu saraydan aldı. Üyeler birbirlerinin sınırlarına saygı göstermeyi ve birbirlerine saldırmamayı kabul etti. İç işlerine karışmamak da verilen sözler arasındaydı. Sınavda iki pakt birbirine karıştırılır.\nBalkan Antantı'nda Yunanistan, Romanya ve Yugoslavya vardır. Sadabat Paktı'nda ise İran, Irak ve Afganistan vardır. İkisinde de bulunan tek ülke Türkiye'dir. Suriye bu pakta katılmadı, çünkü o sırada Fransız yönetimindeydi ve bağımsız değildi.",
    "civi": "Sadabat doğu komşularını, Balkan Antantı batı komşularını topladı. İran halısını gördüğünüzde Sadabat Paktı'nı hatırlayın.",
    "gorsel": "tck/gk/ata6_5.webp"
   },
   {
    "no": 6,
    "baslik": "Hatay'ın Ana Vatana Katılması",
    "tarih": "1921 - 1939",
    "metin": "Hatay, Misak-ı Millî içindeydi. 1921'de Fransa ile yapılan Ankara Antlaşması'nda sınırımızın dışında kaldı. Ancak bölgeye özel bir yönetim tanındı ve Türkçe resmî dil sayıldı.\nFransa 1936'da Suriye'den çekilmeye karar verince Hatay'ın geleceği yeniden gündeme geldi. Atatürk konuyu şahsi meselesi saydı ve hasta hâliyle güneye giderek kararlılığını gösterdi. 2 Eylül 1938'de bağımsız Hatay Devleti kuruldu.\nDevlet başkanlığına Tayfur Sökmen seçildi. Hatay Meclisi 1939'da Türkiye'ye katılma kararı aldı. Böylece bugünkü Suriye sınırımız tamamlandı.\nSınavda tarihe dikkat edin. Hatay Devleti Atatürk hayattayken kuruldu. Katılma ise onun ölümünden sonra, 1939'da gerçekleşti. Hatay, ana vatana barış yoluyla katılan topraktır.",
    "civi": "Hatay önce devlet oldu, bir yıl sonra ana vatana katıldı. Künefe tepsisini gördüğünüzde 1938 ve 1939 yıllarını sırayla hatırlayın.",
    "gorsel": "tck/gk/ata6_6.webp"
   }
  ],
  "karisan": [
   [
    "1926 Ankara Antlaşması'nın tarafı",
    "İngiltere",
    "Fransa"
   ],
   [
    "Boğazları Türk egemenliğine veren belge",
    "Montrö",
    "Lozan"
   ],
   [
    "Balkan Antantı'na katılmayan ülke",
    "Bulgaristan",
    "Romanya"
   ],
   [
    "Sadabat Paktı'nın üyesi",
    "Afganistan",
    "Suriye"
   ],
   [
    "Hatay'ın ana vatana katılması",
    "1939",
    "1938"
   ],
   [
    "Milletler Cemiyetine üyelik",
    "1932, davet üzerine",
    "1920, kurucu üye"
   ]
  ],
  "sorular": [
   {
    "id": "GK-ATA6-001",
    "kart": 1,
    "soru": "Lozan'dan sonra nüfus değişimi sorunu aşağıdaki ülkelerden hangisiyle yaşanmıştır?",
    "siklar": [
     "Bulgaristan",
     "Fransa",
     "Yunanistan",
     "İngiltere",
     "İtalya"
    ],
    "dogru": 2,
    "aciklama": "İstanbul Rumları ile Batı Trakya Türkleri değişimin dışında tutuldu. Anlaşmazlık 1930'da çözüldü.",
    "kaynak": "Lozan'dan Kalan Sorunlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-002",
    "kart": 1,
    "soru": "Cumhuriyetin ilk yıllarında yabancı okullar sorunu öncelikle aşağıdaki ülkelerden hangisiyle yaşanmıştır?",
    "siklar": [
     "Fransa",
     "Almanya",
     "Yunanistan",
     "Sovyet Rusya",
     "Japonya"
    ],
    "dogru": 0,
    "aciklama": "Türkiye yabancı okulları kendi kanunlarına bağladı ve konuyu iç işi sayarak taviz vermedi.",
    "kaynak": "Lozan'dan Kalan Sorunlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-003",
    "kart": 2,
    "soru": "Türkiye ile Irak arasındaki sınır aşağıdaki antlaşmalardan hangisiyle belirlenmiştir?",
    "siklar": [
     "1921 Ankara Antlaşması",
     "Kars Antlaşması",
     "Lozan Antlaşması",
     "1926 Ankara Antlaşması",
     "Moskova Antlaşması"
    ],
    "dogru": 3,
    "aciklama": "5 Haziran 1926'da İngiltere ile imzalandı. 1921 tarihli Ankara Antlaşması Fransa ile yapıldı ve Suriye sınırıyla ilgilidir.",
    "kaynak": "Musul Sorunu",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-004",
    "kart": 2,
    "soru": "Musul Sorunu'nun Türkiye aleyhine sonuçlanmasında etkili olan iç gelişme aşağıdakilerden hangisidir?",
    "siklar": [
     "Menemen Olayı",
     "Şeyh Sait Ayaklanması",
     "Saltanatın kaldırılması",
     "Şapka Kanunu",
     "Serbest Fırka'nın kapatılması"
    ],
    "dogru": 1,
    "aciklama": "Ayaklanma 1925'te çıktı ve ordunun Musul'a yönelmesini engelledi.",
    "kaynak": "Musul Sorunu",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-005",
    "kart": 3,
    "soru": "Türkiye Milletler Cemiyetine aşağıdaki yılların hangisinde üye olmuştur?",
    "siklar": [
     "1920",
     "1923",
     "1926",
     "1936",
     "1932"
    ],
    "dogru": 4,
    "aciklama": "Türkiye davet edildi ve 18 Temmuz 1932'de üye oldu.",
    "kaynak": "Milletler Cemiyeti ve Balkan Antantı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-006",
    "kart": 3,
    "soru": "Aşağıdaki devletlerden hangisi Balkan Antantı'nda yer almamıştır?",
    "siklar": [
     "Bulgaristan",
     "Yunanistan",
     "Romanya",
     "Türkiye",
     "Yugoslavya"
    ],
    "dogru": 0,
    "aciklama": "Bulgaristan komşularından toprak istediği için antanta katılmadı.",
    "kaynak": "Milletler Cemiyeti ve Balkan Antantı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-007",
    "kart": 3,
    "soru": "Balkan Antantı'nın kurulmasındaki temel amaç aşağıdakilerden hangisidir?",
    "siklar": [
     "Üye devletler arasında ortak para birimine geçmek",
     "Boğazların yönetimini üyelere bırakmak",
     "Üye devletlerin sınırlarını karşılıklı güvenceye almak",
     "Üye devletlerin ordularını tek komutada birleştirmek",
     "Osmanlı borçlarını üyeler arasında paylaşmak"
    ],
    "dogru": 2,
    "aciklama": "Almanya ve İtalya'nın yayılmacı tutumu karşısında Balkan sınırları güvenceye alınmak istendi.",
    "kaynak": "Milletler Cemiyeti ve Balkan Antantı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-008",
    "kart": 4,
    "soru": "Boğazlar Komisyonu aşağıdaki belgelerden hangisiyle kaldırılmıştır?",
    "siklar": [
     "Lozan Antlaşması",
     "Montrö Boğazlar Sözleşmesi",
     "Mudanya Ateşkesi",
     "Sadabat Paktı",
     "Balkan Antantı"
    ],
    "dogru": 1,
    "aciklama": "1936'da komisyonun yetkileri Türkiye'ye geçti ve Boğazlarda asker bulundurma hakkı tanındı.",
    "kaynak": "Montrö Boğazlar Sözleşmesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-009",
    "kart": 4,
    "soru": "Montrö Boğazlar Sözleşmesi'yle ilgili aşağıdakilerden hangisi yanlıştır?",
    "siklar": [
     "Boğazlar Komisyonu kaldırılmıştır.",
     "Ticaret gemilerine barışta geçiş serbestliği tanınmıştır.",
     "Savaş gemilerinin geçişi sınırlandırılmıştır.",
     "Türkiye'nin Boğazlar üzerindeki egemenliği güçlenmiştir.",
     "Boğazların iki yakasının askersiz kalması sürdürülmüştür."
    ],
    "dogru": 4,
    "aciklama": "Askersiz bölge Lozan'ın hükmüydü. Montrö, Türkiye'ye Boğazlarda asker bulundurma hakkı verdi.",
    "kaynak": "Montrö Boğazlar Sözleşmesi",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-010",
    "kart": 5,
    "soru": "Aşağıdaki devletlerden hangisi Sadabat Paktı'nın üyelerinden biridir?",
    "siklar": [
     "Suriye",
     "Yunanistan",
     "Mısır",
     "Afganistan",
     "Romanya"
    ],
    "dogru": 3,
    "aciklama": "Paktın üyeleri Türkiye, İran, Irak ve Afganistan'dır.",
    "kaynak": "Sadabat Paktı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-011",
    "kart": 5,
    "soru": "Hem Balkan Antantı'nda hem Sadabat Paktı'nda yer alan devlet aşağıdakilerden hangisidir?",
    "siklar": [
     "Türkiye",
     "İran",
     "Irak",
     "Yunanistan",
     "Yugoslavya"
    ],
    "dogru": 0,
    "aciklama": "Türkiye batı sınırını Balkan Antantı, doğu sınırını Sadabat Paktı ile güvenceye aldı.",
    "kaynak": "Sadabat Paktı",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-012",
    "kart": 6,
    "soru": "Hatay Devleti'nin Devlet Başkanı aşağıdakilerden hangisidir?",
    "siklar": [
     "Fethi Okyar",
     "Tevfik Rüştü Aras",
     "Celâl Bayar",
     "Tayfur Sökmen",
     "Rauf Orbay"
    ],
    "dogru": 3,
    "aciklama": "Hatay Devleti 2 Eylül 1938'de kuruldu ve başkanlığına Tayfur Sökmen seçildi.",
    "kaynak": "Hatay'ın Ana Vatana Katılması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-013",
    "kart": 6,
    "soru": "Hatay aşağıdaki yılların hangisinde Türkiye'ye katılmıştır?",
    "siklar": [
     "1921",
     "1939",
     "1926",
     "1936",
     "1938"
    ],
    "dogru": 1,
    "aciklama": "1938 bağımsız Hatay Devleti'nin kurulduğu yıldır. Katılma 1939'da, Atatürk'ün ölümünden sonra gerçekleşti.",
    "kaynak": "Hatay'ın Ana Vatana Katılması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-014",
    "kart": 6,
    "soru": "Aşağıdaki gelişmelerin hangisi Atatürk'ün ölümünden sonra gerçekleşmiştir?",
    "siklar": [
     "Hatay Devleti'nin kurulması",
     "Sadabat Paktı'nın imzalanması",
     "Hatay'ın Türkiye'ye katılması",
     "Montrö Sözleşmesi'nin imzalanması",
     "Milletler Cemiyetine üye olunması"
    ],
    "dogru": 2,
    "aciklama": "Atatürk 10 Kasım 1938'de öldü. Hatay ise 1939'da ana vatana katıldı.",
    "kaynak": "Hatay'ın Ana Vatana Katılması",
    "zorluk": "orta"
   },
   {
    "id": "GK-ATA6-015",
    "kart": 4,
    "soru": "Türkiye'nin 1936'da Boğazların durumunu değiştirmek için izlediği yol aşağıdakilerden hangisidir?",
    "siklar": [
     "Boğazlara ani bir askerî harekât düzenlemek",
     "Lozan Antlaşması'nı bütünüyle geçersiz ilan etmek",
     "Boğazları yabancı gemilere kapatmak",
     "Milletler Cemiyetinden ayrılmak",
     "İlgili devletleri görüşmeye çağırarak hukuki yoldan çözüm aramak"
    ],
    "dogru": 4,
    "aciklama": "Türkiye dünyadaki silahlanmayı gerekçe gösterdi ve yeni bir konferans toplanmasını istedi. Bu yol, barışçı dış politikanın örneğidir.",
    "kaynak": "Montrö Boğazlar Sözleşmesi",
    "zorluk": "orta"
   }
  ]
 },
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
    "gorsel": "tck/gk/any1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Cumhuriyetin Nitelikleri",
    "tarih": "Madde 1 ve 2",
    "metin": "Anayasanın birinci maddesi, Türkiye Devletinin bir Cumhuriyet olduğunu söyler. İkinci madde ise bu Cumhuriyetin nasıl bir devlet olduğunu anlatır. Görseldeki yapının altı sütunu, bu altı niteliği simgeler.\nDevlet insan haklarına saygılıdır ve Atatürk milliyetçiliğine bağlıdır. Ayrıca demokratik, laik ve sosyal bir hukuk devletidir. Sütunların bastığı temel ise başlangıç bölümündeki ilkelerdir. Bu sütunlardan sosyal devlet, muhtaç olanı korur ve gelir dağılımında adaleti gözetir.\nHukuk devletinde yönetenler de kurallara uyar. Laik devlet ise din işlerini devlet işlerine karıştırmaz ve herkesin inancına eşit mesafede durur. Sosyalist devlet ya da bölgeli devlet diye bir nitelik yoktur. Sosyal ile sosyalist kelimeleri birbirine benzer, ama anlamları farklıdır.",
    "civi": "Cumhuriyet altı sütun üzerinde durur ve bunlardan biri sosyal devlettir. Sütunlarda sosyalist yazmaz, kelimenin sonuna dikkat edin.",
    "gorsel": "tck/gk/any1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Devletin Bütünlüğü ve Simgeleri",
    "tarih": "Madde 3",
    "metin": "Anayasanın üçüncü maddesine göre Türkiye Devleti, ülkesi ve milletiyle bölünmez bir bütündür. Kalenin üzerine kurulduğu yekpare kaya, bu bütünlüğü anlatır. Kayada tek bir çatlak yoktur, çünkü ülke ve millet birbirinden ayrılamaz. Boşluk doldurma sorusunda doğru cevap ülkesi ve milletiyle sözüdür, toprağıyla ya da rejimiyle değildir.\nGörseldeki Ankara Kalesi, başkentin Ankara olduğunu hatırlatır. Kalenin burcundaki bayrak, beyaz ay yıldızlı al bayraktır ve şekli kendi kanununda gösterilir. Kapıdaki levha, devletin dilinin Türkçe olduğunu bildirir. Bandonun çaldığı marş ise İstiklal Marşı'dır. Yani bu tek maddede bütünlük, dil, bayrak, millî marş ve başkent birlikte düzenlenir.",
    "civi": "Ülke ve millet, kalenin altındaki kaya gibi tek parçadır. Ankara Kalesi'ne bakınca dili, bayrağı, marşı ve başkenti birlikte hatırlayın.",
    "gorsel": "tck/gk/any1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Değiştirilemeyecek Hükümler",
    "tarih": "Madde 4",
    "metin": "Anayasanın ilk üç maddesi değiştirilemez ve değiştirilmesi teklif bile edilemez. Çelik kasanın içindeki üç levha, bu üç maddeyi simgeler. Birinci levha devletin şeklinin Cumhuriyet olduğunu söyler.\nİkinci levhada Cumhuriyetin nitelikleri yazar. Üçüncü levhada ise bütünlük, dil, bayrak, millî marş ve başkent vardır. Kasanın önünde bekleyen nöbetçi dördüncü maddedir, çünkü bu yasağı koyan odur.\nKasanın dışındaki dosyalar ise değiştirilebilir. Örneğin milletvekili sayısı, seçim dönemi ve hükûmet sistemi Anayasa değişikliğiyle değişebilir. Türk Bayrağı Kanunu da sıradan bir kanundur ve Meclis onu değiştirebilir. Değiştirilemeyen şey, bayrağın şekli kanununda gösterilen ay yıldızlı al bayrak olduğudur.",
    "civi": "Kasada üç madde vardır, kapısında dördüncü madde nöbet tutar. Bayrak kasanın içindedir, Bayrak Kanunu ise dışarıda kalır.",
    "gorsel": "tck/gk/any1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Egemenlik ve Üç Yetki",
    "tarih": "Madde 6, 7, 8 ve 9",
    "metin": "Egemenlik, kayıtsız şartsız milletindir. Görseldeki pınar milleti simgeler, çünkü bütün yetkiler bu kaynaktan doğar. Pınarın suyu üç değirmeni döndürür.\nBirinci değirmen yasamadır. Kanun yapma yetkisi Türkiye Büyük Millet Meclisinindir ve başkasına devredilemez. İkinci değirmen yürütmedir.\nBu yetki ve görevi Cumhurbaşkanı, Anayasaya ve kanunlara uygun olarak kullanır. Üçüncü değirmen yargıdır. Yargı yetkisini bağımsız ve tarafsız mahkemeler, Türk milleti adına kullanır.\nÜç değirmenin aynı hizada durması önemlidir. Kuvvetler ayrımı bir üstünlük sıralaması değildir, medeni bir iş bölümü ve iş birliğidir. Egemenlik hiçbir kişiye, zümreye veya sınıfa bırakılamaz. Kaynağını Anayasadan almayan bir devlet yetkisini de kimse kullanamaz.",
    "civi": "Su tek kaynaktan, yani milletten gelir ve üç değirmeni döndürür. Değirmenler aynı hizadadır, hiçbiri öbüründen üstün değildir.",
    "gorsel": "tck/gk/any1_5.webp"
   },
   {
    "no": 6,
    "baslik": "Kanun Önünde Eşitlik",
    "tarih": "Madde 10",
    "metin": "Herkes dil, ırk, renk, cinsiyet, siyasi düşünce, felsefi inanç, din ve mezhep ayrımı gözetilmeden kanun önünde eşittir. Görseldeki geniş kapıdan herkes aynı sırayla geçer. Yandaki ayrıcalıklı kapı ise örülmüştür, çünkü hiçbir kişiye, aileye, zümreye veya sınıfa imtiyaz tanınamaz. Merdivenin yanındaki rampa, bazı kişiler için alınan özel tedbirleri simgeler.\nÇocuklar, yaşlılar ve engelliler için alınacak tedbirler eşitliğe aykırı sayılmaz. Harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler de bu kapsamdadır. Yoksullar ise bu maddede sayılmamıştır. Kadınlar ve erkekler eşit haklara sahiptir ve devlet bu eşitliği hayata geçirmekle yükümlüdür. Bu madde temel haklar bölümünde değil, Anayasanın genel esaslar kısmında yer alır.",
    "civi": "Rampa yapmak ayrıcalık değildir, kapıyı herkese açmaktır. Ayrıcalıklı kapı ise örülüdür, çünkü imtiyaz yasaktır.",
    "gorsel": "tck/gk/any1_6.webp"
   },
   {
    "no": 7,
    "baslik": "Devletin Temel Amaç ve Görevleri",
    "tarih": "Madde 5",
    "metin": "Beşinci madde devlete üç büyük iş verir ve görsel bu üç işi birlikte anlatır. Birinci iş korumaktır. Şehri çeviren surlar, milletin bağımsızlığının ve bütünlüğünün korunmasını simgeler.\nÜlkenin bölünmezliği, Cumhuriyet ve demokrasi de bu surların içindedir. İkinci iş sağlamaktır. Surların içindeki bahçe, kişilerin ve toplumun refahını, huzurunu ve mutluluğunu anlatır.\nÜçüncü iş engelleri kaldırmaktır. Yoldaki kayaları kaldıran işçiler, kişinin haklarını sınırlayan siyasal, ekonomik ve sosyal engelleri kaldıran devleti simgeler. Böylece insanın maddi ve manevi varlığını geliştirmesi için yol açılır. Piyasadaki ürünlerin en düşük ve en yüksek satış fiyatını belirlemek ise bu maddede sayılan görevlerden biri değildir.",
    "civi": "Devlet korur, sağlar ve engeli kaldırır. Suru, bahçeyi ve yoldan kaldırılan kayayı sırayla gözünüzün önüne getirin.",
    "gorsel": "tck/gk/any1_7.webp"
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
    "gorsel": "tck/gk/any2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Temel Hakların Sınırlanması",
    "tarih": "Madde 13 ve 14",
    "metin": "Görseldeki bahçıvan, bir gül ağacını buduyor. Budama, hakkın sınırlanmasını simgeler. Bahçıvanın elindeki tek makas kanundur, çünkü temel haklar ancak kanunla sınırlanabilir. Yönetmelik ya da genelge bu işi yapamaz.\nBahçıvan ağacın gövdesine dokunmaz. Bu da hakkın özüne dokunulamayacağını anlatır. Budanacak dallar önceden işaretlenmiştir, çünkü sınırlama yalnız Anayasanın ilgili maddesinde yazan sebebe dayanabilir. Bahçıvan gereğinden fazla dal da kesmez.\nBuna ölçülülük ilkesi denir. Sınırlama ayrıca Anayasanın sözüne ve ruhuna, demokratik toplum düzenine ve laik Cumhuriyetin gereklerine aykırı olamaz. Hakların kötüye kullanılması da yasaktır. Hiç kimse bir hakkı, devletin bölünmez bütünlüğünü bozmak için kullanamaz.",
    "civi": "Hak, gül ağacı gibi yalnız kanun makasıyla ve ölçüyle budanır. Gövde kesilirse hakkın özü gitmiş olur ve bu yasaktır.",
    "gorsel": "tck/gk/any2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Hakların Durdurulması ve Dokunulamayan Haklar",
    "tarih": "Madde 15",
    "metin": "Görseldeki fırtına üç durumu simgeler. Bunlar savaş, seferberlik ve olağanüstü hâldir. Yalnız bu durumlarda temel hakların kullanılması kısmen veya tamamen durdurulabilir.\nBu sırada milletlerarası hukuktan doğan yükümlülükler ihlal edilemez ve durumun gerektirdiği ölçü aşılamaz. Ekonomik kriz ya da seçim dönemi tek başına böyle bir sebep değildir. Ancak fırtına ne kadar sert olursa olsun, taş sığınağın içindeki dört kandil sönmez. Birinci kandil yaşama hakkı ile maddi ve manevi varlığın bütünlüğüdür.\nİkincisi, kimsenin inancını ve düşüncesini açıklamaya zorlanamamasıdır. Üçüncüsü, suç ve cezaların geçmişe yürütülememesidir. Dördüncüsü ise suçsuzluk karinesidir. Savaş hukukuna uygun fiiller sonucu meydana gelen ölümler yaşama hakkının istisnasıdır.",
    "civi": "Fırtına savaş, seferberlik ve olağanüstü hâldir, dört kandil ise sönmez. Yaşam, inanç, geçmişe yürümezlik ve suçsuzluk bu kandillerdir.",
    "gorsel": "tck/gk/any2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Kişi Hürriyeti ve Güvenliği",
    "tarih": "Madde 19",
    "metin": "Bir kişi ancak hâkim kararıyla tutuklanabilir. Hâkim kararı olmadan yakalama ise yalnız suçüstünde veya gecikmesinde sakınca bulunan hâllerde yapılır. Yakalanan kişi hâkim önüne belli bir süre içinde çıkarılır.\nGörseldeki iki yol bu süreleri gösterir. Tek kişinin yürüdüğü yolda kırk sekiz saatlik bir saat vardır. Tek başına işlenen suçta süre en geç kırk sekiz saattir.\nKalabalığın yürüdüğü yolda ise dört yapraklı bir takvim asılıdır. Toplu işlenen suçlarda süre en çok dört gündür. Yoldaki araç, en yakın mahkemeye gönderme süresini simgeler.\nBu süre hesaba katılmaz. Yakalama, kişinin yakınlarına derhâl bildirilir. Bu süreler olağanüstü hâlde ve savaşta uzatılabilir. Hukuka aykırı işlem gören kişinin zararını ise devlet öder.",
    "civi": "Tek kişi için saat, kalabalık için takvim işler. Saat kırk sekizi, takvim dört günü gösterir.",
    "gorsel": "tck/gk/any2_4.webp"
   },
   {
    "no": 5,
    "baslik": "Özel Hayat, Konut ve Haberleşme",
    "tarih": "Madde 20, 21 ve 22",
    "metin": "Üç hakkın kapısını açan ortak anahtar, hâkim kararıdır. Görseldeki evin kapısında bu anahtar durur. Üst araması, konuta girme ve haberleşmeyi dinleme kural olarak bu kararla yapılır.\nGecikmesinde sakınca bulunan hâllerde yedek bir anahtar vardır. Bu anahtar, kanunla yetkili kılınmış merciin yazılı emridir. Sözlü emir yetmez. Yedek anahtar kullanılınca iki saat çalışmaya başlar.\nBirinci saat yirmi dört saati gösterir, çünkü karar bu süre içinde hâkimin onayına sunulur. İkinci saat kırk sekiz saati gösterir, çünkü hâkim kararını bu süre içinde açıklar. Hâkim açıklamazsa el koyma kendiliğinden kalkar. Herkes kişisel verilerinin korunmasını, düzeltilmesini ve silinmesini de isteyebilir.",
    "civi": "Asıl anahtar hâkim kararıdır, yedek anahtar ise yazılı emirdir. Yedek anahtarı kullanan yirmi dört saatte sunar, hâkim kırk sekiz saatte açıklar.",
    "gorsel": "tck/gk/any2_5.webp"
   },
   {
    "no": 6,
    "baslik": "Suç ve Cezalara İlişkin Esaslar",
    "tarih": "Madde 36, 37 ve 38",
    "metin": "Görseldeki adliye binasına çıkan her basamak bir güvenceyi anlatır. Birinci basamak kanuniliktir. İşlendiği zaman suç sayılmayan bir fiilden dolayı kimseye ceza verilemez.\nİkinci basamak suçsuzluk karinesidir. Suçluluğu hükmen sabit oluncaya kadar kimse suçlu sayılamaz. Üçüncü basamak susma güvencesidir.\nKimse kendisini veya kanunda gösterilen yakınlarını suçlamaya zorlanamaz. Dördüncü basamak temiz delildir, çünkü kanuna aykırı elde edilen bulgu delil sayılmaz. Beşinci basamak şahsiliktir.\nBabanın suçundan oğul sorumlu tutulamaz. Kapıdaki tabela ise kanuni hâkim güvencesini simgeler. Davaya bakacak mahkeme, olaydan sonra değil önceden kanunla belirlenir. Anayasaya göre ölüm cezası ve genel müsadere cezası verilemez.",
    "civi": "Adliyeye beş basamakla çıkılır ve kapıda mahkemenin adı önceden yazılıdır. Olaydan sonra mahkeme kurulmaz, buna kanuni hâkim güvencesi denir.",
    "gorsel": "tck/gk/any2_6.webp"
   },
   {
    "no": 7,
    "baslik": "İzin Almadan Kullanılan Haklar",
    "tarih": "Madde 28, 29, 33, 34 ve 51",
    "metin": "Görseldeki meydana açılan bütün kapılar açıktır ve önlerinde izin soran kimse yoktur. Birinci kapı dernek kapısıdır. Herkes izin almadan dernek kurabilir ve hiç kimse derneğe üye olmaya zorlanamaz.\nİkinci kapı toplantı kapısıdır. Toplantı ve gösteri yürüyüşü izinsiz düzenlenir, ama silahsız ve saldırısız olmak zorundadır. Kapının önündeki silah bırakma kutusu bunu hatırlatır.\nÜçüncü kapı basın kapısıdır. Basın hürdür ve sansür edilemez. Basımevi kurmak için izin ya da mali teminat istenemez.\nDördüncü kapı ise sendika kapısıdır. Dernek kanunda öngörülen hâllerde hâkim kararıyla kapatılır. İzin gerekmemesi, denetim olmadığı anlamına gelmez. Bu haklar Anayasadaki sebeplerle ve kanunla sınırlanabilir.",
    "civi": "Dernek, toplantı, basın ve sendika kapıları izin sormadan açılır. Yalnız toplantıya silahla girilmez.",
    "gorsel": "tck/gk/any2_7.webp"
   },
   {
    "no": 8,
    "baslik": "Seçme ve Seçilme Hakkı",
    "tarih": "Madde 67",
    "metin": "On sekiz yaşını dolduran her Türk vatandaşı oy kullanabilir. Görseldeki sandık, seçimin ilkelerini hatırlatır. Perdeli kabin gizli oyu, sandık başındaki kalabalık ise genel oyu simgeler.\nHerkesin elinde tek zarf vardır, çünkü oylar eşittir. Seçim ayrıca serbest ve tek derecelidir. Oy gizli verilir, sayım ve döküm ise açık yapılır. Görselin kenarında bekleyen üç kişi oy kullanamaz.\nBunlar silah altındaki er ve erbaşlar, askerî öğrenciler ve kasıtlı suçtan ceza infaz kurumunda bulunan hükümlülerdir. Taksirli suçtan hüküm giyenler ve tutuklular ise oy kullanabilir. Subay ve astsubaylar da bu yasağın dışındadır. Seçim kanunlarında yapılan değişiklik, yürürlüğe girdiği tarihten itibaren bir yıl içindeki seçimlerde uygulanmaz.",
    "civi": "Oy gizli atılır, sayım açık yapılır. Er, erbaş, askerî öğrenci ve kasıtlı suç hükümlüsü sandığın kenarında bekler.",
    "gorsel": "tck/gk/any2_8.webp"
   },
   {
    "no": 9,
    "baslik": "Siyasi Partiler",
    "tarih": "Madde 68 ve 69",
    "metin": "Siyasi partiler, demokratik hayatın vazgeçilmez unsurlarıdır ve önceden izin alınmadan kurulur. Parti üyesi olmak için on sekiz yaşını doldurmak gerekir. Görseldeki parti binasının kapısında bekleyenler, üye olamayan kişilerdir.\nBunlar hâkimler, savcılar, yüksek yargı mensupları, memurlar, Silahlı Kuvvetler mensupları ve yükseköğretim öncesi öğrencileridir. Binanın anahtarı ise Anayasa Mahkemesindedir. Partiyi kapatma davasını Yargıtay Cumhuriyet Başsavcısı açar, kararı Anayasa Mahkemesi verir. Mahkeme, kapatma yerine partiyi devlet yardımından yoksun da bırakabilir.\nİki karar için de toplantıya katılan üyelerin üçte iki oyu gerekir. Partiler ticaret yapamaz. Yabancı devletten yardım alan parti ise temelli kapatılır. Partilerin mali denetimini de Anayasa Mahkemesi yapar.",
    "civi": "Davayı Yargıtay Cumhuriyet Başsavcısı açar, anahtarı Anayasa Mahkemesi çevirir. Anahtarın dönmesi için üçte iki oy gerekir.",
    "gorsel": "tck/gk/any2_9.webp"
   },
   {
    "no": 10,
    "baslik": "Vatandaşlık ve Dilekçe Hakkı",
    "tarih": "Madde 66 ve 74",
    "metin": "Türk devletine vatandaşlık bağıyla bağlı olan herkes Türktür. Türk babanın veya Türk ananın çocuğu da Türktür. Vatana bağlılıkla bağdaşmayan bir eylemde bulunmadıkça hiçbir Türk vatandaşlıktan çıkarılamaz.\nÇıkarma kararına karşı yargı yolu açıktır. Görseldeki postane, vatandaşın devlete ulaştığı üç pencereyi gösterir. Birinci pencere dilekçedir.\nDilekçe yazılı verilir ve sonucu gecikmeden yazılı bildirilir. Türkiye'de oturan yabancılar da karşılıklılık şartıyla bu pencereyi kullanır. İkinci pencere bilgi edinmedir.\nÜçüncü pencere kamu denetçisidir. Bu son iki haktan herkes yararlanır. Kamu Denetçiliği Kurumu, Türkiye Büyük Millet Meclisi Başkanlığına bağlıdır. Kamu Başdenetçisini de Meclis, gizli oyla dört yıl için seçer.",
    "civi": "Devlete üç pencereden ulaşılır, bunlar dilekçe, bilgi edinme ve kamu denetçisidir. Kamu denetçisi Cumhurbaşkanına değil, Meclis Başkanlığına bağlıdır.",
    "gorsel": "tck/gk/any2_10.webp"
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
    "gorsel": "tck/gk/any3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Yasama Sorumsuzluğu ve Dokunulmazlığı",
    "tarih": "Madde 80 ve 83",
    "metin": "Milletvekili, seçildiği bölgeyi değil bütün milleti temsil eder. Görseldeki vekil bu yüzden iki ayrı zırh taşır. Birinci zırh sorumsuzluktur ve kürsüdeki mikrofonu örter.\nVekil, Meclis çalışmalarındaki oyundan ve sözünden dolayı hiçbir zaman sorumlu tutulamaz. Bu zırhı kimse çıkaramaz. İkinci zırh dokunulmazlıktır ve vekilin omzundaki pelerindir. Suç işlediği ileri sürülen vekil, Meclis kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz.\nPelerini Meclis çıkarabilir, yani dokunulmazlık kaldırılabilir. Ağır cezayı gerektiren suçüstü hâli de bu korumanın dışındadır. Verilmiş ceza, üyelik bitince yerine getirilir ve bu sürede zamanaşımı işlemez. Siyasi parti grupları dokunulmazlık konusunda karar alamaz.",
    "civi": "Mikrofonu örten zırh çıkmaz, çünkü sözden sorumluluk doğmaz. Omuzdaki pelerini ise Meclis kaldırabilir.",
    "gorsel": "tck/gk/any3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Milletvekilliğinin Düşmesi",
    "tarih": "Madde 84, 85 ve 106",
    "metin": "Görseldeki Meclis sırasından dört kişi ayrılıyor ve her biri ayrı bir sebebi anlatır. Birincisi istifa dilekçesi taşır. Başkanlık Divanı istifanın geçerli olduğunu tespit eder, kararı Genel Kurul verir.\nİkincisinin elinde mahkeme kararı vardır. Kesin hüküm veya kısıtlanma kararı Genel Kurula bildirilince üyelik düşer, ayrıca oylama yapılmaz. Üçüncüsü başka bir iş çantası taşır. Vekillikle bağdaşmayan işi sürdürmekte ısrar ederse Genel Kurul gizli oyla karar verir.\nDördüncüsünün sandalyesi boştur. Özürsüz olarak bir ay içinde toplam beş birleşim günü gelmeyen vekilin üyeliği, salt çoğunluğun oyuyla düşürülebilir. Bakan ya da Cumhurbaşkanı yardımcısı olan vekilin üyeliği de sona erer. Partisinden ayrılan vekilin üyeliği ise düşmez.",
    "civi": "İstifa, kesin hüküm, yasak iş ve devamsızlık vekilliği düşürür. Parti rozetini çıkaran vekil ise yerinde oturmaya devam eder.",
    "gorsel": "tck/gk/any3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Meclisin Görev ve Yetkileri",
    "tarih": "Madde 87, 90 ve 92",
    "metin": "Görseldeki büyük masada Meclisin önüne gelen işler durur. Kalın defter kanunu simgeler. Meclis kanun koyar, değiştirir ve kaldırır.\nPara kalıbı, para basılmasına Meclisin karar verdiğini gösterir. Terazinin yanındaki kese bütçedir ve bütçeyi kabul eden de Meclistir. Kılıç, savaş ilanı kararını anlatır.\nYabancı ülkelere asker gönderilmesine izin vermek de Meclisin işidir. Açık kapı affı simgeler. Genel ve özel af için üye tamsayısının beşte üçü, yani üç yüz altmış oy gerekir.\nMasadaki antlaşmaya ise dikkat edin. Meclis, milletlerarası antlaşmanın onaylanmasını uygun bulur. Antlaşmayı onaylayan ve yayımlayan ise Cumhurbaşkanıdır. Meclis tatildeyken ülke ani saldırıya uğrarsa, silahlı kuvvet kullanılmasına Cumhurbaşkanı da karar verebilir.",
    "civi": "Antlaşmayı Meclis uygun bulur, Cumhurbaşkanı onaylar. Af için ise masada üç yüz altmış oy aranır.",
    "gorsel": "tck/gk/any3_4.webp"
   },
   {
    "no": 5,
    "baslik": "Kanunun Yolculuğu",
    "tarih": "Madde 88 ve 89",
    "metin": "Görseldeki tren, tekliften yayıma kadar giden kanunu simgeler. Trenin kalktığı istasyonda yalnız milletvekilleri vardır, çünkü kanun teklif etmeye onlar yetkilidir. Bakanlar ya da Cumhurbaşkanı kanun teklif edemez. İkinci istasyon Meclistir.\nKanun burada görüşülür ve kabul edilir. Üçüncü istasyon Cumhurbaşkanlığıdır ve duvarında on beş gün yazar. Cumhurbaşkanı kanunu bu süre içinde yayımlar ya da gerekçesiyle geri gönderir. Geri dönen treni Meclis, üye tamsayısının salt çoğunluğuyla yani üç yüz bir oyla aynen kabul edebilir.\nO zaman Cumhurbaşkanı kanunu yayımlar. Kırmızı vagon bütçe kanunudur ve geri gönderilemez. Son istasyon Resmî Gazetedir. Meclis geri gelen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı onu yeniden geri gönderebilir.",
    "civi": "Kanun treni yalnız vekillerin istasyonundan kalkar. Cumhurbaşkanlığında en çok on beş gün bekler ve bütçe vagonu geri dönmez.",
    "gorsel": "tck/gk/any3_5.webp"
   },
   {
    "no": 6,
    "baslik": "Toplantı ve Karar Yeter Sayısı",
    "tarih": "Madde 94, 95 ve 96",
    "metin": "Görseldeki Meclisin iki kapısı vardır. Birinci kapı toplantı kapısıdır ve üzerinde iki yüz yazar. Meclis, altı yüz üyenin en az üçte biriyle toplanır.\nİkinci kapı karar kapısıdır ve üzerinde yüz elli bir yazar. Meclis, kural olarak toplantıya katılanların salt çoğunluğuyla karar verir. Ancak bu sayı, üye tamsayısının dörtte birinin bir fazlasından az olamaz. Altı yüzün dörtte biri yüz ellidir, bir fazlası yüz elli birdir.\nKürsüdeki Meclis Başkanı elini kaldırmaz, çünkü Başkan oy kullanamaz. Siyasi parti grupları Başkanlık için aday da gösteremez. Duvardaki yirmi sandalye ise grup kurma şartını anlatır. Bir partinin Mecliste grup kurabilmesi için en az yirmi üyesi olmalıdır.",
    "civi": "Toplantı kapısında iki yüz, karar kapısında yüz elli bir yazar. Grup kurmak için de yirmi sandalye gerekir.",
    "gorsel": "tck/gk/any3_6.webp"
   },
   {
    "no": 7,
    "baslik": "Bilgi Edinme ve Denetim Yolları",
    "tarih": "Madde 98",
    "metin": "Meclis yürütmeyi dört yolla denetler. Görseldeki çalışma odasında bu dört yolun araçları durur. Büyüteç Meclis araştırmasını simgeler.\nBu yol, belli bir konuda bilgi edinmek için yapılan incelemedir. Yuvarlak masa genel görüşmedir. Toplumu ilgilendiren bir konu burada Genel Kurulca konuşulur.\nMühürlü dosya Meclis soruşturmasıdır. Bu yol yalnız Cumhurbaşkanı yardımcıları ve bakanlar hakkında işletilir. Zarf ise yazılı sorudur.\nYazılı soru da yardımcılara ve bakanlara sorulur, en geç on beş gün içinde cevaplanır. Cumhurbaşkanına yazılı soru sorulamaz. Çöp kutusundaki kâğıtta gensoru yazar. Gensoru ve sözlü soru 2017 değişikliğiyle Anayasadan çıkarıldı.",
    "civi": "Büyüteç, masa, dosya ve zarf Meclisin dört denetim yoludur. Gensoru ise artık çöp kutusundadır.",
    "gorsel": "tck/gk/any3_7.webp"
   },
   {
    "no": 8,
    "baslik": "Anayasanın Değiştirilmesi",
    "tarih": "Madde 175",
    "metin": "Görseldeki dağa üç kampla çıkılır ve her kampta bir sayı yazar. İlk kampta iki yüz yazar. Değişikliği, Meclis üye tamsayısının en az üçte biri yazıyla teklif eder.\nİkinci kampta üç yüz altmış yazar. Teklifin kabulü için en az beşte üç çoğunluk gerekir. Oylama gizlidir ve teklif Genel Kurulda iki defa görüşülür. Üç yüz altmış ile dört yüz arasında oy alan değişiklik, Meclise geri gönderilmezse halkoyuna sunulur.\nÜçüncü kampta dört yüz yazar. Üçte iki çoğunlukla kabul edilen değişiklikte halkoyu zorunlu değildir, Cumhurbaşkanı dilerse sunar. Dağın tepesindeki sandık halkoylamasını simgeler. Değişikliğin yürürlüğe girmesi için geçerli oyların yarısından çoğunun kabul olması gerekir.",
    "civi": "Anayasa dağına iki yüz, üç yüz altmış ve dört yüz kamplarından çıkılır. Dört yüze ulaşamayan değişiklik halkın önüne gider.",
    "gorsel": "tck/gk/any3_8.webp"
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
    "gorsel": "tck/gk/any4_1.webp"
   },
   {
    "no": 2,
    "baslik": "Cumhurbaşkanının Görev ve Yetkileri",
    "tarih": "Madde 104",
    "metin": "Cumhurbaşkanı devletin başıdır ve yürütme yetkisi ona aittir. Görseldeki makam masasının üç çekmecesi bu yetkileri ayırır. Birinci çekmece yasamayla ilgilidir. Cumhurbaşkanı kanunları yayımlar, geri gönderir ve Anayasa Mahkemesinde iptal davası açar.\nİkinci çekmece yürütmeyle ilgilidir. Yardımcılarını, bakanları ve üst kademe yöneticileri atar. Milletlerarası antlaşmaları onaylar ve millî güvenlik politikalarını belirler. Üçüncü çekmece yargıyla ilgilidir.\nAnayasa Mahkemesine, Danıştaya ve Hâkimler ve Savcılar Kuruluna üye seçer. Sürekli hastalık, sakatlık ve kocama sebebiyle cezayı hafifletir veya kaldırır. Genel ve özel af ise bu masada yoktur, çünkü o yetki Meclisindir. Yargıtay ve Sayıştay üyelerini de Cumhurbaşkanı seçmez.",
    "civi": "Üç çekmecede yayımlama, atama ve üye seçme vardır. Genel af bu masada bulunmaz, onu Meclisin masasında arayın.",
    "gorsel": "tck/gk/any4_2.webp"
   },
   {
    "no": 3,
    "baslik": "Cumhurbaşkanlığı Kararnamesi",
    "tarih": "Madde 104",
    "metin": "Cumhurbaşkanı, yürütme yetkisine ilişkin konularda kararname çıkarabilir. Görseldeki geminin rotası bu kararnameyi simgeler ve denizde gidemeyeceği üç yer vardır. Birinci yasak bölge haklardır.\nTemel haklar, kişi hakları ve siyasi haklar kararnameyle düzenlenemez. Sosyal ve ekonomik haklar ise bu yasağın dışındadır. İkinci yasak bölge, Anayasanın yalnız kanunla düzenlenmesini istediği konulardır.\nÜçüncü yasak bölge, kanunda açıkça düzenlenmiş konulardır. Limandaki büyük fener kanunu simgeler. Kararname ile kanun çelişirse kanun uygulanır.\nMeclis aynı konuda kanun çıkarırsa kararname hükümsüz hâle gelir. Bakanlıklar kararnameyle kurulur ve kaldırılır. Kararnameler Resmî Gazetede yayımlanır. Bunların denetimini Anayasa Mahkemesi yapar.",
    "civi": "Kararname gemisi, kanun fenerine göre yol alır. Fenerle rota çelişirse her zaman fener, yani kanun geçerlidir.",
    "gorsel": "tck/gk/any4_3.webp"
   },
   {
    "no": 4,
    "baslik": "Yardımcılar, Bakanlar ve Vekâlet",
    "tarih": "Madde 106",
    "metin": "Cumhurbaşkanı bir veya daha fazla yardımcı atayabilir. Yardımcıları ve bakanları, milletvekili seçilme yeterliliği olanlar arasından atar ve görevden alır. Bu kişiler Cumhurbaşkanına karşı sorumludur. Görseldeki iki anahtar vekâleti simgeler.\nKüçük anahtar geçici ayrılma içindir. Cumhurbaşkanı hastalanırsa ya da yurt dışına çıkarsa yardımcısı vekâlet eder. Büyük anahtar makamın boşalması içindir. Bu durumda da yardımcı vekâlet eder ve kırk beş gün içinde seçim yapılır.\nMeclis Başkanı ise vekâlet etmez, çünkü bu kural 2017 değişikliğiyle kalktı. Meclis kapısında bırakılan rozet, bakan olan vekili anlatır. Milletvekili, bakan ya da yardımcı olarak atanırsa vekilliği sona erer. Yardımcılar ve bakanlar Meclis önünde andiçer.",
    "civi": "Anahtar her zaman Cumhurbaşkanı yardımcısındadır. Makam boşalırsa kapı kırk beş gün içinde sandıkla yeniden açılır.",
    "gorsel": "tck/gk/any4_4.webp"
   },
   {
    "no": 5,
    "baslik": "Cumhurbaşkanının Cezai Sorumluluğu",
    "tarih": "Madde 105",
    "metin": "Cumhurbaşkanı hakkında bir suç iddiası varsa soruşturmayı Meclis başlatır. Görseldeki üç demir kapı bu yolu anlatır ve her kapıda bir sayı yazar. Birinci kapı önergedir ve üç yüz bir imza ister. Bu sayı üye tamsayısının salt çoğunluğudur.\nİkinci kapı soruşturma açılmasıdır ve üç yüz altmış gizli oy ister. Bu sayı beşte üçtür. Soruşturmayı on beş kişilik bir komisyon yapar. Üçüncü kapı Yüce Divana sevktir ve dört yüz gizli oy ister.\nBu sayı üçte ikidir. Koridorun sonundaki salon Yüce Divandır ve burada Anayasa Mahkemesi yargılama yapar. Yargılama üç ay içinde tamamlanır, bir defalık üç ay ek süre verilebilir. Yardımcılar ve bakanlar için de görevleriyle ilgili suçlarda aynı sayılar geçerlidir.",
    "civi": "Önerge üç yüz bir, soruşturma üç yüz altmış, sevk dört yüz oy ister. Kapılar ilerledikçe kilit ağırlaşır.",
    "gorsel": "tck/gk/any4_5.webp"
   },
   {
    "no": 6,
    "baslik": "Başkomutanlık ve Millî Güvenlik Kurulu",
    "tarih": "Madde 117 ve 118",
    "metin": "Başkomutanlık, Meclisin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil edilir. Savaşta bu görevleri Cumhurbaşkanı adına Genelkurmay Başkanı yerine getirir. Görseldeki uzun masa Millî Güvenlik Kuruludur. Masanın başında Cumhurbaşkanı oturur.\nYanında Cumhurbaşkanı yardımcıları vardır. Masada dört bakan bulunur. Bunlar Adalet, Millî Savunma, İçişleri ve Dışişleri bakanlarıdır. Karşı tarafta Genelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri komutanları oturur.\nKapıda kalanlar Kurul üyesi değildir. Meclis Başkanı, Ulaştırma Bakanı ve Jandarma Genel Komutanı üyeler arasında yoktur. Kurul tavsiye kararı alır ve bunu Cumhurbaşkanına bildirir. Cumhurbaşkanı katılamazsa toplantıya yardımcısı başkanlık eder.",
    "civi": "Masada dört bakan ve dört komutan vardır. Meclis Başkanı ile Jandarma Genel Komutanı bu masada oturmaz.",
    "gorsel": "tck/gk/any4_6.webp"
   },
   {
    "no": 7,
    "baslik": "Olağanüstü Hâl",
    "tarih": "Madde 119",
    "metin": "Olağanüstü hâli Cumhurbaşkanı ilan eder. Savaş, seferberlik, ayaklanma, yaygın şiddet, tabii afet, tehlikeli salgın ve ağır ekonomik bunalım bu sebepler arasındadır. Görseldeki kum saati süreyi simgeler ve üzerinde altı ay yazar.\nCumhurbaşkanı, yurdun tamamında ya da bir bölgesinde en çok altı ay için ilan edebilir. Karar aynı gün Resmî Gazetede yayımlanır ve aynı gün Meclisin onayına sunulur. Meclis süreyi kısaltabilir, uzatabilir ya da olağanüstü hâli kaldırabilir.\nKüçük kum saati uzatmadır ve üzerinde dört ay yazar. Uzatma, Cumhurbaşkanının talebiyle her defasında en çok dört aydır. Savaşta bu sınır aranmaz. Bu dönemde çıkan kararnameler üç ay içinde Mecliste karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
    "civi": "İlan altı ay, uzatma dört ay, kararnamenin Meclisteki süresi üç aydır. Altı, dört ve üçü küçülen kum saatleri gibi sıralayın.",
    "gorsel": "tck/gk/any4_7.webp"
   },
   {
    "no": 8,
    "baslik": "İdarenin Kuruluşu",
    "tarih": "Madde 123, 125, 126, 127 ve 129",
    "metin": "İdare, kuruluş ve görevleriyle bir bütündür. Merkezden yönetim ve yerinden yönetim esaslarına dayanır. Görseldeki iki kol bu iki esası anlatır.\nBirinci kol merkezi idaredir. Türkiye illere, iller de diğer kademeli bölümlere ayrılır. Bu ayrımda coğrafya durumu, ekonomik şartlar ve kamu hizmetinin gerekleri dikkate alınır. Nüfus ise sayılmaz.\nİllerin idaresi yetki genişliğine dayanır. İkinci kol mahallî idarelerdir. İl, belediye ve köy halkının ortak ihtiyaçlarını karşılarlar ve seçimleri beş yılda bir yapılır.\nİki kolu bağlayan ip idari vesayettir. Merkez, mahallî idareleri bu yetkiyle denetler. İdarenin her türlü eylem ve işlemine karşı yargı yolu açıktır. Savunması alınmadan memura disiplin cezası verilemez.",
    "civi": "İllerde yetki genişliği, belediyede idari vesayet vardır. Vali merkezin uzanan elidir, belediye ise ipin öbür ucudur.",
    "gorsel": "tck/gk/any4_8.webp"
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
    "gorsel": "tck/gk/any5_1.webp"
   },
   {
    "no": 2,
    "baslik": "Hâkimlik ve Savcılık Teminatı",
    "tarih": "Madde 139 ve 140",
    "metin": "Fırtınada yerinden oynamayan çapalı kürsü, bu teminatı simgeler. Hâkim verdiği karar yüzünden işini kaybetmekten korkarsa bağımsız kalamaz. Bu yüzden hâkimler ve savcılar azledilemez. Kendileri istemedikçe, Anayasada gösterilen yaştan önce emekli de edilemezler.\nBu yaş altmış beştir. Görev yaptıkları mahkeme kaldırılsa bile aylıklarını ve öbür özlük haklarını almaya devam ederler. Teminatın üç istisnası vardır. Meslekten çıkarılmayı gerektiren bir suçtan hüküm giyenler bunların ilkidir.\nSağlık bakımından görev yapamayacağı kesin olarak anlaşılanlar ve meslekte kalması uygun görülmeyenler de teminattan yararlanamaz. Son olarak bir ayrımı bilmek gerekir. Hâkimler ve savcılar, yalnız idari görevleri yönünden Adalet Bakanlığına bağlıdır. Hüküm verirken hiçbir yere bağlı değildirler.",
    "civi": "Hâkimin kürsüsü çapayla yere bağlıdır, mahkemesi kaldırılsa bile aylığı kesilmez. Kendisi istemedikçe altmış beş yaşından önce emekli edilemez.",
    "gorsel": "tck/gk/any5_2.webp"
   },
   {
    "no": 3,
    "baslik": "Anayasa Mahkemesinin Kuruluşu",
    "tarih": "Madde 146, 147 ve 149",
    "metin": "Mahkeme on beş üyeden oluşur. Salondaki on beş koltuktan üçü Meclisin, on ikisi Cumhurbaşkanının seçtiği üyeleri simgeler. Meclis iki üyeyi Sayıştaydan, bir üyeyi ise baro başkanlarının gösterdiği avukatlar arasından seçer.\nÜye olmak için kırk beş yaşını doldurmak gerekir. Kum saati, üyelerin görev süresini anlatır. Bir üye on iki yıl görev yapar ve ikinci kez seçilemez. Altmış beş yaşını dolduran üye ise süresi bitmese de emekli olur.\nMahkemenin başkanını ve iki başkanvekilini üyeler kendi aralarından gizli oyla seçer. Bu kişiler dört yıl görev yapar ve yeniden seçilebilir. Sınavda bu iki süre birbirine karıştırılır. Üyelik on iki yıldır ve tekrarı yoktur, başkanlık ise dört yıldır ve tekrarı vardır.",
    "civi": "On beş koltuğun üçünü Meclis, on ikisini Cumhurbaşkanı doldurur. Üye koltukta on iki yıl oturur ve bir daha o koltuğa dönemez.",
    "gorsel": "tck/gk/any5_3.webp"
   },
   {
    "no": 4,
    "baslik": "İptal Davası ve İtiraz Yolu",
    "tarih": "Madde 150, 151, 152 ve 153",
    "metin": "Görseldeki iki kapı, bu iki yolu simgeler. Birinci kapı iptal davasıdır. Bu kapının anahtarı üç yerde bulunur. Dava açma hakkı Cumhurbaşkanına, Mecliste en çok üyesi olan iki siyasi parti grubuna ve üye tamsayısının en az beşte birine aittir.\nBeşte bir, yüz yirmi milletvekili eder. Bu hak, kanunun Resmî Gazete'de yayımlanmasından başlayarak altmış gün sonra düşer. İkinci kapı itiraz yoludur. Bir davaya bakan mahkeme, uygulayacağı kanunu Anayasaya aykırı görürse dosyayı Anayasa Mahkemesine gönderir ve davayı geri bırakır.\nAnayasa Mahkemesi beş ay içinde karar verir. İptal edilen kanun, kararın Resmî Gazete'de yayımlandığı gün yürürlükten kalkar. Mahkeme isterse bu tarihi en çok bir yıl erteleyebilir. İptal kararları geriye yürümez.",
    "civi": "Birinci kapı altmış gün açık kalır ve anahtarı üç yerde durur. İkinci kapıyı ise davaya bakan mahkeme açar.",
    "gorsel": "tck/gk/any5_4.webp"
   },
   {
    "no": 5,
    "baslik": "Bireysel Başvuru ve Yüce Divan",
    "tarih": "Madde 148",
    "metin": "Merdivenin tepesindeki vatandaş, bireysel başvuruyu simgeler. Temel hakkı kamu gücü tarafından çiğnenen herkes bu yola gidebilir. Hak hem Anayasada hem de Avrupa İnsan Hakları Sözleşmesi'nde yer almalıdır.\nMerdivenin basamakları ise olağan kanun yollarını temsil eder. Başvurucu önce bütün basamakları çıkar, yani olağan yolları tüketir. Yüksek kürsü, Mahkemenin Yüce Divan görevini anlatır. Cumhurbaşkanı, Meclis Başkanı, bakanlar ve yüksek yargı üyeleri görev suçlarından dolayı burada yargılanır.\nGenelkurmay Başkanı ile Kara, Deniz ve Hava Kuvvetleri Komutanları da Yüce Divana çıkar. Jandarma Genel Komutanı ve Sahil Güvenlik Komutanı ise bu maddede sayılmaz. Sınavda bu ayrım sorulabilir. Yüce Divanda savcılık görevini Cumhuriyet Başsavcısı veya Cumhuriyet Başsavcıvekili yapar.",
    "civi": "Vatandaş Anayasa Mahkemesine merdivenle çıkar, hiçbir basamağı atlayamaz. Yüce Divanda Genelkurmay Başkanı ve üç kuvvet komutanı yargılanır, Jandarma Genel Komutanı sayılmaz.",
    "gorsel": "tck/gk/any5_5.webp"
   },
   {
    "no": 6,
    "baslik": "Yargıtay, Danıştay ve Uyuşmazlık Mahkemesi",
    "tarih": "Madde 154, 155 ve 158",
    "metin": "Görseldeki iki demir yolu, yargının iki kolunu simgeler. Birinci yol adli yargıdır. Hırsızlık, boşanma, alacak gibi davalar bu yoldan gider ve son istasyonu Yargıtaydır.\nİkinci yol idari yargıdır. Vatandaşın idareye karşı açtığı davalar bu yoldan gider ve son istasyonu Danıştaydır. Bazen bir dosyanın hangi yola gireceği belli olmaz. Makasın başındaki görevli, bu durumda kararı veren Uyuşmazlık Mahkemesini anlatır.\nBu mahkeme, adli ve idari yargı arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer. Başkanlığını ise Anayasa Mahkemesinin kendi üyeleri arasından görevlendirdiği üye yapar. Yargıtay üyelerinin tamamını Hâkimler ve Savcılar Kurulu seçer. Danıştay üyelerinin dörtte üçünü bu Kurul, dörtte birini Cumhurbaşkanı seçer.",
    "civi": "Adli dosyanın son istasyonu Yargıtay, idari dosyanın son istasyonu Danıştaydır. Yol karışırsa makası Uyuşmazlık Mahkemesi çevirir.",
    "gorsel": "tck/gk/any5_6.webp"
   },
   {
    "no": 7,
    "baslik": "Hâkimler ve Savcılar Kurulu ile Sayıştay",
    "tarih": "Madde 142, 159 ve 160",
    "metin": "Yuvarlak masanın çevresindeki on üç sandalye, Kurulun on üç üyesini simgeler. Kurul iki daire hâlinde çalışır ve başkanı Adalet Bakanıdır. Hâkim ve savcıları mesleğe kabul eden, atayan ve disiplin cezası veren yer burasıdır. Dört üyeyi Cumhurbaşkanı, yedi üyeyi Meclis dört yıl için seçer.\nKurulun kararlarına karşı yargı yolu kapalıdır. Bunun tek istisnası meslekten çıkarma cezasıdır. Masanın yanındaki büyük hesap defteri ise Sayıştayı anlatır. Sayıştay, kamu idarelerinin gelir ve giderini Meclis adına denetler.\nAnayasa Sayıştayı yüksek mahkemeler arasında saymaz. Son olarak askerî yargıyı hatırlamak gerekir. Bugün disiplin mahkemeleri dışında askerî mahkeme kurulamaz. Bunun istisnası savaş hâlidir.",
    "civi": "Masada on üç sandalye vardır ve başında Adalet Bakanı oturur. Sayıştay ise defteri Meclis adına açar.",
    "gorsel": "tck/gk/any5_7.webp"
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
 },
 {
  "kod": "muh1",
  "ad": "Sözel Mantık ve Sıralama",
  "grup": "Muhakeme Yeteneği",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Nöbet ve Sıralama Soruları",
    "tarih": "Çizelgeyle çözüm",
    "metin": "Bu sorular sınavda sık çıkar. Beş kişi beş güne yerleştirilir ve birkaç ipucu verilir. Çözüm akıldan değil, çizelgeden geçer.\nÖnce günleri yan yana yazın. Sonra kesin bilgiyi yerine koyun. \"Deniz çarşamba nöbetçidir\" bilgisi kesindir ve hemen yazılır. Ardından yan yana duran ikiliyi yerleştirin.\n\"Ahmet, Burak'tan hemen sonraki gün nöbetçidir\" bilgisi Burak ile Ahmet'i birbirine yapıştırır. Çarşamba dolu olduğu için bu ikili ya pazartesi salıya ya da perşembe cumaya sığar. En sona gevşek bilgiyi bırakın.\n\"Erhan, Cemal'den önce nöbetçidir\" bilgisi yalnız sırayı söyler, aranın kaç gün olduğunu söylemez. Hemen sonra ile sonra sözlerini karıştırmayın. Hemen sonra bitişik demektir. Sonra ise arada gün olabilir demektir.",
    "civi": "Önce kesin bilgiyi, sonra yapışık ikiliyi, en son gevşek bilgiyi yerleştirin. Hemen sonra bitişiktir, sonra ise araya boşluk bırakabilir.",
    "gorsel": "tck/gk/muh1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Zincirleme Önceki Sonraki Bilgisi",
    "tarih": "Sıra kurma",
    "metin": "Bazı sorularda gün yazmaz, yalnız kim kimden önce diye söylenir. Bu durumda düz bir çizgi çekin ve adları soldan sağa dizin. Bir örnek yapalım.\nBeş kişi sırayla nöbet tutuyor. Ali, Veli'den hemen öncedir. Can en son kişidir.\nDeniz'in bir yanında Ali, öbür yanında Ece vardır. Can beşinci yere yazılır. Ali ile Veli yapışıktır. Deniz de Ali'ye yapışık olmalıdır.\nAli'nin sağında Veli durduğuna göre Deniz Ali'nin solunda kalır. Sıra Ece, Deniz, Ali, Veli, Can olur. İlk nöbetçi Ece'dir.\nYanında sözü bitişik demektir. Arasında sözü ise bitişik olmayı şart koşmaz ve hangisinin solda durduğunu söylemez. Öyle bir soruda iki olasılığı da deneyin. Boy, yaş ve puan sıralamaları da aynı çizgiyle çözülür.",
    "civi": "Bir çizgi çekin ve adları soldan sağa dizin. Arasında sözünü görünce iki yönü de deneyin.",
    "gorsel": "tck/gk/muh1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Seçim ve Grup Kurma Soruları",
    "tarih": "Kuralla eleme",
    "metin": "Altı kişiden üç kişilik bir tim kurulur ve birkaç kural verilir. Bu soruda sıfırdan tim kurmaya çalışmayın. Şıklar zaten size beş hazır tim sunar. Her kuralı sırayla şıklara uygulayın ve uymayanı eleyin.\nÖrnek kurallar şunlar olsun. A ile B'den en az biri timde olacak. C ile D aynı timde bulunmayacak. E seçilirse F de seçilecek.\nBirinci kural, içinde ne A ne B olan şıkları siler. İkinci kural, C ile D'yi birlikte taşıyan şıkları siler. Üçüncü kural, E olup F olmayan şıkları siler. Geriye tek şık kalır.\nÜçüncü kuralın tersine dikkat edin. F'nin seçilmesi E'yi gerektirmez. Kural yalnız bir yöne çalışır. En az bir sözü ikisinin birden olmasına da izin verir.",
    "civi": "Tim kurmayın, kuralları sırayla uygulayıp şıkları eleyin. E gelince F gelir, ama F gelince E gelmek zorunda değildir.",
    "gorsel": "tck/gk/muh1_3.webp"
   },
   {
    "no": 4,
    "baslik": "İse Bağlacı ve Kesin Sonuç",
    "tarih": "Koşullu önerme",
    "metin": "\"Alarm verilirse kapılar kilitlenir\" kuralını düşünelim. Alarm verildiyse kapıların kilitli olduğu kesindir. Kapılar kilitli değilse alarm verilmediği de kesindir.\nBuna kuralı tersinden ve olumsuz okumak denir. Ancak iki sonuç kesin değildir. Kapılar kilitliyse alarm verilmiştir diyemeyiz, çünkü kapı başka sebeple de kilitlenebilir. Alarm verilmediyse kapılar açıktır da diyemeyiz.\nKurallar zincir de olabilir. Alarm verilirse kapı kilitlenir, kapı kilitlenirse kimse çıkamaz. Biri çıkabildiyse kapı kilitli değildir.\nKapı kilitli değilse alarm da verilmemiştir. Zinciri sondan başa doğru olumsuz okuduk. Soru kesinlikle doğrudur diyorsa olabilecek şeyi değil, zorunlu olan şeyi seçin. Belki ile başlayan düşünceleri eleyin.",
    "civi": "Kuralı düz okuyun ya da tersinden olumsuz okuyun, yalnız bu ikisi kesindir. Dışarı çıkabilen varsa alarm verilmemiştir.",
    "gorsel": "tck/gk/muh1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Bütün, Bazı ve Hiçbir",
    "tarih": "Küme ilişkileri",
    "metin": "Bu soruları iç içe dairelerle çözeriz. \"Bütün komandolar askerdir\" cümlesinde komando dairesi asker dairesinin içindedir. Buradan bütün askerlerin komando olduğu çıkmaz.\n\"Bazı askerler dalgıçtır\" cümlesinde iki daire biraz kesişir. Bazı sözü en az bir tane demektir. \"Hiçbir er subay değildir\" cümlesinde iki daire birbirinden ayrıdır ve hiç değmez. Bunun tersi de doğrudur ve hiçbir subay er değildir.\nİki cümle birleşince dairelerin ortak yerine bakın. Bütün komandolar askerdir, Ali komandodur. Öyleyse Ali askerdir.\nBütün komandolar askerdir, Veli askerdir. Buradan Veli'nin komando olduğu çıkmaz. Bütün sözünü çürütmek için hiçbir demek gerekmez. \"Bütün askerler geldi\" cümlesini yalanlamak için gelmeyen bir asker yeterlidir.",
    "civi": "Bütün iç içe daire, bazı kesişen daire, hiçbir ayrı daire demektir. Bütün komandolar askerdir, ama her asker komando değildir.",
    "gorsel": "tck/gk/muh1_5.webp"
   }
  ],
  "karisan": [
   [
    "Hemen sonra",
    "Bitişik sıra",
    "Arada boşluk olabilir"
   ],
   [
    "E varsa F vardır",
    "F varken E olmayabilir",
    "F varsa E de vardır"
   ],
   [
    "Alarm verilirse kapı kilitlenir, kapı açık",
    "Alarm verilmemiştir",
    "Sonuç çıkmaz"
   ],
   [
    "Alarm verilirse kapı kilitlenir, kapı kilitli",
    "Alarm kesin değildir",
    "Alarm verilmiştir"
   ],
   [
    "Bütün askerler geldi sözünü yalanlamak",
    "Bir asker gelmediyse yeter",
    "Hiçbiri gelmemelidir"
   ]
  ],
  "sorular": [
   {
    "id": "GK-MUH1-001",
    "kart": 1,
    "soru": "Ahmet, Burak, Cemal, Deniz ve Erhan pazartesiden cumaya kadar birer gün nöbet tutacaktır. Deniz çarşamba günü nöbetçidir. Ahmet, Burak'tan hemen sonraki gün nöbet tutacaktır. Cemal cuma günü nöbetçidir. Buna göre perşembe günü kim nöbetçidir?",
    "siklar": [
     "Ahmet",
     "Burak",
     "Erhan",
     "Cemal",
     "Deniz"
    ],
    "dogru": 2,
    "aciklama": "Çarşamba ve cuma doludur. Burak ile Ahmet bitişik olacağı için pazartesi ve salıya yerleşir. Perşembe Erhan'a kalır.",
    "kaynak": "Nöbet ve Sıralama Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-002",
    "kart": 1,
    "soru": "Beş araç pazartesiden cumaya kadar her gün biri olmak üzere bakıma girecektir. Kamyon salı, ambulans perşembe günü girecektir. Cip, otobüsten hemen önceki gün girmeyecektir ama daha önce girecektir. Kalan araç minibüstür ve çarşamba günü girecektir. Buna göre cip hangi gün bakıma girer?",
    "siklar": [
     "Pazartesi",
     "Salı",
     "Çarşamba",
     "Perşembe",
     "Cuma"
    ],
    "dogru": 0,
    "aciklama": "Geriye pazartesi ve cuma kalır. Cip otobüsten önce gireceği için pazartesi, otobüs cuma günü girer.",
    "kaynak": "Nöbet ve Sıralama Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-003",
    "kart": 1,
    "soru": "Bir sıralama sorusunda aşağıdaki bilgilerden hangisi çizelgeye ilk önce yazılmalıdır?",
    "siklar": [
     "Murat, Kemal'den sonra nöbetçidir.",
     "Kemal ile Murat art arda nöbetçidir.",
     "Kemal, Orhan'dan önce nöbetçidir.",
     "Orhan haftanın son günü nöbetçi değildir.",
     "Murat salı günü nöbetçidir."
    ],
    "dogru": 4,
    "aciklama": "Yeri belli olan kesin bilgi önce yazılır. Öbür bilgiler onun çevresine yerleşir.",
    "kaynak": "Nöbet ve Sıralama Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-004",
    "kart": 2,
    "soru": "Beş kişi sırayla nöbet tutmaktadır. Ali, Veli'den hemen önce nöbet tutar. Can en son nöbetçidir. Deniz'in bir önceki ve bir sonraki nöbetçileri Ali ile Ece'dir. İlk nöbeti kim tutar?",
    "siklar": [
     "Ali",
     "Ece",
     "Can",
     "Deniz",
     "Veli"
    ],
    "dogru": 1,
    "aciklama": "Sıra Ece, Deniz, Ali, Veli, Can biçimindedir.",
    "kaynak": "Zincirleme Önceki Sonraki Bilgisi",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-005",
    "kart": 2,
    "soru": "Kemal, Murat'tan uzundur. Orhan, Kemal'den uzundur. Selim, Murat'tan kısadır. Buna göre en kısa kişi kimdir?",
    "siklar": [
     "Kemal",
     "Murat",
     "Orhan",
     "Selim",
     "Belirlenemez"
    ],
    "dogru": 3,
    "aciklama": "Uzundan kısaya sıra Orhan, Kemal, Murat, Selim olur.",
    "kaynak": "Zincirleme Önceki Sonraki Bilgisi",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-006",
    "kart": 2,
    "soru": "Bir yarışta Barış, Cenk'ten önce bitirmiştir. Emre, Barış'tan önce bitirmiştir. Fatih, Cenk'ten sonra bitirmiştir. Dört kişilik yarışta ikinci kimdir?",
    "siklar": [
     "Barış",
     "Cenk",
     "Emre",
     "Fatih",
     "Belirlenemez"
    ],
    "dogru": 0,
    "aciklama": "Sıra Emre, Barış, Cenk, Fatih olur.",
    "kaynak": "Zincirleme Önceki Sonraki Bilgisi",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-007",
    "kart": 3,
    "soru": "Altı kişiden üç kişilik bir tim seçilecektir. A ile B'den en az biri timde olacaktır. C ile D birlikte olmayacaktır. E seçilirse F de seçilecektir. Aşağıdakilerden hangisi bu kurallara uygundur?",
    "siklar": [
     "A, B, E",
     "A, C, D",
     "B, E, F",
     "C, E, F",
     "B, D, E"
    ],
    "dogru": 2,
    "aciklama": "A, B, E ve B, D, E timlerinde E var ama F yoktur. A, C, D timinde C ile D birliktedir. C, E, F timinde ne A ne B vardır.",
    "kaynak": "Seçim ve Grup Kurma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-008",
    "kart": 3,
    "soru": "\"E seçilirse F de seçilir.\" kuralına göre aşağıdakilerden hangisi kurala aykırıdır?",
    "siklar": [
     "E ve F seçilmiştir.",
     "F seçilmiş, E seçilmemiştir.",
     "E ve F seçilmemiştir.",
     "Yalnız F seçilmiştir.",
     "E seçilmiş, F seçilmemiştir."
    ],
    "dogru": 4,
    "aciklama": "Kural yalnız E varken F'nin de bulunmasını ister.",
    "kaynak": "Seçim ve Grup Kurma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-009",
    "kart": 3,
    "soru": "Beş kişiden iki kişi seçilecektir. K seçilirse L seçilmeyecektir. M mutlaka seçilecektir. N ile M birlikte seçilmeyecektir. Aşağıdakilerden hangisi seçilen ikili olabilir?",
    "siklar": [
     "K, L",
     "M, L",
     "K, N",
     "M, N",
     "L, N"
    ],
    "dogru": 1,
    "aciklama": "M olmayan şıklar elenir. M ile N birlikte olamaz. Geriye M, L ikilisi kalır.",
    "kaynak": "Seçim ve Grup Kurma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-010",
    "kart": 4,
    "soru": "Bir birlikte kırmızı alarm verilirse dış kapılar kilitlenir. Dış kapılar kilitlenirse kimse dışarı çıkamaz. Saat 14.00'te bir personel dışarı çıkmıştır. Buna göre saat 14.00 için hangisi kesinlikle doğrudur?",
    "siklar": [
     "İç kapılar kilitlidir.",
     "Dış kapılar arızalıdır.",
     "Alarm az önce kaldırılmıştır.",
     "Kırmızı alarm verilmemiştir.",
     "Personel izinsiz çıkmıştır."
    ],
    "dogru": 3,
    "aciklama": "Çıkış varsa kapı kilitli değildir. Kapı kilitli değilse alarm da verilmemiştir.",
    "kaynak": "İse Bağlacı ve Kesin Sonuç",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-011",
    "kart": 4,
    "soru": "\"Yağmur yağarsa tören salonda yapılır.\" kuralı geçerlidir. Tören salonda yapılmıştır. Buna göre aşağıdakilerden hangisi söylenebilir?",
    "siklar": [
     "Yağmur yağıp yağmadığı kesin olarak bilinemez.",
     "Yağmur kesinlikle yağmıştır.",
     "Yağmur kesinlikle yağmamıştır.",
     "Tören bahçede başlamıştır.",
     "Tören iptal edilmiştir."
    ],
    "dogru": 0,
    "aciklama": "Tören başka bir sebeple de salonda yapılmış olabilir. Kural ters yönde kesinlik vermez.",
    "kaynak": "İse Bağlacı ve Kesin Sonuç",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-012",
    "kart": 4,
    "soru": "\"Yakıt biterse araç durur.\" kuralına göre aşağıdakilerden hangisi kesinlikle doğrudur?",
    "siklar": [
     "Araç durduysa yakıt bitmiştir.",
     "Yakıt bitmediyse araç durmaz.",
     "Araç yalnız yakıt bitince durur.",
     "Yakıt doluysa araç hiç durmaz.",
     "Araç durmadıysa yakıt bitmemiştir."
    ],
    "dogru": 4,
    "aciklama": "Kuralın tersinden ve olumsuz okunuşu her zaman doğrudur.",
    "kaynak": "İse Bağlacı ve Kesin Sonuç",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-013",
    "kart": 5,
    "soru": "\"Bütün komandolar askerdir. Ali komandodur.\" öncüllerinden hangisi kesin olarak çıkar?",
    "siklar": [
     "Bütün askerler komandodur.",
     "Ali askerdir.",
     "Ali subaydır.",
     "Bazı askerler Ali'yi tanır.",
     "Komando olmayan asker yoktur."
    ],
    "dogru": 1,
    "aciklama": "Ali komando dairesinin içindedir, o daire de asker dairesinin içindedir.",
    "kaynak": "Bütün, Bazı ve Hiçbir",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-014",
    "kart": 5,
    "soru": "\"Bütün izinliler birliğe döndü.\" cümlesinin yanlış olduğunu göstermek için aşağıdakilerden hangisi yeterlidir?",
    "siklar": [
     "En az bir izinlinin döndüğünü göstermek",
     "İzinlilerin çoğunun döndüğünü göstermek",
     "İzinli olmayan birinin de geldiğini göstermek",
     "En az bir izinlinin dönmediğini göstermek",
     "İzinlilerin geç döndüğünü göstermek"
    ],
    "dogru": 3,
    "aciklama": "Bütün sözünü tek bir karşı örnek yalanlar.",
    "kaynak": "Bütün, Bazı ve Hiçbir",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH1-015",
    "kart": 5,
    "soru": "\"Hiçbir er subay değildir. Bazı subaylar pilottur.\" öncüllerinden hangisi kesin olarak çıkar?",
    "siklar": [
     "Bütün pilotlar subaydır.",
     "Hiçbir er pilot değildir.",
     "Bazı pilotlar er değildir.",
     "Bazı erler pilottur.",
     "Bütün subaylar pilottur."
    ],
    "dogru": 2,
    "aciklama": "Pilot olan subaylar vardır ve hiçbir subay er değildir. Bu yüzden er olmayan pilotlar kesin olarak vardır.",
    "kaynak": "Bütün, Bazı ve Hiçbir",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "muh2",
  "ad": "Yön, Sayı ve Problem",
  "grup": "Muhakeme Yeteneği",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Yön Bulma Soruları",
    "tarih": "Kroki çizerek çözüm",
    "metin": "Bir tim birkaç dönüş yapar ve başlangıca göre nerede olduğu sorulur. Önce küçük bir pusula çizin. Üstü kuzey, altı güney, sağı doğu, solu batıdır.\nSonra her yürüyüşü ok olarak kâğıda koyun. Sağa dönmek saat yönünde dönmektir. Kuzeye bakan sağa dönerse doğuya, doğuya bakan sağa dönerse güneye bakar. Şimdi zıt yönleri birbirinden çıkarın.\nTim kuzeye 4, güneye 8 kilometre yürüdüyse sonuçta güneyde 4 kilometre uzaktadır. Ayrıca doğuya 3 kilometre gittiyse iki uzaklık dik bir köşe yapar. Kuş uçuşu uzaklığı üç dört beş kuralı verir.\nKenarlar 3 ve 4 ise köşeden köşeye uzaklık 5 olur. Kenarlar 6 ve 8 ise uzaklık 10 olur. Sonuçta tim güneydoğuda ve 5 kilometre uzaktadır. Son baktığı yön ile bulunduğu yönü karıştırmayın.",
    "civi": "Pusulayı çizin, zıt yönleri birbirinden çıkarın. Kenarlar üç ve dört ise kuş uçuşu uzaklık beştir.",
    "gorsel": "tck/gk/muh2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Sayı Dizileri",
    "tarih": "Kuralı bulma",
    "metin": "Birkaç sayı verilir ve sıradaki sayı istenir. İlk iş, yan yana duran sayıların farkını yazmaktır. Dizi 3, 7, 11, 15 ise farklar hep 4 olur ve sıradaki sayı 19'dur.\nFarklar eşit değilse farkların kendi arasındaki düzene bakın. Dizi 2, 3, 5, 8, 12 ise farklar 1, 2, 3, 4 diye büyür ve sıradaki fark 5 olur. Cevap 17'dir.\nSayılar çok hızlı büyüyorsa çarpma düşünün. Dizi 3, 6, 12, 24 ise her sayı iki katına çıkar ve sıradaki 48'dir. Bazı dizilerde iki ayrı dizi iç içe durur.\nDizi 1, 10, 2, 20, 3, 30 ise tek sıradakiler ile çift sıradakileri ayrı okuyun. Kare sayıları da tanıyın. 1, 4, 9, 16, 25 dizisi sayıların kendisiyle çarpımıdır. Bulduğunuz kuralı bütün dizide sınamadan şık işaretlemeyin.",
    "civi": "Önce farklara, sonra katlara, en son iç içe dizilere bakın. Bulduğunuz kural bütün sayılara uymalıdır.",
    "gorsel": "tck/gk/muh2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Oran, Yüzde ve İş Problemleri",
    "tarih": "Günlük hesap",
    "metin": "Yüzde, yüz parçadan kaçını aldığımızı söyler. Bir sayının yüzde yirmisi beşte biridir. Yüzde yirmi beşi dörtte biri, yüzde ellisi yarısıdır.\n200 liralık üründe yüzde yirmi indirim varsa 40 lira düşer ve fiyat 160 lira olur. Arka arkaya gelen yüzdeler toplanmaz. Önce yüzde on artan, sonra yüzde on azalan 100 lira, 100 lirada kalmaz.\nÖnce 110 olur, sonra 11 lira azalır ve 99 olur. Doğru orantıda ikisi birlikte büyür. Üç ekmek 30 lira ise beş ekmek 50 liradır.\nTers orantıda biri büyürken öbürü küçülür. Altı işçi bir işi 10 günde bitiriyorsa toplam 60 günlük iş vardır. On iki işçi aynı işi 5 günde bitirir. İşçi sorularında önce toplam işi bulun, sonra kişi sayısına bölün.",
    "civi": "Arka arkaya gelen yüzdeler toplanmaz, sırayla uygulanır. İşçi artınca gün azalır, çünkü toplam iş aynı kalır.",
    "gorsel": "tck/gk/muh2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Yaş ve Yol Problemleri",
    "tarih": "Fark ve hız",
    "metin": "Yaş sorularının altın kuralı, iki kişi arasındaki farkın hiç değişmemesidir. Baba 40, oğul 10 yaşındaysa fark 30'dur ve yıllar geçse de 30 kalır. Babanın yaşı oğlunun üç katı olduğunda fark iki kat eder.\nİki kat 30 ise oğul 15 yaşındadır. Demek ki 5 yıl sonra olacaktır. Yol sorularında ise üç bilgi vardır.\nYol, hız ile zamanın çarpımıdır. Saatte 80 kilometre giden araç 3 saatte 240 kilometre yol alır. İki araç birbirine doğru geliyorsa hızlar toplanır.\nAynı yöne gidiyorlarsa hızlar çıkarılır, çünkü arkadaki öndekine yavaş yavaş yaklaşır. Aralarında 300 kilometre olan ve 60 ile 90 hızla yaklaşan iki araç 2 saat sonra karşılaşır. Dakika ile saati karıştırmayın. Yarım saat 30 dakikadır ve hesapta 0,5 olarak yazılır.",
    "civi": "Yaş farkı hiç değişmez, bu yüzden önce farkı yazın. Karşılıklı gelen araçların hızı toplanır, aynı yöne gidenlerinki çıkarılır.",
    "gorsel": "tck/gk/muh2_4.webp"
   },
   {
    "no": 5,
    "baslik": "Şifre, Kod ve Takvim Soruları",
    "tarih": "Örüntü yakalama",
    "metin": "Şifrede her harfin yerine başka bir harf ya da sayı gelir. Kuralı bulmak için alfabeyi yazın ve harflerin kaç sıra kaydığına bakın. KAR sözcüğü LBS olmuşsa her harf bir ileri kaymıştır.\nAynı kuralla BAL sözcüğü CBM olur. Türk alfabesinde Ç, Ğ, İ, Ö, Ş ve Ü harfleri olduğunu unutmayın. Takvim sorularında ise sihirli sayı yedidir, çünkü hafta yedi günde bir başa döner.\nBugün salı ise 7, 14 ve 21 gün sonra yine salıdır. 30 gün sonrasını bulmak için 30'u 7'ye bölün. Kalan 2 olur ve salıdan iki gün ileri sayılır.\nCevap perşembedir. Saat sorularında da aynı mantık işler. Saat on ikide bir başa döner. Kalanı bulun ve yalnız kalan kadar ilerleyin.",
    "civi": "Takvimde yediye bölün ve kalan kadar ilerleyin. Şifrede harfin alfabede kaç sıra kaydığını sayın.",
    "gorsel": "tck/gk/muh2_5.webp"
   }
  ],
  "karisan": [
   [
    "Kuzeye bakan kişi sağa dönerse",
    "Doğuya bakar",
    "Batıya bakar"
   ],
   [
    "Yüzde on artıp yüzde on azalan 100",
    "99",
    "100"
   ],
   [
    "İşçi sayısı iki katına çıkarsa süre",
    "Yarıya iner",
    "İki katına çıkar"
   ],
   [
    "Karşılıklı gelen araçlar",
    "Hızlar toplanır",
    "Hızlar çıkarılır"
   ],
   [
    "Bugün salı, 30 gün sonra",
    "Perşembe",
    "Çarşamba"
   ]
  ],
  "sorular": [
   {
    "id": "GK-MUH2-001",
    "kart": 1,
    "soru": "Bir devriye kuzeye 4 km, sonra sağa dönüp 3 km, tekrar sağa dönüp 8 km ilerlemiştir. Devriye başlangıç noktasına göre nerededir?",
    "siklar": [
     "Kuzeydoğuda, 5 km uzakta",
     "Güneydoğuda, 5 km uzakta",
     "Güneybatıda, 5 km uzakta",
     "Güneyde, 4 km uzakta",
     "Güneydoğuda, 7 km uzakta"
    ],
    "dogru": 1,
    "aciklama": "Kuzeye 4, güneye 8 gidilince 4 km güneyde kalınır. Doğuya 3 km gidilmiştir. Üç ve dört kenarları beş eder.",
    "kaynak": "Yön Bulma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-002",
    "kart": 1,
    "soru": "Bir tim batıya 10 km, sağa dönüp 4 km, tekrar sağa dönüp 10 km, sonra sola dönüp 6 km yürümüştür. Başlangıca göre konumu nedir?",
    "siklar": [
     "Kuzeyde, 4 km",
     "Kuzeydoğuda, 14 km",
     "Doğuda, 6 km",
     "Kuzeyde, 10 km",
     "Batıda, 10 km"
    ],
    "dogru": 3,
    "aciklama": "Batı ile doğu 10 km olduğu için birbirini götürür. Kuzeye 4 ve 6 km gidilmiştir.",
    "kaynak": "Yön Bulma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-003",
    "kart": 1,
    "soru": "Güneye bakan bir asker önce sağa, sonra arkaya dönerse hangi yöne bakar?",
    "siklar": [
     "Doğu",
     "Kuzey",
     "Güney",
     "Batı",
     "Kuzeybatı"
    ],
    "dogru": 0,
    "aciklama": "Güneye bakan sağa dönünce batıya bakar. Arkaya dönünce doğuya bakar.",
    "kaynak": "Yön Bulma Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-004",
    "kart": 2,
    "soru": "2, 3, 5, 8, 12, ? dizisinde soru işareti yerine hangi sayı gelmelidir?",
    "siklar": [
     "14",
     "15",
     "16",
     "18",
     "17"
    ],
    "dogru": 4,
    "aciklama": "Farklar 1, 2, 3, 4 diye artar. Sıradaki fark 5 olur ve 12 ile toplanınca 17 bulunur.",
    "kaynak": "Sayı Dizileri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-005",
    "kart": 2,
    "soru": "3, 6, 12, 24, ? dizisinde soru işareti yerine hangi sayı gelmelidir?",
    "siklar": [
     "30",
     "36",
     "48",
     "42",
     "54"
    ],
    "dogru": 2,
    "aciklama": "Her sayı bir öncekinin iki katıdır.",
    "kaynak": "Sayı Dizileri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-006",
    "kart": 2,
    "soru": "1, 10, 2, 20, 3, 30, ? dizisinde soru işareti yerine hangi sayı gelmelidir?",
    "siklar": [
     "4",
     "5",
     "31",
     "33",
     "40"
    ],
    "dogru": 0,
    "aciklama": "İç içe iki dizi vardır. Birincisi 1, 2, 3 diye, ikincisi 10, 20, 30 diye ilerler. Sıra birinci dizidedir.",
    "kaynak": "Sayı Dizileri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-007",
    "kart": 3,
    "soru": "Fiyatı 200 lira olan bir ürüne yüzde 20 indirim yapılırsa yeni fiyatı kaç lira olur?",
    "siklar": [
     "140",
     "150",
     "160",
     "170",
     "180"
    ],
    "dogru": 2,
    "aciklama": "200'ün yüzde 20'si 40'tır. 200'den 40 çıkınca 160 kalır.",
    "kaynak": "Oran, Yüzde ve İş Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-008",
    "kart": 3,
    "soru": "Altı işçi bir işi 10 günde bitirmektedir. Aynı hızda çalışan 12 işçi bu işi kaç günde bitirir?",
    "siklar": [
     "4",
     "6",
     "15",
     "20",
     "5"
    ],
    "dogru": 4,
    "aciklama": "Toplam iş 60 işçi günüdür. 60 sayısı 12'ye bölününce 5 bulunur.",
    "kaynak": "Oran, Yüzde ve İş Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-009",
    "kart": 3,
    "soru": "Bir malın fiyatı önce yüzde 10 artırılmış, sonra yüzde 10 azaltılmıştır. Son fiyat ilk fiyata göre nasıldır?",
    "siklar": [
     "Aynıdır",
     "Yüzde 1 azdır",
     "Yüzde 1 fazladır",
     "Yüzde 10 azdır",
     "Yüzde 20 fazladır"
    ],
    "dogru": 1,
    "aciklama": "100 lira önce 110 olur. 110'un yüzde 10'u 11'dir ve fiyat 99 liraya iner.",
    "kaynak": "Oran, Yüzde ve İş Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-010",
    "kart": 4,
    "soru": "Baba 40, oğlu 10 yaşındadır. Kaç yıl sonra babanın yaşı oğlunun yaşının 3 katı olur?",
    "siklar": [
     "3",
     "8",
     "10",
     "5",
     "15"
    ],
    "dogru": 3,
    "aciklama": "Yaş farkı 30'dur. Üç kat olduğunda fark iki kat eder, oğul 15 yaşında olur. Bu 5 yıl sonradır.",
    "kaynak": "Yaş ve Yol Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-011",
    "kart": 4,
    "soru": "Aralarında 300 km bulunan iki araç saatte 60 km ve 90 km hızla birbirine doğru aynı anda hareket etmiştir. Araçlar kaç saat sonra karşılaşır?",
    "siklar": [
     "2",
     "2,5",
     "3",
     "4",
     "5"
    ],
    "dogru": 0,
    "aciklama": "Karşılıklı gelen araçların hızları toplanır. 300 sayısı 150'ye bölününce 2 bulunur.",
    "kaynak": "Yaş ve Yol Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-012",
    "kart": 4,
    "soru": "Saatte 80 km hızla giden bir konvoy, 45 dakikada kaç km yol alır?",
    "siklar": [
     "36",
     "40",
     "45",
     "60",
     "75"
    ],
    "dogru": 3,
    "aciklama": "45 dakika, bir saatin dörtte üçüdür. 80'in dörtte üçü 60 eder.",
    "kaynak": "Yaş ve Yol Problemleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-013",
    "kart": 5,
    "soru": "Bugün salı ise 30 gün sonra hangi gündür?",
    "siklar": [
     "Pazartesi",
     "Salı",
     "Çarşamba",
     "Cuma",
     "Perşembe"
    ],
    "dogru": 4,
    "aciklama": "30 sayısı 7'ye bölününce kalan 2 olur. Salıdan iki gün sonrası perşembedir.",
    "kaynak": "Şifre, Kod ve Takvim Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-014",
    "kart": 5,
    "soru": "Bir şifrede KAR sözcüğü LBS olarak yazılmaktadır. Aynı kuralla BAL sözcüğü nasıl yazılır?",
    "siklar": [
     "ABK",
     "CBM",
     "ÇCN",
     "CBL",
     "BCM"
    ],
    "dogru": 1,
    "aciklama": "Her harf Türk alfabesinde bir sonraki harfle değiştirilmiştir. B harfi C, A harfi B, L harfi M olur.",
    "kaynak": "Şifre, Kod ve Takvim Soruları",
    "zorluk": "orta"
   },
   {
    "id": "GK-MUH2-015",
    "kart": 5,
    "soru": "Saat 12 saatlik düzende 9'u gösterirken 50 saat sonra hangi sayıyı gösterir?",
    "siklar": [
     "7",
     "9",
     "11",
     "10",
     "12"
    ],
    "dogru": 2,
    "aciklama": "50 sayısı 12'ye bölününce kalan 2 olur. 9'dan iki saat sonrası 11'dir.",
    "kaynak": "Şifre, Kod ve Takvim Soruları",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tar1",
  "ad": "İlk Türk Devletleri ve Selçuklular",
  "grup": "Türk ve Osmanlı Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Hunlar ve Mete Han",
    "tarih": "MÖ 209",
    "metin": "Tarihte bilinen ilk Türk devleti Asya Hun Devleti'dir. Bilinen ilk hükümdarı Teoman'dır. En parlak dönemini oğlu Mete Han yaşattı. Mete Han tahta MÖ 209 yılında çıktı.\nTürk Kara Kuvvetleri bu yılı kuruluş yılı sayar. Mete Han orduyu onlu sisteme göre düzenledi. On, yüz, bin ve on bin kişilik birlikler kurdu. Her birliğin başında bir komutan vardı.\nBugünkü manga, bölük ve tabur düzeni aynı mantığı taşır. Onlu sistem ordudan sonra başka devletlere de örnek oldu. Hunlar Çin'i baskı altına aldı ve vergiye bağladı. Çinliler, Türk akınlarını durdurmak için Çin Seddi'ni uzattı.\nAvrupa Hun Devleti'nin en ünlü hükümdarı ise Attila'dır. Attila, Avrupa'da Tanrı'nın kırbacı diye anıldı. Batıya göçen Hunlar Kavimler Göçü'nü başlattı. Bu göç, Roma'nın ikiye ayrılmasında etkili oldu.",
    "civi": "Mete Han MÖ 209'da tahta çıktı ve orduyu onlu sisteme göre kurdu. Onar onar dizilen çadırları gördüğünüzde Mete Han'ı hatırlayın.",
    "gorsel": "tck/gk/tar1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Göktürkler ve Uygurlar",
    "tarih": "552 - 840",
    "metin": "Göktürkler, Türk adını devlet adı olarak kullanan ilk devlettir. Devleti 552 yılında Bumin Kağan kurdu. Yıkılıştan sonra devleti yeniden kuran Kutluk Kağan'dır.\nİkinci Göktürk Devleti döneminde Orhun Yazıtları dikildi. Bunlar Türk adının geçtiği ilk Türkçe metinlerdir. Yazıtlar Bilge Kağan, Kül Tigin ve Vezir Tonyukuk adına dikildi. Hükümdar bu taşlarda milletine hesap verir.\nYazıtları Danimarkalı Thomsen okudu. Uygurlar ise yerleşik hayata geçen ilk Türk topluluğu olarak bilinir. Bögü Kağan döneminde Mani dinini kabul ettiler.\nBu din et yemeyi ve savaşmayı hoş görmediği için savaşçı yönleri zayıfladı. Buna karşılık şehir kurdular, tarım ve ticaretle uğraştılar. Kâğıt ve hareketli harflerle kitap bastılar. Sınavda Göktürk denince yazıt, Uygur denince yerleşik hayat akla gelmelidir.",
    "civi": "Göktürkler taşa yazı yazdı, Uygurlar şehir kurup kitap bastı. Yüksek yazıtı gördüğünüzde Bilge Kağan'ı hatırlayın.",
    "gorsel": "tck/gk/tar1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Talas Savaşı ve İlk Müslüman Türk Devletleri",
    "tarih": "751 - 1187",
    "metin": "751 yılında Araplar ile Çinliler arasında Talas Savaşı yapıldı. Karluk Türkleri Arapların yanında yer aldı ve savaş kazanıldı. Bu savaştan sonra Türkler kitleler hâlinde Müslüman olmaya başladı.\nKâğıt yapımı da Çin dışına bu olayla yayıldı. Orta Asya'da kurulan ilk Müslüman Türk devleti Karahanlılardır. Satuk Buğra Han İslamiyet'i kabul etti. Yusuf Has Hacip'in Kutadgu Bilig eseri bu dönemde yazıldı.\nKaşgarlı Mahmut da Divanü Lügati't-Türk adlı sözlüğü yazdı. Gaznelilerin en ünlü hükümdarı Sultan Mahmut'tur. Hindistan'a on yedi sefer yaptı ve İslamiyet'i orada yaydı.\nTarihte sultan unvanını kullanan ilk Türk hükümdarı sayılır. Mısır'da ise Tolunoğulları ve İhşidîler kuruldu. Karıştırmayın. Kutadgu Bilig devlet yönetimini, Divan ise Türkçeyi öğretir.",
    "civi": "Talas'tan sonra Türkler İslam'a girdi, Karahanlılar ilk Müslüman Türk devletlerini Orta Asya'da kurdu. Hindistan seferlerini gördüğünüzde Gazneli Mahmut'u hatırlayın.",
    "gorsel": "tck/gk/tar1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Büyük Selçuklu Devleti",
    "tarih": "1040 - 1157",
    "metin": "Devletin adı Oğuz beylerinden Selçuk Bey'den gelir. Kurucuları Tuğrul ve Çağrı Beylerdir. 1040 yılında Dandanakan Savaşı'nda Gaznelileri yendiler ve devlet resmen kuruldu.\n1048'de Bizans'la yapılan ilk büyük savaş Pasinler Savaşı'dır. Tuğrul Bey, Bağdat'taki halifeyi Büveyhilerin baskısından kurtardı. Böylece İslam dünyasının siyasi liderliği Türklere geçti. Alparslan 1071'de Malazgirt'i kazandı.\nMelikşah döneminde devlet en geniş sınırlarına ulaştı. Bu dönemin büyük veziri Nizamülmülk'tür. Siyasetname adlı eseri yazdı ve Nizamiye Medreselerini açtı.\nİkta sistemini de yaygınlaştırdı. İkta, toprağın gelirini hizmet karşılığında askere bırakmaktır. Böylece hazineden para çıkmadan ordu beslenirdi. Devlet Sultan Sencer döneminde Katvan yenilgisiyle sarsıldı ve 1157'de yıkıldı.",
    "civi": "Dandanakan kuruluş, Pasinler Bizans'la ilk büyük savaş, Malazgirt Anadolu'nun kapısıdır. Bu üç savaşı 1040, 1048 ve 1071 diye sıralayın.",
    "gorsel": "tck/gk/tar1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Malazgirt Savaşı",
    "tarih": "26 Ağustos 1071",
    "metin": "Savaş 26 Ağustos 1071'de Muş'un Malazgirt Ovası'nda yapıldı. Türk ordusunun başında Sultan Alparslan, Bizans ordusunun başında Romen Diyojen vardı. Bizans ordusu sayıca çok üstündü.\nAlparslan savaşa beyaz elbiseyle çıktı ve bunun kefeni olduğunu söyledi. Türkler hilal taktiğini uyguladı. Bu taktiğe Turan taktiği de denir. Merkezdeki birlik kaçıyor gibi geri çekildi.\nDüşman kovalarken iki yandaki kuvvetler kapandı ve onu çembere aldı. Bizans ordusundaki Uzlar ve Peçenekler karşılarındakilerin soydaşları olduğunu anladı. Saf değiştirip Selçuklulara katıldılar.\nSınavda bu bilgi doğrudan soruldu. İmparator esir düştü. Bu zaferle Anadolu'nun kapıları Türklere açıldı. Savaşın ardından Anadolu'da Danişmentliler, Saltuklular, Mengücekliler ve Artuklular gibi ilk beylikler kuruldu.",
    "civi": "Hilal iki ucundan kapandı, Uzlar ve Peçenekler soydaşlarının yanına geçti. Anadolu'nun kapısı 1071'de açıldı.",
    "gorsel": "tck/gk/tar1_5.webp"
   },
   {
    "no": 6,
    "baslik": "Türkiye Selçuklu Devleti",
    "tarih": "1075 - 1308",
    "metin": "Devleti Kutalmışoğlu Süleyman Şah 1075'te İznik'te kurdu. Haçlılar İznik'i alınca başkent Konya oldu. 1176'da İkinci Kılıç Arslan, Bizans'ı Miryokefalon Savaşı'nda yendi.\nBu zafer Anadolu'nun Türk yurdu olduğunu kesinleştirdi. Malazgirt kapıyı açtı, Miryokefalon ise tapuyu verdi diye düşünün. Devletin en parlak dönemi Birinci Alâeddin Keykubat dönemidir. Yollara kervansaraylar yapıldı.\nTüccarın malı devlet güvencesine alındı ve zararı karşılandı. Bu uygulama sigortanın ilk örneklerinden sayılır. Sonra devlet zayıfladı ve 1240'ta Babai Ayaklanması çıktı.\n1243'te Moğollarla yapılan Kösedağ Savaşı kaybedildi. Anadolu Moğol baskısına girdi ve beylikler yeniden ortaya çıktı. Bu beyliklerden biri de Osmanlı Beyliği'dir. Sınavda Malazgirt, Miryokefalon ve Kösedağ savaşlarının sonuçları karşılaştırılır.",
    "civi": "Malazgirt kapıyı açtı, Miryokefalon tapuyu verdi, Kösedağ birliği bozdu. Kervansaray kapısını gördüğünüzde Alâeddin Keykubat'ı hatırlayın.",
    "gorsel": "tck/gk/tar1_6.webp"
   }
  ],
  "karisan": [
   [
    "Anadolu'nun kapılarını açan savaş",
    "Malazgirt",
    "Miryokefalon"
   ],
   [
    "Anadolu'nun Türk yurdu olduğunu kesinleştiren savaş",
    "Miryokefalon",
    "Malazgirt"
   ],
   [
    "Büyük Selçuklu Devleti'nin kuruluşu",
    "Dandanakan",
    "Pasinler"
   ],
   [
    "Yerleşik hayata geçen ilk Türk topluluğu",
    "Uygurlar",
    "Göktürkler"
   ],
   [
    "Devlet yönetimini anlatan eser",
    "Kutadgu Bilig",
    "Divanü Lügati't-Türk"
   ],
   [
    "Moğollara kaybedilen savaş",
    "Kösedağ",
    "Katvan"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TAR1-001",
    "kart": 1,
    "soru": "Türk Kara Kuvvetleri'nin kuruluş yılı olarak kabul edilen MÖ 209 aşağıdaki olaylardan hangisine dayanır?",
    "siklar": [
     "Teoman'ın Hun Devleti'ni kurması",
     "Attila'nın Roma seferi",
     "Bumin Kağan'ın devlet kurması",
     "Mete Han'ın Hun tahtına çıkışı",
     "Kavimler Göçü'nün başlaması"
    ],
    "dogru": 3,
    "aciklama": "Mete Han tahta MÖ 209'da çıktı ve orduyu onlu sisteme göre düzenledi.",
    "kaynak": "Hunlar ve Mete Han",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-002",
    "kart": 1,
    "soru": "Mete Han'ın orduda kurduğu ve dünya askerî tarihine geçen düzen aşağıdakilerden hangisidir?",
    "siklar": [
     "Onlu sistem",
     "Tımar sistemi",
     "İkta sistemi",
     "Pençik sistemi",
     "Devşirme sistemi"
    ],
    "dogru": 0,
    "aciklama": "Ordu on, yüz, bin ve on bin kişilik birliklere ayrıldı.",
    "kaynak": "Hunlar ve Mete Han",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-003",
    "kart": 2,
    "soru": "Türk adını devlet adı olarak ilk kez kullanan devlet aşağıdakilerden hangisidir?",
    "siklar": [
     "Asya Hun Devleti",
     "Uygur Devleti",
     "Göktürk Devleti",
     "Avar Devleti",
     "Karahanlı Devleti"
    ],
    "dogru": 2,
    "aciklama": "Göktürkler 552'de Bumin Kağan önderliğinde kuruldu.",
    "kaynak": "Göktürkler ve Uygurlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-004",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi Uygurların özelliklerinden biri değildir?",
    "siklar": [
     "Yerleşik hayata geçmeleri",
     "Mani dinini benimsemeleri",
     "Kitap basmaları",
     "Tarımla uğraşmaları",
     "Orhun Yazıtları'nı dikmeleri"
    ],
    "dogru": 4,
    "aciklama": "Orhun Yazıtları İkinci Göktürk Devleti döneminde dikildi.",
    "kaynak": "Göktürkler ve Uygurlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-005",
    "kart": 3,
    "soru": "Türklerin kitleler hâlinde Müslüman olmaya başlamasında etkili olan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Katvan Savaşı",
     "Talas Savaşı",
     "Dandanakan Savaşı",
     "Pasinler Savaşı",
     "Kösedağ Savaşı"
    ],
    "dogru": 1,
    "aciklama": "751'de Karluk Türkleri Çinlilere karşı Arapların yanında yer aldı.",
    "kaynak": "Talas Savaşı ve İlk Müslüman Türk Devletleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-006",
    "kart": 3,
    "soru": "Orta Asya'da kurulan ilk Müslüman Türk devleti aşağıdakilerden hangisidir?",
    "siklar": [
     "Gazneliler",
     "Uygurlar",
     "Büyük Selçuklular",
     "Karahanlılar",
     "Harzemşahlar"
    ],
    "dogru": 3,
    "aciklama": "Satuk Buğra Han İslamiyet'i kabul etti. Kutadgu Bilig bu dönemde yazıldı.",
    "kaynak": "Talas Savaşı ve İlk Müslüman Türk Devletleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-007",
    "kart": 4,
    "soru": "Büyük Selçuklu Devleti'nin resmen kurulmasını sağlayan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Dandanakan Savaşı",
     "Malazgirt Savaşı",
     "Pasinler Savaşı",
     "Katvan Savaşı",
     "Talas Savaşı"
    ],
    "dogru": 0,
    "aciklama": "Tuğrul ve Çağrı Beyler 1040'ta Gaznelileri yendi.",
    "kaynak": "Büyük Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-008",
    "kart": 4,
    "soru": "Siyasetname adlı eserin yazarı ve Nizamiye Medreselerinin kurucusu olan Selçuklu veziri kimdir?",
    "siklar": [
     "Tonyukuk",
     "Yusuf Has Hacip",
     "Kaşgarlı Mahmut",
     "Çandarlı Halil Paşa",
     "Nizamülmülk"
    ],
    "dogru": 4,
    "aciklama": "Nizamülmülk, Alparslan ve Melikşah dönemlerinde vezirlik yaptı.",
    "kaynak": "Büyük Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-009",
    "kart": 5,
    "soru": "Malazgirt Savaşı sırasında Bizans ordusundan ayrılarak Selçuklu saflarına geçen Türk boyları aşağıdakilerden hangisidir?",
    "siklar": [
     "Uygurlar ve Kırgızlar",
     "Karluklar ve Yağmalar",
     "Uzlar ve Peçenekler",
     "Avarlar ve Bulgarlar",
     "Kıpçaklar ve Hazarlar"
    ],
    "dogru": 2,
    "aciklama": "Paralı asker olan bu boylar, karşılarındakilerin soydaşları olduğunu anlayınca saf değiştirdi.",
    "kaynak": "Malazgirt Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-010",
    "kart": 5,
    "soru": "Malazgirt Savaşı'nın en önemli sonucu aşağıdakilerden hangisidir?",
    "siklar": [
     "Büyük Selçuklu Devleti'nin kurulması",
     "Anadolu'nun kapılarının Türklere açılması",
     "Bizans'ın yıkılması",
     "Haçlı Seferleri'nin sona ermesi",
     "Moğolların Anadolu'ya girmesi"
    ],
    "dogru": 1,
    "aciklama": "Zaferden sonra Anadolu'da ilk Türk beylikleri kuruldu.",
    "kaynak": "Malazgirt Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-011",
    "kart": 6,
    "soru": "Anadolu'nun kesin olarak Türk yurdu olduğunu gösteren savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Malazgirt Savaşı",
     "Kösedağ Savaşı",
     "Pasinler Savaşı",
     "Miryokefalon Savaşı",
     "Yassıçemen Savaşı"
    ],
    "dogru": 3,
    "aciklama": "1176'da İkinci Kılıç Arslan Bizans'ı yendi. Bizans'ın Anadolu'yu geri alma umudu bitti.",
    "kaynak": "Türkiye Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-012",
    "kart": 6,
    "soru": "Türkiye Selçuklu Devleti'nin Moğol baskısına girmesine yol açan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Katvan Savaşı",
     "Miryokefalon Savaşı",
     "Kösedağ Savaşı",
     "Yassıçemen Savaşı",
     "Malazgirt Savaşı"
    ],
    "dogru": 2,
    "aciklama": "1243'teki yenilgiden sonra Anadolu'nun siyasi birliği bozuldu.",
    "kaynak": "Türkiye Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-013",
    "kart": 6,
    "soru": "Türkiye Selçuklu Devleti'nde yollara kervansaray yapılmasının temel amacı aşağıdakilerden hangisidir?",
    "siklar": [
     "Ticareti canlandırmak ve güvence altına almak",
     "Yeni medreseler açmak",
     "Sınırları Haçlılara karşı korumak",
     "Göçebeleri yerleşik hayata geçirmek",
     "Vergi toplamayı kolaylaştırmak"
    ],
    "dogru": 0,
    "aciklama": "Kervansaraylarda tüccar ücretsiz konaklardı ve malı güvence altındaydı.",
    "kaynak": "Türkiye Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-014",
    "kart": 4,
    "soru": "Büyük Selçuklularda toprağın gelirinin hizmet karşılığında askerlere bırakılmasına ne ad verilir?",
    "siklar": [
     "Pençik",
     "Cizye",
     "Devşirme",
     "Divan",
     "İkta"
    ],
    "dogru": 4,
    "aciklama": "İkta, Osmanlı'daki tımar sisteminin temelidir.",
    "kaynak": "Büyük Selçuklu Devleti",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR1-015",
    "kart": 5,
    "soru": "Malazgirt'te uygulanan ve düşmanı geri çekilir gibi yaparak çembere almaya dayanan savaş düzenine ne ad verilir?",
    "siklar": [
     "Siper savaşı",
     "Hilal taktiği",
     "Yıldırım harekâtı",
     "Kuşatma",
     "Baskın düzeni"
    ],
    "dogru": 1,
    "aciklama": "Merkez geri çekilir, yanlardaki kuvvetler düşmanın arkasında birleşir. Turan taktiği adıyla da bilinir.",
    "kaynak": "Malazgirt Savaşı",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tar2",
  "ad": "Osmanlı Kuruluş Dönemi",
  "grup": "Türk ve Osmanlı Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Osman Bey ve Orhan Bey",
    "tarih": "1299 - 1362",
    "metin": "Osmanlı Beyliği, Kayı boyundan gelir. Ertuğrul Gazi Söğüt ve Domaniç'e yerleşti. Beyliği 1299'da oğlu Osman Bey kurdu.\nOsmanlı, Bizans sınırında kurulduğu için genişleme yönü baştan belliydi. Sınırdaki Bizans beylerine tekfur denirdi ve bu sözcük sınavda soruldu. 1302'de Koyunhisar Savaşı ile Bizans ordusu ilk kez yenildi. Orhan Bey 1326'da Bursa'yı aldı ve başkent yaptı.\nİlk düzenli ordu olan yaya ve müsellem onun döneminde kuruldu. İlk medrese İznik'te açıldı. İlk divan da bu dönemde toplandı.\nKaresi Beyliği alınınca Osmanlı bir donanmaya kavuştu. 1353'te Çimpe Kalesi ile Rumeli'ye geçildi. Orhan Bey ilklerin beyidir diye aklınızda tutun. Ordu, medrese, divan ve Rumeli'ye geçiş hep onun dönemine rastlar.",
    "civi": "Osman Bey beyliği kurdu, Orhan Bey devletin ilklerini kurdu. Söğüt çınarını gördüğünüzde 1299 yılını hatırlayın.",
    "gorsel": "tck/gk/tar2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Birinci Murat ve Kosova",
    "tarih": "1362 - 1389",
    "metin": "Ona Hüdavendigâr da denir. Edirne bu dönemde alındı ve başkent oldu. 1364'te Sırpsındığı Savaşı yapıldı.\nBu, Osmanlı ile Haçlılar arasındaki ilk savaştır. Birinci Murat devletin temel kurumlarını geliştirdi. Pençik sistemiyle savaş esirlerinin beşte biri asker yapıldı. Yeniçeri Ocağı bu dönemde kuruldu.\nTımar sistemi düzenlendi ve Rumeli Beylerbeyliği oluşturuldu. 1389'da Birinci Kosova Savaşı'nda Haçlılar yenildi. Osmanlı'nın topu ilk kez bu savaşta kullandığı kabul edilir. Zaferden sonra savaş alanını gezen padişahı, Miloş Obiliç adlı bir Sırp şehit etti.\nSavaş alanında şehit düşen tek Osmanlı padişahı odur. Kosova ile Balkanlardaki Türk varlığı güçlendi. Sınavda şehit düşen padişah sorulursa cevabınız Birinci Murat olmalıdır. Yıldırım Bayezid ile karıştırmayın, çünkü o Ankara Savaşı'nda esir düştü.",
    "civi": "Birinci Murat Kosova'da şehit düştü, Yıldırım Bayezid Ankara'da esir düştü. Edirne'yi alan ve Yeniçeri Ocağını kuran da Birinci Murat'tır.",
    "gorsel": "tck/gk/tar2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Yıldırım Bayezid ve Ankara Savaşı",
    "tarih": "1389 - 1402",
    "metin": "Hızlı hareket ettiği için kendisine Yıldırım dendi. İstanbul'u kuşattı ve Anadolu Hisarı'nı yaptırdı. Anadolu beyliklerinin çoğunu alarak birliği büyük ölçüde sağladı.\n1396'da Niğbolu Savaşı'nda büyük bir Haçlı ordusunu yendi. Abbasi halifesi ona Sultan-ı İklim-i Rum unvanını verdi. Doğuda ise Timur güçlenmişti. Toprakları alınan Anadolu beyleri Timur'a sığındı.\n1402'de iki ordu Ankara'da, Çubuk Ovası'nda karşılaştı. Savaş sırasında bazı beylik askerleri Timur'un tarafına geçti. Osmanlı yenildi ve Yıldırım Bayezid esir düştü. Anadolu'da birlik bozuldu ve beylikler yeniden kuruldu.\nŞehzadeler on bir yıl taht için savaştı. Bu döneme Fetret Devri denir. Fetret Devri'nde Rumeli'de ciddi bir toprak kaybı olmadı. Bunun sebebi, Osmanlı'nın orada adil davranmış olmasıdır.",
    "civi": "Niğbolu zafer, Ankara yenilgidir. Ankara Savaşı'ndan sonra on bir yıl süren Fetret Devri başladı.",
    "gorsel": "tck/gk/tar2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Çelebi Mehmet ve İkinci Murat",
    "tarih": "1413 - 1451",
    "metin": "Çelebi Mehmet, kardeşleriyle olan mücadeleyi 1413'te kazandı. Fetret Devri'ni bitirdiği için devletin ikinci kurucusu sayılır. Döneminde Şeyh Bedrettin Ayaklanması çıktı ve bastırıldı. İlk deniz savaşı da Venediklilerle onun zamanında yapıldı ve kaybedildi.\nİkinci Murat 1444'te Haçlılarla Edirne Segedin Antlaşması'nı imzaladı ve tahtı oğlu Mehmet'e bıraktı. Haçlılar çocuk yaşta bir padişah görünce antlaşmayı bozdu. İkinci Murat yeniden ordunun başına geçti ve 1444'te Varna'yı kazandı. 1448'de ise İkinci Kosova Savaşı yapıldı.\nBu zaferden sonra Haçlılar saldırı gücünü kaybetti ve savunmaya geçti. Balkanlardaki Türk egemenliği kesinleşti. Sınavda iki Kosova karıştırılır. Birincisinde padişah şehit düştü, ikincisinde Haçlılar savunmaya geçti.",
    "civi": "Çelebi Mehmet dağılan devleti topladı, İkinci Murat Varna ve İkinci Kosova'yı kazandı. İkinci Kosova'dan sonra Haçlılar savunmaya çekildi.",
    "gorsel": "tck/gk/tar2_4.webp"
   },
   {
    "no": 5,
    "baslik": "İskân Politikası ve Kuruluş Düzeni",
    "tarih": "Kuruluş kurumları",
    "metin": "Osmanlı, Balkanlarda aldığı yerlere Anadolu'dan Türk aileleri yerleştirdi. Buna iskân politikası denir. Amaç bölgeyi Türkleştirmek ve fethi kalıcı yapmaktı.\nGönderilen aileler bir süre vergi vermezdi. Yerli halkın dinine ve diline ise karışılmazdı. Bu hoşgörüye istimâlet politikası denir ve gönül alma anlamına gelir. Başkent zamanla batıya taşındı.\nSöğüt, Bursa ve Edirne'nin sırasıyla öne çıkması bundandır. Amaç devlet merkezini fetih bölgesine yaklaştırmaktı. Asker ihtiyacı için önce pençik, sonra devşirme sistemi kullanıldı.\nPençikte savaş esirleri, devşirmede Hristiyan ailelerin çocukları alınırdı. Tımarda ise toprağın geliri sipahiye verilirdi. Sipahi bu gelirle atlı asker beslerdi. Devlet hazineden para harcamadan ordu kurar, toprak da boş kalmazdı.",
    "civi": "İskân toprağa Türk aileyi, istimâlet gönüllere hoşgörüyü yerleştirir. Tımarda sipahi toprağın geliriyle atlı asker besler.",
    "gorsel": "tck/gk/tar2_5.webp"
   }
  ],
  "karisan": [
   [
    "Savaş alanında şehit düşen padişah",
    "Birinci Murat",
    "Yıldırım Bayezid"
   ],
   [
    "Osmanlı ile Haçlılar arasındaki ilk savaş",
    "Sırpsındığı",
    "Niğbolu"
   ],
   [
    "Devletin ikinci kurucusu",
    "Çelebi Mehmet",
    "İkinci Murat"
   ],
   [
    "Savaş esirlerinin asker yapılması",
    "Pençik",
    "Devşirme"
   ],
   [
    "Haçlıların savunmaya geçmesi",
    "İkinci Kosova",
    "Birinci Kosova"
   ],
   [
    "İlk düzenli ordu",
    "Orhan Bey",
    "Osman Bey"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TAR2-001",
    "kart": 1,
    "soru": "Sınır bölgelerindeki Bizans beylerine Osmanlı kaynaklarında ne ad verilir?",
    "siklar": [
     "Sipahi",
     "Tekfur",
     "Kadı",
     "Beylerbeyi",
     "Subaşı"
    ],
    "dogru": 1,
    "aciklama": "Tekfur, Bizans'ın kale ve şehirlerini yöneten beylere verilen addır.",
    "kaynak": "Osman Bey ve Orhan Bey",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-002",
    "kart": 1,
    "soru": "Osmanlı Devleti'nde ilk düzenli ordu hangi padişah döneminde kurulmuştur?",
    "siklar": [
     "Osman Bey",
     "Birinci Murat",
     "Yıldırım Bayezid",
     "Orhan Bey",
     "Çelebi Mehmet"
    ],
    "dogru": 3,
    "aciklama": "Yaya ve müsellem adıyla kurulan bu ordu savaş zamanı toplanırdı.",
    "kaynak": "Osman Bey ve Orhan Bey",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-003",
    "kart": 1,
    "soru": "Osmanlıların Rumeli'de elde ettiği ilk toprak aşağıdakilerden hangisidir?",
    "siklar": [
     "Çimpe Kalesi",
     "Edirne",
     "Niğbolu",
     "Varna",
     "Kosova"
    ],
    "dogru": 0,
    "aciklama": "Çimpe Kalesi 1353'te Orhan Bey döneminde Bizans'tan alındı.",
    "kaynak": "Osman Bey ve Orhan Bey",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-004",
    "kart": 2,
    "soru": "Birinci Kosova Savaşı'ndan sonra Miloş Obiliç adlı bir Sırp tarafından şehit edilen padişah kimdir?",
    "siklar": [
     "Orhan Bey",
     "Yıldırım Bayezid",
     "İkinci Murat",
     "Osman Bey",
     "Birinci Murat"
    ],
    "dogru": 4,
    "aciklama": "Birinci Murat, savaş alanında şehit düşen tek Osmanlı padişahıdır.",
    "kaynak": "Birinci Murat ve Kosova",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-005",
    "kart": 2,
    "soru": "Osmanlı Devleti ile Haçlılar arasında yapılan ilk savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Birinci Kosova Savaşı",
     "Niğbolu Savaşı",
     "Sırpsındığı Savaşı",
     "Varna Savaşı",
     "Koyunhisar Savaşı"
    ],
    "dogru": 2,
    "aciklama": "Savaş 1364'te Edirne yakınlarında yapıldı. Koyunhisar ise Bizans'la yapılmıştır.",
    "kaynak": "Birinci Murat ve Kosova",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-006",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi Birinci Murat döneminin gelişmelerinden biri değildir?",
    "siklar": [
     "Edirne'nin alınması",
     "Yeniçeri Ocağının kurulması",
     "Rumeli Beylerbeyliğinin oluşturulması",
     "Anadolu Hisarı'nın yapılması",
     "Pençik sisteminin uygulanması"
    ],
    "dogru": 3,
    "aciklama": "Anadolu Hisarı'nı Yıldırım Bayezid yaptırdı.",
    "kaynak": "Birinci Murat ve Kosova",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-007",
    "kart": 3,
    "soru": "Osmanlı Devleti'nin Fetret Devri'ne girmesine yol açan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Ankara Savaşı",
     "Niğbolu Savaşı",
     "Varna Savaşı",
     "İkinci Kosova Savaşı",
     "Kösedağ Savaşı"
    ],
    "dogru": 0,
    "aciklama": "1402'de Yıldırım Bayezid Timur'a yenildi ve esir düştü. Taht kavgası 1413'e kadar sürdü.",
    "kaynak": "Yıldırım Bayezid ve Ankara Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-008",
    "kart": 3,
    "soru": "Ankara Savaşı'ndan sonra Rumeli'de önemli bir toprak kaybı yaşanmamasının temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Haçlıların Timur ile anlaşmış olması",
     "Rumeli'de büyük bir yeniçeri ordusu bulunması",
     "Bizans'ın Osmanlı'ya destek vermesi",
     "Timur'un Rumeli'yi koruması altına alması",
     "Osmanlı'nın bölgede adil ve hoşgörülü bir yönetim kurmuş olması"
    ],
    "dogru": 4,
    "aciklama": "Balkan halkı Osmanlı yönetiminden memnundu ve büyük bir ayaklanma çıkmadı.",
    "kaynak": "Yıldırım Bayezid ve Ankara Savaşı",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-009",
    "kart": 4,
    "soru": "Fetret Devri'ni sona erdiren ve devletin ikinci kurucusu sayılan padişah kimdir?",
    "siklar": [
     "İkinci Murat",
     "Çelebi Mehmet",
     "Fatih Sultan Mehmet",
     "Birinci Murat",
     "Yıldırım Bayezid"
    ],
    "dogru": 1,
    "aciklama": "Çelebi Mehmet kardeşleriyle olan mücadeleyi 1413'te kazandı.",
    "kaynak": "Çelebi Mehmet ve İkinci Murat",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-010",
    "kart": 4,
    "soru": "Haçlıların saldırı gücünü kaybedip savunmaya çekildiği savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Birinci Kosova Savaşı",
     "Sırpsındığı Savaşı",
     "İkinci Kosova Savaşı",
     "Niğbolu Savaşı",
     "Ankara Savaşı"
    ],
    "dogru": 2,
    "aciklama": "1448'deki bu zaferle Balkanlardaki Türk egemenliği kesinleşti.",
    "kaynak": "Çelebi Mehmet ve İkinci Murat",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-011",
    "kart": 4,
    "soru": "Haçlıların Edirne Segedin Antlaşması'nı bozması üzerine 1444'te yapılan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Niğbolu Savaşı",
     "İkinci Kosova Savaşı",
     "Sırpsındığı Savaşı",
     "Mohaç Savaşı",
     "Varna Savaşı"
    ],
    "dogru": 4,
    "aciklama": "İkinci Murat yeniden ordunun başına geçti ve Haçlıları yendi.",
    "kaynak": "Çelebi Mehmet ve İkinci Murat",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-012",
    "kart": 5,
    "soru": "Osmanlı Devleti'nin Balkanlarda aldığı yerlere Anadolu'dan Türk aileleri yerleştirmesine ne ad verilir?",
    "siklar": [
     "Devşirme sistemi",
     "İskân politikası",
     "Pençik sistemi",
     "İltizam sistemi",
     "Tımar sistemi"
    ],
    "dogru": 1,
    "aciklama": "Amaç bölgeyi Türkleştirmek ve fethi kalıcı yapmaktı.",
    "kaynak": "İskân Politikası ve Kuruluş Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-013",
    "kart": 5,
    "soru": "Osmanlı başkentinin Söğüt, Bursa ve Edirne sırasıyla batıya kaymasının temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Devlet merkezini fetih bölgelerine yaklaştırmak",
     "Anadolu beyliklerinden uzaklaşmak",
     "Bizans ile ticareti artırmak",
     "Moğol baskısından kurtulmak",
     "Donanmayı güvene almak"
    ],
    "dogru": 0,
    "aciklama": "Devlet batıya doğru genişliyordu. Merkezin sınıra yakın olması seferleri kolaylaştırdı.",
    "kaynak": "İskân Politikası ve Kuruluş Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-014",
    "kart": 5,
    "soru": "Osmanlı'da toprağın gelirinin atlı asker beslemesi karşılığında sipahiye bırakıldığı düzene ne ad verilir?",
    "siklar": [
     "İltizam sistemi",
     "Pençik sistemi",
     "Onlu sistem",
     "Tımar sistemi",
     "Millet sistemi"
    ],
    "dogru": 3,
    "aciklama": "Devlet bu düzenle hazineden para harcamadan büyük bir ordu kurdu.",
    "kaynak": "İskân Politikası ve Kuruluş Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR2-015",
    "kart": 5,
    "soru": "Savaş esirlerinin beşte birinin asker olarak yetiştirildiği uygulama aşağıdakilerden hangisidir?",
    "siklar": [
     "Devşirme",
     "İskân",
     "Pençik",
     "İstimâlet",
     "İltizam"
    ],
    "dogru": 2,
    "aciklama": "Pençik beşte bir anlamına gelir. Devşirme sisteminde ise Hristiyan ailelerin çocukları alınırdı.",
    "kaynak": "İskân Politikası ve Kuruluş Düzeni",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tar3",
  "ad": "Osmanlı Yükselme Dönemi",
  "grup": "Türk ve Osmanlı Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "İstanbul'un Fethi",
    "tarih": "29 Mayıs 1453",
    "metin": "İkinci Mehmet tahta geçince İstanbul'u almayı ilk hedefi yaptı. Önce Boğaz'ın en dar yerine Rumeli Hisarı'nı kurdurdu. Hisar, Anadolu Hisarı'nın tam karşısındadır.\nBöylece Karadeniz'den gelecek yardım kesildi. Surları yıkmak için Şahi adlı büyük toplar döktürüldü. Bizans ise Haliç'in ağzını zincirle kapattı. Bunun üzerine gemiler bir gecede karadan yürütülüp Haliç'e indirildi.\nKuşatma elli üç gün sürdü ve şehir 29 Mayıs 1453'te alındı. Bin yıllık Bizans İmparatorluğu sona erdi. İstanbul, Edirne'den sonra başkent oldu. Sultan Mehmet'e Fatih unvanı verildi.\nFethin dünya tarihi için de sonuçları oldu. Top, kalın surların işe yaramadığını gösterdi ve derebeylik düzeni zayıfladı. Orta Çağ'ın bitişi olarak kabul edildi. Fetihten hemen önceki başkent sorulursa cevap Edirne'dir.",
    "civi": "Rumeli Hisarı yolu kapattı, toplar suru yıktı, gemiler karadan yürüdü. Fetihten önceki başkent Edirne'ydi.",
    "gorsel": "tck/gk/tar3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Fatih Dönemi",
    "tarih": "1451 - 1481",
    "metin": "Fatih, Karadeniz'i Türk gölü yapmaya çalıştı. Amasra'yı Cenevizlilerden, Sinop'u Candaroğullarından aldı. 1461'de Trabzon Rum İmparatorluğu'na son verdi.\n1475'te Kırım'ın alınmasıyla Karadeniz büyük ölçüde Türk denetimine girdi. Doğuda Akkoyunlu hükümdarı Uzun Hasan güçlenmişti. Fatih onu 1473'te Otlukbeli Savaşı'nda yendi. Batıda Sırbistan, Mora, Bosna ve Arnavutluk alındı.\nBelgrad ise kuşatıldı ama alınamadı. Yönetimde merkez güçlendirildi. Kanunname-i Âli Osman adlı kanunlar yazıldı. Divana padişah yerine sadrazam başkanlık etmeye başladı.\nSahnıseman Medreseleri açıldı ve Topkapı Sarayı yapıldı. Enderun Mektebi geliştirildi. Enderun, devşirme çocuklarından devlet adamı yetiştiren saray okuludur. Venediklilere ise ilk kez kapitülasyon niteliğinde ayrıcalık tanındı.",
    "civi": "Amasra, Sinop, Trabzon ve Kırım alınınca Karadeniz Türk gölüne döndü. Otlukbeli'de yenilen Uzun Hasan'dır.",
    "gorsel": "tck/gk/tar3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Yavuz Sultan Selim ve Mısır Seferi",
    "tarih": "1512 - 1520",
    "metin": "Yavuz yalnız sekiz yıl hüküm sürdü, ama devletin topraklarını iki katından fazla büyüttü. Yönünü batıya değil, doğuya ve güneye çevirdi. Amacı İslam dünyasını tek çatı altında toplamaktı.\n1514'te Çaldıran Savaşı'nda Safevi hükümdarı Şah İsmail'i yendi. 1515'te Turnadağ Savaşı'yla Dulkadiroğulları Beyliği'ne son verdi. Böylece Anadolu'da Türk siyasi birliği kesin olarak sağlandı.\nSıra Memlüklere geldi. 1516'da Mercidabık Savaşı'yla Suriye ve Filistin alındı. 1517'de Ridaniye Savaşı'yla Mısır alındı ve Memlük Devleti yıkıldı.\nBu seferden sonra halifelik Osmanlı'ya geçti. Kutsal emanetler İstanbul'a getirildi. Baharat Yolu Osmanlı denetimine girdi. Yavuz hazineyi o kadar doldurdu ki ondan sonra uzun süre kapı onun mührüyle kapatıldı.",
    "civi": "Çaldıran İran'a, Turnadağ birliğe, Mercidabık Suriye'ye, Ridaniye Mısır'a bakar. Halifelik Ridaniye'den sonra Osmanlı'ya geçti.",
    "gorsel": "tck/gk/tar3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Kanuni Sultan Süleyman",
    "tarih": "1520 - 1566",
    "metin": "Kanuni kırk altı yıl tahtta kaldı ve en uzun süre hüküm süren padişah oldu. 1521'de Fatih'in alamadığı Belgrad'ı aldı. 1522'de Rodos'u fethetti.\n1526'da Mohaç Savaşı'nda Macar ordusunu yaklaşık iki saatte yendi. 1529'da Viyana kuşatıldı, ama alınamadı. 1533'te Avusturya ile İstanbul Antlaşması imzalandı. Buna göre Avusturya arşidükü protokolde Osmanlı sadrazamına denk sayıldı.\n1535'te Fransa'ya kapitülasyonlar verildi. Amaç Avrupa'daki Hristiyan birliğini bölmekti. Doğuda Safevilerle 1555'te Amasya Antlaşması yapıldı. Bu, İran'la imzalanan ilk resmî antlaşmadır.\nDenizde Barbaros Hayrettin Paşa 1538'de Preveze'yi kazandı. Bu zaferle Akdeniz'de üstünlük Osmanlı'ya geçti. Deniz Kuvvetleri Günü bu zaferin tarihi olan 27 Eylül'de kutlanır. Kanuni, Zigetvar kuşatması sırasında öldü.",
    "civi": "Belgrad, Rodos, Mohaç ve Preveze Kanuni'nin zaferleridir. Amasya ise İran'la yapılan ilk resmî antlaşmadır.",
    "gorsel": "tck/gk/tar3_4.webp"
   },
   {
    "no": 5,
    "baslik": "Sokullu Dönemi ve Duraklamaya Doğru",
    "tarih": "1565 - 1579",
    "metin": "Sokullu üç padişaha sadrazamlık yaptı. Bunlar Kanuni, İkinci Selim ve Üçüncü Murat'tır. 1571'de Kıbrıs Venediklilerden alındı.\nHaçlı donanması buna İnebahtı'da karşılık verdi ve Osmanlı donanmasını yaktı. Sokullu bu olaya ünlü bir sözle cevap verdi. Kıbrıs'ı almakla Venedik'in kolunu kestiklerini, onların ise yalnız sakalı tıraş ettiğini söyledi. Kesilen kol yerine gelmez, tıraş edilen sakal daha gür çıkar.\nDonanma bir kışta yeniden kuruldu. 1574'te Tunus kesin olarak alındı. 1578'de Vadi üs-Seyl Savaşı'yla Fas Osmanlı korumasına girdi.\nSokullu iki büyük kanal düşündü. Don ile Volga'yı birleştirmek ve Süveyş'i açmak istiyordu, ama ikisi de gerçekleşmedi. Sokullu 1579'da öldürüldü. Onun ölümü Yükselme Dönemi'nin sonu, Duraklama Dönemi'nin başı sayılır.",
    "civi": "Kıbrıs kesilen kol, İnebahtı tıraş edilen sakaldır. Sokullu'nun ölümüyle Duraklama Dönemi başladı.",
    "gorsel": "tck/gk/tar3_5.webp"
   },
   {
    "no": 6,
    "baslik": "Osmanlı Devlet Düzeni",
    "tarih": "Divan ve toprak",
    "metin": "Devlet işleri Divan-ı Hümayun'da görüşülürdü. Bugünkü kabineye benzetebilirsiniz. Sadrazam padişahın vekiliydi ve mührünü taşırdı.\nKazasker adalet ve eğitim işlerine bakardı. Defterdar maliyeden sorumluydu. Nişancı padişahın tuğrasını çeker ve toprak kayıtlarını tutardı. Şeyhülislam ise yapılan işin dine uygunluğu hakkında fetva verirdi.\nYöneticiler üç sınıfa ayrılırdı. Seyfiye kılıç, yani askerlik ve yönetim sınıfıdır. İlmiye bilim, hukuk ve din sınıfıdır. Kalemiye ise yazı ve maliye sınıfıdır.\nHalka reaya denirdi. Millet sistemi, halkı etnik kökene göre değil dine göre gruplandırırdı. Toprakların çoğu devlete aitti ve bunlara miri arazi denirdi. Merkez ordusuna Kapıkulu, eyalet askerinin en kalabalık bölümüne tımarlı sipahi denirdi.",
    "civi": "Seyfiye kılıç, ilmiye kitap, kalemiye kalem sınıfıdır. Defterdar paraya, nişancı tuğraya, kazasker adalete bakar.",
    "gorsel": "tck/gk/tar3_6.webp"
   }
  ],
  "karisan": [
   [
    "Fetihten hemen önceki başkent",
    "Edirne",
    "Bursa"
   ],
   [
    "Anadolu Türk birliğini kesin sağlayan savaş",
    "Turnadağ",
    "Çaldıran"
   ],
   [
    "Mısır'ı kazandıran savaş",
    "Ridaniye",
    "Mercidabık"
   ],
   [
    "İran'la yapılan ilk resmî antlaşma",
    "Amasya",
    "Kasrışirin"
   ],
   [
    "Tuğrayı çeken görevli",
    "Nişancı",
    "Defterdar"
   ],
   [
    "Kıbrıs'ın alınması",
    "İkinci Selim dönemi, Sokullu",
    "Kanuni dönemi"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TAR3-001",
    "kart": 1,
    "soru": "Osmanlı Devleti'nin İstanbul'un fethinden hemen önceki başkenti aşağıdakilerden hangisidir?",
    "siklar": [
     "Bursa",
     "İznik",
     "Söğüt",
     "Konya",
     "Edirne"
    ],
    "dogru": 4,
    "aciklama": "Edirne, Birinci Murat döneminden fethe kadar başkentlik yaptı.",
    "kaynak": "İstanbul'un Fethi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-002",
    "kart": 1,
    "soru": "Fatih Sultan Mehmet'in İstanbul kuşatmasından önce Rumeli Hisarı'nı yaptırmasının temel amacı aşağıdakilerden hangisidir?",
    "siklar": [
     "Karadeniz'den gelecek yardımı engellemek",
     "Anadolu beyliklerini denetlemek",
     "Yeni bir saray yapmak",
     "Venedik ticaretini geliştirmek",
     "Haliç zincirini kırmak"
    ],
    "dogru": 0,
    "aciklama": "Hisar, Anadolu Hisarı'nın karşısında ve Boğaz'ın en dar yerindedir.",
    "kaynak": "İstanbul'un Fethi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-003",
    "kart": 2,
    "soru": "Fatih Sultan Mehmet'in Akkoyunlu hükümdarı Uzun Hasan'ı yendiği savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Çaldıran Savaşı",
     "Turnadağ Savaşı",
     "Otlukbeli Savaşı",
     "Varna Savaşı",
     "Mercidabık Savaşı"
    ],
    "dogru": 2,
    "aciklama": "Savaş 1473'te yapıldı ve Doğu Anadolu'da Akkoyunlu gücü kırıldı.",
    "kaynak": "Fatih Dönemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-004",
    "kart": 2,
    "soru": "Devşirme çocuklarından devlet adamı yetiştiren saray okulu aşağıdakilerden hangisidir?",
    "siklar": [
     "Sahnıseman Medresesi",
     "Enderun Mektebi",
     "Nizamiye Medresesi",
     "Acemi Ocağı",
     "Tercüme Odası"
    ],
    "dogru": 1,
    "aciklama": "Enderun, sarayın içinde yönetici yetiştirirdi. Acemi Ocağı ise Yeniçeri Ocağına asker hazırlardı.",
    "kaynak": "Fatih Dönemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-005",
    "kart": 3,
    "soru": "Memlük Devleti'ne son veren ve halifeliğin Osmanlı'ya geçmesini sağlayan savaş aşağıdakilerden hangisidir?",
    "siklar": [
     "Mercidabık Savaşı",
     "Çaldıran Savaşı",
     "Turnadağ Savaşı",
     "Ridaniye Savaşı",
     "Otlukbeli Savaşı"
    ],
    "dogru": 3,
    "aciklama": "Ridaniye 1517'de kazanıldı. Mercidabık ise 1516'da Suriye'yi kazandırdı.",
    "kaynak": "Yavuz Sultan Selim ve Mısır Seferi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-006",
    "kart": 3,
    "soru": "Anadolu Türk siyasi birliğini kesin olarak sağlayan gelişme aşağıdakilerden hangisidir?",
    "siklar": [
     "Çaldıran Savaşı ile Safevilerin yenilmesi",
     "Turnadağ Savaşı ile Dulkadiroğullarının alınması",
     "Otlukbeli Savaşı ile Akkoyunluların yenilmesi",
     "Ankara Savaşı'nın yapılması",
     "Trabzon'un alınması"
    ],
    "dogru": 1,
    "aciklama": "Dulkadiroğulları, Anadolu'da kalan son bağımsız Türk beyliklerindendi.",
    "kaynak": "Yavuz Sultan Selim ve Mısır Seferi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-007",
    "kart": 4,
    "soru": "Akdeniz'de üstünlüğün Osmanlı'ya geçtiğini gösteren ve Deniz Kuvvetleri Günü olarak kutlanan zafer hangisidir?",
    "siklar": [
     "Preveze Deniz Savaşı",
     "İnebahtı Deniz Savaşı",
     "Çeşme Baskını",
     "Rodos'un fethi",
     "Cerbe Savaşı"
    ],
    "dogru": 0,
    "aciklama": "Barbaros Hayrettin Paşa 27 Eylül 1538'de Haçlı donanmasını yendi.",
    "kaynak": "Kanuni Sultan Süleyman",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-008",
    "kart": 4,
    "soru": "Osmanlı Devleti'nin İran ile imzaladığı ilk resmî antlaşma aşağıdakilerden hangisidir?",
    "siklar": [
     "Kasrışirin Antlaşması",
     "İstanbul Antlaşması",
     "Ferhat Paşa Antlaşması",
     "Zitvatorok Antlaşması",
     "Amasya Antlaşması"
    ],
    "dogru": 4,
    "aciklama": "1555'te Kanuni döneminde imzalandı. Kasrışirin ise 1639 tarihlidir.",
    "kaynak": "Kanuni Sultan Süleyman",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-009",
    "kart": 4,
    "soru": "Kanuni'nin Fransa'ya kapitülasyon vermesindeki siyasi amaç aşağıdakilerden hangisidir?",
    "siklar": [
     "Fransa'nın topraklarını almak",
     "Osmanlı donanmasını güçlendirmek",
     "Avrupa'daki Hristiyan birliğini bölmek",
     "Coğrafi keşiflere katılmak",
     "Safevilere karşı asker istemek"
    ],
    "dogru": 2,
    "aciklama": "Fransa, Avusturya'ya karşı Osmanlı'nın yanına çekilmek istendi. Ticareti canlandırmak da ikinci amaçtı.",
    "kaynak": "Kanuni Sultan Süleyman",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-010",
    "kart": 5,
    "soru": "Sokullu Mehmet Paşa'nın \"Biz sizin kolunuzu kestik, siz bizim sakalımızı tıraş ettiniz.\" sözündeki \"kol\" aşağıdakilerden hangisidir?",
    "siklar": [
     "Rodos",
     "Girit",
     "Tunus",
     "Kıbrıs",
     "Mora"
    ],
    "dogru": 3,
    "aciklama": "Kıbrıs 1571'de alındı. Sakal ise İnebahtı'da yakılan donanmayı anlatır.",
    "kaynak": "Sokullu Dönemi ve Duraklamaya Doğru",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-011",
    "kart": 5,
    "soru": "Sokullu Mehmet Paşa'nın gerçekleştirmek istediği ancak yapılamayan projeler arasında aşağıdakilerden hangisi vardır?",
    "siklar": [
     "Don ile Volga nehirlerini kanalla birleştirmek",
     "İstanbul Boğazı'na köprü yapmak",
     "Belgrad'ı başkent yapmak",
     "Viyana'ya demir yolu döşemek",
     "Rodos'a tersane kurmak"
    ],
    "dogru": 0,
    "aciklama": "Bu kanal ile donanmanın Hazar Denizi'ne geçmesi düşünülüyordu. Süveyş Kanalı da onun projesiydi.",
    "kaynak": "Sokullu Dönemi ve Duraklamaya Doğru",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-012",
    "kart": 6,
    "soru": "Osmanlı Divanı'nda padişahın tuğrasını çeken ve toprak kayıtlarını tutan görevli kimdir?",
    "siklar": [
     "Defterdar",
     "Kazasker",
     "Nişancı",
     "Sadrazam",
     "Reisülküttap"
    ],
    "dogru": 2,
    "aciklama": "Defterdar maliyeye, kazasker adalet ve eğitime bakardı.",
    "kaynak": "Osmanlı Devlet Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-013",
    "kart": 6,
    "soru": "Osmanlı yönetiminde bilim, hukuk ve din işlerini yürüten sınıf aşağıdakilerden hangisidir?",
    "siklar": [
     "Seyfiye",
     "Kalemiye",
     "Reaya",
     "Kapıkulu",
     "İlmiye"
    ],
    "dogru": 4,
    "aciklama": "Seyfiye askerlik ve yönetim, kalemiye yazı ve maliye sınıfıdır.",
    "kaynak": "Osmanlı Devlet Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-014",
    "kart": 6,
    "soru": "Osmanlı Devleti'nde halkın etnik kökene göre değil, dine göre gruplandırılmasına ne ad verilir?",
    "siklar": [
     "Tımar sistemi",
     "Millet sistemi",
     "Devşirme sistemi",
     "Onlu sistem",
     "İltizam sistemi"
    ],
    "dogru": 1,
    "aciklama": "Her din topluluğu kendi din ve eğitim işlerini yürütürdü.",
    "kaynak": "Osmanlı Devlet Düzeni",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR3-015",
    "kart": 1,
    "soru": "İstanbul'un fethinin dünya tarihi bakımından sonucu aşağıdakilerden hangisidir?",
    "siklar": [
     "Haçlı Seferleri'nin başlaması",
     "Sanayi Devrimi'nin gerçekleşmesi",
     "Kavimler Göçü'nün başlaması",
     "Orta Çağ'ın bitişi sayılması",
     "Roma'nın ikiye ayrılması"
    ],
    "dogru": 3,
    "aciklama": "Topların surları yıkabildiğinin görülmesi derebeylik düzenini de zayıflattı.",
    "kaynak": "İstanbul'un Fethi",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "tar4",
  "ad": "Osmanlı'nın Son Dönemleri",
  "grup": "Türk ve Osmanlı Tarihi",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Duraklama Dönemi",
    "tarih": "1579 - 1699",
    "metin": "Bu dönem Sokullu'nun ölümüyle başlar, Karlofça Antlaşması ile biter. 1606'da Avusturya ile Zitvatorok Antlaşması imzalandı. Avusturya arşidükü bu kez padişaha denk sayıldı.\nBöylece Kanuni döneminde kazanılan üstünlük sona erdi. 1639'da İran'la Kasrışirin Antlaşması yapıldı. Bugünkü Türkiye İran sınırı büyük ölçüde bu antlaşmayla çizildi. İçeride Celali Ayaklanmaları Anadolu'yu yordu.\nKöylü toprağını bırakıp şehre göçtü. Dördüncü Murat otoriteyi sert önlemlerle yeniden kurdu. Köprülü ailesinin sadrazamları da devleti bir süre toparladı. 1683'te İkinci Viyana Kuşatması başarısız oldu.\nArdından Kutsal İttifak devletleriyle uzun savaşlar yapıldı. 1699'da Karlofça Antlaşması imzalandı. Osmanlı ilk kez büyük çapta toprak kaybetti. Sınavda toprak kaybının başlangıcı sorulursa cevap Karlofça'dır.",
    "civi": "Kasrışirin İran sınırını çizdi, Karlofça ilk büyük toprak kaybını getirdi. Viyana'dan dönüş Duraklama'nın dönüm noktasıdır.",
    "gorsel": "tck/gk/tar4_1.webp"
   },
   {
    "no": 2,
    "baslik": "Gerileme Dönemi ve Islahatlar",
    "tarih": "1699 - 1792",
    "metin": "Bu dönem Karlofça ile Yaş Antlaşması arasıdır. Osmanlı önce kaybettiği toprakları geri almak istedi. 1711'de Prut'ta Rusya'yı yendi.\n1718'de Pasarofça Antlaşması imzalandı ve Lale Devri başladı. Lale Devri 1730'da Patrona Halil Ayaklanması ile bitti. Bu devirde ilk Türk matbaası kuruldu. Matbaayı İbrahim Müteferrika ile Sait Efendi açtı.\n1774'te Rusya ile Küçük Kaynarca Antlaşması imzalandı. Kırım Osmanlı'dan ayrıldı ve Rusya Ortodoksları koruma bahanesiyle iç işlerimize karıştı. Osmanlı ilk kez savaş tazminatı ödedi.\n1792'de Yaş Antlaşması'yla Kırım'ın Rusya'ya ait olduğu kabul edildi. Üçüncü Selim, Nizam-ı Cedit adlı yeni bir ordu kurdu. Giderleri için İrad-ı Cedit hazinesini oluşturdu. Kabakçı Mustafa Ayaklanması bu yenilikleri sona erdirdi.",
    "civi": "Lale Devri Pasarofça ile başlar, Patrona Halil ile biter. Küçük Kaynarca Kırım'ı ayırdı, Yaş onu Rusya'ya bıraktı.",
    "gorsel": "tck/gk/tar4_2.webp"
   },
   {
    "no": 3,
    "baslik": "İkinci Mahmut ve Sened-i İttifak",
    "tarih": "1808 - 1839",
    "metin": "1808'de padişah ile taşradaki âyanlar arasında Sened-i İttifak imzalandı. Âyan, taşrada güç kazanmış yerel yöneticiye denir. Padişahın yetkisi ilk kez bir belgeyle sınırlandı.\nBu yüzden anayasal gelişmelerin başlangıcı sayılır. Sınavda bu bilgi doğrudan soruldu. 1826'da Yeniçeri Ocağı kaldırıldı. Bu olaya Vaka-i Hayriye, yani hayırlı olay denir.\nYerine Asakir-i Mansure-i Muhammediye adlı ordu kuruldu. İlk resmî gazete olan Takvim-i Vekayi çıkarıldı. İlköğretim İstanbul'da zorunlu tutuldu. Divan kaldırıldı ve bakanlıklar kuruldu.\nPosta teşkilatı açıldı, ilk nüfus sayımı yapıldı. Dışarıda ise 1829'da Edirne Antlaşması ile Yunanistan bağımsız oldu. Yunanistan, Osmanlı'dan ayrılıp bağımsızlığını kazanan ilk millettir. Mısır valisi Kavalalı Mehmet Ali Paşa da ayaklandı.",
    "civi": "Sened-i İttifak padişahın yetkisini ilk kez sınırladı. Yeniçeri Ocağının kaldırılmasına Vaka-i Hayriye denir.",
    "gorsel": "tck/gk/tar4_3.webp"
   },
   {
    "no": 4,
    "baslik": "Tanzimat'tan Meşrutiyet'e",
    "tarih": "1839 - 1876",
    "metin": "1839'da Mustafa Reşit Paşa, Gülhane Parkı'nda Tanzimat Fermanı'nı okudu. Padişah Abdülmecit'ti. Ferman herkesin can, mal ve namus güvenliğini güvence altına aldı.\nVergi ve askerlik düzene bağlandı. Kanunun padişahtan üstün olduğu ilk kez kabul edildi. 1856'da Islahat Fermanı ilan edildi. Bu ferman özellikle Müslüman olmayan halka yeni haklar tanıdı.\nHazırlanmasında Avrupa devletlerinin baskısı vardı. Aynı yıl Kırım Savaşı'nı bitiren Paris Antlaşması imzalandı. Osmanlı Avrupa devleti sayıldı. Osmanlı ilk dış borcu da Kırım Savaşı sırasında, 1854'te aldı.\n1876'da İkinci Abdülhamit, Kanun-i Esasi'yi ilan etti. Bu, ilk Türk anayasasıdır. Böylece Birinci Meşrutiyet başladı ve halk ilk kez yönetime katıldı. Sırayı 1808, 1839, 1856, 1876 diye ezberleyin.",
    "civi": "Tanzimat herkese güvence, Islahat özellikle gayrimüslimlere hak verdi. İlk anayasa 1876'daki Kanun-i Esasi'dir.",
    "gorsel": "tck/gk/tar4_4.webp"
   },
   {
    "no": 5,
    "baslik": "İkinci Meşrutiyet ve Son Savaşlar",
    "tarih": "1878 - 1913",
    "metin": "1877'de başlayan Osmanlı Rus Savaşı'na 93 Harbi denir. Gazi Osman Paşa Plevne'yi, Nene Hatun Erzurum'u savundu. Savaş sürerken İkinci Abdülhamit meclisi kapattı.\n1878'deki Berlin Antlaşması'yla Sırbistan, Karadağ ve Romanya bağımsız oldu. İttihat ve Terakki'nin baskısıyla 1908'de İkinci Meşrutiyet ilan edildi. 1909'da rejime karşı 31 Mart Olayı çıktı.\nAyaklanmayı Selanik'ten gelen Hareket Ordusu bastırdı. Mustafa Kemal bu orduda kurmay subaydı. 1911'de İtalya Trablusgarp'a saldırdı.\n1912'de Uşi Antlaşması imzalandı ve Rodos ile On İki Ada geçici olarak İtalya'ya bırakıldı. İtalya adaları bir daha geri vermedi. Balkan Savaşlarında ise Osmanlı, Midye Enez çizgisine kadar çekildi. Edirne İkinci Balkan Savaşı'nda geri alındı.",
    "civi": "Uşi ile On İki Ada geçici bırakıldı, ama geri alınamadı. 31 Mart Olayı'nı Hareket Ordusu bastırdı.",
    "gorsel": "tck/gk/tar4_5.webp"
   },
   {
    "no": 6,
    "baslik": "Birinci Dünya Savaşı'nın Unutulmaz Savunmaları",
    "tarih": "1915 - 1919",
    "metin": "Irak Cephesi'nde İngilizler Bağdat'a ilerliyordu. Türk ordusu onları Kut şehrinde kuşattı. 29 Nisan 1916'da General Townshend, binlerce askeriyle teslim oldu.\nBu zafere Kutü'l-Amare Zaferi denir. Halil Paşa bu yüzden Kut soyadını aldı. Hicaz Cephesi'nde ise Fahrettin Paşa Medine'yi savundu. Hem İngilizlere hem de Şerif Hüseyin'in isyancılarına karşı aylarca dayandı.\nAskerin yiyeceği tükenince çekirge yendiği anlatılır. Savaş bittiği hâlde şehri hemen teslim etmedi. Ona Medine Müdafii denir.\nİngilizler ise Çöl Kaplanı adını taktı. Kutsal emanetleri İstanbul'a göndererek korudu. Kafkas Cephesi'nde Sarıkamış, soğuğun düşmandan çok can aldığı yerdir. Sınavda cephe, komutan ve şehir eşleştirmesi istenir.",
    "civi": "Kut'ta Townshend teslim oldu, Medine'yi Fahrettin Paşa savundu. Irak'ı Halil Paşa, Hicaz'ı Çöl Kaplanı ile hatırlayın.",
    "gorsel": "tck/gk/tar4_6.webp"
   }
  ],
  "karisan": [
   [
    "Padişahın yetkisini ilk kez sınırlayan belge",
    "Sened-i İttifak",
    "Tanzimat Fermanı"
   ],
   [
    "İlk Türk anayasası",
    "Kanun-i Esasi",
    "Islahat Fermanı"
   ],
   [
    "İran sınırını belirleyen antlaşma",
    "Kasrışirin",
    "Karlofça"
   ],
   [
    "İlk büyük toprak kaybı",
    "Karlofça",
    "Zitvatorok"
   ],
   [
    "Rodos ve On İki Ada'nın İtalya'ya bırakılması",
    "Uşi Antlaşması",
    "Londra Antlaşması"
   ],
   [
    "Medine Müdafii",
    "Fahrettin Paşa",
    "Halil Paşa"
   ]
  ],
  "sorular": [
   {
    "id": "GK-TAR4-001",
    "kart": 1,
    "soru": "Osmanlı Devleti'nin ilk kez büyük çapta toprak kaybettiği antlaşma aşağıdakilerden hangisidir?",
    "siklar": [
     "Zitvatorok Antlaşması",
     "Karlofça Antlaşması",
     "Kasrışirin Antlaşması",
     "Amasya Antlaşması",
     "Prut Antlaşması"
    ],
    "dogru": 1,
    "aciklama": "1699'da Kutsal İttifak devletleriyle imzalandı ve Duraklama Dönemi'ni bitirdi.",
    "kaynak": "Duraklama Dönemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-002",
    "kart": 1,
    "soru": "Bugünkü Türkiye ile İran sınırını büyük ölçüde belirleyen antlaşma aşağıdakilerden hangisidir?",
    "siklar": [
     "Amasya Antlaşması",
     "Karlofça Antlaşması",
     "Ferhat Paşa Antlaşması",
     "Kasrışirin Antlaşması",
     "Yaş Antlaşması"
    ],
    "dogru": 3,
    "aciklama": "1639'da Dördüncü Murat döneminde imzalandı.",
    "kaynak": "Duraklama Dönemi",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-003",
    "kart": 2,
    "soru": "Lale Devri'ni sona erdiren ayaklanma aşağıdakilerden hangisidir?",
    "siklar": [
     "Patrona Halil Ayaklanması",
     "Kabakçı Mustafa Ayaklanması",
     "31 Mart Olayı",
     "Celali Ayaklanmaları",
     "Babai Ayaklanması"
    ],
    "dogru": 0,
    "aciklama": "Lale Devri 1718'de Pasarofça ile başladı, 1730'da bu ayaklanmayla bitti.",
    "kaynak": "Gerileme Dönemi ve Islahatlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-004",
    "kart": 2,
    "soru": "Küçük Kaynarca Antlaşması'nın en ağır sonucu aşağıdakilerden hangisidir?",
    "siklar": [
     "Viyana'nın kaybedilmesi",
     "Yeniçeri Ocağının kaldırılması",
     "Mısır'ın İngiltere'ye bırakılması",
     "Yunanistan'ın bağımsız olması",
     "Kırım'ın Osmanlı'dan ayrılması ve Rusya'nın iç işlerine karışması"
    ],
    "dogru": 4,
    "aciklama": "1774'te imzalandı. Rusya Ortodoksları koruma hakkını bahane olarak kullandı.",
    "kaynak": "Gerileme Dönemi ve Islahatlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-005",
    "kart": 3,
    "soru": "1808'de padişah ile âyanlar arasında imzalanan ve padişahın yetkilerini ilk kez sınırlayan belge hangisidir?",
    "siklar": [
     "Tanzimat Fermanı",
     "Islahat Fermanı",
     "Sened-i İttifak",
     "Kanun-i Esasi",
     "Kanunname-i Âli Osman"
    ],
    "dogru": 2,
    "aciklama": "Türk anayasal gelişmelerinin başlangıcı kabul edilir.",
    "kaynak": "İkinci Mahmut ve Sened-i İttifak",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-006",
    "kart": 3,
    "soru": "Vaka-i Hayriye olarak adlandırılan olay aşağıdakilerden hangisidir?",
    "siklar": [
     "İlk matbaanın kurulması",
     "Yeniçeri Ocağının kaldırılması",
     "Tanzimat'ın ilan edilmesi",
     "İlk resmî gazetenin çıkarılması",
     "Kanun-i Esasi'nin kabul edilmesi"
    ],
    "dogru": 1,
    "aciklama": "İkinci Mahmut 1826'da ocağı kaldırdı ve yerine yeni bir ordu kurdu.",
    "kaynak": "İkinci Mahmut ve Sened-i İttifak",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-007",
    "kart": 4,
    "soru": "Aşağıdaki gelişmelerin hangisiyle halk ilk kez yönetime katılmıştır?",
    "siklar": [
     "Sened-i İttifak'ın imzalanması",
     "Tanzimat Fermanı'nın ilan edilmesi",
     "Islahat Fermanı'nın ilan edilmesi",
     "Kanun-i Esasi'nin ilan edilmesi",
     "Takvim-i Vekayi'nin çıkarılması"
    ],
    "dogru": 3,
    "aciklama": "1876'da ilk anayasa ilan edildi ve Birinci Meşrutiyet başladı.",
    "kaynak": "Tanzimat'tan Meşrutiyet'e",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-008",
    "kart": 4,
    "soru": "Özellikle Müslüman olmayan Osmanlı halkına yeni haklar tanıyan belge aşağıdakilerden hangisidir?",
    "siklar": [
     "Islahat Fermanı",
     "Sened-i İttifak",
     "Kanunname-i Âli Osman",
     "Teşkilat-ı Esasiye",
     "Misak-ı Millî"
    ],
    "dogru": 0,
    "aciklama": "1856'da Avrupa devletlerinin baskısıyla ilan edildi.",
    "kaynak": "Tanzimat'tan Meşrutiyet'e",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-009",
    "kart": 4,
    "soru": "Osmanlı Devleti ilk dış borcunu aşağıdaki savaşlardan hangisi sırasında almıştır?",
    "siklar": [
     "93 Harbi",
     "Trablusgarp Savaşı",
     "Balkan Savaşları",
     "Birinci Dünya Savaşı",
     "Kırım Savaşı"
    ],
    "dogru": 4,
    "aciklama": "İlk dış borç 1854'te İngiltere ve Fransa'daki bankerlerden alındı.",
    "kaynak": "Tanzimat'tan Meşrutiyet'e",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-010",
    "kart": 5,
    "soru": "Uşi Antlaşması ile geçici olarak İtalya'ya bırakılan ve bir daha geri alınamayan yer aşağıdakilerden hangisidir?",
    "siklar": [
     "Kıbrıs",
     "Girit",
     "Rodos ve On İki Ada",
     "Gökçeada ve Bozcaada",
     "Midilli ve Sakız"
    ],
    "dogru": 2,
    "aciklama": "Balkan Savaşları çıkınca adalar güvenlik gerekçesiyle İtalya'ya bırakıldı.",
    "kaynak": "İkinci Meşrutiyet ve Son Savaşlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-011",
    "kart": 5,
    "soru": "31 Mart Olayı'nı bastıran ordu aşağıdakilerden hangisidir?",
    "siklar": [
     "Hareket Ordusu",
     "Nizam-ı Cedit",
     "Kuvayımilliye",
     "Yıldırım Orduları",
     "Asakir-i Mansure"
    ],
    "dogru": 0,
    "aciklama": "Ordu 1909'da Selanik'ten İstanbul'a geldi. Mustafa Kemal kurmay subay olarak görev yaptı.",
    "kaynak": "İkinci Meşrutiyet ve Son Savaşlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-012",
    "kart": 6,
    "soru": "Hicaz Cephesi'nde kutsal toprakları savunan ve Medine Müdafii olarak anılan komutan kimdir?",
    "siklar": [
     "Halil Paşa",
     "Cemal Paşa",
     "Esat Paşa",
     "Fahrettin Paşa",
     "Kâzım Karabekir"
    ],
    "dogru": 3,
    "aciklama": "İngilizler ona Çöl Kaplanı adını verdi.",
    "kaynak": "Birinci Dünya Savaşı'nın Unutulmaz Savunmaları",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-013",
    "kart": 6,
    "soru": "İngiliz General Townshend'in esir alındığı zafer aşağıdakilerden hangisidir?",
    "siklar": [
     "Çanakkale Zaferi",
     "Gazze Savunması",
     "Sarıkamış Harekâtı",
     "Kanal Harekâtı",
     "Kutü'l-Amare Zaferi"
    ],
    "dogru": 4,
    "aciklama": "29 Nisan 1916'da Irak Cephesi'nde kazanıldı.",
    "kaynak": "Birinci Dünya Savaşı'nın Unutulmaz Savunmaları",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-014",
    "kart": 3,
    "soru": "Osmanlı Devleti'nde çıkarılan ilk resmî gazete aşağıdakilerden hangisidir?",
    "siklar": [
     "Tercüman-ı Ahval",
     "Takvim-i Vekayi",
     "Ceride-i Havadis",
     "İrade-i Milliye",
     "Hâkimiyet-i Milliye"
    ],
    "dogru": 1,
    "aciklama": "İkinci Mahmut döneminde 1831'de çıkarıldı. Tercüman-ı Ahval ise ilk özel gazetedir.",
    "kaynak": "İkinci Mahmut ve Sened-i İttifak",
    "zorluk": "orta"
   },
   {
    "id": "GK-TAR4-015",
    "kart": 5,
    "soru": "93 Harbi sırasında Plevne'yi savunan komutan aşağıdakilerden hangisidir?",
    "siklar": [
     "Ahmet Muhtar Paşa",
     "Şükrü Paşa",
     "Gazi Osman Paşa",
     "Fahrettin Paşa",
     "Mustafa Reşit Paşa"
    ],
    "dogru": 2,
    "aciklama": "Plevne savunması beş aya yakın sürdü. Şükrü Paşa ise Balkan Savaşı'nda Edirne'yi savundu.",
    "kaynak": "İkinci Meşrutiyet ve Son Savaşlar",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "cog1",
  "ad": "Türkiye'nin Konumu ve Yer Şekilleri",
  "grup": "Türkiye Coğrafyası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Matematik Konum",
    "tarih": "Enlem ve boylam",
    "metin": "Buna mutlak konum da denir. Dünya üzerinde bir yerin enlem ve boylam dereceleriyle gösterilmesidir. Türkiye 36 ile 42 derece kuzey enlemleri arasındadır.\nBoylam olarak 26 ile 45 derece doğu boylamları arasında yer alır. Ekvator'un kuzeyinde olduğumuz için enlem kuzeydir. Greenwich'in doğusunda olduğumuz için boylam doğudur. Sınavda sayılar yer değiştirilerek tuzak kurulur.\nKüçük aralık olan 36 ile 42 enlemdir. Geniş aralık olan 26 ile 45 boylamdır. En doğu ile en batı arasında 19 boylam vardır. İki boylam arasında 4 dakika fark bulunur.\n19 ile 4 çarpılınca 76 dakikalık yerel saat farkı ortaya çıkar. Güneş Iğdır'da İzmir'den önce doğar. Güneyden kuzeye gidildikçe Güneş ışınları eğik gelir ve sıcaklık azalır. Türkiye orta kuşakta olduğu için dört mevsim belirgin yaşanır.",
    "civi": "Enlem 36 ile 42 kuzey, boylam 26 ile 45 doğudur. On dokuz boylam, 76 dakikalık saat farkı demektir.",
    "gorsel": "tck/gk/cog1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Özel Konum ve Boğazlar",
    "tarih": "Jeopolitik önem",
    "metin": "Özel konum, bir yerin denizlere, komşulara, yollara ve kaynaklara göre durumudur. Türkiye Asya ile Avrupa arasında köprü gibidir. Üç tarafı denizlerle çevrilidir.\nİstanbul ve Çanakkale Boğazları Karadeniz'i Akdeniz'e bağlar. Enerji yolları da ülkemizden geçer. Azerbaycan doğal gazını Avrupa'ya taşıyan hat TANAP'tır.\nBakü-Tiflis-Ceyhan hattı ise petrol taşır. Sınavda bu iki hat karıştırılır. Sekiz kara komşumuz vardır.\nBunlar Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Nahçıvan yoluyla Azerbaycan, İran, Irak ve Suriye'dir. En uzun kara sınırımız Suriye ile, en kısa sınırımız Azerbaycan'ın Nahçıvan bölgesi iledir. Kıbrıs, Doğu Akdeniz'in güvenliği için doğal bir uçak gemisi sayılır. Yer altı kaynakları, iklim çeşitliliği ve dağlar da özel konumun sonucudur.",
    "civi": "TANAP doğal gaz, Bakü-Tiflis-Ceyhan petrol taşır. En uzun sınır Suriye, en kısa sınır Nahçıvan ile aramızdadır.",
    "gorsel": "tck/gk/cog1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Dağlar ve Geçitler",
    "tarih": "Sıradağlar, volkanlar",
    "metin": "Kuzey Anadolu Dağları Karadeniz'e, Toroslar Akdeniz'e paralel uzanır. Bu yüzden kıyıdan içeri geçmek zordur ve geçitler önem kazanır. Zigana Geçidi Trabzon'u Gümüşhane'ye bağlar.\nGülek Boğazı, Adana ve Mersin yönünü Niğde üzerinden İç Anadolu'ya bağlar. Sertavul Geçidi Karaman ile Mersin arasındadır. Belen Geçidi ise Hatay'dadır ve Amanos Dağlarını aşar.\nEge'de dağlar kıyıya dik uzanır. Bu yüzden deniz etkisi içeriye sokulur ve kıyı girintili çıkıntılı olur. Dağların çoğu kıvrım ya da kırık yoluyla oluşmuştur.\nAğrı, Süphan, Nemrut, Erciyes ve Hasan Dağı ise volkaniktir. En yüksek dağımız 5137 metreyle Ağrı Dağı'dır. Uludağ volkanik değildir, derinlerde soğuyan mağmadan oluşmuştur. Sınavda Uludağ bu yüzden şaşırtıcı şık olarak verilir.",
    "civi": "Gülek Akdeniz'i İç Anadolu'ya, Zigana Trabzon'u Gümüşhane'ye bağlar. Ege'de dağlar kıyıya dik, Karadeniz ve Akdeniz'de paralel uzanır.",
    "gorsel": "tck/gk/cog1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Ovalar ve Platolar",
    "tarih": "Düzlükler",
    "metin": "Ova, çevresine göre alçakta kalan düzlüktür. Plato ise akarsuların derin yardığı yüksek düzlüktür. Akarsuyun taşıdığı toprağı denizin kıyısında biriktirmesiyle delta ovası oluşur.\nKızılırmak Bafra'yı, Yeşilırmak Çarşamba'yı meydana getirmiştir. Seyhan ve Ceyhan Çukurova'yı, Göksu ise Silifke Ovası'nı oluşturmuştur. Menderes Nehri de Balat Ovası'nı yapmıştır.\nKonya Ovası eski bir göl tabanıdır ve en geniş ovamızdır. Iğdır Ovası çevresine göre alçakta kaldığı için Doğu Anadolu'da pamuk yetişen yerdir. Platolar en çok İç Anadolu'da bulunur.\nHaymana, Cihanbeyli, Obruk ve Bozok burada yer alır. Taşeli ve Teke platoları Akdeniz'dedir ve karstiktir. Erzurum Kars Platosu volkaniktir, yaz yağışı aldığı için çayırları gürdür ve büyükbaş hayvancılık yapılır. Çatalca Kocaeli Platosu ise sanayinin en yoğun olduğu yerdir.",
    "civi": "Bafra Kızılırmak'ın, Çarşamba Yeşilırmak'ın eseridir. Erzurum Kars Platosu'nda çayır gür, büyükbaş hayvancılık yaygındır.",
    "gorsel": "tck/gk/cog1_4.webp"
   },
   {
    "no": 5,
    "baslik": "Akarsular ve Göller",
    "tarih": "Fırat, Dicle, Kızılırmak",
    "metin": "En uzun akarsuyumuz Kızılırmak'tır. Topraklarımızda doğar, topraklarımızda denize dökülür. Fırat ile Dicle ise ülkemizde doğar, Irak'ta birleşip Şattülarap adıyla Basra Körfezi'ne ulaşır.\nFırat üzerinde Keban, Karakaya ve Atatürk barajları vardır. Dicle üzerinde Ilısu Barajı bulunur. Çoruh Karadeniz'e Gürcistan'dan dökülür. Aras ve Kura ise Hazar Denizi'ne gider.\nMeriç ülkemize dışarıdan gelir ve Yunanistan ile sınır çizer. Akarsularımızın akışı düzensizdir, çünkü yağış mevsimlere göre değişir. Yatak eğimi ise fazladır, bu yüzden enerji üretmeye elverişlidir ama gemi taşımaya elverişli değildir.\nEn büyük gölümüz Van Gölü'dür. Önü lavla kapanmış bir set gölüdür ve suyu sodalıdır. En büyük tatlı su gölümüz Beyşehir'dir. Tuz Gölü ise sığdır ve tuz üretilir.",
    "civi": "Kızılırmak en uzun, Van en büyük göldür ve suyu sodalıdır. Keban, Karakaya ve Atatürk barajları Fırat üzerindedir.",
    "gorsel": "tck/gk/cog1_5.webp"
   },
   {
    "no": 6,
    "baslik": "Kıyılar, Limanlar ve Boğazlar",
    "tarih": "Hinterlant",
    "metin": "Bir limanın gelişmesi yalnız derin olmasına bağlı değildir. Arkasındaki bölgeyle bağlantısı daha önemlidir. Limanın hizmet verdiği bu art bölgeye hinterlant denir.\nİzmir, Mersin, İskenderun ve Samsun limanlarının hinterlandı geniştir. Çünkü iç bölgelere yol ve vadilerle kolayca bağlanırlar. Sinop ise Karadeniz'in en iyi doğal limanıdır, ama arkasındaki dağlar yolu keser. Bu yüzden hinterlandı dar kalmış ve gelişememiştir.\nBu bilgi sınavda doğrudan soruldu. Karadeniz ve Akdeniz'de kıyılar boyunadır, yani dağlar kıyıya paralel gider. Ege'de kıyı enine kıyıdır ve koylar, körfezler çoktur.\nİstanbul ile Çanakkale boğazları eski akarsu vadilerinin suyla dolmasıyla oluşmuştur. Buna ria tipi kıyı denir. Finike Kaş arasında ise kıyıya paralel dağ sıraları su altında kalmıştır. Buna Dalmaçya tipi denir.",
    "civi": "Sinop doğal limandır ama arkası dağdır, bu yüzden gelişememiştir. Hinterlant, limanın beslediği art bölgedir.",
    "gorsel": "tck/gk/cog1_6.webp"
   }
  ],
  "karisan": [
   [
    "36 ile 42 derece",
    "Enlem",
    "Boylam"
   ],
   [
    "26 ile 45 derece",
    "Boylam",
    "Enlem"
   ],
   [
    "TANAP",
    "Doğal gaz taşır",
    "Petrol taşır"
   ],
   [
    "Sinop Limanı",
    "Doğal liman, hinterlandı dar",
    "Hinterlandı geniş"
   ],
   [
    "Gülek Boğazı",
    "Akdeniz ile İç Anadolu",
    "Karadeniz ile Doğu Anadolu"
   ],
   [
    "Uludağ",
    "Volkanik değildir",
    "Volkaniktir"
   ]
  ],
  "sorular": [
   {
    "id": "GK-COG1-001",
    "kart": 1,
    "soru": "Türkiye'nin matematik konumu aşağıdakilerin hangisinde doğru verilmiştir?",
    "siklar": [
     "26-45 kuzey enlemleri, 36-42 doğu boylamları",
     "36-42 güney enlemleri, 26-45 batı boylamları",
     "36-42 kuzey enlemleri, 26-45 doğu boylamları",
     "36-45 kuzey enlemleri, 26-42 doğu boylamları",
     "42-55 kuzey enlemleri, 26-45 doğu boylamları"
    ],
    "dogru": 2,
    "aciklama": "Dar aralık enlemi, geniş aralık boylamı gösterir.",
    "kaynak": "Matematik Konum",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-002",
    "kart": 1,
    "soru": "Türkiye'nin en doğusu ile en batısı arasında 76 dakikalık yerel saat farkı bulunmasının nedeni nedir?",
    "siklar": [
     "19 boylam boyunca uzanması",
     "6 enlem boyunca uzanması",
     "Ortalama yükseltisinin fazla olması",
     "Orta kuşakta bulunması",
     "Üç tarafının denizlerle çevrili olması"
    ],
    "dogru": 0,
    "aciklama": "İki boylam arasında 4 dakika fark vardır. 19 ile 4'ün çarpımı 76 eder.",
    "kaynak": "Matematik Konum",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-003",
    "kart": 2,
    "soru": "Azerbaycan doğal gazını Türkiye üzerinden Avrupa'ya taşıyan boru hattı aşağıdakilerden hangisidir?",
    "siklar": [
     "Bakü-Tiflis-Ceyhan",
     "Kerkük-Yumurtalık",
     "Mavi Akım",
     "TürkAkım",
     "TANAP"
    ],
    "dogru": 4,
    "aciklama": "Bakü-Tiflis-Ceyhan ve Kerkük-Yumurtalık petrol taşır. Mavi Akım ve TürkAkım Rus gazını getirir.",
    "kaynak": "Özel Konum ve Boğazlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-004",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi Türkiye'nin özel konumunun sonuçlarından biridir?",
    "siklar": [
     "Dört mevsimin yaşanması",
     "Boğazlar sayesinde deniz ticaretinde önem taşıması",
     "Güneş ışınlarının dik gelmemesi",
     "Yerel saat farkının 76 dakika olması",
     "Kuzeye gidildikçe sıcaklığın azalması"
    ],
    "dogru": 1,
    "aciklama": "Öbür seçenekler enlem ve boylamla, yani matematik konumla ilgilidir.",
    "kaynak": "Özel Konum ve Boğazlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-005",
    "kart": 3,
    "soru": "Niğde ile Adana arasında yer alan ve İç Anadolu'yu Akdeniz'e bağlayan geçit aşağıdakilerden hangisidir?",
    "siklar": [
     "Zigana Geçidi",
     "Ilgaz Geçidi",
     "Ovit Geçidi",
     "Gülek Boğazı",
     "Cankurtaran Geçidi"
    ],
    "dogru": 3,
    "aciklama": "Gülek, Torosları aşan en önemli geçittir. Zigana, Ovit ve Cankurtaran Karadeniz dağlarındadır.",
    "kaynak": "Dağlar ve Geçitler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-006",
    "kart": 3,
    "soru": "Aşağıdaki dağlardan hangisi volkanik değildir?",
    "siklar": [
     "Uludağ",
     "Ağrı Dağı",
     "Erciyes Dağı",
     "Süphan Dağı",
     "Hasan Dağı"
    ],
    "dogru": 0,
    "aciklama": "Uludağ, mağmanın yerin derinliklerinde soğumasıyla oluşmuştur.",
    "kaynak": "Dağlar ve Geçitler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-007",
    "kart": 3,
    "soru": "Ege kıyılarının girintili çıkıntılı olmasının temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Dağların kıyıya paralel uzanması",
     "Yağışın az olması",
     "Dağların kıyıya dik uzanması",
     "Akarsuların kısa olması",
     "Kıyıda volkan bulunması"
    ],
    "dogru": 2,
    "aciklama": "Dağlar arasındaki çukurlara deniz sokulmuş, koylar ve körfezler oluşmuştur.",
    "kaynak": "Dağlar ve Geçitler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-008",
    "kart": 4,
    "soru": "Aşağıdaki akarsu ve delta ovası eşleştirmelerinden hangisi yanlıştır?",
    "siklar": [
     "Yeşilırmak - Çarşamba",
     "Seyhan - Çukurova",
     "Ceyhan - Çukurova",
     "Büyük Menderes - Balat",
     "Göksu - Bafra"
    ],
    "dogru": 4,
    "aciklama": "Bafra Ovası'nı Kızılırmak, Silifke Ovası'nı Göksu oluşturmuştur.",
    "kaynak": "Ovalar ve Platolar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-009",
    "kart": 4,
    "soru": "Erzurum Kars Platosu'nda büyükbaş hayvancılığın gelişmesinin temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Kışların ılık geçmesi",
     "Yaz yağışlarıyla gür çayırların yetişmesi",
     "Pamuk tarımının yaygın olması",
     "Sanayinin gelişmiş olması",
     "Denize yakın olması"
    ],
    "dogru": 1,
    "aciklama": "Yaz yağışları otların uzun boylu ve yeşil kalmasını sağlar.",
    "kaynak": "Ovalar ve Platolar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-010",
    "kart": 5,
    "soru": "Üzerinde Keban, Karakaya ve Atatürk barajları bulunan akarsu aşağıdakilerden hangisidir?",
    "siklar": [
     "Dicle",
     "Kızılırmak",
     "Çoruh",
     "Fırat",
     "Aras"
    ],
    "dogru": 3,
    "aciklama": "Dicle üzerindeki büyük baraj ise Ilısu'dur.",
    "kaynak": "Akarsular ve Göller",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-011",
    "kart": 5,
    "soru": "Aşağıdaki akarsulardan hangisi Türkiye topraklarında doğup yine Türkiye'den denize dökülür?",
    "siklar": [
     "Kızılırmak",
     "Dicle",
     "Çoruh",
     "Aras",
     "Kura"
    ],
    "dogru": 0,
    "aciklama": "Kızılırmak en uzun akarsuyumuzdur ve Bafra'dan Karadeniz'e dökülür.",
    "kaynak": "Akarsular ve Göller",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-012",
    "kart": 5,
    "soru": "Türkiye'nin en büyük gölü aşağıdakilerden hangisidir?",
    "siklar": [
     "Tuz Gölü",
     "Beyşehir Gölü",
     "Van Gölü",
     "Eğirdir Gölü",
     "İznik Gölü"
    ],
    "dogru": 2,
    "aciklama": "Volkanik set gölüdür ve suyu sodalıdır. Beyşehir en büyük tatlı su gölüdür.",
    "kaynak": "Akarsular ve Göller",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-013",
    "kart": 6,
    "soru": "Doğal bir liman olduğu hâlde arkasındaki dağlar yüzünden hinterlandı dar kalan limanımız hangisidir?",
    "siklar": [
     "Mersin",
     "İzmir",
     "Samsun",
     "İskenderun",
     "Sinop"
    ],
    "dogru": 4,
    "aciklama": "İç bölgelerle ulaşımı zor olduğu için yeterince gelişememiştir.",
    "kaynak": "Kıyılar, Limanlar ve Boğazlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-014",
    "kart": 6,
    "soru": "Hinterlant sözcüğü aşağıdakilerden hangisini karşılar?",
    "siklar": [
     "Limanın derinliği",
     "Limanın hizmet verdiği art bölge",
     "Kıyının girinti sayısı",
     "Gemilerin bağlandığı iskele",
     "Deniz ile kara arasındaki yükselti"
    ],
    "dogru": 1,
    "aciklama": "Hinterlandı geniş olan limanlar daha çok gelişir.",
    "kaynak": "Kıyılar, Limanlar ve Boğazlar",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG1-015",
    "kart": 6,
    "soru": "İstanbul ve Çanakkale boğazlarının oluşumu aşağıdakilerin hangisiyle açıklanır?",
    "siklar": [
     "Volkan patlamasıyla",
     "Buzulların erittiği çukurlarla",
     "Deltaların büyümesiyle",
     "Eski akarsu vadilerinin sular altında kalmasıyla",
     "İnsanların kanal açmasıyla"
    ],
    "dogru": 3,
    "aciklama": "Bu kıyı biçimine ria tipi denir.",
    "kaynak": "Kıyılar, Limanlar ve Boğazlar",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "cog2",
  "ad": "İklim, Bitki Örtüsü ve Nüfus",
  "grup": "Türkiye Coğrafyası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "İklim Tipleri",
    "tarih": "Akdeniz, Karadeniz, karasal",
    "metin": "Akdeniz ikliminde yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır. Akdeniz ve Ege kıyılarında görülür. Yağış en çok kışın düşer.\nKaradeniz ikliminde her mevsim yağış vardır, kuraklık yaşanmaz. En çok yağış sonbahardadır. Rize ülkemizin en yağışlı ilidir. Karasal iklimde yazlar sıcak, kışlar soğuktur.\nGece ile gündüz, yaz ile kış arasındaki sıcaklık farkı büyüktür. İç Anadolu'da yağış en çok ilkbaharda düşer. Bu yağışlara kırkikindi yağmurları denir. Kars ve Ardahan çevresinde ise en çok yağış yazın görülür.\nMarmara'da iklim geçiş özelliği taşır. İklimi belirleyen başlıca etkenler enlem, yükselti, denize yakınlık ve dağların uzanışıdır. Dağlar kıyıya paralel olduğu için Karadeniz ile Akdeniz'in ılık havası içeriye giremez. İç Anadolu bu yüzden az yağış alır.",
    "civi": "Akdeniz kışın, Karadeniz her mevsim, İç Anadolu ilkbaharda yağış alır. Kars ve Ardahan çevresinde en çok yağış yazın düşer.",
    "gorsel": "tck/gk/cog2_1.webp"
   },
   {
    "no": 2,
    "baslik": "Bitki Örtüsü",
    "tarih": "Maki, bozkır, orman, çayır",
    "metin": "Bitki örtüsünü belirleyen en önemli etken iklimdir. Akdeniz ikliminin bitkisi makidir. Maki, yaz kuraklığına dayanan, kısa boylu ve her zaman yeşil kalan çalıdır.\nZeytin, defne, mersin ve kocayemiş bunlardandır. Karadeniz ikliminde bol yağış olduğu için gür ormanlar yetişir. Ormanın en çok olduğu bölge Karadeniz'dir. İç Anadolu'nun bitkisi bozkırdır ve buna step de denir.\nİlkbahar yağmuruyla yeşerir, yazın sıcakta kurur. Sınavda bu tanım verilip ad soruldu. Ormanların yok edilmesiyle oluşan bozkıra antropojen bozkır denir.\nMaki yok edilirse yerine garig gelir. Garig, makiden daha kısa ve seyrek çalılardır. Erzurum Kars çevresinde yaz yağışıyla gür çayırlar yetişir. Dağların yüksek kesiminde ağaç yetişmez ve orada alpin çayırlar bulunur.",
    "civi": "Maki Akdeniz'in, orman Karadeniz'in, bozkır İç Anadolu'nun örtüsüdür. Bozkır ilkbaharda yeşerir, yazın sararır.",
    "gorsel": "tck/gk/cog2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Nüfusun Dağılışı",
    "tarih": "Yoğun ve seyrek yerler",
    "metin": "Nüfus ülkeye eşit dağılmamıştır. İklimin uygun, toprağın verimli, sanayinin gelişmiş olduğu yerlerde insan çoktur. İstanbul, İzmit ve Bursa çevresi bu yüzden kalabalıktır. Çukurova, Gediz ve Menderes ovaları da yoğundur.\nDağlık, kurak ve ulaşımı zor yerlerde ise nüfus seyrektir. Hakkâri çevresi, Taşeli ve Teke platoları, Tuz Gölü çevresi ve Yıldız Dağları böyledir. Toplam nüfusun yüz ölçüme bölünmesine aritmetik nüfus yoğunluğu denir. Tarımla uğraşan nüfusun tarım alanına bölünmesine ise tarımsal yoğunluk denir.\nBir ülkede doğan ve ölen sayısı arasındaki fark doğal nüfus artışını verir. Türkiye'de doğum oranı azalmaktadır ve nüfus yaşlanmaktadır. İlk nüfus sayımı Cumhuriyet döneminde 1927'de yapıldı. Adrese dayalı kayıt sistemine ise 2007'de geçildi.",
    "civi": "İş, düz ova ve ılıman iklim nüfusu çeker, dağ ve kuraklık iter. Cumhuriyet döneminin ilk nüfus sayımı 1927'de yapıldı.",
    "gorsel": "tck/gk/cog2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Göçler ve Yerleşme",
    "tarih": "İç göç, mevsimlik göç",
    "metin": "Ülke içinde yapılan göçe iç göç denir. Türkiye'de iç göç 1950'den sonra hızlandı. Tarlada makine kullanılınca köyde işsiz kalan insan şehre gitti.\nHastane, okul ve fabrika da şehri çekici kıldı. Miras yoluyla tarlanın küçülmesi de köyden itti. Böylece gecekondu, trafik ve altyapı sorunları doğdu. Mevsimlik göçte insanlar belirli bir süre için gider.\nPamuk toplamaya giden işçi buna örnektir. Dış göç ise başka ülkeye yapılır. 1961'den sonra Almanya'ya işçi gidişi en bilinen örneğidir.\nYetişmiş insanın yurt dışına gitmesine beyin göçü denir. Yerleşmede ise su çok belirleyicidir. Karadeniz'de su her yerde bulunduğu için evler dağınıktır. İç Anadolu'da su az olduğu için evler toplu bir arada kurulur.",
    "civi": "Tarlaya makine girince köyden şehre göç hızlandı. Suyun bol olduğu Karadeniz'de evler dağınık, kurak İç Anadolu'da evler topludur.",
    "gorsel": "tck/gk/cog2_4.webp"
   },
   {
    "no": 5,
    "baslik": "Doğal Afetler",
    "tarih": "Deprem, heyelan, çığ, erozyon",
    "metin": "Türkiye'nin büyük bölümü deprem bölgesidir. Üç ana fay kuşağı vardır. Kuzey Anadolu Fay Hattı, Doğu Anadolu Fay Hattı ve Batı Anadolu fayları bunlardır.\n17 Ağustos 1999 Gölcük depremi kuzeydeki hatta oldu. 6 Şubat 2023 Kahramanmaraş depremleri ise doğudaki hat üzerinde meydana geldi. Konya çevresi ile Taşeli, depremin az görüldüğü yerlerdendir.\nHeyelan, toprağın suya doyup yamaçtan kaymasıdır. En çok Doğu Karadeniz'de görülür, çünkü yağış ve eğim fazladır. Çığ, karın yamaçtan hızla kaymasıdır ve en çok Doğu Anadolu'da yaşanır.\nErozyon, verimli toprağın su ve rüzgârla taşınmasıdır. En iyi önlemi ağaç dikmek ve yamaçta tarlayı eğime dik sürmektir. Sel de eğimli ve ağaçsız yerlerde artar. Afetlerin yönetiminden sorumlu kurum AFAD'dır.",
    "civi": "Heyelan Karadeniz'de, çığ Doğu Anadolu'da sık görülür. Erozyona karşı en iyi siper ağaçtır.",
    "gorsel": "tck/gk/cog2_5.webp"
   }
  ],
  "karisan": [
   [
    "İç Anadolu'da en çok yağış",
    "İlkbahar",
    "Kış"
   ],
   [
    "Kars çevresinde en çok yağış",
    "Yaz",
    "İlkbahar"
   ],
   [
    "Yazın kuruyan otlar",
    "Bozkır",
    "Maki"
   ],
   [
    "Makinin yok edilmesiyle oluşan örtü",
    "Garig",
    "Antropojen bozkır"
   ],
   [
    "Evlerin dağınık olduğu yer",
    "Karadeniz",
    "İç Anadolu"
   ],
   [
    "Suya doyan toprağın kayması",
    "Heyelan",
    "Erozyon"
   ]
  ],
  "sorular": [
   {
    "id": "GK-COG2-001",
    "kart": 1,
    "soru": "Yazları sıcak ve kurak, kışları ılık ve yağışlı geçen iklim aşağıdakilerden hangisidir?",
    "siklar": [
     "Karadeniz iklimi",
     "Akdeniz iklimi",
     "Karasal iklim",
     "Muson iklimi",
     "Kutup iklimi"
    ],
    "dogru": 1,
    "aciklama": "Akdeniz ve Ege kıyılarında görülür. Bitki örtüsü makidir.",
    "kaynak": "İklim Tipleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-002",
    "kart": 1,
    "soru": "Kars ve Ardahan çevresinde en fazla yağış hangi mevsimde düşer?",
    "siklar": [
     "Kış",
     "İlkbahar",
     "Sonbahar",
     "Yaz",
     "Her mevsim eşit"
    ],
    "dogru": 3,
    "aciklama": "Yaz yağışları çayırları gürleştirir ve büyükbaş hayvancılığı geliştirir.",
    "kaynak": "İklim Tipleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-003",
    "kart": 1,
    "soru": "İç Anadolu'da ilkbaharda görülen yağışlara ne ad verilir?",
    "siklar": [
     "Kırkikindi yağmurları",
     "Muson yağmurları",
     "Cephe yağmurları",
     "Yamaç yağmurları",
     "Kar yağışı"
    ],
    "dogru": 0,
    "aciklama": "Isınan havanın yükselip soğumasıyla genellikle öğleden sonra yağar.",
    "kaynak": "İklim Tipleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-004",
    "kart": 2,
    "soru": "İlkbahar yağışlarıyla yeşeren, yazın sıcaktan kuruyan ot topluluğuna ne ad verilir?",
    "siklar": [
     "Maki",
     "Garig",
     "Orman",
     "Alpin çayır",
     "Bozkır"
    ],
    "dogru": 4,
    "aciklama": "Bozkıra step de denir ve en yaygın olduğu bölge İç Anadolu'dur.",
    "kaynak": "Bitki Örtüsü",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-005",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi maki topluluğuna ait bir bitkidir?",
    "siklar": [
     "Gelincik",
     "Ladin",
     "Defne",
     "Kayın",
     "Yavşan otu"
    ],
    "dogru": 2,
    "aciklama": "Maki, her zaman yeşil ve kuraklığa dayanıklı çalılardır. Zeytin ve mersin de bunlardandır.",
    "kaynak": "Bitki Örtüsü",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-006",
    "kart": 2,
    "soru": "Makilerin yok edildiği yerlerde ortaya çıkan kısa ve seyrek çalılara ne ad verilir?",
    "siklar": [
     "Garig",
     "Step",
     "Tundra",
     "Savan",
     "Antropojen bozkır"
    ],
    "dogru": 0,
    "aciklama": "Antropojen bozkır ise ormanların yok edilmesiyle oluşur.",
    "kaynak": "Bitki Örtüsü",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-007",
    "kart": 3,
    "soru": "Aşağıdaki yörelerin hangisinde nüfus yoğunluğu en fazladır?",
    "siklar": [
     "Hakkâri yöresi",
     "Taşeli Platosu",
     "Tuz Gölü çevresi",
     "Çatalca Kocaeli yöresi",
     "Yıldız Dağları yöresi"
    ],
    "dogru": 3,
    "aciklama": "Sanayi, ulaşım ve iş olanakları nüfusu bu yöreye çekmiştir.",
    "kaynak": "Nüfusun Dağılışı",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-008",
    "kart": 3,
    "soru": "Cumhuriyet döneminde ilk nüfus sayımı aşağıdaki yılların hangisinde yapılmıştır?",
    "siklar": [
     "1923",
     "1927",
     "1935",
     "1950",
     "2007"
    ],
    "dogru": 1,
    "aciklama": "2007'de ise adrese dayalı nüfus kayıt sistemine geçildi.",
    "kaynak": "Nüfusun Dağılışı",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-009",
    "kart": 3,
    "soru": "Taşeli Platosu'nda nüfusun seyrek olmasının temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Yağışın hiç düşmemesi",
     "Deniz kıyısında bulunması",
     "Sanayinin çok gelişmesi",
     "Kuzeyde yer alması",
     "Arazinin engebeli ve karstik olması"
    ],
    "dogru": 4,
    "aciklama": "Kireç taşı suyu yer altına geçirir. Tarım alanı az, ulaşım zordur.",
    "kaynak": "Nüfusun Dağılışı",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-010",
    "kart": 4,
    "soru": "1950'den sonra köyden kente göçün hızlanmasında etkili olan temel gelişme aşağıdakilerden hangisidir?",
    "siklar": [
     "Yeni Türk harflerinin kabulü",
     "Soyadı Kanunu",
     "Tarımda makineleşme",
     "Nüfusun azalması",
     "Madenlerin tükenmesi"
    ],
    "dogru": 2,
    "aciklama": "Makine az insanla çok iş yaptı ve köyde işsiz kalanlar şehre yöneldi.",
    "kaynak": "Göçler ve Yerleşme",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-011",
    "kart": 4,
    "soru": "Karadeniz kıyısında kırsal yerleşmelerin dağınık olmasının temel nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Nüfusun çok az olması",
     "Su kaynaklarının bol, arazinin engebeli olması",
     "Yağışın yetersiz olması",
     "Sanayinin gelişmiş olması",
     "Toprakların düz olması"
    ],
    "dogru": 1,
    "aciklama": "İç Anadolu'da ise su az olduğu için evler bir arada kurulur.",
    "kaynak": "Göçler ve Yerleşme",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-012",
    "kart": 4,
    "soru": "Yetişmiş insan gücünün çalışmak için başka ülkelere gitmesine ne ad verilir?",
    "siklar": [
     "Beyin göçü",
     "Mevsimlik göç",
     "İç göç",
     "Mübadele",
     "Zorunlu göç"
    ],
    "dogru": 0,
    "aciklama": "Doktor, mühendis ve bilim insanlarının yurt dışına yerleşmesi buna örnektir.",
    "kaynak": "Göçler ve Yerleşme",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-013",
    "kart": 5,
    "soru": "Toprağın suya doyarak yamaç boyunca kaymasına ne ad verilir?",
    "siklar": [
     "Çığ",
     "Erozyon",
     "Deprem",
     "Heyelan",
     "Obruk"
    ],
    "dogru": 3,
    "aciklama": "Eğim ve yağış fazla olduğu için en çok Doğu Karadeniz'de görülür.",
    "kaynak": "Doğal Afetler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-014",
    "kart": 5,
    "soru": "Aşağıdakilerden hangisi erozyonu önleyen uygulamalardan biridir?",
    "siklar": [
     "Tarlayı eğim yönünde sürmek",
     "Anızları yakmak",
     "Yamaçları ağaçlandırmak",
     "Otlakları aşırı otlatmak",
     "Ormanı tarla yapmak"
    ],
    "dogru": 2,
    "aciklama": "Ağaç kökleri toprağı tutar. Tarla eğime dik sürülmelidir.",
    "kaynak": "Doğal Afetler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG2-015",
    "kart": 5,
    "soru": "17 Ağustos 1999 Gölcük depremi aşağıdaki fay kuşaklarından hangisinde meydana gelmiştir?",
    "siklar": [
     "Doğu Anadolu Fay Hattı",
     "Batı Anadolu Fay Kuşağı",
     "Güneydoğu Bindirme Kuşağı",
     "Tuz Gölü Fayı",
     "Kuzey Anadolu Fay Hattı"
    ],
    "dogru": 4,
    "aciklama": "6 Şubat 2023 depremleri ise Doğu Anadolu Fay Hattı ve çevresinde oldu.",
    "kaynak": "Doğal Afetler",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "cog3",
  "ad": "Ekonomi, Enerji ve Bölgeler",
  "grup": "Türkiye Coğrafyası",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Tarım Ürünleri",
    "tarih": "Ürün ve yetiştiği yer",
    "metin": "Her ürün kendi iklimini ister. Çay bol yağış ve ılık kış ister, bu yüzden Rize çevresinde yetişir. Fındık Karadeniz kıyısının ürünüdür ve Ordu ile Giresun öne çıkar.\nTürkiye fındık üretiminde dünyada ilk sıradadır. Zeytin Akdeniz ikliminin simgesidir ve Ege'de yaygındır. İncir Aydın'da, üzüm Manisa'da, kayısı Malatya'da ünlüdür.\nMuz soğuğa dayanamaz, bu yüzden Anamur ve Alanya çevresinde yetişir. Pamuk yazın kurak ve sıcak hava, yetişirken bol su ister. Çukurova, Ege ovaları ve Harran bu yüzden uygundur.\nBuğday en çok İç Anadolu'da ekilir. Şeker pancarı hemen her yerde yetişir, ama fabrikaya yakın ekilir, çünkü bekleyince bozulur. Pirinç çeltik tarlalarında, Meriç kıyısında ve Osmancık'ta yetişir. Gül Isparta'nın, haşhaş Afyonkarahisar'ın adıyla anılır.",
    "civi": "Çay Rize'nin, fındık Ordu ve Giresun'un, kayısı Malatya'nın ürünüdür. Muz soğuğu sevmediği için Anamur'da yetişir.",
    "gorsel": "tck/gk/cog3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Madenler",
    "tarih": "Maden ve çıkarıldığı yer",
    "metin": "Türkiye'nin dünyada en güçlü olduğu maden bordur. Dünya bor rezervinin büyük bölümü ülkemizdedir. Balıkesir'de Bigadiç, Kütahya'da Emet, Eskişehir'de Kırka ve Bursa'da Kestelek önemli yataklardır.\nDemir Sivas Divriği'den çıkarılır. Demir çelik fabrikaları Karabük, Ereğli ve İskenderun'dadır. Krom paslanmaz çelik yapımında kullanılır. Elazığ Guleman ile Muğla Fethiye'den elde edilir.\nBakır Artvin Murgul'dan ve Kastamonu Küre'den çıkarılır. Taş kömürü Zonguldak'ta bulunur. Linyit ise ülkenin pek çok yerine dağılmıştır.\nEn büyük linyit yatağı Afşin Elbistan'dadır. Petrol Batman ve Adıyaman çevresinden, son yıllarda Şırnak Gabar'dan da çıkarılır. Lüle taşı Eskişehir'e, Oltu taşı Erzurum'a özgüdür. Sınavda maden ile il eşleştirmesi istenir.",
    "civi": "Bor Eskişehir ve Balıkesir'de, demir Divriği'de, taş kömürü Zonguldak'ta çıkar. Bor rezervinde dünyada ilk sıradayız.",
    "gorsel": "tck/gk/cog3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Enerji Kaynakları",
    "tarih": "Yenilenebilir ve tükenen",
    "metin": "Enerji kaynakları ikiye ayrılır. Kömür, petrol ve doğal gaz kullanıldıkça tükenir. Güneş, rüzgâr, su, jeotermal ve biyokütle ise yenilenir.\nYerin altından çıkan sıcak su ve buharla elektrik üretilmesine jeotermal enerji denir. Aydın, Denizli ve Manisa çevresinde yaygındır. Denizli Sarayköy ilk santralin bulunduğu yerdir. Ev ve sera ısıtmada da kullanılır.\nRüzgâr santralleri en çok Ege ve Marmara kıyılarındadır. İzmir, Balıkesir ve Çanakkale öne çıkar. Güneş enerjisinde en elverişli bölgeler Güneydoğu Anadolu ve Akdeniz'dir. Konya Karapınar'da büyük bir güneş santrali vardır.\nAkarsudan elde edilen enerjiye hidroelektrik denir. Fırat üzerindeki Atatürk Barajı bunun en büyük örneğidir. İlk nükleer santral ise Mersin Akkuyu'da kurulmaktadır. Karadeniz'deki Sakarya Gaz Sahası'nda da doğal gaz bulunmuştur.",
    "civi": "Jeotermal Aydın ve Denizli'de, rüzgâr Ege ve Marmara'da, güneş Karapınar'da öne çıkar. İlk nükleer santral Akkuyu'dadır.",
    "gorsel": "tck/gk/cog3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Coğrafi Bölgeler",
    "tarih": "Yedi bölgenin öne çıkan yönü",
    "metin": "Bölgeler 1941'de toplanan Birinci Coğrafya Kongresi'nde belirlendi. Marmara yüz ölçümünde sondan ikincidir, ama sanayi ve nüfusta birincidir. En küçük bölge Güneydoğu Anadolu'dur. En büyük bölge ise Doğu Anadolu'dur.\nOrtalama yükseltisi de en fazla olan yer orasıdır. Karadeniz en çok yağış alan ve ormanı en çok olan bölgedir. Ege'de dağlar denize dik uzandığı için deniz etkisi içerilere girer. Akdeniz'de seracılık ve turizm gelişmiştir.\nİç Anadolu tahıl ambarıdır ve küçükbaş hayvancılık yapılır. Güneydoğu Anadolu'da yaz kuraklığı çok şiddetlidir. Bu bölgede sulamayı yaygınlaştırmak için Güneydoğu Anadolu Projesi, kısaca GAP yapıldı. Van Gölü çevresinde, yükseltiye rağmen kışlar öbür yerlere göre ılıktır, çünkü göl soğuğu kırar.",
    "civi": "En büyük ve en yüksek bölge Doğu Anadolu, en küçük bölge Güneydoğu Anadolu'dur. Sanayi ve nüfusta Marmara birincidir.",
    "gorsel": "tck/gk/cog3_4.webp"
   },
   {
    "no": 5,
    "baslik": "Ulaşım, Sanayi ve Turizm",
    "tarih": "Yollar ve tesisler",
    "metin": "Türkiye'de yük ve yolcu en çok kara yoluyla taşınır. En ucuz yük taşımacılığı ise deniz yoluyla yapılır. Demir yolu yapımında Cumhuriyet'in ilk yıllarında büyük atılım oldu. Yer şekilleri doğu batı yönünde uzandığı için bu yönde yol yapmak daha kolaydır.\nKuzey güney yönünde ise geçit ve tünel gerekir. Ovit ve Yeni Zigana tünelleri bu yüzden açıldı. 2022'de açılan 1915 Çanakkale Köprüsü, orta açıklığı en uzun asma köprüdür. Orta açıklığı 2023 metredir ve bu sayı Cumhuriyet'in yüzüncü yılını simgeler.\nSanayi en çok Marmara'da toplanmıştır. Turizmde ise deniz, tarih ve kaplıca turizmi öne çıkar. Pamukkale travertenleri, Kapadokya peribacaları ve Göbeklitepe dünyaca bilinir. Göbeklitepe Şanlıurfa'dadır ve bilinen en eski tapınak alanı sayılır.",
    "civi": "1915 Çanakkale Köprüsü'nün orta açıklığı 2023 metredir. En çok kara yolu kullanılır, en ucuz yük deniz yoluyla taşınır.",
    "gorsel": "tck/gk/cog3_5.webp"
   }
  ],
  "karisan": [
   [
    "En büyük bölge",
    "Doğu Anadolu",
    "İç Anadolu"
   ],
   [
    "En küçük bölge",
    "Güneydoğu Anadolu",
    "Marmara"
   ],
   [
    "Yerden çıkan sıcak su ve buhar",
    "Jeotermal enerji",
    "Hidroelektrik enerji"
   ],
   [
    "Taş kömürü",
    "Zonguldak",
    "Afşin Elbistan"
   ],
   [
    "Oltu taşı",
    "Erzurum",
    "Eskişehir"
   ],
   [
    "En ucuz yük taşımacılığı",
    "Deniz yolu",
    "Kara yolu"
   ]
  ],
  "sorular": [
   {
    "id": "GK-COG3-001",
    "kart": 1,
    "soru": "Aşağıdaki ürünlerden hangisi soğuğa dayanıksız olduğu için yalnız Anamur ve Alanya çevresi gibi sınırlı yerlerde yetişir?",
    "siklar": [
     "Buğday",
     "Şeker pancarı",
     "Muz",
     "Fındık",
     "Ayçiçeği"
    ],
    "dogru": 2,
    "aciklama": "Toros Dağları bu kıyıyı kuzeyin soğuk rüzgârından korur.",
    "kaynak": "Tarım Ürünleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-002",
    "kart": 1,
    "soru": "Aşağıdaki ürün ve il eşleştirmelerinden hangisi yanlıştır?",
    "siklar": [
     "Kayısı - Rize",
     "İncir - Aydın",
     "Fındık - Ordu",
     "Gül - Isparta",
     "Haşhaş - Afyonkarahisar"
    ],
    "dogru": 0,
    "aciklama": "Kayısı Malatya'nın, çay Rize'nin ürünüdür.",
    "kaynak": "Tarım Ürünleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-003",
    "kart": 1,
    "soru": "Şeker pancarının işlendiği fabrikaların ekim alanlarına yakın kurulmasının nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Ürünün dış ülkelere satılması",
     "Fabrikada çok işçi çalışması",
     "Ürünün yalnız kıyıda yetişmesi",
     "Enerjinin deniz yoluyla gelmesi",
     "Ürünün bekleyince bozulması"
    ],
    "dogru": 4,
    "aciklama": "Sökülen pancar bekledikçe şeker oranını kaybeder.",
    "kaynak": "Tarım Ürünleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-004",
    "kart": 2,
    "soru": "Türkiye'nin rezerv bakımından dünyada ilk sırada olduğu maden aşağıdakilerden hangisidir?",
    "siklar": [
     "Demir",
     "Altın",
     "Petrol",
     "Bor",
     "Bakır"
    ],
    "dogru": 3,
    "aciklama": "Bor yatakları Balıkesir, Kütahya, Eskişehir ve Bursa'dadır.",
    "kaynak": "Madenler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-005",
    "kart": 2,
    "soru": "Aşağıdaki maden ve çıkarıldığı yer eşleştirmelerinden hangisi doğrudur?",
    "siklar": [
     "Taş kömürü - Murgul",
     "Demir - Divriği",
     "Bakır - Zonguldak",
     "Krom - Kırka",
     "Bor - Guleman"
    ],
    "dogru": 1,
    "aciklama": "Taş kömürü Zonguldak'ta, bakır Murgul'da, krom Guleman'da, bor Kırka'da çıkarılır.",
    "kaynak": "Madenler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-006",
    "kart": 2,
    "soru": "Ülkemizin en büyük linyit yatağı aşağıdakilerden hangisidir?",
    "siklar": [
     "Zonguldak",
     "Batman",
     "Afşin Elbistan",
     "Küre",
     "Emet"
    ],
    "dogru": 2,
    "aciklama": "Kahramanmaraş'tadır ve termik santralde kullanılır.",
    "kaynak": "Madenler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-007",
    "kart": 3,
    "soru": "Yer altından çıkan sıcak su ve buhardan elde edilen enerji aşağıdakilerden hangisidir?",
    "siklar": [
     "Hidroelektrik enerji",
     "Rüzgâr enerjisi",
     "Güneş enerjisi",
     "Nükleer enerji",
     "Jeotermal enerji"
    ],
    "dogru": 4,
    "aciklama": "Elektrik üretiminde, ev ve sera ısıtmada kullanılır.",
    "kaynak": "Enerji Kaynakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-008",
    "kart": 3,
    "soru": "Türkiye'nin ilk nükleer güç santrali aşağıdaki illerin hangisinde kurulmaktadır?",
    "siklar": [
     "Mersin",
     "Sinop",
     "Kırklareli",
     "Adana",
     "Hatay"
    ],
    "dogru": 0,
    "aciklama": "Akkuyu Nükleer Güç Santrali Mersin'in Gülnar ilçesindedir.",
    "kaynak": "Enerji Kaynakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-009",
    "kart": 3,
    "soru": "Aşağıdakilerden hangisi yenilenebilir bir enerji kaynağı değildir?",
    "siklar": [
     "Rüzgâr",
     "Doğal gaz",
     "Güneş",
     "Jeotermal",
     "Biyokütle"
    ],
    "dogru": 1,
    "aciklama": "Doğal gaz fosil yakıttır ve kullanıldıkça tükenir.",
    "kaynak": "Enerji Kaynakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-010",
    "kart": 4,
    "soru": "Yüz ölçümü ve ortalama yükseltisi en fazla olan coğrafi bölgemiz aşağıdakilerden hangisidir?",
    "siklar": [
     "İç Anadolu",
     "Karadeniz",
     "Akdeniz",
     "Doğu Anadolu",
     "Güneydoğu Anadolu"
    ],
    "dogru": 3,
    "aciklama": "En küçük bölge ise Güneydoğu Anadolu'dur.",
    "kaynak": "Coğrafi Bölgeler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-011",
    "kart": 4,
    "soru": "Türkiye'nin coğrafi bölgeleri aşağıdaki toplantıların hangisinde belirlenmiştir?",
    "siklar": [
     "Birinci Coğrafya Kongresi",
     "İzmir İktisat Kongresi",
     "Birinci Türk Tarih Kongresi",
     "Sivas Kongresi",
     "Birinci Türk Dil Kurultayı"
    ],
    "dogru": 0,
    "aciklama": "Kongre 1941'de Ankara'da toplandı ve ülke yedi bölgeye ayrıldı.",
    "kaynak": "Coğrafi Bölgeler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-012",
    "kart": 4,
    "soru": "Van Gölü çevresinde kışların, yakınındaki yüksek yerlere göre daha ılık geçmesinin nedeni aşağıdakilerden hangisidir?",
    "siklar": [
     "Deniz seviyesinde bulunması",
     "Ekvator'a yakın olması",
     "Gölün ılımanlaştırıcı etkisi",
     "Orman örtüsünün fazla olması",
     "Volkanların havayı ısıtması"
    ],
    "dogru": 2,
    "aciklama": "Su geç ısınıp geç soğuduğu için çevresindeki sıcaklığı dengeler.",
    "kaynak": "Coğrafi Bölgeler",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-013",
    "kart": 5,
    "soru": "1915 Çanakkale Köprüsü'nün orta açıklığı kaç metredir?",
    "siklar": [
     "1453",
     "1915",
     "1923",
     "2071",
     "2023"
    ],
    "dogru": 4,
    "aciklama": "Bu uzunluk Cumhuriyet'in yüzüncü yılını simgeler.",
    "kaynak": "Ulaşım, Sanayi ve Turizm",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-014",
    "kart": 5,
    "soru": "Türkiye'de kuzey güney yönünde ulaşımın doğu batı yönüne göre daha zor olmasının temel nedeni nedir?",
    "siklar": [
     "Nüfusun kuzeyde az olması",
     "Dağların doğu batı yönünde uzanması",
     "Akarsuların gemi taşımaya uygun olması",
     "Güneyde liman bulunmaması",
     "İklimin her yerde aynı olması"
    ],
    "dogru": 1,
    "aciklama": "Yollar dağları geçit ve tünellerle aşmak zorundadır.",
    "kaynak": "Ulaşım, Sanayi ve Turizm",
    "zorluk": "orta"
   },
   {
    "id": "GK-COG3-015",
    "kart": 5,
    "soru": "Bilinen en eski tapınak alanı sayılan Göbeklitepe aşağıdaki illerin hangisindedir?",
    "siklar": [
     "Nevşehir",
     "Denizli",
     "Mardin",
     "Şanlıurfa",
     "Konya"
    ],
    "dogru": 3,
    "aciklama": "Göbeklitepe 2018'de UNESCO Dünya Mirası Listesi'ne alındı.",
    "kaynak": "Ulaşım, Sanayi ve Turizm",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "gun1",
  "ad": "Savunma Sanayii ve Uzay",
  "grup": "Güncel Konular",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Savaş Uçakları",
    "tarih": "KAAN, KIZILELMA, HÜRJET",
    "metin": "KAAN, Türkiye'nin ilk yerli muharip uçağıdır. Beşinci nesil olarak tasarlandı, yani radara yakalanması zordur. TUSAŞ tarafından geliştirildi ve ilk uçuşunu 21 Şubat 2024'te yaptı.\nİlk ihracat sözleşmesi 2025'te Endonezya ile imzalandı ve 48 uçağı kapsar. KIZILELMA ise insansız savaş uçağıdır. Baykar tarafından üretildi ve ilk uçuşunu 14 Aralık 2022'de yaptı. İlk üç uçak 19 Kasım 2026'da Türk Silahlı Kuvvetleri envanterine girdi.\nHÜRJET ise jet eğitim uçağıdır. Savaş pilotu olacak kişiler bununla yetişir. Sınavda üçü birbirine karıştırılır.\nİçinde pilot olan savaş uçağı KAAN'dır. Pilotsuz olan KIZILELMA'dır. Eğitim için olan HÜRJET'tir. HÜRKUŞ ise jet değil, pervaneli eğitim uçağıdır.",
    "civi": "KAAN pilotlu savaş uçağı, KIZILELMA insansız savaş uçağıdır. HÜRJET ise pilot yetiştiren jet eğitim uçağıdır.",
    "gorsel": "tck/gk/gun1_1.webp"
   },
   {
    "no": 2,
    "baslik": "Gemiler ve Denizaltılar",
    "tarih": "MİLGEM, TCG Anadolu",
    "metin": "Türkiye savaş gemisini kendi tasarlayıp yapan az sayıdaki ülkeden biridir. Bu çalışmanın adı MİLGEM, yani Millî Gemi projesidir. İlk gemiler Ada sınıfı korvetlerdi ve ilki TCG Heybeliada oldu.\nTCG İstanbul ise ilk yerli fırkateynimizdir ve Ocak 2024'te Deniz Kuvvetlerine teslim edildi. Fırkateyn, korvetten daha büyük ve daha güçlü silahlı gemidir. TCG Anadolu ise Türkiye'nin en büyük savaş gemisidir ve 2023'te hizmete girdi. Üzerinden insansız hava aracı kalkabildiği için dünyada ilk SİHA gemisi diye anılır.\nDenizaltıda ise Reis sınıfı öne çıkar. İlki olan TCG Piri Reis 2024'te hizmete girdi. Bu denizaltılar havadan bağımsız çalışan sistem sayesinde su altında uzun süre kalabilir. Gemi adının başındaki TCG harfleri Türkiye Cumhuriyeti Gemisi demektir.",
    "civi": "TCG İstanbul ilk yerli fırkateyn, TCG Anadolu en büyük savaş gemimizdir. İlk Reis sınıfı denizaltı TCG Piri Reis'tir.",
    "gorsel": "tck/gk/gun1_2.webp"
   },
   {
    "no": 3,
    "baslik": "Hava Savunma",
    "tarih": "HİSAR, SİPER, Çelik Kubbe",
    "metin": "Hava savunması, gelen uçağı, füzeyi ya da insansız aracı düşürmek için kurulur. Bu iş kat kat yapılır. En yakında KORKUT topu bulunur ve alçaktan uçan hedefi vurur. HİSAR-A alçak irtifada, HİSAR-O orta irtifada görev yapar.\nSİPER ise uzun menzilli ve yüksek irtifalı sistemdir. Sınavda SİPER'in ne olduğu soruldu. Cevap, uzun menzilli hava savunma sistemidir. Bütün bu katmanları radarlarla birlikte tek ağda toplayan yapıya Çelik Kubbe denir.\nYani Çelik Kubbe tek bir füze değildir, sistemlerin birlikte çalışmasıdır. Projenin kararı Ağustos 2024'te alındı. Karada ise yerli ana muharebe tankımız ALTAY'dır. ALTAY'ın ilk seri teslimatı 28 Ekim 2025'te yapıldı.",
    "civi": "HİSAR alçak ve orta irtifayı, SİPER uzun menzili korur. Hepsini tek ağda birleştiren yapı Çelik Kubbe'dir.",
    "gorsel": "tck/gk/gun1_3.webp"
   },
   {
    "no": 4,
    "baslik": "Uydular",
    "tarih": "TÜRKSAT, İMECE, Göktürk",
    "metin": "Uydular görevine göre ikiye ayrılır. Haberleşme uydusu televizyon, internet ve telefon sinyali taşır. Gözlem uydusu ise yeryüzünün fotoğrafını çeker. TÜRKSAT 6A, ilk yerli haberleşme uydumuzdur.\n9 Temmuz 2024'te uzaya gönderildi ve 21 Nisan 2025'te hizmete girdi. İMECE ise gözlem uydusudur ve 2023'te fırlatıldı. Çok yüksek çözünürlüklü yerli kamera taşır. Göktürk-1 ve Göktürk-2 de gözlem uydularıdır ve keşif için kullanılır.\nHaberleşme uydusu dünyadan 36 bin kilometre uzakta durur ve hep aynı bölgeye bakar. Gözlem uydusu ise çok daha alçaktan geçer, çünkü yakından fotoğraf çekmesi gerekir. Uzay çalışmalarını yürüten kurum Türkiye Uzay Ajansı'dır. Bu kurum 2018'de kuruldu.",
    "civi": "TÜRKSAT 6A ilk yerli haberleşme uydumuzdur. İMECE ve Göktürk ise yeryüzünün fotoğrafını çeken gözlem uydularıdır.",
    "gorsel": "tck/gk/gun1_4.webp"
   },
   {
    "no": 5,
    "baslik": "İnsanlı Uzay Görevi",
    "tarih": "Gezeravcı ve Atasever",
    "metin": "Uzaya çıkan ilk Türk vatandaşı Alper Gezeravcı'dır. Kendisi Hava Kuvvetlerinde savaş pilotuydu. Türkiye saatiyle 19 Ocak 2024'te yola çıktı.\nUluslararası Uzay İstasyonu'na gitti ve orada 13 bilimsel deney yaptı. Uçuş Axiom-3 göreviyle yapıldı. İkinci isim Tuva Cihangir Atasever'dir.\nKendisi 8 Haziran 2024'te yörünge altı uçuş yaptı. Yörünge altı uçuş, uzayın sınırına çıkıp kısa sürede geri dönmektir. Yani uzay istasyonuna gitmedi.\nSınavda ikisinin sırası ve görevi karıştırılabilir. Gezeravcı istasyonda kaldı, Atasever kısa uçuş yaptı. Millî Uzay Programı 9 Şubat 2021'de açıklandı. Programın hedefleri arasında Ay'a ulaşmak da bulunur.",
    "civi": "Uzaya çıkan ilk Türk vatandaşı Alper Gezeravcı'dır ve istasyonda kaldı. Tuva Cihangir Atasever ise kısa süreli yörünge altı uçuş yaptı.",
    "gorsel": "tck/gk/gun1_5.webp"
   }
  ],
  "karisan": [
   [
    "KAAN",
    "Pilotlu savaş uçağı",
    "İnsansız savaş uçağı"
   ],
   [
    "KIZILELMA",
    "İnsansız savaş uçağı",
    "Jet eğitim uçağı"
   ],
   [
    "SİPER",
    "Uzun menzilli hava savunma",
    "Alçak irtifa topu"
   ],
   [
    "TCG İstanbul",
    "İlk yerli fırkateyn",
    "İlk Reis sınıfı denizaltı"
   ],
   [
    "TÜRKSAT 6A",
    "Haberleşme uydusu",
    "Gözlem uydusu"
   ],
   [
    "İlk Türk astronot",
    "Alper Gezeravcı",
    "Tuva Cihangir Atasever"
   ]
  ],
  "sorular": [
   {
    "id": "GK-GUN1-001",
    "kart": 1,
    "soru": "Türkiye'nin ilk yerli muharip uçağı aşağıdakilerden hangisidir?",
    "siklar": [
     "HÜRJET",
     "KAAN",
     "HÜRKUŞ",
     "AKINCI",
     "GÖKBEY"
    ],
    "dogru": 1,
    "aciklama": "KAAN ilk uçuşunu 21 Şubat 2024'te yaptı. HÜRJET ve HÜRKUŞ eğitim uçağı, GÖKBEY helikopterdir.",
    "kaynak": "Savaş Uçakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-002",
    "kart": 1,
    "soru": "19 Kasım 2026'da Türk Silahlı Kuvvetleri envanterine giren insansız savaş uçağı aşağıdakilerden hangisidir?",
    "siklar": [
     "KAAN",
     "HÜRJET",
     "ATAK",
     "KIZILELMA",
     "HÜRKUŞ"
    ],
    "dogru": 3,
    "aciklama": "KIZILELMA ilk uçuşunu 14 Aralık 2022'de yapmıştı.",
    "kaynak": "Savaş Uçakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-003",
    "kart": 1,
    "soru": "HÜRJET aşağıdakilerden hangisidir?",
    "siklar": [
     "Jet eğitim uçağı",
     "İnsansız savaş uçağı",
     "Genel maksat helikopteri",
     "Uzun menzilli füze",
     "Gözlem uydusu"
    ],
    "dogru": 0,
    "aciklama": "HÜRJET, savaş pilotlarının yetiştirilmesi için geliştirildi.",
    "kaynak": "Savaş Uçakları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-004",
    "kart": 2,
    "soru": "Deniz Kuvvetlerine Ocak 2024'te teslim edilen ilk yerli fırkateynimiz hangisidir?",
    "siklar": [
     "TCG Anadolu",
     "TCG Heybeliada",
     "TCG Piri Reis",
     "TCG Büyükada",
     "TCG İstanbul"
    ],
    "dogru": 4,
    "aciklama": "TCG Heybeliada ve TCG Büyükada korvet, TCG Piri Reis denizaltıdır.",
    "kaynak": "Gemiler ve Denizaltılar",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-005",
    "kart": 2,
    "soru": "Üzerinden insansız hava aracı kalkabilen, Türkiye'nin en büyük savaş gemisi hangisidir?",
    "siklar": [
     "TCG İstanbul",
     "TCG Kınalıada",
     "TCG Anadolu",
     "TCG Piri Reis",
     "TCG Burgazada"
    ],
    "dogru": 2,
    "aciklama": "TCG Anadolu 2023'te hizmete girdi.",
    "kaynak": "Gemiler ve Denizaltılar",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-006",
    "kart": 2,
    "soru": "2024'te hizmete giren TCG Piri Reis aşağıdakilerden hangisidir?",
    "siklar": [
     "Reis sınıfı ilk denizaltı",
     "İlk yerli fırkateyn",
     "Ada sınıfı ilk korvet",
     "Uçak gemisi",
     "Araştırma gemisi"
    ],
    "dogru": 0,
    "aciklama": "Havadan bağımsız tahrik sistemi su altında uzun süre kalmasını sağlar.",
    "kaynak": "Gemiler ve Denizaltılar",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-007",
    "kart": 3,
    "soru": "SİPER aşağıdakilerden hangisidir?",
    "siklar": [
     "Ana muharebe tankı",
     "İnsansız kara aracı",
     "Haberleşme uydusu",
     "Uzun menzilli hava savunma sistemi",
     "Gemisavar torpido"
    ],
    "dogru": 3,
    "aciklama": "SİPER yüksek irtifadaki hedeflere karşı kullanılır.",
    "kaynak": "Hava Savunma",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-008",
    "kart": 3,
    "soru": "Farklı menzillerdeki hava savunma sistemlerini ve radarları tek ağda birleştiren yapının adı nedir?",
    "siklar": [
     "Mavi Vatan",
     "Çelik Kubbe",
     "MİLGEM",
     "Barış Kalkanı",
     "Demir Yumruk"
    ],
    "dogru": 1,
    "aciklama": "Çelik Kubbe tek bir füze değil, birlikte çalışan sistemler bütünüdür.",
    "kaynak": "Hava Savunma",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-009",
    "kart": 3,
    "soru": "İlk seri teslimatı 28 Ekim 2025'te yapılan yerli ana muharebe tankımız hangisidir?",
    "siklar": [
     "KORKUT",
     "KİRPİ",
     "EJDER",
     "FIRTINA",
     "ALTAY"
    ],
    "dogru": 4,
    "aciklama": "KORKUT hava savunma topu, KİRPİ ve EJDER zırhlı araç, FIRTINA obüstür.",
    "kaynak": "Hava Savunma",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-010",
    "kart": 4,
    "soru": "Türkiye'nin ilk yerli haberleşme uydusu aşağıdakilerden hangisidir?",
    "siklar": [
     "İMECE",
     "Göktürk-1",
     "TÜRKSAT 6A",
     "Göktürk-2",
     "RASAT"
    ],
    "dogru": 2,
    "aciklama": "Öbür seçeneklerdeki uydular yeryüzünü görüntüleyen gözlem uydularıdır.",
    "kaynak": "Uydular",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-011",
    "kart": 4,
    "soru": "2023'te uzaya gönderilen İMECE uydusunun görevi aşağıdakilerden hangisidir?",
    "siklar": [
     "Yeryüzünü görüntülemek",
     "Televizyon yayını taşımak",
     "İnternet bağlantısı sağlamak",
     "Astronot taşımak",
     "Güneş'i incelemek"
    ],
    "dogru": 0,
    "aciklama": "İMECE, yerli elektro-optik kamera taşıyan bir gözlem uydusudur.",
    "kaynak": "Uydular",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-012",
    "kart": 4,
    "soru": "Türkiye'nin uzay çalışmalarını yürütmek üzere 2018'de kurulan kurum hangisidir?",
    "siklar": [
     "TÜBİTAK",
     "ASELSAN",
     "ROKETSAN",
     "Türkiye Uzay Ajansı",
     "TÜRKSAT"
    ],
    "dogru": 3,
    "aciklama": "Millî Uzay Programı bu kurum tarafından yürütülür.",
    "kaynak": "Uydular",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-013",
    "kart": 5,
    "soru": "Uzaya çıkan ilk Türk vatandaşı aşağıdakilerden hangisidir?",
    "siklar": [
     "Tuva Cihangir Atasever",
     "Vecihi Hürkuş",
     "Aziz Sancar",
     "Nuri Demirağ",
     "Alper Gezeravcı"
    ],
    "dogru": 4,
    "aciklama": "Türkiye saatiyle 19 Ocak 2024'te yola çıktı ve Uluslararası Uzay İstasyonu'na gitti.",
    "kaynak": "İnsanlı Uzay Görevi",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-014",
    "kart": 5,
    "soru": "Tuva Cihangir Atasever'in 8 Haziran 2024'te yaptığı uçuşun türü aşağıdakilerden hangisidir?",
    "siklar": [
     "Ay'a iniş",
     "Yörünge altı uçuş",
     "Uzay istasyonunda uzun süreli kalış",
     "Uydu onarım görevi",
     "Mars görevi"
    ],
    "dogru": 1,
    "aciklama": "Bu uçuşta uzayın sınırına çıkılır ve kısa sürede geri dönülür.",
    "kaynak": "İnsanlı Uzay Görevi",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN1-015",
    "kart": 5,
    "soru": "Alper Gezeravcı görevini aşağıdakilerin hangisinde yapmıştır?",
    "siklar": [
     "Ay yüzeyi",
     "TÜRKSAT 6A uydusu",
     "Uluslararası Uzay İstasyonu",
     "Hubble Teleskobu",
     "İMECE uydusu"
    ],
    "dogru": 2,
    "aciklama": "İstasyonda 13 bilimsel deney gerçekleştirdi.",
    "kaynak": "İnsanlı Uzay Görevi",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "gun2",
  "ad": "Uluslararası Kuruluşlar ve Gündem",
  "grup": "Güncel Konular",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Birleşmiş Milletler",
    "tarih": "Güvenlik Konseyi ve veto",
    "metin": "Bu örgüt İkinci Dünya Savaşı'ndan sonra barışı korumak için kuruldu. Kuruluş tarihi 24 Ekim 1945'tir ve merkezi New York'tadır. Türkiye kurucu üyelerden biridir.\nBugün 193 üyesi vardır. En güçlü organı Güvenlik Konseyi'dir. Konseyin 15 üyesi bulunur. Bunların beşi daimi, onu geçicidir.\nDaimi üyeler ABD, Rusya, Çin, İngiltere ve Fransa'dır. Bu beş ülkenin veto hakkı vardır. Veto, tek bir ülkenin hayır demesiyle kararın çıkmamasıdır. Geçici üyeler ise iki yıl için seçilir ve veto hakları yoktur.\nSınavda Almanya ya da Japonya daimi üye gibi gösterilir. İkisi de daimi üye değildir. Türkiye, Dünya beşten büyüktür sözüyle bu yapının değişmesini istemektedir. Örgütün yargı organı olan Uluslararası Adalet Divanı ise Lahey'dedir.",
    "civi": "Veto hakkı olan beş ülke ABD, Rusya, Çin, İngiltere ve Fransa'dır. Geçici on üye iki yıl için seçilir ve veto edemez.",
    "gorsel": "tck/gk/gun2_1.webp"
   },
   {
    "no": 2,
    "baslik": "NATO",
    "tarih": "Kuruluş, 5. madde, Ankara Zirvesi",
    "metin": "NATO bir savunma ittifakıdır ve 4 Nisan 1949'da kuruldu. Merkezi Brüksel'dedir. Türkiye 18 Şubat 1952'de Yunanistan ile birlikte üye oldu.\nÜyeliğimizde Kore Savaşı'na asker göndermemiz etkili oldu. Sınavda bu ilişki doğrudan soruldu. İttifakın en bilinen kuralı antlaşmanın beşinci maddesidir. Buna göre bir üyeye yapılan saldırı bütün üyelere yapılmış sayılır.\nBugün NATO'nun 32 üyesi vardır. Son katılan iki ülke Finlandiya ve İsveç'tir. Finlandiya 2023'te, İsveç 2024'te üye oldu.\nGenel Sekreter Mark Rutte'dir. NATO liderleri 7 ve 8 Temmuz 2026'da Ankara'da toplandı. Türkiye daha önce 2004'te İstanbul'da da ev sahipliği yapmıştı. Böylece ülkemiz ikinci kez ev sahibi oldu.",
    "civi": "Türkiye NATO'ya 1952'de, Kore Savaşı'nın ardından girdi. Son üye İsveç'tir ve 2026 zirvesi Ankara'da toplandı.",
    "gorsel": "tck/gk/gun2_2.webp"
   },
   {
    "no": 3,
    "baslik": "Türk Devletleri Teşkilatı",
    "tarih": "Üyeler ve zirveler",
    "metin": "Türk dili konuşan ülkelerin iş birliği kurumudur. 2009'da imzalanan Nahçıvan Anlaşması ile kuruldu. İlk adı Türk Konseyi idi.\n2021'de İstanbul'daki zirvede bugünkü adını aldı. Genel sekreterliği İstanbul'dadır. Beş üyesi vardır. Bunlar Türkiye, Azerbaycan, Kazakistan, Kırgızistan ve Özbekistan'dır.\nMacaristan, Türkmenistan ve Kuzey Kıbrıs Türk Cumhuriyeti gözlemcidir. Sınavda Tacikistan üye gibi gösterilir. Tacikistan üye değildir, çünkü halkı Farsçaya yakın bir dil konuşur.\nMacaristan da üye değil, gözlemcidir. On ikinci zirve 2025'te Azerbaycan'ın Gebele şehrinde yapıldı. On üçüncü zirve ise 29 ve 30 Ekim 2026'da Ankara'da toplandı. Ortak Türk alfabesi de bu çatı altında yürütülen çalışmalardandır.",
    "civi": "Beş üye Türkiye, Azerbaycan, Kazakistan, Kırgızistan ve Özbekistan'dır. Macaristan üye değil gözlemcidir, merkez İstanbul'dadır.",
    "gorsel": "tck/gk/gun2_3.webp"
   },
   {
    "no": 4,
    "baslik": "Avrupa Kurumları",
    "tarih": "Avrupa Birliği ve Avrupa Konseyi",
    "metin": "Avrupa Birliği ekonomik ve siyasi bir birliktir. 27 üyesi vardır ve başlıca kurumları Brüksel'dedir. İngiltere 2020'de birlikten ayrıldı.\nBu ayrılığa Brexit denir. Türkiye üye değildir, aday ülkedir. Adaylığımız 1999'daki Helsinki Zirvesi'nde kabul edildi. Üyelik görüşmeleri 2005'te başladı.\nGümrük Birliği ise 1996'da yürürlüğe girdi. Avrupa Konseyi ise ayrı bir kurumdur. İnsan hakları ve demokrasi için 1949'da kuruldu ve merkezi Strazburg'dadır.\nTürkiye bu kurumun üyesidir. Avrupa İnsan Hakları Mahkemesi de Avrupa Konseyi'ne bağlıdır, Avrupa Birliği'ne bağlı değildir. Sınavda en sık bu fark sorulur. Kısacası birlikte adayız, konseyde üyeyiz.",
    "civi": "Türkiye Avrupa Birliği'nde aday, Avrupa Konseyi'nde üyedir. İnsan Hakları Mahkemesi Konsey'e bağlıdır ve Strazburg'dadır.",
    "gorsel": "tck/gk/gun2_4.webp"
   },
   {
    "no": 5,
    "baslik": "Ekonomi Grupları",
    "tarih": "BRICS, G20, D-8",
    "metin": "BRICS adını ilk beş üyesinin baş harflerinden alır. Bunlar Brezilya, Rusya, Hindistan, Çin ve Güney Afrika'dır. Ocak 2024'te Mısır, Etiyopya, İran ve Birleşik Arap Emirlikleri de katıldı.\nSınavda bu katılım soruldu. Endonezya ise 2025'te üye oldu. Türkiye BRICS üyesi değildir.\nG20 ise dünyanın en büyük ekonomilerini toplayan gruptur ve Türkiye bunun üyesidir. 2015 zirvesi Antalya'da yapılmıştı. 2026 zirvesinin ev sahibi ABD'nin Miami şehridir.\nD-8 ise gelişmekte olan sekiz Müslüman ülkenin iş birliği için kuruldu. 1997'de İstanbul'da Türkiye'nin öncülüğünde doğdu. İslam İşbirliği Teşkilatı'nın merkezi Cidde'dedir ve 57 üyesi vardır. Petrol ihraç eden ülkelerin örgütü ise OPEC'tir.",
    "civi": "Türkiye G20 üyesidir ama BRICS üyesi değildir. BRICS'e 2024'te Mısır, Etiyopya, İran ve Birleşik Arap Emirlikleri katıldı.",
    "gorsel": "tck/gk/gun2_5.webp"
   },
   {
    "no": 6,
    "baslik": "İklim ve COP31",
    "tarih": "Paris Anlaşması, Antalya",
    "metin": "Kömür, petrol ve doğal gaz yakılınca havaya karbondioksit karışır. Bu gaz sera camı gibi ısıyı tutar ve dünya ısınır. Buna küresel ısınma denir.\nÜlkeler 2015'te Paris Anlaşması'nı kabul etti. Amaç, sıcaklık artışını 2 derecenin altında, mümkünse 1,5 derecede tutmaktır. Türkiye anlaşmayı 2021'de onayladı.\nÜlkemizin hedefi 2053'te net sıfır emisyondur. Net sıfır, havaya verilen gaz kadarının geri tutulması demektir. İklim konusunda her yıl toplanan konferansa kısaca COP denir.\nOtuz birincisi Kasım 2026'da Antalya'da yapıldı. Konferansın başkanlığını Türkiye, müzakerelerin başkanlığını Avustralya yürüttü. Ozon tabakasını koruyan belge ise Montreal Protokolü'dür. Paris Anlaşması ile karıştırılmamalıdır.",
    "civi": "COP31 Kasım 2026'da Antalya'da toplandı. Türkiye'nin net sıfır hedefi 2053'tür ve Paris Anlaşması'nı 2021'de onayladı.",
    "gorsel": "tck/gk/gun2_6.webp"
   }
  ],
  "karisan": [
   [
    "Güvenlik Konseyi daimi üyesi",
    "Fransa",
    "Almanya"
   ],
   [
    "NATO'ya son katılan ülke",
    "İsveç",
    "Finlandiya"
   ],
   [
    "Macaristan'ın Türk Devletleri Teşkilatı'ndaki yeri",
    "Gözlemci",
    "Üye"
   ],
   [
    "Avrupa İnsan Hakları Mahkemesi'nin bağlı olduğu yer",
    "Avrupa Konseyi",
    "Avrupa Birliği"
   ],
   [
    "Türkiye'nin üye olduğu grup",
    "G20",
    "BRICS"
   ],
   [
    "COP31'in yeri",
    "Antalya",
    "Ankara"
   ]
  ],
  "sorular": [
   {
    "id": "GK-GUN2-001",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi Birleşmiş Milletler Güvenlik Konseyi'nin daimi üyelerinden biri değildir?",
    "siklar": [
     "Fransa",
     "Çin",
     "Rusya",
     "Almanya",
     "İngiltere"
    ],
    "dogru": 3,
    "aciklama": "Beşinci daimi üye ABD'dir. Beş ülkenin de veto hakkı vardır.",
    "kaynak": "Birleşmiş Milletler",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-002",
    "kart": 1,
    "soru": "Birleşmiş Milletler Güvenlik Konseyi toplam kaç üyeden oluşur?",
    "siklar": [
     "15",
     "5",
     "10",
     "20",
     "32"
    ],
    "dogru": 0,
    "aciklama": "Beş daimi ve on geçici üye vardır.",
    "kaynak": "Birleşmiş Milletler",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-003",
    "kart": 1,
    "soru": "Güvenlik Konseyi'nde daimi bir üyenin hayır oyuyla kararın çıkmasını engellemesine ne ad verilir?",
    "siklar": [
     "Nota",
     "Ambargo",
     "Veto",
     "Ateşkes",
     "Muhtıra"
    ],
    "dogru": 2,
    "aciklama": "Bu hak yalnız beş daimi üyeye tanınmıştır.",
    "kaynak": "Birleşmiş Milletler",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-004",
    "kart": 2,
    "soru": "Türkiye'nin NATO'ya üye olmasında etkili olan gelişme aşağıdakilerden hangisidir?",
    "siklar": [
     "Kıbrıs Barış Harekâtı",
     "Hatay'ın ana vatana katılması",
     "Montrö Sözleşmesi'nin imzalanması",
     "Balkan Antantı'nın kurulması",
     "Kore Savaşı'na asker gönderilmesi"
    ],
    "dogru": 4,
    "aciklama": "Türkiye 1950'de Kore'ye asker gönderdi ve 1952'de NATO'ya girdi.",
    "kaynak": "NATO",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-005",
    "kart": 2,
    "soru": "NATO'nun 32. üyesi olarak 2024'te ittifaka katılan ülke hangisidir?",
    "siklar": [
     "Finlandiya",
     "İsveç",
     "Ukrayna",
     "Kuzey Makedonya",
     "Avusturya"
    ],
    "dogru": 1,
    "aciklama": "Finlandiya 2023'te otuz birinci üye olmuştu.",
    "kaynak": "NATO",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-006",
    "kart": 2,
    "soru": "7 ve 8 Temmuz 2026'daki NATO Liderler Zirvesi hangi şehirde toplanmıştır?",
    "siklar": [
     "İstanbul",
     "Brüksel",
     "Lahey",
     "Ankara",
     "Madrid"
    ],
    "dogru": 3,
    "aciklama": "Türkiye daha önce 2004'te İstanbul'da ev sahipliği yapmıştı.",
    "kaynak": "NATO",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-007",
    "kart": 3,
    "soru": "Aşağıdaki ülkelerden hangisi Türk Devletleri Teşkilatı'nın üyesi değildir?",
    "siklar": [
     "Tacikistan",
     "Kazakistan",
     "Özbekistan",
     "Kırgızistan",
     "Azerbaycan"
    ],
    "dogru": 0,
    "aciklama": "Beşinci üye Türkiye'dir.",
    "kaynak": "Türk Devletleri Teşkilatı",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-008",
    "kart": 3,
    "soru": "Türk Devletleri Teşkilatı'nın genel sekreterliği hangi şehirdedir?",
    "siklar": [
     "Ankara",
     "Bakü",
     "Astana",
     "Taşkent",
     "İstanbul"
    ],
    "dogru": 4,
    "aciklama": "Teşkilat 2021'deki İstanbul zirvesinde bugünkü adını aldı.",
    "kaynak": "Türk Devletleri Teşkilatı",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-009",
    "kart": 4,
    "soru": "Avrupa İnsan Hakları Mahkemesi aşağıdaki kuruluşlardan hangisine bağlıdır?",
    "siklar": [
     "Avrupa Birliği",
     "Birleşmiş Milletler",
     "Avrupa Konseyi",
     "NATO",
     "AGİT"
    ],
    "dogru": 2,
    "aciklama": "Mahkeme Strazburg'dadır. Türkiye Avrupa Konseyi üyesidir.",
    "kaynak": "Avrupa Kurumları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-010",
    "kart": 4,
    "soru": "Türkiye'nin Avrupa Birliği'ne adaylığı aşağıdaki zirvelerin hangisinde kabul edilmiştir?",
    "siklar": [
     "Lizbon Zirvesi",
     "Helsinki Zirvesi",
     "Roma Zirvesi",
     "Nice Zirvesi",
     "Kopenhag Zirvesi"
    ],
    "dogru": 1,
    "aciklama": "Helsinki Zirvesi 1999'da toplandı. Görüşmeler 2005'te başladı.",
    "kaynak": "Avrupa Kurumları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-011",
    "kart": 4,
    "soru": "2020'de Avrupa Birliği'nden ayrılan ülke aşağıdakilerden hangisidir?",
    "siklar": [
     "Norveç",
     "İsviçre",
     "Yunanistan",
     "Polonya",
     "İngiltere"
    ],
    "dogru": 4,
    "aciklama": "Bu ayrılığa Brexit denir.",
    "kaynak": "Avrupa Kurumları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-012",
    "kart": 5,
    "soru": "Aşağıdaki ülkelerden hangisi Ocak 2024'te BRICS'e katılmıştır?",
    "siklar": [
     "Etiyopya",
     "Türkiye",
     "Brezilya",
     "Güney Afrika",
     "Japonya"
    ],
    "dogru": 0,
    "aciklama": "Aynı tarihte Mısır, İran ve Birleşik Arap Emirlikleri de katıldı. Brezilya ve Güney Afrika daha önce üyeydi.",
    "kaynak": "Ekonomi Grupları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-013",
    "kart": 5,
    "soru": "1997'de Türkiye'nin öncülüğünde İstanbul'da kurulan ekonomik iş birliği örgütü hangisidir?",
    "siklar": [
     "G20",
     "BRICS",
     "OPEC",
     "D-8",
     "ASEAN"
    ],
    "dogru": 3,
    "aciklama": "Gelişmekte olan sekiz Müslüman ülke tarafından kuruldu.",
    "kaynak": "Ekonomi Grupları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-014",
    "kart": 6,
    "soru": "Kasım 2026'da Birleşmiş Milletler iklim konferansı COP31'e ev sahipliği yapan şehir hangisidir?",
    "siklar": [
     "İstanbul",
     "İzmir",
     "Antalya",
     "Paris",
     "Bakü"
    ],
    "dogru": 2,
    "aciklama": "COP29 2024'te Bakü'de yapılmıştı.",
    "kaynak": "İklim ve COP31",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN2-015",
    "kart": 6,
    "soru": "Türkiye'nin net sıfır emisyon hedefi için belirlediği yıl aşağıdakilerden hangisidir?",
    "siklar": [
     "2030",
     "2053",
     "2035",
     "2071",
     "2100"
    ],
    "dogru": 1,
    "aciklama": "Türkiye Paris Anlaşması'nı 2021'de onayladı ve bu hedefi açıkladı.",
    "kaynak": "İklim ve COP31",
    "zorluk": "orta"
   }
  ]
 },
 {
  "kod": "gun3",
  "ad": "Kültür, Bilim, Spor ve Mavi Vatan",
  "grup": "Güncel Konular",
  "kartlar": [
   {
    "no": 1,
    "baslik": "Nobel Ödülleri",
    "tarih": "Türkiye'den ödül alanlar",
    "metin": "Ödüller İsveçli bilim insanı Alfred Nobel'in vasiyetiyle 1901'den beri verilir. Fizik, kimya, tıp, edebiyat ve barış dallarında dağıtılır. Ekonomi ödülü 1969'da eklendi.\nBarış ödülü Norveç'in başkenti Oslo'da verilir. Öbürleri İsveç'in başkenti Stokholm'de verilir. Türkiye'den ilk ödülü Orhan Pamuk aldı. Pamuk, 2006'da edebiyat ödülünün sahibi oldu.\nAziz Sancar ise 2015'te kimya ödülünü kazandı. Hücrenin bozulan DNA'yı nasıl onardığını göstermişti. Daron Acemoğlu da 2024'te ekonomi ödülünü paylaştı.\nSınavda kişi ile dal eşleştirmesi istenir. 2026 Nobel Edebiyat Ödülü'nü Kanadalı Anne Carson aldı. Aynı yılın barış ödülü ise Güney Afrikalı hukukçu Navi Pillay'a verildi. Kendisi Birleşmiş Milletler İnsan Hakları Yüksek Komiserliği yapmıştı.",
    "civi": "Orhan Pamuk edebiyat, Aziz Sancar kimya, Daron Acemoğlu ekonomi ödülünü aldı. Barış ödülü Oslo'da, öbürleri Stokholm'de verilir.",
    "gorsel": "tck/gk/gun3_1.webp"
   },
   {
    "no": 2,
    "baslik": "Dünya Mirası ve Kültür Başkentleri",
    "tarih": "UNESCO",
    "metin": "UNESCO, Birleşmiş Milletlerin eğitim, bilim ve kültür örgütüdür. Merkezi Paris'tedir. Korunması gereken yerleri Dünya Mirası Listesi'ne alır.\nListede Türkiye'den 22 yer vardır. Son giren yer Manisa'daki Sardes ve Bin Tepeler'dir. Burası 2025'te listeye alındı. Sardes, Lidya Krallığı'nın başkentiydi ve madenî para ilk kez Lidyalılar tarafından kullanıldı.\nGordion ise 2023'te girdi. Ankara Polatlı'dadır ve Frigya'nın başkentiydi. Göbeklitepe 2018'de listeye alındı ve Şanlıurfa'dadır. 2021'de ise Malatya'daki Arslantepe Höyüğü girdi.\nSınavda şehir ile uygarlık eşleştirmesi istenebilir. Her yıl bir şehir de Türk Dünyası Kültür Başkenti seçilir. 2026'da bu unvan Özbekistan'ın Andican şehrine verildi. 2027'nin kültür başkenti ise Kayseri'dir.",
    "civi": "Sardes Lidya'nın, Gordion Frigya'nın başkentidir. Sardes 2025'te listeye girdi ve Türkiye'nin Dünya Mirası sayısı 22 oldu.",
    "gorsel": "tck/gk/gun3_2.webp"
   },
   {
    "no": 3,
    "baslik": "Spor",
    "tarih": "Dünya Kupası, voleybol, basketbol",
    "metin": "2026 Dünya Kupası ABD, Kanada ve Meksika'da oynandı. İlk kez üç ülke birlikte ev sahibi oldu ve ilk kez 48 takım katıldı. Finalde İspanya, Arjantin'i 1-0 yenerek şampiyon oldu.\nTürkiye 24 yıl aradan sonra kupaya katıldı ve gruptan çıkamadı. En iyi derecemiz 2002'deki dünya üçüncülüğüdür. Voleybolda kadın millî takımımıza Filenin Sultanları denir. Takım 2023'te Milletler Ligi ve Avrupa şampiyonu oldu.\n2025'te ise Dünya Şampiyonası'nda finale çıktı ve ikinci oldu. Erkek basketbol takımımız 2025 Avrupa Şampiyonası'nda finalde Almanya'ya yenildi ve gümüş madalya aldı. 2026 Kış Olimpiyatları İtalya'nın Milano ve Cortina şehirlerinde yapıldı. 2024 Yaz Olimpiyatları ise Paris'te düzenlenmişti.",
    "civi": "2026 Dünya Kupası'nı İspanya kazandı ve Türkiye 24 yıl sonra kupaya katıldı. Filenin Sultanları 2025'te dünya ikincisi oldu.",
    "gorsel": "tck/gk/gun3_3.webp"
   },
   {
    "no": 4,
    "baslik": "Kıbrıs ve Mavi Vatan",
    "tarih": "Deniz yetki alanları",
    "metin": "Mavi Vatan, Türkiye'nin Karadeniz, Ege ve Akdeniz'deki deniz yetki alanlarını anlatan addır. Vatan savunmasının denizden başladığını söyler. Kıbrıs bu alanın tam ortasında önemli bir yerdedir. Kıbrıs Cumhuriyeti 1960'ta Türkler ve Rumların ortaklığıyla kuruldu.\nTürkiye, İngiltere ve Yunanistan garantör ülke oldu. 1974'te Yunanistan destekli bir darbe yapıldı. Türkiye garantörlük hakkını kullanarak 20 Temmuz 1974'te Kıbrıs Barış Harekâtı'nı başlattı. Kuzey Kıbrıs Türk Cumhuriyeti ise 15 Kasım 1983'te kuruldu.\nİlk cumhurbaşkanı Rauf Denktaş'tır. Türkiye, 2019'da Libya ile deniz yetki alanlarını belirleyen bir mutabakat imzaladı. Karasuyu, kıyı ülkesinin tam egemen olduğu deniz kuşağıdır. Münhasır ekonomik bölge ise balık ve petrol gibi kaynakları kullanma hakkı verir.",
    "civi": "Mavi Vatan denizdeki yetki alanlarımızın adıdır. Barış Harekâtı 1974'te yapıldı, Kuzey Kıbrıs Türk Cumhuriyeti 1983'te kuruldu.",
    "gorsel": "tck/gk/gun3_4.webp"
   },
   {
    "no": 5,
    "baslik": "Teknoloji Kavramları",
    "tarih": "Mikroçip, yapay zekâ",
    "metin": "Mikroçip, çok küçük bir yüzeye milyarlarca elektronik anahtar sığdıran parçadır. Telefon, araba ve füze onsuz çalışmaz. Bakır gibi iletken ya da cam gibi yalıtkan olmayan maddelerden yapılır.\nBunlara yarı iletken denir ve en bilineni silisyumdur. Yapay zekâ, bilgisayarın örneklerden öğrenip karar vermesidir. Siber güvenlik ise bilgisayar ve ağların saldırıdan korunmasıdır.\nTürkiye'de siber saldırılara karşı çalışan ekibin kısa adı USOM'dur. Siber Güvenlik Başkanlığı da 2025'te kuruldu. Blok zinciri, kayıtların birçok bilgisayarda aynı anda tutulmasıdır.\nBöylece kaydı gizlice değiştirmek zorlaşır. Türkiye'nin yerli elektrikli otomobili Togg'dur ve Bursa Gemlik'te üretilir. Beşinci nesil mobil iletişime ise 5G denir. Bu teknoloji veriyi çok daha hızlı taşır.",
    "civi": "Mikroçip yarı iletkenden yapılır ve en çok silisyum kullanılır. Yapay zekâ ise makinenin örneklerden öğrenmesidir.",
    "gorsel": "tck/gk/gun3_5.webp"
   }
  ],
  "karisan": [
   [
    "Aziz Sancar'ın Nobel dalı",
    "Kimya",
    "Tıp"
   ],
   [
    "Orhan Pamuk'un Nobel dalı",
    "Edebiyat",
    "Barış"
   ],
   [
    "Sardes",
    "Lidya",
    "Frigya"
   ],
   [
    "2026 Dünya Kupası şampiyonu",
    "İspanya",
    "Arjantin"
   ],
   [
    "KKTC'nin kuruluşu",
    "1983",
    "1974"
   ],
   [
    "Mikroçipin maddesi",
    "Yarı iletken",
    "Yalıtkan"
   ]
  ],
  "sorular": [
   {
    "id": "GK-GUN3-001",
    "kart": 1,
    "soru": "2015'te Nobel Kimya Ödülü'nü kazanan Türk bilim insanı aşağıdakilerden hangisidir?",
    "siklar": [
     "Orhan Pamuk",
     "Daron Acemoğlu",
     "Aziz Sancar",
     "Cahit Arf",
     "Uğur Şahin"
    ],
    "dogru": 2,
    "aciklama": "Aziz Sancar, hücrenin DNA'yı nasıl onardığını gösteren çalışmasıyla ödül aldı.",
    "kaynak": "Nobel Ödülleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-002",
    "kart": 1,
    "soru": "Türkiye'den Nobel ödülü alan ilk kişi aşağıdakilerden hangisidir?",
    "siklar": [
     "Orhan Pamuk",
     "Aziz Sancar",
     "Yaşar Kemal",
     "Daron Acemoğlu",
     "Nazım Hikmet"
    ],
    "dogru": 0,
    "aciklama": "Orhan Pamuk 2006'da edebiyat ödülünü kazandı.",
    "kaynak": "Nobel Ödülleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-003",
    "kart": 1,
    "soru": "Nobel ödüllerinden hangisi İsveç'te değil Norveç'in başkenti Oslo'da verilir?",
    "siklar": [
     "Edebiyat",
     "Kimya",
     "Fizik",
     "Tıp",
     "Barış"
    ],
    "dogru": 4,
    "aciklama": "Öbür ödüller Stokholm'de sahiplerine verilir.",
    "kaynak": "Nobel Ödülleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-004",
    "kart": 2,
    "soru": "2025'te UNESCO Dünya Mirası Listesi'ne giren Sardes hangi uygarlığın başkentidir?",
    "siklar": [
     "Frigya",
     "Lidya",
     "Hitit",
     "Urartu",
     "İyonya"
    ],
    "dogru": 1,
    "aciklama": "Sardes Manisa'dadır. Frigya'nın başkenti ise Gordion'dur.",
    "kaynak": "Dünya Mirası ve Kültür Başkentleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-005",
    "kart": 2,
    "soru": "2027 Türk Dünyası Kültür Başkenti seçilen şehrimiz aşağıdakilerden hangisidir?",
    "siklar": [
     "Konya",
     "Bursa",
     "Kastamonu",
     "Kayseri",
     "Eskişehir"
    ],
    "dogru": 3,
    "aciklama": "2026'da bu unvan Özbekistan'ın Andican şehrindeydi.",
    "kaynak": "Dünya Mirası ve Kültür Başkentleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-006",
    "kart": 2,
    "soru": "UNESCO aşağıdaki alanlardan hangisiyle ilgilenen kuruluştur?",
    "siklar": [
     "Sağlık",
     "Tarım ve gıda",
     "Eğitim, bilim ve kültür",
     "Çocuk hakları",
     "Para ve kredi"
    ],
    "dogru": 2,
    "aciklama": "Sağlıkla WHO, tarım ve gıdayla FAO, çocuklarla UNICEF ilgilenir.",
    "kaynak": "Dünya Mirası ve Kültür Başkentleri",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-007",
    "kart": 3,
    "soru": "2026 Dünya Kupası'nı kazanan ülke aşağıdakilerden hangisidir?",
    "siklar": [
     "İspanya",
     "Arjantin",
     "Fransa",
     "Brezilya",
     "Almanya"
    ],
    "dogru": 0,
    "aciklama": "İspanya finalde Arjantin'i 1-0 yendi.",
    "kaynak": "Spor",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-008",
    "kart": 3,
    "soru": "Kadın millî voleybol takımımız 2025 Dünya Şampiyonası'nı hangi derecede bitirmiştir?",
    "siklar": [
     "Birinci",
     "Üçüncü",
     "Dördüncü",
     "Beşinci",
     "İkinci"
    ],
    "dogru": 4,
    "aciklama": "Takım finalde İtalya'ya 3-2 yenildi.",
    "kaynak": "Spor",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-009",
    "kart": 3,
    "soru": "Türkiye'nin erkekler Dünya Kupası'ndaki en iyi derecesi aşağıdakilerden hangisidir?",
    "siklar": [
     "1954'te ikincilik",
     "2002'de üçüncülük",
     "2002'de ikincilik",
     "2008'de üçüncülük",
     "2026'da dördüncülük"
    ],
    "dogru": 1,
    "aciklama": "2002 kupası Güney Kore ve Japonya'da oynandı. 2008'deki başarı Avrupa Şampiyonası'ndadır.",
    "kaynak": "Spor",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-010",
    "kart": 4,
    "soru": "Türkiye'nin denizlerdeki yetki alanlarını anlatan ad aşağıdakilerden hangisidir?",
    "siklar": [
     "Çelik Kubbe",
     "Kalkınma Yolu",
     "Mavi Akım",
     "Mavi Vatan",
     "Misakımillî"
    ],
    "dogru": 3,
    "aciklama": "Karadeniz, Ege ve Akdeniz'deki yetki alanlarımızı kapsar.",
    "kaynak": "Kıbrıs ve Mavi Vatan",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-011",
    "kart": 4,
    "soru": "Kuzey Kıbrıs Türk Cumhuriyeti hangi yıl kurulmuştur?",
    "siklar": [
     "1960",
     "1963",
     "1983",
     "1974",
     "1990"
    ],
    "dogru": 2,
    "aciklama": "15 Kasım 1983'te ilan edildi. 1974 Barış Harekâtı'nın yılıdır.",
    "kaynak": "Kıbrıs ve Mavi Vatan",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-012",
    "kart": 4,
    "soru": "Türkiye'nin 2019'da deniz yetki alanları konusunda mutabakat imzaladığı ülke hangisidir?",
    "siklar": [
     "Libya",
     "Mısır",
     "Lübnan",
     "İsrail",
     "Tunus"
    ],
    "dogru": 0,
    "aciklama": "Mutabakat 27 Kasım 2019'da imzalandı.",
    "kaynak": "Kıbrıs ve Mavi Vatan",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-013",
    "kart": 5,
    "soru": "Mikroçip üretiminde en çok kullanılan yarı iletken madde aşağıdakilerden hangisidir?",
    "siklar": [
     "Bakır",
     "Cam",
     "Kurşun",
     "Alüminyum",
     "Silisyum"
    ],
    "dogru": 4,
    "aciklama": "Bakır iletken, cam yalıtkandır. Yarı iletken ise ikisinin arasındadır.",
    "kaynak": "Teknoloji Kavramları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-014",
    "kart": 5,
    "soru": "Bilgisayarın örneklerden öğrenip karar vermesini sağlayan teknoloji aşağıdakilerden hangisidir?",
    "siklar": [
     "Blok zinciri",
     "Yapay zekâ",
     "Fiber optik",
     "Barkod",
     "Bluetooth"
    ],
    "dogru": 1,
    "aciklama": "Blok zinciri ise kayıtların birçok bilgisayarda birlikte tutulmasıdır.",
    "kaynak": "Teknoloji Kavramları",
    "zorluk": "orta"
   },
   {
    "id": "GK-GUN3-015",
    "kart": 5,
    "soru": "Türkiye'nin yerli elektrikli otomobili Togg hangi ilimizde üretilmektedir?",
    "siklar": [
     "Kocaeli",
     "Sakarya",
     "Manisa",
     "Bursa",
     "Ankara"
    ],
    "dogru": 3,
    "aciklama": "Üretim tesisi Bursa'nın Gemlik ilçesindedir.",
    "kaynak": "Teknoloji Kavramları",
    "zorluk": "orta"
   }
  ]
 }
];
