/**
 * MÜLAKAT CEVAP DEĞERLENDİRMESİ (16 Ara 2026, başkan: kişi kendini puanlamasın, sistem "güçlü yanların bu,
 * eksik yanların bu, bunları da söylersen daha güzel olur" desin). Cihazda çalışır, cevap sunucuya gitmez.
 * Anlamı DEĞİL sözü ve sesi ölçer. Bilgi sorusunda (noktalar dolu) puan beklenen noktalardan gelir: "Cevap puanı".
 * Kişisel soruda doğru cevap olmadığı için yalnız anlatış ölçülür ve adı "Anlatım puanı"dır; yazı yoksa
 * (eski sürümde yalnız kayıt) puan verilmez, sesten ölçülen süre ve duraklama söylenir. Saf fonksiyon.
 */
import type { KonusmaKarnesi } from './mulakat-karne';
import type { SesOlcumu } from './ses-olcumu';

export type Nokta = { ad: string; kok: string };
export type CevapPuani = {
  toplam: number | null;
  etiket: 'Cevap puanı' | 'Anlatım puanı';
  soz: string;
  guclu: string[];
  eksik: string[];
  /** "Bunları da söylersen daha güzel olur." */
  ekle: string[];
  /** Yapay zekâ kaydı dinleyerek verdi (lib/mulakat-dinle). */
  dinlendi?: boolean;
  /** Konuşma karnesi (premium'da gösterilir). */
  karne?: KonusmaKarnesi | null;
  /**
   * 18 Ara (başkan): "bilmiyorum" diyene "Bu kadar mı? Biraz daha açar mısın?" sorulmaz; uygunsuz ya da dalga geçen
   * cevapta komisyon mülakatı bitirir. Akış bu işarete bakar.
   */
  /** deniyor: "bilmiyorum" dedi ama bir şeyler eklemeye çalıştı; komisyon "biraz daha açar mısın" der. */
  durum?: 'bilmiyor' | 'uygunsuz' | 'deniyor';
};

const DOLGU = new Set(['şey', 'yani', 'işte', 'hani', 'falan', 'filan', 'ııı', 'ıı', 'eee', 'ee', 'ımm', 'hmm']);
const KARARSIZ = /(^| )(galiba|sanırım|herhalde|emin değilim|gibi bir şey|bilmiyorum|bilmem|ne bileyim)(?= |$)/g;
const GEREKCE = /(çünkü|bu yüzden|bu nedenle|bundan dolayı|bu sebeple|nedeni|sebebi|sayesinde|dolayısıyla|amacıyla|([ıiuü](ğı|ği|ğu|ğü)|[dt][ıiuü]ğ[ıiuü]m|m[ae]k) için)/;
const ORNEK = /(örneğin|mesela|örnek olarak|bir gün|geçen (yıl|sene|ay|hafta))/;
/** Geçmiş zaman anlatımı (yaptım, gördüm) yaşanmış olaya işaret eder. */
const YASANMIS = /[dt][ıiuü][mk]$/; // yaptım, taşıdık (18 Ara: çoğul anlatım sayılmıyordu)
const YASANMIS_DEGIL = new Set(['yardım', 'adım', 'tüm', 'artık', 'dik', 'tık', 'üstündük']);
/** "Açmadım", "açardım" yaşanmış olay değildir (17 Ara: saçma cevap "örnek anlattın" sayılıyordu). */
const YASANMIS_OLUMSUZ = /(m[ae][dt][ıiuü][mk]|[ae]r[dt][ıiuü][mk]|m[ae]z[dt][ıiuü][mk])$/;
/** Cevabın 4'lü kelime dizilerinin kaçı örnek cevapta da geçiyor (0-1). Kopya ve ezber okumayı yakalar. */
function ornekBenzerligi(cevap: string[], ornek: string): number {
  const o = kelimeler(ornek);
  if (cevap.length < 8 || o.length < 8) return 0;
  const dizi = (l: string[]) => l.slice(0, -3).map((_, i) => l.slice(i, i + 4).join(' '));
  const oSet = new Set(dizi(o));
  const c = dizi(cevap);
  return c.filter((x) => oSet.has(x)).length / c.length;
}

