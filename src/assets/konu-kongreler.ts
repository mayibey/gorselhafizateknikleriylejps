// ÜRETİLİR: scratchpad/ataturk-kongre/uret_ts.py (elle düzenleme). Genel Kültür > Atatürk İlkeleri örnek konusu.
import type { KartSoru } from './kart-sorulari';

export type KonuKart = { no: number; baslik: string; tarih: string; metin: string; civi: string; /** Kovadaki yol. */ gorsel: string };
export type KonuSoru = KartSoru & { /** İlgili kartın numarası. */ kart: number };

export const KONGRE_KARTLARI: KonuKart[] = [
  {
    "no": 1,
    "baslik": "Havza Genelgesi",
    "tarih": "28 Mayıs 1919",
    "metin": "Komutanım, bu kartın konusu Havza Genelgesi. Mustafa Kemal Paşa, Samsun'a çıktıktan sonra kaplıcalarıyla bilinen Havza'ya geçti ve halka ilk kez buradan seslendi. O günlerde İzmir işgal edilmişti, ancak tepkiler dağınıktı. Her şehir kendi başına üzülüyor, kimse birlikte hareket etmiyordu. Genelge bu yüzden bütün yurtta mitingler yapılmasını istedi. Görseldeki telgraf, bu çağrının Havza'dan bütün yurda ulaştırıldığını anlatır. Amaç, dağınık tepkileri tek bir millî sese dönüştürmekti. Silahlıkta duran tüfekler ise komutanlardan orduyu dağıtmamalarının istendiğini simgeler. İstanbul Hükûmeti bu çalışmalardan rahatsız oldu ve Mustafa Kemal Paşa'yı geri çağırdı. Yani Havza'da millet uyandırıldı, kurtuluşun yolu ise bir sonraki adımda, Amasya'da çizildi.",
    "civi": "Havza'da halk meydanlara çağrıldı. Havza deyince aklınıza miting gelsin.",
    "gorsel": "tck/gk/kongre_1.webp"
  },
  {
    "no": 2,
    "baslik": "Amasya Genelgesi",
    "tarih": "22 Haziran 1919",
    "metin": "Komutanım, bu kartın konusu Amasya Genelgesi. Bu belge, Millî Mücadele'nin neden yapılacağını ve nasıl kazanılacağını ilk kez açıkça yazdı. Su alan tekne, vatanın bütünlüğünün ve milletin bağımsızlığının tehlikede olduğunu simgeler. Dümenin boş olması, İstanbul Hükûmeti'nin görevini yerine getiremediğini gösterir. Peki vatanı kim kurtaracaktı? Tekneyi halkın çekmesi, milletin bağımsızlığını yine milletin azim ve kararının kurtaracağını anlatır. Kararı padişah değil millet vereceği için, millî egemenliğe giden ilk adım burada atıldı. Genelge ayrıca Sivas'ta millî bir kongre toplanmasını istedi. Bu genelgede manda ve himaye geçmez. Manda, ilk kez Erzurum Kongresi'nde reddedilecektir.",
    "civi": "Amasya Genelgesi, milletin kendi kendini kurtaracağını söyler. Millet kelimesini gördüğünüzde Amasya'yı hatırlayın.",
    "gorsel": "tck/gk/kongre_2.webp"
  },
  {
    "no": 3,
    "baslik": "Erzurum Kongresi",
    "tarih": "23 Temmuz - 7 Ağustos 1919",
    "metin": "Komutanım, bu kartın konusu Erzurum Kongresi. Bu kongreyi doğu illeri, Ermeni tehlikesine karşı bölgelerini korumak için topladı. Ancak aldığı kararlar bütün vatanı ilgilendiriyordu. Çifte Minareli Medrese'nin önündeki sur, millî sınırların parçalanamayacağını anlatır. Kırık şemsiye ise manda ve himayeyi simgeler. Manda, bir ülkenin yönetimini başka bir devlete bırakmasıdır. Himaye, bir ülkenin güçlü bir devletin koruması altına girmesidir. İkisi de bağımsızlığı bitirdiği için Erzurum bu kapıyı kapattı ve ikisini ilk kez reddetti. Dokuz sandalye, dokuz kişilik Temsil Heyeti'ni simgeler. İstanbul Hükûmeti vatanı koruyamazsa geçici bir hükûmet kurulacağı da ilk kez burada söylendi. Yani Erzurum, toplanışı bakımından bölgesel, kararları bakımından millîdir.",
    "civi": "Manda ve himayeye ilk hayır Erzurum'dan çıktı. Kırık şemsiye bu yüzden kapının dışında kaldı.",
    "gorsel": "tck/gk/kongre_3.webp"
  },
  {
    "no": 4,
    "baslik": "Sivas Kongresi",
    "tarih": "4 - 11 Eylül 1919",
    "metin": "Komutanım, bu kartın konusu Sivas Kongresi. Bu kongre, hem toplanışı hem de kararları bakımından millîdir. O güne kadar her bölgenin kendi cemiyeti vardı ve bunlar birbirinden habersiz çalışıyordu. Ayrı akan dereler bu dağınık cemiyetleri simgeler. Sivas'ta hepsi, tek bir nehir gibi Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adıyla birleştirildi. Temsil Heyeti de artık bütün vatanı temsil etmeye başladı. Peki Erzurum'da reddedilen manda neden burada yeniden konuşuldu? Çünkü bazı delegeler, ülkenin zayıf olduğunu söyleyerek Amerikan mandasını önerdi. Kongre bu öneriyi tartıştı ve manda ile himayeyi bu kez bütün yurt adına, kesin olarak reddetti. Sürüsünü kurda vermeyen Sivas Kangalı, vatanı başka devlete bırakmayan bu kararı simgeler.",
    "civi": "Erzurum ilk kez reddetti, Sivas kesin olarak reddetti. Kangal kapıdaysa manda içeri giremez.",
    "gorsel": "tck/gk/kongre_4.webp"
  },
  {
    "no": 5,
    "baslik": "Amasya Görüşmeleri",
    "tarih": "20 - 22 Ekim 1919",
    "metin": "Komutanım, bu kartın konusu Amasya Görüşmeleri. Sivas Kongresi'nden sonra Damat Ferit Paşa istifa etti ve yerine Ali Rıza Paşa geldi. Yeni hükûmet, Anadolu ile anlaşmak için Bahriye Nazırı Salih Paşa'yı elmasıyla ünlü Amasya'ya gönderdi. Karşısında Temsil Heyeti adına Mustafa Kemal Paşa vardı. Görseldeki mühürlü belge, bu görüşmenin en önemli sonucunu simgeler. İstanbul'un masaya oturması, Temsil Heyeti'ni resmen tanıdığı anlamına gelir. Taraflar, Mebusan Meclisi'nin yeniden toplanması konusunda anlaştı. Mustafa Kemal Paşa, meclisin Anadolu'da güvenli bir yerde toplanmasını istiyordu. Ancak İstanbul bunu kabul etmedi ve meclis İstanbul'da açıldı. Bu görüşmeyi Amasya Genelgesi ile karıştırmayın. Genelge milletin bağımsızlık çağrısıdır, görüşme ise İstanbul ile kurulan masadır.",
    "civi": "Amasya'nın adı iki kez geçer. Haziranda millete çağrı yapıldı, ekimde İstanbul ile masaya oturuldu.",
    "gorsel": "tck/gk/kongre_5.webp"
  },
  {
    "no": 6,
    "baslik": "Misak-ı Millî",
    "tarih": "28 Ocak 1920",
    "metin": "Komutanım, bu kartın konusu Misak-ı Millî, yani Millî Ant. Son Osmanlı Mebusan Meclisi bu kararları 28 Ocak 1920'de İstanbul'da kabul etti ve 17 Şubat'ta dünyaya duyurdu. Bu belge, Erzurum ve Sivas kongrelerinin devamıdır ve Türk vatanının sınırlarını çizer. Görseldeki iki sütun, altı maddenin dayandığı iki fikri simgeler. Bunlar toprak bütünlüğü ve tam bağımsızlıktır. Oy sandığı halk oylamasını anlatır. Kars, Ardahan ve Batum ile Batı Trakya'nın geleceği için halkın oyuna başvurulması öngörüldü. Kopan zincirler, gelişmemizi engelleyen siyasi, adli ve mali sınırlamaların reddedildiğini gösterir. Ortadaki kaidenin boş olması, altı maddenin hiçbirinde egemenliğin millete ait olduğunun yazmadığını hatırlatır. Çünkü bu kararları alan meclis, hâlâ padişahın meclisiydi. İtilaf Devletleri bu kararlara, 16 Mart 1920'de İstanbul'u resmen işgal ederek karşılık verdi. Misak-ı Millî'yi tanıyan ilk büyük devlet ise Sovyet Rusya oldu.",
    "civi": "Misak-ı Millî sınırları ve bağımsızlığı anlatır. Egemenliğin millete ait olduğunu ise söylemez.",
    "gorsel": "tck/gk/kongre_6.webp"
  }
];

