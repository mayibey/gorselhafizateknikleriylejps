/**
 * SORU STANDARDI — çıkmış JSPS sınavlarından çıkarılan ölçüye göre soru denetimi/düzeltmesi.
 *
 *   node scripts/soru-standart.mjs            → RAPOR (hiçbir dosya değişmez)
 *   node scripts/soru-standart.mjs --ornek 20 → düzeltme öncesi/sonrası örnek
 *   node scripts/soru-standart.mjs --uygula   → kart-sorulari.ts + duello-sorulari.ts'i düzeltir
 *
 * ÖLÇÜ NEREDEN GELDİ (9 çıkmış sınav kitapçığı, 1.760 mevzuat sorusu — 23 Ağu 2026):
 *   · Kökte MADDE NUMARASI geçen soru oranı: %0,1 (yani PRATİKTE HİÇ).
 *     Gerçek sınav "2803 sayılı Jandarma Teşkilât, Görev ve Yetkileri Kanunu'na göre" der;
 *     "m.4/b'ye göre" ya da "Madde 6'ya göre" DEMEZ.
 *   · Kökün ilk 200 karakterinde mevzuatın TAM ADI geçme oranı: %93.
 *   · Şık sayısı HER ZAMAN 5 (A-E). Doğru/yanlış sorusu YOK (%0).
 *   · Tip dağılımı: olumsuz (hangisi yanlış/değildir) %38 · yetkili makam/süre %15 ·
 *     düz bilgi %14 · ceza/yaptırım %12 · boşluk doldurma %6 · öncüllü (I-II-III) %3.
 *   · Kök ortalama 231 karakter, şık ortalama 58 karakter.
 *
 * DÜZELTME MANTIĞI: soru metni ATILMAZ, künyesi DÜZELTİLİR. Kökün başındaki
 * "...m.4/b'ye göre," türü atıf, mevzuatın tam adıyla değiştirilir. Düzeltilemeyen
 * (mevzuat adı hiçbir yerden çıkarılamayan, 4'ten az şıklı, "doğru mudur" kalıplı)
 * sorular KENARA KALDIRILIR — üreteçler onları almaz.
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const bayrak = (a) => process.argv.includes(a);

/** TS veri dosyasındaki `export const AD = <veri>` bloğunu okur. */
export function veriOku(dosya, ad) {
  const s = readFileSync(join(kok, dosya), 'utf8');
  const i = s.indexOf('export const ' + ad);
  if (i < 0) throw new Error(ad + ' yok: ' + dosya);
  const esit = s.indexOf('=', i);
  const a = s.indexOf('[', esit), b = s.indexOf('{', esit);
  const bas = a < 0 ? b : b < 0 ? a : Math.min(a, b);
  const son = s.lastIndexOf(s[bas] === '[' ? ']' : '}');
  // eslint-disable-next-line no-new-func
  return { veri: new Function('return ' + s.slice(bas, son + 1))(), bas, son };
}

// --- kanun adları: seed.ts (kart bankası) + duello-kanunlar.ts (düello, 135 mevzuat) ---
// Düello listesinde müşterek kanunlar KISALTMALI ("TCK", "İzin Yön.") → onlarda seed adı esas.
// Bazı adlar TAMAMI BÜYÜK yazılmış; soru metnine öyle girmesin diye düzeltilir.
// Kaynak listesindeki BOZUK/KESİK adlar — başkan denemede yakaladı (23 Ağu): kesik ad
// künyeye girince "…Şuabatı San'e göre" saçmalığı çıkıyordu.
const AD_DUZELTME = {
  9: '5816 sayılı Atatürk Aleyhine İşlenen Suçlar Hakkında Kanun',
  25: '6136 sayılı Ateşli Silahlar ve Bıçaklar ile Diğer Aletler Hakkında Kanun',
  96: "1219 sayılı Tababet ve Şuabatı San'atlarının Tarzı İcrasına Dair Kanun",
  116: 'Ön Ödeme Usul ve Esasları Hakkında Yönetmelik',
};