const duz = (m: string) =>
  m.toLocaleLowerCase('tr').replace(/[’'`]/g, '').replace(/[^a-zçğıöşüâîû0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const kelimeler = (m: string) => (duz(m) ? duz(m).split(' ') : []);
export const kelimeSay = (m: string) => kelimeler(m).length;
/**
 * Ünsüz yumuşaması (18 Ara emülatör: "birliğini" "birlik" sayılmıyordu, doğru cevap 0 aldı): iki taraf da aynı biçime çevrilir.
 */
const yumusak = (m: string) => m.replace(/ğ/g, 'k').replace(/b/g, 'p').replace(/c/g, 'ç').replace(/d/g, 't');
const gecer = (metin: string, kok: string) => kok.split('|').some((k) => ` ${yumusak(metin)} `.includes(` ${yumusak(k)}`));
/** Konu bağı için sayılmayan sık sözler. */
const BAG_DISI = new Set('bunu bunun için daha olan olarak gibi kadar ama veya şimdi sonra önce bence benim bana beni kendi kendimi kendime çünkü sadece hemen gerçek gerekir değil bütün herkes zaman şekilde nasıl neden niçin nedir nelerdir olur olursa ediyorum yaparım ederim ettim yaptım oldu olduğu olduğunu olmak etmek yapmak böyle şöyle diye ayrıca hiçbir hiç biri birini birinin birlikte sence senin seni sana yani zaten'.split(' '));
const bagKoku = (m: string) => new Set(kelimeler(m).filter((w) => w.length >= 4 && !BAG_DISI.has(w)).map((w) => yumusak(w).slice(0, 4)));
const virgul = (n: number) => n.toFixed(1).replace('.', ',').replace(',0', '');

/** Küfür, cinsellik, hakaret. Kelime başından aranır ("götür", "sikke" gibi masum sözler tutulmaz). */
// 18 Ara deneme: 'seks\S*' masum 'seksen, seksiyon, seksek'i yakalıyordu, kesin biçimler yazıldı.
const UYGUNSUZ = /(^| )(amk|aq|amına|amina|amcık|amcik|siktir\S*|sikerim|sikeyim|sikiş\S*|sikis\S*|sikt\S*|sikim\S*|orospu\S*|piç|pic|yarra\S*|taşak\S*|taşşak\S*|tasak\S*|göt|götü|götün|götünü|götten|seks|seksi|seksüel\S*|sekse|seksle|seksten|sex|sevişme\S*|sevişti\S*|porno\S*|kaltak\S*|ibne\S*|pezevenk\S*|gavat\S*|kerhane\S*|fahişe\S*|şerefsiz\S*|şerefsız|puşt\S*|yavşak\S*|gerizekalı\S*|salak mısın|mal mısın|ananı|anana|ananın|bacını|dangalak\S*|aptal mısın|aptalsın|ahmak mısın|dalga geçiyorum|şaka yapıyorum)(?= |$)/;
/** Cevap yerine "bilmiyorum" ya da "geç" demek. Kısa cevapta aranır; uzun cevabın içindeki "bilmiyorum" sayılmaz. */
const BILMIYOR = /(^| )(bilmiyor\S*|bilemiyor\S*|hatırlamıyor\S*|hatırlayamıyor\S*|aklıma gelmiyor|fikrim yok|bilgim yok|bilmem|emin değilim|pas|pas geçiyorum|cevap veremeyeceğim|cevap veremem)(?= |$)/;

/** Kısa "bilmiyorum, hatırlamıyorum, pas" cevabı. */
export const bilmiyorMu = (m: string) => kelimeler(m).length > 0 && kelimeler(m).length <= 8 && BILMIYOR.test(duz(m)) && bilmiyorSonrasi(m).length < 2;
/** "Bilmiyorum" ve nezaket sözleri çıkınca kalan kelimeler: iki ve fazlası, kişinin bir şey söylemeye çalıştığını gösterir. */
const BOS_SOZ = new Set('bilmiyorum bilmiyorum bilemiyorum hatırlamıyorum hatırlayamıyorum aklıma gelmiyor fikrim yok bilgim yok bir bilmem emin değilim pas geçiyorum cevap veremeyeceğim veremem komutanım komutan efendim açıkçası maalesef şu an şuan bunu bu konuyu konuda konuyla ben de ki ama yani şey işte hani tam olarak pek'.split(' '));
const bilmiyorSonrasi = (m: string) => kelimeler(m).filter((w) => !BOS_SOZ.has(w) && !/^(bilmiyor|bilemiyor|hatırla|emin)/.test(w));
/** "Bilmiyorum ama ..." deyip bir şey eklemeye çalışan. */
export const deniyorMu = (m: string) => BILMIYOR.test(duz(m)) && bilmiyorSonrasi(m).length >= 2 && kelimeler(m).length <= 25;

/** Değerlendirecek bir şey yoksa (ne yazı ne ses ölçümü) null döner. */
export function cevabiPuanla(cevap: string, noktalar: Nokta[], olcum: SesOlcumu | null, ornek = '', soru = ''): CevapPuani | null {
  const m = duz(cevap);
  const l = kelimeler(cevap);
  const n = l.length;
  const bilgi = noktalar.length > 0;
  // "Kısa kes. Bir cümleyle özetle." diyen komisyona kısa cevap vermek doğrudur; kısalık cezası uygulanmaz.
  const ozetIstendi = soru.startsWith('Kısa kes');
  const ekleBilgi = noktalar.map((x) => x.ad.charAt(0).toLocaleUpperCase('tr') + x.ad.slice(1));
  if (n > 0 && UYGUNSUZ.test(m))
    return {
      toplam: 0,
      etiket: bilgi ? 'Cevap puanı' : 'Anlatım puanı',
      soz: 'Bu cevap mülakatın ciddiyetine uymuyor. Gerçek komisyon böyle bir cevapta adayı eleyebilir. Bir kez daha olursa mülakat biter.',
      guclu: [],
      eksik: ['Uygunsuz ya da şaka yollu bir söz kullandın. Komisyonun karşısında her cevap ciddi ve saygılı olmalı.'],
      ekle: ekleBilgi,
      durum: 'uygunsuz',
    };
  if (bilmiyorMu(cevap))
    return {
      toplam: 0,
      etiket: bilgi ? 'Cevap puanı' : 'Anlatım puanı',
      soz: bilgi ? 'Bilmediğini dürüstçe söyledin. Bu soruyu örnek cevaptan çalış.' : 'Bu soruya cevap vermedin. Örnek cevaba bak, kendi cümlelerinle hazırla.',
      guclu: ['Bilmediğin bir şeyi uydurmadın.'],
      eksik: [bilgi ? 'Bu soruyu bilmediğini söyledin. Komisyonda bilinmeyen soru puan kaybettirir; örnek cevaptan çalış.' : 'Bu soruya bir şey anlatmadın. Kişisel soruda komisyon mutlaka bir cevap bekler.'],
      ekle: ekleBilgi,
      durum: 'bilmiyor',
    };
  const deniyor = deniyorMu(cevap);
  // Bilgi sorusuna tek sözle de doğru cevap verilebilir ("Ağrı Dağı").
  const yazili = n >= (bilgi ? 1 : 3);
  if (!yazili && !olcum) return null;
  const guclu: string[] = [];
  const eksik: string[] = [];
  const ekle: string[] = [];
  let ceza = 0;
  const bak = (iyi: boolean, arti: string, eksi: string, puan: number) => {
    if (iyi) guclu.push(arti);
    else {
      eksik.push(eksi);
      ceza += puan;
    }
  };

  let oran = 1;
  if (yazili) {
    if (bilgi) {
      const olan = noktalar.filter((x) => gecer(m, x.kok));
      oran = olan.length / noktalar.length;
      if (olan.length) guclu.push(`Beklenen noktalardan şunlara değindin: ${olan.map((x) => x.ad).join(', ')}.`);
      ekle.push(...noktalar.filter((x) => !olan.includes(x)).map((x) => x.ad.charAt(0).toLocaleUpperCase('tr') + x.ad.slice(1)));
    } else {
      const gerekce = GEREKCE.test(`${m} `);
      const ornek = ORNEK.test(m) || l.some((k) => YASANMIS.test(k) && !YASANMIS_OLUMSUZ.test(k) && !YASANMIS_DEGIL.has(k));
      if (gerekce) guclu.push('Söylediğini bir nedene bağladın.');
      else ekle.push('Neden böyle düşündüğünü söyle. Cümlene "çünkü" diyerek devam et.');
      if (ornek) guclu.push('Yaşadığın bir olayı ya da örneği anlattın.');
      else ekle.push('Yaşadığın bir olayı tek cümleyle anlat.');
      // Kısa ve doğru cevapta ikisi birden gerekmez (kendi örneklerimizle ölçüldü); hiçbiri yoksa puan düşer.
      if (!gerekce && !ornek) ceza += 15;
    }
    if (n < 15 && !ozetIstendi) bak(false, '', `Cevabın kısa kaldı, ${n} kelime söyledin.`, bilgi ? 10 : 25);
    else bak(n <= 220, 'Cevabının uzunluğu yerinde.', `Cevabın uzadı, ${n} kelime söyledin. Komisyon sözünü kesebilir.`, 10);
    // "bir şey", "her şey", "hiçbir şey" içindeki "şey" dolgu değildir.
    const dolgu = l.filter((k, i) => DOLGU.has(k) && !(k === 'şey' && /^(bir|her|hiçbir|başka|o|bu|şu|tek|aynı)$/.test(l[i - 1] ?? '')));
    bak(dolgu.length <= 1 || dolgu.length / n <= 0.03, 'Araya boş söz katmadan konuştun.', `${dolgu.length} kez boş söz kullandın: ${[...new Set(dolgu)].join(', ')}. O an bir nefes al, sus.`, 10);
    // Aynı sözleri döndürüp durmak (17 Ara: "Açmam. Açmam gerekiyorsa..." 75 almıştı).
    const kok = l.filter((k) => k.length > 2).map((k) => k.slice(0, 4));
    if (kok.length >= 6 && new Set(kok).size / kok.length < 0.6) bak(false, '', 'Aynı sözleri tekrar edip durdun. Her cümlede yeni bir şey söyle.', 30);
    const kararsiz = [...new Set([...m.matchAll(KARARSIZ)].map((x) => x[2]))];
    if (kararsiz.length) bak(false, '', `Kararsız duran söz kullandın: ${kararsiz.join(', ')}. Emin olduğun kadarını söyle.`, 10);
  }
  if (olcum) {
    if (!yazili && !ozetIstendi) bak(olcum.konusma >= 15, `${Math.round(olcum.konusma)} saniye konuştun, süren yerinde.`, `${Math.round(olcum.konusma)} saniye konuştun, kısa kaldı. En az iki üç cümle kur.`, 0);
    if (olcum.baslama >= 5) bak(false, '', `Söze başlaman ${virgul(olcum.baslama)} saniye sürdü. İlk cümlede doğrudan cevabı ver.`, 5);
    bak(olcum.duraklama === 0, 'Uzun uzun susmadan konuştun.', `Konuşurken ${olcum.duraklama} kez uzun sustun, en uzunu ${virgul(olcum.enUzun)} saniye.`, 10);
  }

  const ilgisiz = yazili && bilgi && oran === 0;
  if (ilgisiz) {
    guclu.length = 0;
    eksik.unshift('Beklenen noktaların hiçbirine değinmedin.');
  }
  // Kopya: örnek cevabı aynen okumak ya da yapıştırmak puan getirmez (komisyon ezberi hemen anlar).
  const kopya = yazili && ornekBenzerligi(l, ornek) >= 0.5;
  if (kopya) {
    guclu.length = 0;
    eksik.unshift('Örnek cevabı aynen söyledin. Komisyon ezberi hemen anlar; aynı fikri kendi cümlelerinle anlat.');
  }
  // KONU BAĞI (18 Ara, başkan: "alakasız cevap 100 alıyor"): kişisel soruda cevap soruyla ve örnek cevapla tek ortak
  // kelime kökü bile taşımıyorsa en çok 50. Kaba bir ölçü: ilgisiz cevapların bir kısmını yakalar, doğru cevabı cezalandırmaz.
  const ref = bagKoku(`${soru} ${ornek}`);
  const bagsiz = yazili && !bilgi && !kopya && n >= 8 && ref.size >= 2 && ![...bagKoku(cevap)].some((k) => ref.has(k));
  if (bagsiz) {
    guclu.length = 0;
    eksik.unshift('Cevabın soruyla bağı zayıf kaldı. İlk cümlede doğrudan sorulana cevap ver.');
  }
  // Kişisel soruda kısa cevap yüksek puan alamaz: 15 kelimenin altı en çok 40.
  // 18 Ara deneme: zincir yüzünden kısa ve bağsız cevap 50 alıyordu (kısa cevap tavanı 40'tan yüksek). En düşük tavan geçerli.
  const tavan = kopya ? 20 : bilgi ? 100 : Math.min(bagsiz ? 50 : 100, n < 15 && !ozetIstendi ? 40 : 100);
  const toplam = !yazili ? null : Math.min(tavan, Math.max(0, Math.round(oran * 100) - ceza));
  const soz =
    toplam === null
      ? eksik.length === 0 ? 'Akıcı konuştun.' : 'Önce bunları düzelt, sonra yeniden anlat.'
      : ilgisiz ? 'Cevabın sorunun konusuna değinmedi. Örneğe bak, sonra yeniden anlat.'
      : bagsiz ? 'Cevabın sorudan uzaklaştı. Soruyu yeniden dinle, doğrudan ona cevap ver.'
      : !bilgi ? (toplam >= 95 ? 'Çok iyi anlattın. Komisyonun karşısında da böyle anlat.' : toplam >= 85 ? 'Anlatışın iyi.' : toplam >= 60 ? 'Anlatışın fena değil, eksikleri tamamla.' : 'Anlatışını toparla, sonra yeniden anlat.')
      : toplam >= 85 ? 'Çok iyi. Komisyonun karşısında da böyle anlat.' : toplam >= 65 ? 'İyi bir cevap, küçük eksikleri var.' : toplam >= 40 ? 'Temeli var, eksik kalanları tamamla.' : 'Örneğe bak, sonra yeniden anlat.';
  return { toplam, etiket: bilgi ? 'Cevap puanı' : 'Anlatım puanı', soz, guclu, eksik, ekle, ...(deniyor ? { durum: 'deniyor' as const } : {}) };
}