/** Sınavda birbirine karışan olaylar: konu, doğru cevap, karıştırılan. */
export const KONGRE_KARISAN: [string, string, string][] = [
  [
    "Millî Mücadele'nin amacı ve yöntemi",
    "Amasya Genelgesi",
    "Sivas Kongresi"
  ],
  [
    "Millî egemenliğe giden ilk adım",
    "Amasya Genelgesi",
    "Erzurum Kongresi"
  ],
  [
    "Manda ve himayenin ilk kez reddi",
    "Erzurum Kongresi",
    "Sivas Kongresi"
  ],
  [
    "Manda ve himayenin kesin olarak reddi",
    "Sivas Kongresi",
    "Erzurum Kongresi"
  ],
  [
    "Geçici hükûmetten ilk kez söz edilmesi",
    "Erzurum Kongresi",
    "Amasya Görüşmeleri"
  ],
  [
    "Cemiyetlerin tek çatıda birleşmesi",
    "Sivas Kongresi",
    "Erzurum Kongresi"
  ],
  [
    "İstanbul'un Temsil Heyeti'ni tanıması",
    "Amasya Görüşmeleri",
    "Amasya Genelgesi"
  ]
];

export const KONGRE_SORULARI: KonuSoru[] = [
  {
    "id": "GK-KNG-001",
    "kart": 3,
    "soru": "Millî Mücadele döneminde manda ve himayenin kabul edilemeyeceği ilk kez aşağıdakilerden hangisinde karara bağlanmıştır?",
    "siklar": [
      "Havza Genelgesi",
      "Amasya Genelgesi",
      "Erzurum Kongresi",
      "Sivas Kongresi",
      "Amasya Görüşmeleri"
    ],
    "dogru": 2,
    "aciklama": "Manda ve himaye ilk kez Erzurum Kongresi'nde reddedildi. Sivas Kongresi aynı kararı bütün yurt adına, kesin olarak tekrarladı. Amasya Genelgesi'nde ise manda ve himaye konusu geçmez.",
    "kaynak": "Erzurum Kongresi, 23 Temmuz - 7 Ağustos 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-002",
    "kart": 2,
    "soru": "Aşağıdakilerden hangisi Amasya Genelgesi'nde yer alan ifadelerden biri değildir?",
    "siklar": [
      "Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.",
      "Manda ve himaye kabul olunamaz.",
      "İstanbul Hükûmeti üstlendiği sorumluluğu yerine getirememektedir.",
      "Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.",
      "Sivas'ta millî bir kongre toplanacaktır."
    ],
    "dogru": 1,
    "aciklama": "Manda ve himayenin reddi Amasya Genelgesi'nde yoktur, ilk kez Erzurum Kongresi'nde karara bağlanmıştır. Öbür dört ifade genelgenin kararlarıdır.",
    "kaynak": "Amasya Genelgesi, 22 Haziran 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-003",
    "kart": 4,
    "soru": "Yurdun farklı yerlerinde birbirinden ayrı çalışan millî cemiyetler aşağıdakilerden hangisinde tek çatı altında birleştirilmiştir?",
    "siklar": [
      "Sivas Kongresi",
      "Erzurum Kongresi",
      "Amasya Görüşmeleri",
      "Havza Genelgesi",
      "Son Osmanlı Mebusan Meclisi"
    ],
    "dogru": 0,
    "aciklama": "Cemiyetler Sivas Kongresi'nde Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adıyla birleştirildi. Böylece direniş tek elden yönetilmeye başlandı.",
    "kaynak": "Sivas Kongresi, 4-11 Eylül 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-004",
    "kart": 6,
    "soru": "Aşağıdakilerden hangisi Misak-ı Millî kararları arasında yer almaz?",
    "siklar": [
      "Batı Trakya'nın geleceğinin halk oyuyla belirlenmesi",
      "Kars, Ardahan ve Batum için halk oyuna başvurulması",
      "Siyasi, adli ve mali sınırlamaların reddedilmesi",
      "Vatan topraklarının bölünmez bir bütün olması",
      "Egemenliğin millete ait olduğunun belirtilmesi"
    ],
    "dogru": 4,
    "aciklama": "Misak-ı Millî'nin altı maddesinden hiçbirinde egemenliğin millete ait olduğu yazmaz. Çünkü bu kararları alan meclis padişahın meclisiydi. Belge, toprak bütünlüğünü ve tam bağımsızlığı anlatır.",
    "kaynak": "Misak-ı Millî, 28 Ocak 1920",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-005",
    "kart": 5,
    "soru": "İstanbul Hükûmeti'nin Temsil Heyeti'ni resmen tanıdığı anlamına gelen gelişme aşağıdakilerden hangisidir?",
    "siklar": [
      "Amasya Genelgesi",
      "Erzurum Kongresi",
      "Sivas Kongresi",
      "Amasya Görüşmeleri",
      "Misak-ı Millî'nin kabulü"
    ],
    "dogru": 3,
    "aciklama": "İstanbul Hükûmeti, Bahriye Nazırı Salih Paşa'yı Amasya'ya gönderip Temsil Heyeti ile masaya oturdu. Bir tarafla resmen görüşmek, o tarafı tanımak demektir.",
    "kaynak": "Amasya Görüşmeleri, 20-22 Ekim 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-006",
    "kart": 1,
    "soru": "Mustafa Kemal Paşa'nın Samsun'a çıktıktan sonra halka ilk seslenişi sayılan ve İzmir'in işgaline karşı mitingler yapılmasını isteyen belge aşağıdakilerden hangisidir?",
    "siklar": [
      "Havza Genelgesi",
      "Amasya Genelgesi",
      "Erzurum Kongresi Beyannamesi",
      "Sivas Kongresi Beyannamesi",
      "Misak-ı Millî"
    ],
    "dogru": 0,
    "aciklama": "Havza Genelgesi 28 Mayıs 1919'da yayımlandı. Amacı, İzmir'in işgaline gösterilen dağınık tepkileri birleştirmekti. Bunun için bütün yurtta miting yapılması istendi.",
    "kaynak": "Havza Genelgesi, 28 Mayıs 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-007",
    "kart": 3,
    "soru": "Millî Mücadele'de, İstanbul Hükûmeti vatanı koruyamazsa geçici bir hükûmet kurulacağı ilk kez aşağıdakilerden hangisinde kararlaştırılmıştır?",
    "siklar": [
      "Havza Genelgesi",
      "Erzurum Kongresi",
      "Sivas Kongresi",
      "Amasya Görüşmeleri",
      "Misak-ı Millî"
    ],
    "dogru": 1,
    "aciklama": "Geçici hükûmet düşüncesi ilk kez Erzurum Kongresi'nde karara bağlandı. Bu hükûmetin üyelerini kongre seçecekti. Kongre toplanmamışsa seçimi Temsil Heyeti yapacaktı.",
    "kaynak": "Erzurum Kongresi, 23 Temmuz - 7 Ağustos 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-008",
    "kart": 2,
    "soru": "\"Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.\" Millî Mücadele'nin yöntemini açıklayan bu ifade aşağıdakilerden hangisinde yer alır?",
    "siklar": [
      "Havza Genelgesi",
      "Erzurum Kongresi kararları",
      "Amasya Görüşmeleri",
      "Misak-ı Millî",
      "Amasya Genelgesi"
    ],
    "dogru": 4,
    "aciklama": "Bu ifade Amasya Genelgesi'ndedir. Kurtuluşun padişahtan ya da hükûmetten değil milletten geleceğini söylediği için millî egemenliğe giden ilk adım sayılır.",
    "kaynak": "Amasya Genelgesi, 22 Haziran 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-009",
    "kart": 3,
    "soru": "Erzurum Kongresi ile ilgili aşağıdakilerden hangisi söylenemez?",
    "siklar": [
      "Doğu illerini Ermeni tehlikesine karşı korumak için toplanmıştır.",
      "Aldığı kararlar bütün vatanı ilgilendirdiği için kararları bakımından millîdir.",
      "Bütün yurttan gelen temsilcilerle toplandığı için toplanışı bakımından millîdir.",
      "Dokuz kişilik bir Temsil Heyeti seçmiştir.",
      "Millî sınırlar içindeki vatanın bir bütün olduğunu kabul etmiştir."
    ],
    "dogru": 2,
    "aciklama": "Erzurum Kongresi'ni doğu illeri topladı, bu yüzden toplanışı bakımından bölgeseldir. Kararları ise bütün vatanı ilgilendirdiği için millîdir. Hem toplanışı hem kararları bakımından millî olan kongre Sivas'tır.",
    "kaynak": "Erzurum Kongresi, 23 Temmuz - 7 Ağustos 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-010",
    "kart": 4,
    "soru": "Sivas Kongresi'nde manda konusunun yeniden tartışılmasının nedeni aşağıdakilerden hangisidir?",
    "siklar": [
      "Erzurum Kongresi'nin manda ve himayeyi kabul etmiş olması",
      "Amasya Genelgesi'nin bu konuda karar alınmasını istemesi",
      "Salih Paşa'nın İstanbul adına manda önerisi getirmesi",
      "Bazı delegelerin ülkenin zayıflığını gerekçe göstererek Amerikan mandasını önermesi",
      "Mebusan Meclisi'nin mandayı kabul etmiş olması"
    ],
    "dogru": 3,
    "aciklama": "Erzurum'da manda zaten reddedilmişti. Ancak Sivas'ta bazı delegeler Amerikan mandasını öneren bir önerge verdi. Kongre öneriyi tartıştı ve manda ile himayeyi reddetti.",
    "kaynak": "Sivas Kongresi, 4-11 Eylül 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-011",
    "kart": 5,
    "soru": "Amasya Görüşmeleri'nde Temsil Heyeti adına Mustafa Kemal Paşa'nın karşısında, İstanbul Hükûmeti'ni temsil eden kişi aşağıdakilerden hangisidir?",
    "siklar": [
      "Damat Ferit Paşa",
      "Bahriye Nazırı Salih Paşa",
      "Sadrazam Ali Rıza Paşa",
      "Kâzım Karabekir Paşa",
      "Elazığ Valisi Ali Galip"
    ],
    "dogru": 1,
    "aciklama": "Damat Ferit Paşa istifa edince yerine Ali Rıza Paşa hükûmeti kuruldu. Yeni hükûmet, Amasya'ya Bahriye Nazırı Salih Paşa'yı gönderdi.",
    "kaynak": "Amasya Görüşmeleri, 20-22 Ekim 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-012",
    "kart": 6,
    "soru": "Misak-ı Millî aşağıdakilerden hangisi tarafından kabul edilmiştir?",
    "siklar": [
      "Son Osmanlı Mebusan Meclisi",
      "Sivas Kongresi",
      "Temsil Heyeti",
      "Erzurum Kongresi",
      "Türkiye Büyük Millet Meclisi"
    ],
    "dogru": 0,
    "aciklama": "Misak-ı Millî, 28 Ocak 1920'de İstanbul'da toplanan Son Osmanlı Mebusan Meclisi tarafından kabul edildi. Türkiye Büyük Millet Meclisi o tarihte henüz açılmamıştı.",
    "kaynak": "Misak-ı Millî, 28 Ocak 1920",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-013",
    "kart": 4,
    "soru": "I. Manda ve himaye reddedilmiştir. II. Toplanışı bakımından millîdir. III. Mustafa Kemal Paşa başkanlık etmiştir. Yukarıdaki bilgilerden hangileri hem Erzurum Kongresi hem de Sivas Kongresi için doğrudur?",
    "siklar": [
      "Yalnız I",
      "Yalnız II",
      "I ve II",
      "I ve III",
      "I, II ve III"
    ],
    "dogru": 3,
    "aciklama": "İki kongre de manda ve himayeyi reddetti ve ikisine de Mustafa Kemal Paşa başkanlık etti. Toplanışı bakımından millî olan ise yalnız Sivas Kongresi'dir, Erzurum bölgesel toplanmıştır.",
    "kaynak": "Sivas Kongresi, 4-11 Eylül 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-014",
    "kart": 6,
    "soru": "İtilaf Devletleri'nin Misak-ı Millî'nin kabul edilmesine gösterdiği tepki aşağıdakilerden hangisidir?",
    "siklar": [
      "İzmir'i Yunanistan'a işgal ettirmeleri",
      "Mondros Ateşkes Antlaşması'nı imzalatmaları",
      "İstanbul'u resmen işgal etmeleri",
      "Sivas Kongresi'ni dağıtmaya çalışmaları",
      "Damat Ferit Paşa'yı istifa ettirmeleri"
    ],
    "dogru": 2,
    "aciklama": "İtilaf Devletleri 16 Mart 1920'de İstanbul'u resmen işgal etti. Öbür olayların hepsi Misak-ı Millî'den önce yaşandı.",
    "kaynak": "Misak-ı Millî, 28 Ocak 1920",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-015",
    "kart": 4,
    "soru": "Temsil Heyeti'nin doğu illeri yerine bütün vatanı temsil etmeye başlaması aşağıdakilerden hangisiyle gerçekleşmiştir?",
    "siklar": [
      "Havza Genelgesi",
      "Amasya Genelgesi",
      "Erzurum Kongresi",
      "Amasya Görüşmeleri",
      "Sivas Kongresi"
    ],
    "dogru": 4,
    "aciklama": "Temsil Heyeti Erzurum'da doğu illerini temsil etmek için kuruldu. Sivas Kongresi bu ifadeyi değiştirdi ve heyet bütün vatanı temsil etmeye başladı.",
    "kaynak": "Sivas Kongresi, 4-11 Eylül 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-016",
    "kart": 1,
    "soru": "Aşağıdakilerden hangisi Havza Genelgesi'nde istenenlerden biridir?",
    "siklar": [
      "Sivas'ta millî bir kongre toplanması",
      "Komutanların orduları dağıtmaması",
      "Geçici bir hükûmet kurulması",
      "Mebusan Meclisi'nin Anadolu'da toplanması",
      "Millî cemiyetlerin tek ad altında birleştirilmesi"
    ],
    "dogru": 1,
    "aciklama": "Havza Genelgesi halktan miting yapmasını, komutanlardan da orduları dağıtmamasını istedi. Sivas'ta kongre toplanmasını isteyen belge Amasya Genelgesi'dir.",
    "kaynak": "Havza Genelgesi, 28 Mayıs 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-017",
    "kart": 5,
    "soru": "Aşağıda Millî Mücadele'nin hazırlık döneminden dört gelişme verilmiştir. I. Amasya Görüşmeleri yapılmıştır. II. Erzurum Kongresi toplanmıştır. III. Amasya Genelgesi yayımlanmıştır. IV. Sivas Kongresi toplanmıştır. Bu gelişmelerin oluş sırası aşağıdakilerden hangisidir?",
    "siklar": [
      "I, III, II, IV",
      "II, III, IV, I",
      "III, I, II, IV",
      "III, IV, II, I",
      "III, II, IV, I"
    ],
    "dogru": 4,
    "aciklama": "Amasya Genelgesi Haziran 1919'da yayımlandı. Erzurum Kongresi temmuzda, Sivas Kongresi eylülde, Amasya Görüşmeleri ekimde yapıldı.",
    "kaynak": "Amasya Görüşmeleri, 20-22 Ekim 1919",
    "zorluk": "orta"
  },
  {
    "id": "GK-KNG-018",
    "kart": 6,
    "soru": "Misak-ı Millî'yi tanıyan ilk büyük devlet aşağıdakilerden hangisidir?",
    "siklar": [
      "Sovyet Rusya",
      "Fransa",
      "İtalya",
      "İngiltere",
      "Amerika Birleşik Devletleri"
    ],
    "dogru": 0,
    "aciklama": "Misak-ı Millî'yi tanıyan ilk büyük devlet Sovyet Rusya oldu. Bu tanıma, 16 Mart 1921'de imzalanan Moskova Antlaşması ile gerçekleşti.",
    "kaynak": "Misak-ı Millî, 28 Ocak 1920",
    "zorluk": "orta"
  }
];
