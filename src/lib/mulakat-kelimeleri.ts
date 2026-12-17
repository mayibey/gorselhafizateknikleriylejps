/**
 * SES TANIMA KELİME LİSTESİ (17 Ara 2026, başkan: "60 kelime az, bayağı bir şey yap").
 * Fırat: "MEBS diyorum MEB yazıyor, teğmen diyorum teyim yazdı". Telefonun ses tanımasına bu kelimelerin
 * geçebileceği söylenir (Android 13+ ve iPhone). Liste yalnız ipucudur, yanlış kelime eklemek zarar vermez.
 */
const RUTBE = [
  'rütbe', 'er', 'erbaş', 'onbaşı', 'çavuş', 'uzman çavuş', 'uzman onbaşı', 'uzman erbaş', 'uzman jandarma', 'sözleşmeli er', 'sözleşmeli erbaş',
  'astsubay', 'astsubay çavuş', 'astsubay üstçavuş', 'astsubay başçavuş', 'astsubay kıdemli başçavuş', 'astsubay kıdemli üstçavuş', 'üstçavuş', 'başçavuş',
  'kıdemli başçavuş', 'kıdemli üstçavuş', 'subay', 'asteğmen', 'teğmen', 'üsteğmen', 'yüzbaşı', 'binbaşı', 'yarbay', 'albay', 'tuğgeneral', 'tümgeneral',
  'korgeneral', 'orgeneral', 'general', 'amiral', 'tuğamiral', 'tümamiral', 'koramiral', 'oramiral', 'sözleşmeli subay', 'sözleşmeli astsubay', 'muvazzaf',
  'yedek subay', 'harbiyeli', 'öğrenci', 'kursiyer', 'mezun', 'kıdem', 'terfi', 'kıta', 'kadro', 'atama', 'tayin', 'nasp',
];
const BIRLIK = [
  'Jandarma', 'Jandarma Genel Komutanlığı', 'Sahil Güvenlik', 'Sahil Güvenlik Komutanlığı', 'İçişleri Bakanlığı', 'Milli Savunma Bakanlığı', 'Türk Silahlı Kuvvetleri',
  'TSK', 'Kara Kuvvetleri', 'Hava Kuvvetleri', 'Deniz Kuvvetleri', 'Genelkurmay', 'Emniyet', 'polis', 'bekçi', 'köy korucusu', 'güvenlik korucusu',
  'karakol', 'karakol komutanı', 'karakol komutan yardımcısı', 'jandarma karakol komutanlığı', 'ilçe jandarma komutanlığı', 'il jandarma komutanlığı',
  'bölge komutanlığı', 'jandarma bölge komutanlığı', 'asayiş komutanlığı', 'tim', 'tim komutanı', 'takım', 'takım komutanı', 'manga', 'manga komutanı',
  'bölük', 'bölük komutanı', 'tabur', 'tabur komutanı', 'alay', 'tugay', 'tümen', 'kolordu', 'ordu', 'karargâh', 'şube', 'şube müdürü', 'kısım amiri',
  'komando', 'jandarma komando', 'JÖAK', 'JÖH', 'PÖH', 'özel harekât', 'jandarma özel harekât', 'JASAT', 'JİTEM', 'istihbarat', 'JAK', 'jandarma arama kurtarma',
  'JEMUS', 'iz sürücü köpek', 'köpek timi', 'K9', 'sınır karakolu', 'hudut', 'hudut birliği', 'sahil güvenlik botu', 'gemi', 'hücumbot', 'helikopter', 'İHA', 'SİHA',
  'Jandarma ve Sahil Güvenlik Akademisi', 'JSGA', 'Jandarma Okullar Komutanlığı', 'Astsubay Meslek Yüksekokulu', 'Jandarma Astsubay Meslek Yüksekokulu',
  'Harp Okulu', 'Kara Harp Okulu', 'Polis Akademisi', 'MSÜ', 'Milli Savunma Üniversitesi', 'eğitim merkezi', 'Foça', 'Beytepe', 'Gölbaşı',
];
const BRANS = [
  'branş', 'MEBS', 'muhabere', 'muhabere elektronik', 'muhabere elektronik ve bilgi sistemleri', 'bilgi sistemleri', 'siber', 'siber güvenlik', 'yazılım',
  'telsiz', 'kripto', 'kriptolu haberleşme', 'haberleşme', 'personel', 'personel branşı', 'maliye', 'muhasebe', 'ikmal', 'lojistik', 'levazım', 'bakım',
  'ikmal bakım', 'motorlu araç', 'ulaştırma', 'havacılık', 'pilot', 'teknisyen', 'helikopter teknisyeni', 'harita', 'topografya', 'sağlık', 'hemşire',
  'sıhhiye', 'paramedik', 'veteriner', 'bando', 'müzik', 'spor', 'beden eğitimi', 'istihkâm', 'mühendis', 'elektrik', 'elektronik', 'makine', 'inşaat',
  'adli', 'olay yeri inceleme', 'kriminal', 'kriminal laboratuvar', 'parmak izi', 'balistik', 'trafik', 'trafik jandarması', 'asayiş', 'çevre', 'doğa koruma',
  'kaçakçılık', 'göç', 'düzensiz göç', 'narkotik', 'uyuşturucu', 'terörle mücadele', 'bomba imha', 'EYP', 'mayın', 'piyade', 'topçu', 'zırhlı', 'tank',
];
const GOREV = [
  'görev', 'görev yeri', 'nöbet', 'nöbetçi', 'devriye', 'devriye görevi', 'operasyon', 'arama', 'tarama', 'kontrol noktası', 'yol kontrolü', 'uygulama noktası',
  'ihbar', 'olay yeri', 'şüpheli', 'zanlı', 'sanık', 'mağdur', 'tanık', 'ifade', 'tutanak', 'gözaltı', 'yakalama', 'arama kararı', 'savcı', 'Cumhuriyet savcısı',
  'hâkim', 'mahkeme', 'kaymakam', 'vali', 'muhtar', 'köy', 'mahalle', 'kırsal', 'ilçe', 'il', 'aile içi şiddet', 'kadına şiddet', 'KADES', 'kayıp çocuk',
  'kayıp şahıs', 'trafik kazası', 'yangın', 'deprem', 'sel', 'afet', 'AFAD', 'arama kurtarma', 'ilk yardım', 'tahliye', 'toplantı ve gösteri yürüyüşü',
  'kalabalık', 'çevik kuvvet', 'güvenlik', 'emniyet', 'kamu düzeni', 'halkla ilişkiler', 'vatandaş', 'güven', 'emir', 'emir komuta', 'emir komuta zinciri',
  'amir', 'ast', 'üst', 'disiplin', 'disiplin cezası', 'askeri disiplin', 'hiyerarşi', 'tekmil', 'selam', 'içtima', 'brifing', 'rapor', 'yazışma', 'resmî yazı',
  'izin', 'sevk', 'lojman', 'nöbet değişimi', 'mesai', 'personel yönetimi', 'liderlik', 'lider', 'ekip', 'ekip çalışması', 'takım çalışması', 'motivasyon',
  'moral', 'sorumluluk', 'inisiyatif', 'karar', 'planlama', 'koordinasyon', 'iletişim', 'kriz', 'kriz yönetimi', 'stres', 'empati', 'özveri', 'fedakârlık',
  'vatan', 'millet', 'bayrak', 'şehit', 'gazi', 'şehit ailesi', 'gazi ailesi', 'yemin', 'üniforma', 'silah', 'tüfek', 'tabanca', 'mühimmat', 'telsiz konuşması',
];
const MULAKAT = [
  'mülakat', 'komisyon', 'komisyon başkanı', 'komisyon üyesi', 'sözlü sınav', 'yazılı sınav', 'JSPS', 'KPSS', 'ALES', 'YDS', 'YÖKDİL', 'fiziki yeterlilik',
  'sağlık raporu', 'güvenlik soruşturması', 'arşiv araştırması', 'özgeçmiş', 'kendimi tanıtayım', 'komutanım', 'sayın komisyon', 'efendim', 'hazır ol', 'rahat',
  'üniversite', 'lisans', 'ön lisans', 'yüksek lisans', 'fakülte', 'bölüm', 'meslek yüksekokulu', 'mezuniyet', 'diploma', 'not ortalaması', 'staj', 'sertifika',
  'yabancı dil', 'İngilizce', 'Arapça', 'Rusça', 'Almanca', 'hobi', 'kitap', 'spor', 'futbol', 'basketbol', 'voleybol', 'yüzme', 'koşu', 'satranç', 'gönüllü',
  'sivil toplum', 'aile', 'eşim', 'çocuğum', 'annem', 'babam', 'kardeşim', 'memleketim', 'askerlik', 'askerliğimi', 'kısa dönem', 'uzun dönem', 'bedelli',
];
const MEVZUAT = [
  'Anayasa', 'Türk Ceza Kanunu', 'TCK', 'Ceza Muhakemesi Kanunu', 'CMK', 'Jandarma Teşkilat Görev ve Yetkileri Kanunu', '2803', 'Sahil Güvenlik Kanunu',
  '2692', 'Polis Vazife ve Salahiyet Kanunu', 'PVSK', '2559', 'Devlet Memurları Kanunu', '657', 'Türk Silahlı Kuvvetleri Personel Kanunu', '926',
  'Disiplin Kanunu', '6413', 'Askeri Ceza Kanunu', '1632', 'İç Hizmet Kanunu', '211', 'İç Hizmet Yönetmeliği', '5442', 'İl İdaresi Kanunu', 'Köy Kanunu', '442',
  'Kabahatler Kanunu', '5326', 'Karayolları Trafik Kanunu', '2918', 'Terörle Mücadele Kanunu', '3713', 'Kaçakçılıkla Mücadele Kanunu', '5607',
  'Toplantı ve Gösteri Yürüyüşleri Kanunu', '2911', 'Ateşli Silahlar Kanunu', '6136', 'Kişisel Verilerin Korunması Kanunu', 'KVKK', '6698', 'Bilgi Edinme',
  '4982', 'Elektronik Haberleşme Kanunu', '5809', 'Türk Medeni Kanunu', 'Ailenin Korunması', '6284', 'Göç İdaresi', 'Yabancılar ve Uluslararası Koruma',
  '6458', 'Kamu Mali Yönetimi', '5018', 'Kamu İhale Kanunu', '4734', 'Taşınır Mal Yönetmeliği', 'Harcama Belgeleri Yönetmeliği', 'yönetmelik', 'yönerge',
  'genelge', 'Cumhurbaşkanlığı kararnamesi', 'kanun hükmünde kararname', 'madde', 'fıkra', 'bent', 'Resmî Gazete', 'yürürlük', 'insan hakları',
  'Avrupa İnsan Hakları Sözleşmesi', 'hukukun üstünlüğü', 'masumiyet karinesi', 'orantılılık', 'zor kullanma', 'silah kullanma yetkisi', 'meşru müdafaa',
];
const TARIH = [
  'Atatürk', 'Mustafa Kemal', 'Gazi Mustafa Kemal Atatürk', 'Atatürk ilkeleri', 'Atatürkçülük', 'cumhuriyetçilik', 'milliyetçilik', 'halkçılık', 'devletçilik',
  'laiklik', 'inkılapçılık', 'Kurtuluş Savaşı', 'Milli Mücadele', 'Çanakkale', 'Çanakkale Savaşı', 'Sakarya', 'Sakarya Meydan Muharebesi', 'Büyük Taarruz',
  'Dumlupınar', 'İnönü', 'Birinci İnönü', 'İkinci İnönü', 'Kütahya Eskişehir', 'Samsun', '19 Mayıs', 'Amasya Genelgesi', 'Erzurum Kongresi', 'Sivas Kongresi',
  'Misakı Milli', 'TBMM', 'Türkiye Büyük Millet Meclisi', '23 Nisan', '29 Ekim', '30 Ağustos', 'Lozan', 'Lozan Antlaşması', 'Mudanya', 'Sevr', 'Mondros',
  'saltanatın kaldırılması', 'halifeliğin kaldırılması', 'Tevhidi Tedrisat', 'harf inkılabı', 'soyadı kanunu', 'kadınlara seçme ve seçilme hakkı', 'Nutuk',
  'Gençliğe Hitabe', 'Kuvayı Milliye', 'Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti', 'İsmet İnönü', 'Fevzi Çakmak', 'Kazım Karabekir', 'Türk milleti',
  '15 Temmuz', 'darbe girişimi', 'FETÖ', 'PKK', 'DEAŞ', 'terör örgütü', 'NATO', 'Birleşmiş Milletler', 'Avrupa Birliği', 'Kıbrıs', 'Azerbaycan', 'Karabağ',
  'Suriye', 'Irak', 'Ege', 'Doğu Akdeniz', 'Mavi Vatan', 'savunma sanayii', 'ASELSAN', 'ROKETSAN', 'Baykar', 'Bayraktar', 'Akıncı', 'KAAN', 'Altay', 'milli teknoloji',
];
export const MULAKAT_KELIMELERI = [...new Set([...RUTBE, ...BIRLIK, ...BRANS, ...GOREV, ...MULAKAT, ...MEVZUAT, ...TARIH])];