function adTemizle(ad) {
  // Adın sonundaki parantezli kapsam/atıf notu ('(Madde 7 mali hükümleri + Ek Madde 2)',
  // '(BKK 2016/9431)') soru metnine girmemeli — içindeki 'Madde' madde atfı sanılıyordu.
  return ad.replace(/\s*\([^)]*\)\s*$/, '').replace(/\s*\([^)]*$/, '').trim();
}
function buyukDuzelt(ad) {
  if (ad !== ad.toLocaleUpperCase('tr') || ad.length < 12) return ad;
  const kucuk = new Set(['ve', 'ile', 'veya', 'hakkında', 'dair', 'ilişkin', 'için', 'olan']);
  return ad
    .toLocaleLowerCase('tr')
    .split(' ')
    .map((k, i) => (i > 0 && kucuk.has(k) ? k : k.charAt(0).toLocaleUpperCase('tr') + k.slice(1)))
    .join(' ');
}
const seed = readFileSync(join(kok, 'src/db/seed.ts'), 'utf8');
export const KANUN_ADI = new Map(); // law_id -> tam ad
export const NO_ADI = new Map(); // "3713" -> tam ad
// TUZAK (23 Ağu, başkan "7068'de niye 1 soru var" deyince bulundu): seed.ts'te adında
// kesme işareti olan kanun ÇİFT TIRNAKLA yazılmış (7068 — "…KHK'nın Kabul Edilmesine
// Dair Kanun"). Yalnız tek tırnağı tanıyan desen o kanunu HİÇ görmüyordu; adı
// çözülemediği için 7068'in 49 sorusunun TAMAMI bankadan eleniyordu.
for (const m of seed.matchAll(/\{ id: (\d+), blok: '[^']+', ad: (?:'([^']+)'|"([^"]+)")/g)) {
  m[2] = m[2] ?? m[3];
  KANUN_ADI.set(Number(m[1]), adTemizle(m[2]));
  const no = m[2].match(/^(\d{3,4})\s*sayılı/);
  if (no && (/Kanunu?$/.test(m[2]) || !NO_ADI.has(no[1]))) NO_ADI.set(no[1], adTemizle(m[2]));
}
// DİĞER BRANŞLAR (id 68+) ayrı dosyada. YALNIZ law_id->ad eşlemesi alınır; NO_ADI'ya
// DOKUNULMAZ — 2 Eyl 2026'da bu dosya seed.ts ile birlikte okununca müşterek kanun
// adları eziliyor ve bankadan 286 soru düşüyordu (ölçüldü: 5494 -> 5208).
{
  const digerSeed = readFileSync(join(kok, 'src/db/seed-brans-diger.ts'), 'utf8');
  for (const m of digerSeed.matchAll(/\{ id: (\d+), blok: '[^']+', ad: (?:'([^']+)'|"([^"]+)")/g)) {
    const ad = m[2] ?? m[3];
    const id = Number(m[1]);
    // YALNIZ künye olarak KULLANILABİLİR adlar alınır. Diğer branş adlarının çoğu
    // "(Mali Hükümler kapsamı: m.10, …)" gibi parantezle biter; böyle bir ad künye
    // süzgecinden geçmez ve mevzuatBul null döndürüp O KANUNUN TÜM sorularını eler
    // (ölçüldü: hepsini eklemek bankayı 5494'ten 5208'e düşürüyordu).
    const kullanilir = /(Kanunu|Kanun|Yönetmeliği|Yönetmelik|Yönergesi|Yönerge|Tebliği|Tebliğ|Anayasası|Anayasa|Genelgesi|Kararname|Kararnamesi|Esasları|Rehberi|Kuralları)$/.test(ad.trim());
    if (kullanilir && !KANUN_ADI.has(id)) KANUN_ADI.set(id, adTemizle(ad));
  }
}

export const DUELLO_ADI = new Map(); // düello law_id -> tam ad
{
  // DİKKAT: dosyada önce TİP yazıyor (`…branslar: number[] }[] = [`). Ham `indexOf('[')`
  // o tipteki köşeli paranteze düşüyordu → veriOku ile "export const" çıpalanır.
  const dizi = veriOku('src/assets/duello-kanunlar.ts', 'DUELLO_KANUNLAR').veri;
  for (const k of dizi) {
    // SIRA ÖNEMLİ: önce parantezli not sökülür, SONRA büyük harf düzeltilir. Ters sırada
    // "ÖN ÖDEME … YÖNETMELİK (Cumhurbaşkanı Kararı …)" içindeki küçük harfler yüzünden
    // ad "tamamı büyük" sayılmıyor, parantez atılınca BAĞIRAN ad geriye kalıyordu.
    const ad = AD_DUZELTME[k.id] ?? buyukDuzelt(adTemizle(String(k.ad)));
    if (/\.$/.test(ad) || ad.length < 18) continue; // kısaltma kabul edilmez, tam ad gerek
    DUELLO_ADI.set(k.id, ad);
    const no = ad.match(/^(\d{3,4})\s*[Ss]ayılı/);
    // TUZAK: "6284 sayılı … Kanuna İlişkin Uygulama Yönetmeliği" de 6284 ile başlıyor.
    // Çıplak "6284 sayılı Kanun" atfı KANUNU kastediyor → numaraya KANUN adı bağlanır.
    if (no && /Kanunu?$/.test(ad) && !/Kanunu?$/.test(NO_ADI.get(no[1]) ?? '')) NO_ADI.set(no[1], ad);
    else if (no && !NO_ADI.has(no[1])) NO_ADI.set(no[1], ad);
  }
}

/** "…Kanunu" → "…Kanunu'na göre" gibi doğru ekli künye üretir. */
export function kunye(ad) {
  const t = ad.trim().replace(/[.,;:]$/, '');
  const kural = [
    [/Kanunu$/, "'na"],
    [/Kanun$/, "'a"],
    [/Kanun Hükmünde Kararname(si)?$/, "'ye"],
    [/Yönetmeliği$/, "'ne"],
    [/Yönetmelik$/, "'e"],
    [/Yönergesi$/, "'ne"],
    [/Yönerge$/, "'ye"],
    [/Tebliği$/, "'ne"],
    [/Tebliğ$/, "'e"],
    [/Anayasası$/, "'na"],
    [/Anayasa$/, "'ya"],
    [/Genelgesi$/, "'ne"],
    [/Kararname(si)?$/, "'ye"],
    [/Esasları$/, "'na"],
    // 13 Ara: "…Güvenlik Rehberi'e göre" kırığı (MEBS Rehber soruları) — eksik kurallar.
    [/Rehberi$/, "'ne"],
    [/Rehber$/, "'e"],
    [/Talimatı$/, "'na"],
    [/Kılavuzu$/, "'na"],
    [/Planı$/, "'na"],
  ];
  for (const [r, ek] of kural) if (r.test(t)) return t + ek + ' göre';
  return t + "'e göre";
}

// --- GERİ ATIF AÇMA (27 Ağu 2026) ---
// Standartlaştırma, ezber sorusu doğmasın diye kökten madde numarasını SÖKÜYOR. Ama soru
// "…hangisi BU MADDEDE yer almaz?" diyorsa numara sökülünce hangi maddeden bahsettiği
// kalmıyor ve soru cevaplanamaz hâle geliyor. (Bilal Ceylan bildirdi; taramada 36 soru.)
// Çözüm: gate'lerden SONRA, kalan geri atıflar `kaynak` alanındaki madde numarasıyla açılır.
const SIRA_BIRLER = { 1: 'inci', 2: 'nci', 3: 'üncü', 4: 'üncü', 5: 'inci', 6: 'ncı', 7: 'nci', 8: 'inci', 9: 'uncu' };
const SIRA_ONLAR = { 10: 'uncu', 20: 'nci', 30: 'uncu', 40: 'ıncı', 50: 'nci', 60: 'ıncı', 70: 'inci', 80: 'inci', 90: 'ıncı' };

/** Mevzuat yazım geleneğine göre sıra eki: 19 → "uncu", 4 → "üncü", 47 → "nci". */
export function siraEki(n) {
  const birler = n % 10;
  if (birler !== 0) return SIRA_BIRLER[birler];
  return SIRA_ONLAR[n % 100] ?? 'üncü';
}

/** kaynak alanından madde: "2803 m.19" → {no:19} · "5543 Geçici m.2" → {no:2, tur:'geçici'} */
export function kaynakMadde(kaynak) {
  const t = String(kaynak ?? '');
  const m = t.match(/(ek|geçici)?\s*(?:m\.|md\.|madde)\s*(\d{1,3})/i);
  if (!m) return null;
  const tur = m[1] ? m[1].toLocaleLowerCase('tr') : null;
  return { no: Number(m[2]), tur };
}

const GERI_ATIF = /\b(bu|söz konusu|anılan|ilgili|adı geçen)\s+madde(sindeki|sinde|sine|ndeki|deki|de|den|nin|ne|ye|yi|si)?\b/gi;

/**
 * "bu maddede" → "19 uncu maddede". Numara bulunamazsa köke DOKUNULMAZ (uydurma yapmaz).
 */
export function geriAtifAc(soru, kaynak) {
  const s = String(soru);
  if (!GERI_ATIF.test(s)) { GERI_ATIF.lastIndex = 0; return s; }
  GERI_ATIF.lastIndex = 0;
  const md = kaynakMadde(kaynak);
  if (!md) return s;
  const onek = md.tur ? `${md.tur} ` : '';
  const acik = `${onek}${md.no} ${siraEki(md.no)} madde`;
  return s.replace(GERI_ATIF, (_t, _b, ek) => acik + (ek ? ek : ''))
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// --- desenler ---
// "4. maddesine" biçimi de madde atfıdır — ilk sürümde kaçmıştı, künye iki kez yazılıyordu.
const MADDE = /\bm\.\s?\d|\bmd\.\s?\d|\bmadde\s?\d|\d+\s*(i?nci|ı?ncı|ü?ncü|u?ncu)\s*madde|\d+\s*\.\s*madde|\bek\s+madde\s*\d/i;
const AD_DESEN = [
  /(\d{3,4}\s*sayılı\s+[^,;:.()]{4,90}?(?:Kanunu|Kanun))\b/,
  // Ek almış biçimler de yakalanır ("…Yönetmeliğe göre"); ad sonradan sadeleştirilir.
  /((?:[A-ZÇĞİÖŞÜ][^,;:.()]{4,90}?)(?:Yönetmeliğ|Yönetmelik|Yönergesi|Yönerge|Tebliğ)[a-zçğıöşü]*)\b/,
  /(Türkiye Cumhuriyeti Anayasası|Anayasa)\b/,
];
const DOGRU_MU = /doğru mudur|yanlış mıdır|doğru mu\?|yanlış mı\?/i;

// MEVZUAT TARİHÇESİ SORUSU — başkan yakaladı (23 Ağu): "…Geçici 2 nci fıkrasına göre
// öngörülen tarih, 6/2/2017 tarihli ve 2017/9854 sayılı BKK ile hangi şekilde
// değiştirilmiştir?" Ölçüm: 1.760 çıkmış sınav sorusunun SIFIRI bu tipte. Gerçek sınav
// mevzuatın DEĞİŞİKLİK GEÇMİŞİNİ, yürürlük tarihini, hangi kararla değiştiğini SORMAZ;
// hükmün KENDİSİNİ sorar. Bu tip soru bankaya alınmaz.
const TARIHCE_SORU = /hangi şekilde değiştiril|nasıl değiştiril|ne zaman yürürlü|yürürlük tarihi|hangi tarihte yürürlü|hangi tarihli ve|hangi tarih ve sayı|hangi bakanlar kurulu karar|hangi cumhurbaşkanı karar|kaç sayılı (bakanlar|cumhurbaşkanı)|resm[îi] gazete['’]?de yayımlan\w*\s*(tarih|sayı)/i;
const TARIH = /\b\d{1,2}\s*\/\s*\d{1,2}\s*\/\s*\d{4}\b/;

// DAYANAK SORUSU — "Bu Yönetmelik, … tarihli ve … sayılı Kanunun … maddesine dayanılarak
// hazırlanmıştır" cümlesinin boşluklarını doldurtan sorular. Çıkmış sınavda bu kalıp
// 1.760 soruda 2 kez geçiyor (%0,1) ve o ikisi de boşluk doldurma değil. Mevzuatın
// KÜNYESİ değil HÜKMÜ sorulur → bu tip de bankaya alınmaz.
const DAYANAK_SORU = /dayanılarak hazırlan|dayanağını oluştur|maddesine dayanılarak|dayanak (maddesi|hükmü)/i;

// BENT/FIKRA EZBERİ — başkan yakaladı (23 Ağu): "…-a ve b bentleri karşılaştırıldığında
// hangisi doğrudur?" Kimse hangi hükmün (a) hangisinin (b) bendinde olduğunu ezberlemez.
// ÖLÇÜM: 1.762 çıkmış sınav sorusunda "bent" kelimesi SIFIR kez geçiyor; bizde 236 soruda
// vardı. Şıklarında madde numarası taşıyan soru da aynı ezber mantığı ("Hediye yasağı
// (m.38)" gibi): çıkmış sınavda 14 soru (binde 8), bizde 512.
const BENT_SORU = /\bbend(i|in|inde|ine|indeki)?\b|\bbentler/i;
// Madde atfı sökülürken geriye kalan kopuk ek ("Yönetmeliği -a ve b"): cümle bozuk demektir.
const KOPUK_ATIF = /\s-\s?[a-zçğıöşü]\b/;
// ÇOK MADDELİ KARŞILAŞTIRMA — başkan (23 Ağu): "2803 sayılı Kanun'un 1, 4, 5 ve 6 ncı
// maddeleri birlikte değerlendirildiğinde…" Hangi hükmün kaçıncı maddede olduğunu
// ezberletiyor; gerçek sınavda bu kalıp yok.
const COK_MADDE = /maddeler[iı]\s+(birlikte|bir\s+arada)|maddeler[iı]n[iı]?n?\s+karşılaştır|birlikte değerlendirildiğinde/i;

// Mevzuat metninden kopyalanan EDİTÖRYAL NOT ("(Değişik:RG-21/8/2021-31575) hükmüne
// göre…") soru köküne sızmış. Sınavda böyle bir şey yok; soru da anlaşılmıyor.
const EDITORYAL = /\((\s*)(değişik|ek|mülga)\s*:/i;
// "Aynı Yönetmeliğin bütünü dikkate alındığında…" — hangi yönetmelik olduğu yok.
const AYNI_MEVZUAT = /ayn[ıi]\s+(yönetmeli|kanun|tebliğ|yönerge)/i;

function ezberSorusuMu(q) {
  if (EDITORYAL.test(String(q.soru))) return true;
  if (AYNI_MEVZUAT.test(String(q.soru))) return true;
  const k = String(q.soru);
  if (BENT_SORU.test(k)) return true;
  if (KOPUK_ATIF.test(k)) return true;
  if (COK_MADDE.test(k)) return true;
  if (COK_MADDE.test(k)) return true;
  const siklar = Array.isArray(q.siklar) ? q.siklar : [];
  if (siklar.some((x) => MADDE.test(String(x)))) return true;
  return false;
}

function tarihceMi(q) {
  const k = String(q.soru);
  const son = k.split(/(?<=\?)\s+/).slice(-2).join(' ');
  if (TARIHCE_SORU.test(son)) return true;
  if (DAYANAK_SORU.test(k)) return true;
  const siklar = Array.isArray(q.siklar) ? q.siklar : [];
  // Şıkların çoğu tarih ya da "… ibaresi … olarak değiştirilmiştir" ise: tarihçe sorusu.
  if (siklar.filter((s) => TARIH.test(String(s))).length >= 3) return true;
  if (siklar.filter((s) => /ibaresi.{0,40}değiştiril/i.test(String(s))).length >= 2) return true;
  return false;
}

// Künyeye girecek ad, mevzuat adı gibi BİTMELİ. "Uygulama Yönetmeliği" gibi genel bir ad
// neyin yönetmeliği olduğunu söylemiyor — o da geçersiz. Geçersizse soru kenara kalkar.
const AD_SONU = /(Kanunu|Kanun|Yönetmeliği|Yönetmelik|Yönergesi|Yönerge|Tebliği|Tebliğ|Anayasası|Anayasa|Genelgesi|Kararname|Kararnamesi|Esasları|Rehberi|Kuralları)$/;
const AD_GENEL = /^(bu\s+)?(uygulama\s+)?(yönetmeliğ\w*|yönetmelik|yönerge\w*|tebliğ\w*|kanun\w*|esaslar\w*)$/i;
// Soru cümlesinin kendisi "ad" sanılmasın: AD_DESEN'in başındaki büyük harf + esnek
// gövde, "Aşağıdakilerden hangisi Yönetmelikte…" gibi açılışları da yakalıyordu ve
// ortaya "Aşağıdakilerden hangisi Yönetmelik" diye sahte bir mevzuat adı çıkıyordu.
const AD_SORU_KELIMESI = /aşağıdaki|hangisi|hangileri|yukarıdaki|aynı\s|söz konusu|ilgili mevzuat|bu kanun|bu yönetmelik/i;

function adGecerliMi(ad) {
  if (!ad) return false;
  const t = ad.trim();
  if (!AD_SONU.test(t)) return false;
  if (AD_GENEL.test(t)) return false;
  if (AD_SORU_KELIMESI.test(t)) return false;
  return /\d{3,4}\s*[Ss]ayılı/.test(t) || t.split(/\s+/).length >= 2;
}

// Künye eklenirken küçük harfe ÇEVRİLMEYECEK baş kelimeler. "A, bir yıl içinde…" → "a, …"
// ya da "Cumhurbaşkanı" → "cumhurbaşkanı" olmasın diye.
const OZEL_AD = new Set(['Cumhurbaşkanı', 'Cumhurbaşkanlığı', 'Bakan', 'Bakanlık', 'Bakanlar', 'Vali',
  'Valilik', 'Kaymakam', 'Jandarma', 'Sahil', 'Türk', 'Türkiye', 'İçişleri', 'Genelkurmay', 'Milli',
  'Millî', 'Anayasa', 'Danıştay', 'Yargıtay', 'Emniyet', 'Devlet', 'Hazine', 'Maliye', 'Adalet',
  'Savcı', 'Cumhuriyet', 'Mahkeme', 'Askerî', 'Askeri', 'Komutan', 'Komutanlık', 'Sayıştay',
  'Meclis', 'Resmî', 'Resmi', 'Kurul', 'Kurum', 'Merkez', 'Bölge']);

function kucukBasla(g) {
  const ilk = (g.split(/\s+/)[0] ?? '').replace(/[,.;:]$/, '');
  if (!/^[A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,}$/.test(ilk)) return g; // "A", "(B)", "TCK" dokunulmaz
  if (OZEL_AD.has(ilk)) return g;
  // Ekli hâller de özel addır: "Merkezi", "Devletin", "Bakanlığa", "Kanunun" (25 Kas).
  if ([...OZEL_AD, 'Kanun', 'Yönetmelik', 'Mahalli', 'Mahallî'].some((a) => ilk.startsWith(a))) return g;
  return g.charAt(0).toLocaleLowerCase('tr') + g.slice(1);
}

/**
 * Künyeyi kökün başına ekler. Kökte mevzuatı ADIYLA anmayan bir "…göre," girişi varsa
 * (örn. "Yönetmeliğe göre,"), künye eklenince cümle iki kez "göre" der → o giriş sökülür.
 */
function onEkle(k, govde) {
  // Gövdenin İÇİNDE aynı mevzuata kısa atıf ("…6698 sayılı Kanun'a göre…") kalırsa künye
  // iki kez okunur; künyenin numarası ile aynıysa o kısa atıf sökülür.
  const kNo = k.match(/^(\d{3,4})\s*sayılı/);
  const g = String(govde)
    .trim()
    .replace(/^[.…\s]+/, '')
    // "Yönetmeliğe göre," · "6698 sayılı Kanun'a göre," gibi ADI TAM VERMEYEN girişler
    // Ek/iyelik biçimleri: "Kanuna", "Kanunun", "Kanunu'na", "Yönetmeliğe", "Yönetmeliği'ne"…
    .replace(/^(bu\s+)?(\d{3,4}\s*sayılı\s+)?(yönetmeliğ|yönetmelik|kanun|tebliğ|yönerge)[a-zçğıöşü]*['’]?[a-zçğıöşü]*(\s+[^,]{0,45}?madde[a-zçğıöşü]*)?\s+göre[,:]?\s+/i, '');
  // Gövde AYNI mevzuatın adıyla başlayan bir "…göre," girişi taşıyorsa (kısaltılmış ya da
  // ek almış hâliyle) künye iki kez okunur → o giriş de sökülür.
  const bas = g.match(/^(.{0,170}?\bgöre)[,:]?\s+/);
  const sade = (x) => x.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, '');
  let gt = g;
  if (bas && !/\.\s/.test(bas[1]) && !/\bI+\.\s/.test(bas[1])) {
    const a = sade(bas[1]);
    const b = sade(k);
    if (a.length >= 14 && (b.includes(a.slice(0, 40)) || a.includes(b.slice(0, 40)))) {
      gt = g.slice(bas[0].length);
    }
  }
  const g2 = kNo
    ? gt.replace(new RegExp(kNo[1] + String.raw`\s*sayılı\s+Kanun[a-zçğıöşü]*['’]?[a-zçğıöşü]*\s+göre[,]?\s*`, 'gi'), '')
    : gt;
  return (k + ', ' + kucukBasla(g2))
    .replace(/,\s*,/g, ',')
    .replace(/,\s*([;:.])/g, '$1')
    .replace(/\s{2,}/g, ' ');
}

// Fabrikadaki kart kimliği öneki → law_id. Küratörlü genel denemelerde soru metni bazen
// mevzuatı adıyla anmıyor ve `kaynak` da "Yön. m.24/1" gibi künyesiz; tek ipucu kart_id öneki.
// (Önek → klasör eşlemesi fabrikada aranarak bulundu, 23 Ağu 2026.)
// 12 Eyl 2026 — TUZAK (Ersin Canıtez bildirdi, 20-D-042): bu tablo KLASÖR numarasını kanun
// id'si sanıyordu (SOZLESMELI: 20 → law 20 = 2521 Tüfekler Yön; JANDYON: 25 → law 25 = 6136).
// 31 Er Meydanı sorusu yanlış kanun adıyla başlıyordu. Değerler soru-registry-uret KLASOR_LAW ile
// birebir kanun id'sidir: 16_KVK→18, 17_BILGI→19, 20_SOZLESMELI→16, 22_IZIN→24, 24_PERSONEL→22, 25_JANDYON→17.
const KARTID_LAW = {
  RESMIYAZISMA: 15, KVKSILME: 18, BILGIEDINME: 19, SOZLESMELI: 16, '6284UYG': 21,
  JGKIZIN: 24, JSGKHIZMET: 23, PERSONELYON: 22, JANDYON: 17,
  YON26: 50, YON29: 53, YON30: 54, YON36: 60, YON41: 65, YON42: 66,
};

/**
 * KONU ANAHTARI — aynı mevzuatın yazım farkları tek sayıda toplansın diye.
 * "2559 sayılı Polis Vazife ve Salâhiyet Kanunu" / "…Salahiyet…" / "…Selahiyet…" üç ayrı
 * konu sayılıyordu; kanun numarası varsa ANAHTAR ODUR, yoksa sadeleştirilmiş ad.
 */
export function konuAnahtari(ad) {
  if (!ad) return null;
  const no = String(ad).match(/(\d{3,4})\s*[Ss]ayılı/);
  if (no) return no[1];
  return String(ad)
    .toLocaleLowerCase('tr')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .slice(0, 44);
}

/**
 * MÜFREDAT — 2026 emrindeki 67 mevzuat (seed.ts SEED_LAWS). Çıkmış sınav sorusundan
 * çıkarılan mevzuat adı BUNA oturtulur; oturmuyorsa soru "müfredat dışı" sayılır.
 *
 * Başkan (23 Ağu): "diğere nasıl o kadar kanun olabilir, bu sene yayınlanan emirdeki
 * konularda toplam 67 mevzuat var." Haklı: eski kitapçıklar bugün müfredatta olmayan
 * mevzuattan da soruyor (Anayasa, Pasaport, Seçim Kanunu…) ve ayrıştırmada kırık adlar
 * ("Görev ve Yetkileri Yönetmeliği") ayrı konu gibi görünüyordu. İkisi de ayıklanır.
 */
const sadeAd = (a) =>
  String(a)
    .toLocaleLowerCase('tr')
    .replace(/sayılı|hakkında|hakkındaki|dair|ilişkin|kanunu?n?u?|yönetmeliğ?i?k?|khk/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

let _mufredat = null;
function mufredat() {
  if (_mufredat) return _mufredat;
  _mufredat = [];
  for (const [id, ad] of KANUN_ADI) {
    _mufredat.push({ id, ad, anahtar: konuAnahtari(ad), sade: sadeAd(ad), kelimeler: new Set(sadeAd(ad).split(' ').filter((w) => w.length > 3)) });
  }
  return _mufredat;
}

/** Verilen mevzuat adını müfredattaki kanuna oturtur; oturmazsa null. */
export function mufredataOtur(ad) {
  if (!ad) return null;
  const anah = konuAnahtari(ad);
  const liste = mufredat();
  // 1) kanun numarası birebir
  if (/^\d{3,4}$/.test(anah)) {
    const bul = liste.find((m) => m.anahtar === anah);
    return bul ? bul.ad : null;
  }
  // 2) ad benzerliği (ortak anlamlı kelime oranı)
  const sade = sadeAd(ad);
  const kel = new Set(sade.split(' ').filter((w) => w.length > 3));
  if (!kel.size) return null;
  let enIyi = null;
  let enSkor = 0;
  for (const m of liste) {
    if (!m.kelimeler.size) continue;
    let ortak = 0;
    for (const w of kel) if (m.kelimeler.has(w)) ortak++;
    const skor = ortak / Math.min(kel.size, m.kelimeler.size);
    if (skor > enSkor) {
      enSkor = skor;
      enIyi = m;
    }
  }
  return enSkor >= 0.7 && enIyi ? enIyi.ad : null;
}

/** Sorunun hangi mevzuata ait olduğunu bulur (kök → kaynak → law id sırasıyla). */
export function mevzuatBul(soru, kaynak, lawId) {
  const bulunan = mevzuatAra(soru, kaynak, lawId);
  return adGecerliMi(bulunan) ? bulunan : null;
}

/** Ad sonundaki hâl ekini söker: "Yönetmeliğe/Yönetmeliğin/Yönetmelikte" → "Yönetmelik". */
function adNormal(ad) {
  return String(ad)
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/Yönetmeliğinde$|Yönetmeliğine$|Yönetmeliğinin$|Yönetmeliğin$|Yönetmeliğe$|Yönetmeliğ$/, 'Yönetmeliği')
    .replace(/Yönetmelikte$|Yönetmeliktir$/, 'Yönetmelik')
    .replace(/Yönergesine$|Yönergesinde$|Yönergesinin$/, 'Yönergesi')
    .replace(/Tebliğinde$|Tebliğine$|Tebliğinin$|Tebliğin$/, 'Tebliği')
    .replace(/Kanununun$|Kanununa$|Kanununda$/, 'Kanunu');
}

// 12 Eyl 2026 (Ersin Canıtez, 20-D-042): "ad" sorunun kendi kanunundan AÇIKÇA farklı mı?
// Yalnız iki kesin işaret sayılır — ikisi de numaralıyken numaralar farklı, ya da biri Kanun öbürü
// Yönetmelik/Yönerge/Tebliğ. Yazım farkı / kısa ad ("Jandarma Teşkilat Yön." gibi) FARKLI SAYILMAZ;
// böylece eski davranış olduğu gibi kalır, yalnız yanlış-kanun künyeleri düzelir.
function acikcaFarkli(ad, lawId) {
  const hedef = lawId == null ? null : (KANUN_ADI.get(lawId) ?? DUELLO_ADI.get(lawId));
  if (!hedef) return false;
  // Türkçe büyük İ tuzağı: /i bayrağı 'YÖNETMELİĞİ' içindeki İ'yi i saymaz → önce tr küçült.
  const tur = (x) => (/yönetmeli|yönerge|tebliğ|genelge|rehber/.test(String(x).toLocaleLowerCase('tr')) ? 'yon' : 'kanun');
  if (tur(ad) !== tur(hedef)) return true;
  const n1 = String(ad).match(/^(\d{3,4})\s*sayılı/i);
  const n2 = String(hedef).match(/^(\d{3,4})\s*sayılı/i);
  return !!(n1 && n2 && n1[1] !== n2[1]);
}

function mevzuatAra(soru, kaynak, lawId) {
  for (const r of AD_DESEN) {
    const m = soru.match(r);
    if (!m) continue;
    const ad = adNormal(m[1]);
    // Kökün BAŞINDAKİ ad her zaman geçerli (çapraz atıf korunur). ORTADAKİ ad ise sorunun
    // kendi kanunundan açıkça farklıysa künye değildir ("…'e göre, 1111 sayılı Askerlik Kanunu,
    // 2918 sayılı… gibi özel kanunlarda" → Kabahatler; "…2803 sayılı Kanunun ek maddesi…" → İzin Yön).
    if (m.index <= 2 || !acikcaFarkli(ad, lawId)) return ad;
    break;
  }
  // Kökte çıplak "6284 sayılı Kanun" geçiyorsa NUMARASI esastır — kaynak künyesi
  // bazen uygulama yönetmeliğini gösteriyor ve soruyu yanlış mevzuata yazdırıyordu.
  // (12 Eyl) Numara sorunun kendi kanunundan açıkça farklıysa ortadaki bir atıftır → sayılmaz.
  const noSoru = soru.match(/\b(\d{3,4})\s*sayılı/);
  if (noSoru && NO_ADI.has(noSoru[1]) && !acikcaFarkli(NO_ADI.get(noSoru[1]), lawId)) {
    return NO_ADI.get(noSoru[1]);
  }
  const no = String(kaynak || '').match(/^(\d{3,4})\b/);
  if (no && NO_ADI.has(no[1])) return NO_ADI.get(no[1]);
  const ipucu = String(kaynak || '').toLocaleUpperCase('tr');
  for (const [onek, id] of Object.entries(KARTID_LAW)) {
    if (ipucu.includes(onek)) return KANUN_ADI.get(id) ?? DUELLO_ADI.get(id) ?? null;
  }
  if (lawId != null && KANUN_ADI.has(lawId)) return KANUN_ADI.get(lawId);
  if (lawId != null && DUELLO_ADI.has(lawId)) return DUELLO_ADI.get(lawId);
  for (const r of AD_DESEN) {
    const m = String(kaynak || '').match(r);
    if (m) return m[1].replace(/\s+/g, ' ').trim();
  }
  return null;
}

// Cümle ORTASINDAKİ atıf: "6136 sayılı Kanun'un 12. maddesine göre" → "6136 sayılı … Kanun'a göre".
// Sadece madde ifadesini SİLMEK cümleyi bozuyordu ("Kanun'un suçun iki kişi…"), bu yüzden
// mevzuat adı yakalanıp doğru ekli künyeye çevriliyor.
const ATIF_KANUN = /(\d{3,4}\s*sayılı\s+[^,;.?]{0,90}?Kanun[a-zçğıöşü]*)['’]?(?:nun|nün|nın|nin|un|ün|ın|in)?\s+(?:ek\s+)?(?:geçici\s+)?\d+\s*(?:\.|inci|ıncı|uncu|üncü)?\s*madde(?:si|sine|sinde|sinin|nin)?(?:\s*\/\s*\d+)?\s*(?:hükmüne\s+|hükümlerine\s+)?(?:göre|gereğince|uyarınca)/gi;
const ATIF_YONET = /([A-ZÇĞİÖŞÜ][^,;.?]{4,95}?(?:Yönetmelik|Yönetmeliğ|Yönerge|Tebliğ)[a-zçğıöşü]*)['’]?(?:nun|nün|nın|nin|un|ün|ın|in)?\s+(?:ek\s+)?(?:geçici\s+)?\d+\s*(?:\.|inci|ıncı|uncu|üncü)?\s*madde(?:si|sine|sinde|sinin|nin)?(?:\s*\/\s*\d+)?\s*(?:hükmüne\s+|hükümlerine\s+)?(?:göre|gereğince|uyarınca)/gi;

/** Ad sonundaki iyelik/tamlama ekini söker: "Yönetmeliğin" → "Yönetmelik". */
function adSadele(ad) {
  return ad
    .replace(/Yönetmeliğin$/, 'Yönetmelik')
    .replace(/Yönetmeliğe$/, 'Yönetmelik')
    .replace(/Yönetmeliğ$/, 'Yönetmelik')
    .replace(/Kanunun$/, 'Kanunu')
    .replace(/Kanuna$/, 'Kanunu')
    .replace(/Tebliğin$/, 'Tebliğ')
    .replace(/Yönergenin$/, 'Yönerge')
    .trim();
}

function atifSadelestir(s) {
  return s
    .replace(ATIF_KANUN, (_, ad) => kunye(adSadele(ad)))
    .replace(ATIF_YONET, (_, ad) => kunye(adSadele(ad)));
}

/**
 * Kökü standarda çeker. Dönen: { soru, degisti } ya da { at: '<sebep>' }.
 * 1) Başta "…göre," girişi varsa ve içinde madde atfı geçiyorsa, giriş KANONİK künyeyle değişir.
 * 2) Değilse madde atfı yerinde temizlenir (yalnız güvenli kalıplar).
 */
/** Madde atfı sökülünce cümlede ÖKSÜZ kalan edatı toparlar (Murat Demir bildirdi, 5 Eyl 2026:
 * "soru anlaşılmıyor"). YALNIZ dayanağını kesin olarak kaybetmiş kalıplar; sağlam kullanımlara
 * ("TCK uyarınca", "hükmü uyarınca", "Anayasa gereğince", "m.7 uyarınca") DOKUNULMAZ. */
function artikEdatTemizle(metin) {
  return metin
    // "…Kanunu'nun Ek uyarınca…" → madde numarası sökülmüş, "Ek maddesi" ile tamamlanır.
    .replace(/(['’](?:nın|nin|nun|nün)\s+)Ek\s+(uyarınca|gereğince)\b/gi, '$1Ek maddesi $2')
    // "…göre, (3/b) gereğince ilan edilen…" — söküm artığı çıplak parantez.
    .replace(/\s*\(\s*\d+\s*\/\s*[a-zçğıöşü\d]+\s*\)\s*(?:uyarınca|gereğince)\s*/gi, ' ')
    // Künye/soru kalıbından ya da bulunma hâlinden sonra edat gelemez: dayanağı yok.
    .replace(/\b(göre|için|hangisi|hangisinin|Kanunda|Yönetmelikte|Yönergede|Tebliğde)\s+(?:uyarınca|gereğince)\b/gi, '$1')
    // "…hangisi 6284 UYG uyarınca hâkim…" — üretim etiketi kalıntısı, komple düşer.
    .replace(/\s*\b\d{3,5}\s+[A-ZÇĞİÖŞÜ]{2,5}\s+(?:uyarınca|gereğince)\s*/g, ' ')
    // "…hangisi 7179 uyarınca…" — geriye yalnız kanun NUMARASI kalmış. ("m.7 uyarınca" korunur.)
    .replace(/(?<!m\.)\b\d{3,5}\s+(uyarınca|gereğince)\b/g, 'bu Kanun $1')
    // "…amacıyla.2 uyarınca hangi personel…" — fıkra numarası kırıntısı ("m.2" korunur).
    .replace(/([a-zçğıöşü]{3,})\.\d+\s+(?:uyarınca|gereğince)\s*/gi, '$1 ')
    // "…Yönetmeliği /c uyarınca…" — bent kırıntısı düşer, edat kalır.
    .replace(/\s*\/\s*[a-zçğıöşü\d]{1,3}\s+(uyarınca|gereğince)\b/gi, ' $1')
    // "…(İşgal) uyarınca aşağıdakilerden…" — konu etiketinden sonra edat gelemez.
    .replace(/(\([A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,}\))\s+(?:uyarınca|gereğince)\b/g, '$1')
    // "…durumu uyarınca nedir?" — dayanağı sökülmüş edat, soru kalıbının önünde kalmış.
    .replace(/\s+(?:uyarınca|gereğince)(\s+nedir\b)/gi, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function standartlastir(soru, kaynak, lawId) {
  const s0 = String(soru).replace(/\s+/g, ' ').trim();
  // Artık edat temizliği madde atfı OLMAYAN sorulara da uygulanır (erken dönüş öncesi).
  const s = artikEdatTemizle(s0);
  if (!MADDE.test(s)) return { soru: s, degisti: s !== s0 };
  const ad = mevzuatBul(s, kaynak, lawId);
  if (!ad) return { at: 'mevzuat adı bulunamadı' };
  const k = kunye(ad);

  // 1) baştaki "… göre," girişi
  // Giriş kırpması YALNIZ gerçek künye girişinde yapılır: cümle bitmemiş olmalı ve içinde
  // öncül listesi (I. / II.) bulunmamalı. Aksi hâlde sorunun ilk öncülü yeniyordu
  // ("…göre, tahsil edilir. II. Nafaka…" — başkan yakaladı, 23 Ağu).
  const giris = s.match(/^(.{0,150}?\bgöre)([,:]?)\s+/);
  // Sıra sayısı noktası ("4. maddesinin 1. fıkrasına göre") cümle sonu DEĞİLDİR (25 Kas: 32 kökte
  // "Kanunda 1. fıkrasına göre" kırığı kalıyordu). Bu gevşetme YALNIZ giriş doğrudan madde/fıkra/
  // bent atfıyla bitiyorsa geçerli; "…maddesindeki terör tanımına göre" gibi girişler korunur.
  const girisTemiz = !!giris && !/\bI+\.\s/.test(giris[1]) && (
    !/\.\s/.test(giris[1]) ||
    (!/(?<!\d)\.\s/.test(giris[1]) && /^\d{3,4}\s*sayılı\s/.test(giris[1]) && !/Yönetmeli|Yönerge|Tebliğ/i.test(giris[1]) &&
      /(?:madde|fıkra|bent|bend)[\p{L}]*\s+göre$/iu.test(giris[1])));
  if (giris && girisTemiz && MADDE.test(giris[1])) {
    const kalan = s.slice(giris[0].length);
    if (kalan.length >= 25) {
      const yeni = onEkle(k, kalan);
      if (!MADDE.test(yeni)) return { soru: yeni, degisti: true };
    }
  }
  // 2) yerinde temizlik — önce atıflar künyeye çevrilir, sonra artıklar süpürülür
  //
  // CÜMLE İÇİ TEKRAR ATFI (başkan yakaladı, 5 Eyl 2026 — uygulamada kesik soru gördü):
  // "5809 sayılı Kanunun 4 üncü maddesindeki ilkeler" ifadesinde iyelik eki ("nun") mevzuat
  // adının SONUNA yapışıktır. Aşağıdaki genel süpürgeler eki bağımsız bir kelime sanıp
  // siliyor ve geriye "5809 sayılı Kanu ki ilkeler" gibi kesik bir kök kalıyordu (27 soru).
  // Çözüm: bu kalıbı süpürgelere GİRMEDEN ÖNCE bütün hâlinde yakala ve okunur karşılığıyla
  // değiştir. Künye zaten cümlenin başında olduğu için ikinci atıf gereksizdir.
  const iciAtifDuzelt = (metin) => metin
    .replace(
      /(?:\b(\d{3,4})\s*sayılı\s+)?\bKanun['’]?(?:un|ün|ın|in)\s+(?:ek\s+)?(?:geçici\s+)?\d+\s*(?:\.|i?nci|ı?ncı|u?ncu|ü?ncü)?\s*madde(?:si|sine|sinde|sinin)?(ki)?\b(\s*(?:uyarınca|gereğince))?/gi,
      (tam, no, ki, edat, konum, butun) => {
        // Edat (uyarınca/gereğince) varsa bulunma hâli bozuk okunur: "kanunda uyarınca".
        const govde = edat ? 'Kanun' : ki ? 'Kanunda sayılan' : 'Kanunda';
        // Atıf BAŞKA bir kanuna ise numarası bilgi taşır, korunur ("…tarihli ve 6749 sayılı
        // Kanunda sayılan kişiler"). Aynı kanunsa künye zaten başta; numara tekrarlanmaz.
        const tekrar = no && new RegExp('\\b' + no + '\\b').test(butun.slice(0, konum));
        return (no && !tekrar ? no + ' sayılı ' : '') + govde + (edat ?? '');
      },
    )
    .replace(
      /\b(Yönetmeliğ|Yönerge|Tebliğ)[a-zçğıöşü]*['’]?(?:in|ın|un|ün)\s+(?:ek\s+)?(?:geçici\s+)?\d+\s*(?:\.|i?nci|ı?ncı|u?ncu|ü?ncü)?\s*madde(?:si|sine|sinde|sinin)?(ki)?\b/gi,
      (_, kok, ki) => {
        const ad = /^Yönetmeliğ/i.test(kok) ? 'Yönetmelikte' : /^Yönerge/i.test(kok) ? 'Yönergede' : 'Tebliğde';
        return ki ? `${ad} sayılan` : ad;
      },
    );
  let t = iciAtifDuzelt(atifSadelestir(s))
    .replace(/\s*[,(]?\s*\bm\.\s?\d+(?:\/[\wçğıöşüÇĞİÖŞÜ-]+)*(?:['’][a-zçğıöşü]+)?\s*\)?/g, ' ')
    .replace(/\s*['’](nin|nın|nun|nün|in|ın|un|ün)\s+\d+\s*(i?nci|ı?ncı|ü?ncü|u?ncu)\s*maddesi(nde|ne|nin|n)?\s*/gi, ' ')
    .replace(/\s*(nin|nın|nun|nün)?\s*\b\d+\s*(i?nci|ı?ncı|ü?ncü|u?ncu)\s*maddesi(nde|ne|nin|n)?\s*/gi, ' ')
    .replace(/\s*\b(?:geçici\s+|ek\s+)?madde\s?\d+(\/\d+)?\s*['’]?[a-zçğıöşü]*\s*/gi, ' ')
    // Madde no sökülünce artakalan fıkra kırığı: "5326 sayılı Kanunda ikinci fıkrasına göre," (25 Kas).
    // Künyeden sonra geliyorsa tümüyle düşer; künyenin kendisiyse "Kanun'a göre," olur.
    .replace(/(göre,\s*)(?:\d{3,4}\s*sayılı\s+)?Kanunda\s+(?:\d+\.|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|onuncu)\s+fıkra(?:sı|sına|sında)?\s+(?:göre|uyarınca|gereğince),?\s*/gu, '$1')
    .replace(/(?<![\p{L}])Kanunda\s+(?:\d+\.|birinci|ikinci|üçüncü|dördüncü|beşinci|altıncı|yedinci|sekizinci|dokuzuncu|onuncu)\s+fıkra(?:sı|sına|sında)?\s+(?:göre|uyarınca|gereğince),?\s*/gu, "Kanun'a göre, ")
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:?])/g, '$1')
    .trim();
  t = t.replace(/,\s*,/g, ',').replace(/,\s*([;:.])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  t = artikEdatTemizle(t);
  // "Madde 2'ye" sökülünce baştaki künye eksiz kalabiliyor ("Şehitlik Yönetmeliği göre").
  // Mevzuat adıyla başlayıp eksiz "göre" ile devam eden girişi doğru künyeye çevir.
  {
    const adKacis = ad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    t = t.replace(
      new RegExp('^' + adKacis + "(?:['’][a-zçğıöşü]+)?(?:\\s+(?:geçici|ek))?\\s+göre", 'i'),
      kunye(ad),
    );
  }
  if (!MADDE.test(t) && t.length >= 25) {
    const bas = ad.slice(0, 18).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!new RegExp(bas, 'i').test(t.slice(0, 220))) {
      t = onEkle(k, t);
    }
    return { soru: t, degisti: true };
  }
  return { at: 'madde atfı sökülemedi' };
}

/** Soru standarda uygun mu? Uygunsa {tamam,soru,degisti}, değilse {at:sebep}. */
export function denetle(q, lawId) {
  if (!Array.isArray(q.siklar) || q.siklar.length < 4) return { at: '4 şıktan az (doğru/yanlış)' };
  if (typeof q.dogru !== 'number' || q.dogru < 0 || q.dogru >= q.siklar.length) return { at: 'cevap indeksi bozuk' };
  if (DOGRU_MU.test(q.soru)) return { at: '"doğru mudur" kalıbı' };
  if (tarihceMi(q)) return { at: 'mevzuat tarihçesi/yürürlük sorusu' };
  if (ezberSorusuMu(q)) return { at: 'bent/madde numarası ezberi' };
  const r = standartlastir(q.soru, q.kaynak, lawId);
  if (r.at) return r;
  const ad = mevzuatBul(r.soru, q.kaynak, lawId);
  if (!ad) return { at: 'mevzuat adı bulunamadı' };
  let nihai = r.soru;
  // Künye zaten kökün başında duruyor mu? AD_DESEN ile bakmak YANLIŞTI: adında virgül olan
  // kanunlarda ("Jandarma Teşkilat, Görev ve Yetkileri Kanunu") desen tutmuyor ve künye
  // İKİNCİ KEZ yazılıyordu (1.166 soruda). Doğrusu: çözülen adın kendisini aramak.
  // Karşılaştırma BÜYÜK/küçük harf duyarsız: kaynak metinde ad bazen TAMAMI BÜYÜK yazılı
  // ve künye ikinci kez ekleniyordu.
  const iz = ad.slice(0, Math.min(28, ad.length)).toLocaleLowerCase('tr');
  // 13 Ara: vaka köklerinde ad olaydan SONRA gelir (gerçek sınav kalıbı); 260 karakter sınırı
  // uzun olaylarda adı göremiyor, başa ikinci kez ekliyordu. Bütün kökte aranır.
  if (!nihai.toLocaleLowerCase('tr').includes(iz)) {
    nihai = onEkle(kunye(ad), nihai);
  }
  // Son kapı: kopuk atıf ("… Yönetmeliği -c: '…'") düzeltmeden SONRA oluşuyor; ezber
  // denetimi bir kez de NİHAİ metinde yapılır.
  if (ezberSorusuMu({ ...q, soru: nihai })) return { at: 'bent/madde numarası ezberi' };
  // Son kapı: düzeltmeden sonra hâlâ madde atfı kaldıysa soru standarda GİRMEZ.
  if (MADDE.test(nihai)) return { at: 'madde atfı sökülemedi' };
  // Gate'lerden SONRA: kökte kalan "bu maddede" geri atıfları açık madde numarasına çevrilir.
  nihai = geriAtifAc(nihai, q.kaynak);
  const asil = String(q.soru).replace(/\s+/g, ' ').trim();
  return { tamam: true, soru: nihai, degisti: nihai !== asil };
}

// ---------------------------------------------------------------- yedek havuz
// Küratörlü denemeler SABİT 50 soruluk. Standarda girmeyen soru atılırsa deneme eksilir;
// bu yüzden AYNI MEVZUATTAN standart bir yedek konur (kart bankasından).
let _yedek = null;
function yedekHavuz() {
  if (_yedek) return _yedek;
  _yedek = new Map(); // mevzuat adı -> soru[]
  const bank = veriOku('src/assets/kart-sorulari.ts', 'KART_SORULARI').veri;
  for (const [law, liste] of Object.entries(bank)) {
    for (const q of liste) {
      const ad = mevzuatBul(q.soru, q.kaynak, Number(law));
      if (!ad) continue;
      if (!_yedek.has(ad)) _yedek.set(ad, []);
      _yedek.get(ad).push(q);
    }
  }
  return _yedek;
}

/**
 * Aynı mevzuattan, henüz kullanılmamış standart bir yedek soru döndürür.
 * Aynı mevzuattan bulunamazsa (ve `herhangi` açıksa) ÇIKMIŞ SINAVDA EN AĞIR konulardan
 * sırayla aranır — deneme eksik kalmasın, hem de ölçüye yaklaşsın.
 */
export function yedekSoru(soru, kaynak, kullanilanIdler, herhangi = true) {
  const ad = mevzuatBul(String(soru), kaynak, null);
  const havuz = yedekHavuz();
  const sira = [];
  if (ad) sira.push(ad);
  if (herhangi) {
    for (const k of agirKonular()) if (k !== ad) sira.push(k);
    for (const k of havuz.keys()) if (!sira.includes(k)) sira.push(k);
  }
  for (const konu of sira) {
    for (const q of havuz.get(konu) ?? []) {
      if (kullanilanIdler.has(q.id)) continue;
      kullanilanIdler.add(q.id);
      return { ...q, id: q.id + '-Y', kartId: '' };
    }
  }
  return null;
}

/** Çıkmış sınav referansındaki konu sırası (ağırdan hafife). Referans yoksa boş. */
let _agir = null;
function agirKonular() {
  if (_agir) return _agir;
  try {
    const r = JSON.parse(readFileSync(join(kok, 'scripts/cikmis-referans.json'), 'utf8'));
    _agir = r.konuAgirlik.map((k) => k.ad);
  } catch {
    _agir = [];
  }
  return _agir;
}

/** (eski imza korunur) */
function yedekSoruEski(soru, kaynak, kullanilanIdler) {
  const ad = mevzuatBul(String(soru), kaynak, null);
  if (!ad) return null;
  for (const q of yedekHavuz().get(ad) ?? []) {
    if (kullanilanIdler.has(q.id)) continue;
    kullanilanIdler.add(q.id);
    // Yedek kimliğine '-Y' eklenir: aynı id kaynakta ilerideki bir soruda geçerse
    // 'çakışma' sayılıp o soru atlanıyordu (deneme 50'den 49'a düşmüştü).
    return { ...q, id: q.id + '-Y', kartId: '' };
  }
  return null;
}

// ---------------------------------------------------------------- çalıştırma
// Bu dosya hem KİTAPLIK (üreteçler denetle()'yi içeri alır) hem ÇALIŞTIRILABİLİR rapor.
// Doğrudan çalıştırılmadıysa aşağısı ATLANIR — yoksa her import'ta 14.500 soru taranıyordu.
const dogrudan = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (!dogrudan) {
  // kitaplık kipi
} else {
const kart = veriOku('src/assets/kart-sorulari.ts', 'KART_SORULARI');
const duello = veriOku('src/assets/duello-sorulari.ts', 'DUELLO_SORULARI');

const kayit = [];
for (const [law, liste] of Object.entries(kart.veri)) {
  for (const q of liste) kayit.push({ kutu: 'kart', law: Number(law), q });
}
for (const q of duello.veri) kayit.push({ kutu: 'duello', law: q.kanun ?? null, q });

let tamam = 0;
let duzeltildi = 0;
const atilan = new Map();
const ornekler = [];
const at = new Set();
const yeniMetin = new Map();
for (const r of kayit) {
  const s = denetle(r.q, r.law);
  if (s.at) {
    atilan.set(s.at, (atilan.get(s.at) ?? 0) + 1);
    at.add(r.q);
    continue;
  }
  tamam++;
  if (s.degisti) {
    duzeltildi++;
    yeniMetin.set(r.q, s.soru);
    if (ornekler.length < 600) ornekler.push({ once: r.q.soru, sonra: s.soru });
  }
}

console.log('SORU STANDART DENETİMİ —', kayit.length, 'soru');
console.log('  standarda uygun (düzeltme sonrası):', tamam);
console.log('  DÜZELTİLEN (künye kanonikleştirildi):', duzeltildi);
console.log('  KENARA KALDIRILAN:', kayit.length - tamam);
for (const [s, n] of [...atilan].sort((a, b) => b[1] - a[1])) {
  console.log(`     ${String(n).padStart(5)}  ${s}`);
}

// --- düzeltme sonrası KENDİ KENDİNİ DENETLEME (sessiz bozulma en büyük risk) ---
{
  const kusur = new Map();
  const ornek = new Map();
  for (const [q, yeni] of yeniMetin) {
    const bas = yeni.slice(0, 300);
    const ekle = (ad) => {
      kusur.set(ad, (kusur.get(ad) ?? 0) + 1);
      if (!ornek.has(ad)) ornek.set(ad, yeni.slice(0, 165));
    };
    // İki kez "göre" tek başına kusur DEĞİL ("…Kanunu'na göre, X'in beyanına göre…" olabilir).
    // Kusur, KÜNYENİN iki kez yazılmasıdır.
    if (/göre,\s+[^.?]{0,140}?\b(kanun|yönetmeli|tebliğ|yönerge)[a-zçğıöşü'’]*\s+göre/i.test(bas)) {
      ekle('KÜNYE İKİ KEZ');
    }
    if (MADDE.test(yeni)) ekle('hâlâ madde atfı var');
    if (/\s,|,,|\s\.(?!\.)/.test(yeni)) ekle('noktalama bozuk');
    if (/\s{2,}/.test(yeni)) ekle('çift boşluk');
    if (/göre,\s*[.,;]/.test(yeni)) ekle('künyeden sonra gövde bozuk');
    if (yeni.length < 40) ekle('kök çok kısaldı');
    void q;
  }
  console.log('\n--- DÜZELTİLEN METİNLERİN DENETİMİ ---');
  if (!kusur.size) console.log('  kusur bulunamadı');
  for (const [a, n] of [...kusur].sort((x, y) => y[1] - x[1])) {
    console.log(`  ${String(n).padStart(5)}  ${a}`);
    console.log(`         örn: ${ornek.get(a)}`);
  }
}

const ornekSayi = bayrak('--ornek') ? Number(process.argv[process.argv.indexOf('--ornek') + 1] || 10) : 0;
if (ornekSayi > 0 && ornekler.length) {
  const adim = Math.max(1, Math.floor(ornekler.length / ornekSayi));
  for (let i = 0; i < ornekSayi && i * adim < ornekler.length; i++) {
    const o = ornekler[i * adim];
    console.log(`\n[${i + 1}] ÖNCE : ${String(o.once).replace(/\s+/g, ' ').slice(0, 200)}`);
    console.log(`    SONRA: ${o.sonra.slice(0, 200)}`);
  }
}

if (!bayrak('--uygula')) {
  console.log('\n(RAPOR — hiçbir dosya değişmedi. Uygulamak için --uygula)');
  process.exit(0);
}

// --- uygula ---
for (const [law, liste] of Object.entries(kart.veri)) {
  kart.veri[law] = liste.filter((q) => !at.has(q));
  for (const q of kart.veri[law]) if (yeniMetin.has(q)) q.soru = yeniMetin.get(q);
}
const yeniDuello = duello.veri.filter((q) => !at.has(q));
for (const q of yeniDuello) if (yeniMetin.has(q)) q.soru = yeniMetin.get(q);

function yaz(dosya, ad, veri) {
  const yol = join(kok, dosya);
  if (!existsSync(yol + '.yedek')) copyFileSync(yol, yol + '.yedek');
  const s = readFileSync(yol, 'utf8');
  const i = s.indexOf('export const ' + ad);
  const esit = s.indexOf('=', i);
  const a = s.indexOf('[', esit), b = s.indexOf('{', esit);
  const bas = a < 0 ? b : b < 0 ? a : Math.min(a, b);
  const son = s.lastIndexOf(s[bas] === '[' ? ']' : '}');
  const govde = Array.isArray(veri)
    ? '[\n' + veri.map((x) => '  ' + JSON.stringify(x)).join(',\n') + '\n]'
    : '{\n' + Object.entries(veri).map(([k, v]) => `  ${k}: [\n${v.map((x) => '    ' + JSON.stringify(x)).join(',\n')}\n  ]`).join(',\n') + '\n}';
  writeFileSync(yol, s.slice(0, bas) + govde + s.slice(son + 1), 'utf8');
  console.log('yazıldı:', dosya);
}
yaz('src/assets/kart-sorulari.ts', 'KART_SORULARI', kart.veri);
yaz('src/assets/duello-sorulari.ts', 'DUELLO_SORULARI', yeniDuello);
console.log('\nYedekler: *.ts.yedek');
}
