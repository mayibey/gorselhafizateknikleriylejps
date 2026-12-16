/**
 * Saf deneme sınavı (Tatbikat) mantığı — platform-bağımsız, DB/IO YOK.
 * Küratörlü SORULAR.json'lardan üretilen `KART_SORULARI` registry'sini (law_id → sorular)
 * okur; soru sırasını karıştırır ve puanlar. SRS'e DOKUNMAZ (sınav salt ölçümdür).
 *
 * NOT: Şık SIRASI karıştırılmaz — bazı açıklamalar "(C) şıkkı..." gibi harfe atıf yapar;
 * şıklar registry'de zaten "A) " önekinden ayıklanmış, doğru cevap index ile tutulur.
 */

import { type KartSoru } from '../assets/kart-sorulari';
import { type GenelDeneme } from '../assets/genel-denemeler';
import { type PremiumDeneme, type PremiumDenemeHam, type PremiumSoruHam } from '../assets/premium-denemeler';
import { KART_SORU_SAYILARI } from '../assets/kart-soru-sayilari';
import { EMIR_MADDE_KAPSAM, EMIR_SORU_SAYILARI } from '../assets/emir-madde-kapsam';
import { birlesikUyeler, ozetMaddeBilgi } from '@/lib/birlesik';

export type { KartSoru } from '../assets/kart-sorulari';
export type { GenelDeneme, GenelSoru } from '../assets/genel-denemeler';

// PERF (denetim #5): soru bankası (KART_SORULARI ~5MB) + genel denemeler BOOT'ta YÜKLENMESİN.
// Metadata (sinavVarMi/sinavSoruSayisi/testSayisi) küçük KART_SORU_SAYILARI manifestinden gelir;
// yalnız soru DÖNDÜREN fonksiyonlar çağrılınca lazy require ile banka yüklenir (Metro senkron require).
let _bank: Record<number, KartSoru[]> | null = null;
function bank(): Record<number, KartSoru[]> {
  return (_bank ??= (
    require('../assets/kart-sorulari') as { KART_SORULARI: Record<number, KartSoru[]> }
  ).KART_SORULARI);
}
let _genelM: GenelDeneme[] | null = null;
let _genelB: GenelDeneme[] | null = null;
let _genelK: GenelDeneme[] | null = null;
/** Genel deneme takımı: müşterek (varsayılan) · branş · karma · premium (80 soru, branş+rütbeye özel). */
export type GenelBlok = 'brans' | 'karma' | 'premium' | 'karmab';
let _genelP: GenelDeneme[] | null = null;
/** Genel deneme kaynağı (lazy; blok'a göre): müşterek (3) · branş (5) · karma (5×100). */

/** Branş denemesi önbelleği (slug -> çözülmüş denemeler). */
const _digerB: Record<string, GenelDeneme[]> = {};

/**
 * Kimlik listesini gerçek sorulara çevirir. Banka lawId'ye göre dizili olduğu için
 * bir kez id->soru haritası kurulur (lazy; yalnız branş denemesi açılınca).
 */
let _idHarita: Map<string, KartSoru> | null = null;
function idHarita(): Map<string, KartSoru> {
  if (_idHarita) return _idHarita;
  _idHarita = new Map();
  // Soru, bankada durduğu kanunun kimliğini ÜSTÜNDE taşır (17 Ara 2026). Taşımayınca kimlik listesiyle
  // kurulan denemelerde (14 branş + branşa göre karma) "İlgili kart" başka kanuna gidiyor, yanlış cevap
  // bütün kanunların aynı numaralı maddesini zayıf havuza sokuyordu.
  for (const [lawId, liste] of Object.entries(bank())) {
    for (const q of liste as KartSoru[]) if (q?.id) _idHarita.set(String(q.id), { ...q, lawId: Number(lawId) } as KartSoru);
  }
  return _idHarita;
}
function bransDigerCoz(brans: string): GenelDeneme[] {
  const kaynak = (
    require('../assets/genel-denemeler-brans-diger') as {
      GENEL_DENEMELER_BRANS_DIGER: Record<string, { no: number; baslik: string; idler: string[] }[]>;
    }
  ).GENEL_DENEMELER_BRANS_DIGER;
  const liste = kaynak[brans];
  if (!liste) return [];
  const harita = idHarita();
  return liste.map((d) => ({
    no: d.no,
    baslik: d.baslik,
    // Bankada bulunamayan kimlik ATLANIR (soru silinmiş olabilir) — sınav yine de açılır.
    sorular: d.idler.map((id) => harita.get(id)).filter(Boolean) as GenelDeneme['sorular'],
  })).filter((d) => d.sorular.length > 0);
}

function genelKaynak(blok?: GenelBlok, brans?: string | null): GenelDeneme[] {
  // BRANŞA GÖRE KARMA (26 Eyl 2026): 'brans' parametresi burada karma ANAHTARIDIR
  // (karmaAnahtar(): branş slug'ı ya da 'jandarma-uzm').
  if (blok === 'karmab') return brans ? (_karmaB[brans] ??= karmaBransCoz(brans)) : [];
  // PREMIUM (24 Eyl 2026): tüm branşların denemeleri tek listede; numara (no) küresel ve
  // kalıcı. Kişiye göre süzme Denemeler ekranında (premiumDenemeler).
  if (blok === 'premium') return (_genelP ??= premiumKaynak());
  if (blok === 'karma')
    return (_genelK ??= (
      require('../assets/genel-denemeler-karma') as { GENEL_DENEMELER_KARMA: GenelDeneme[] }
    ).GENEL_DENEMELER_KARMA);
  if (blok === 'brans') {
    // JANDARMA: kendi hazır dosyası (5×50, metinli).
    if (!brans || brans === 'jandarma')
      return (_genelB ??= (
        require('../assets/genel-denemeler-brans') as { GENEL_DENEMELER_BRANS: GenelDeneme[] }
      ).GENEL_DENEMELER_BRANS);
    // DİĞER 14 BRANŞ (1 Eyl 2026): denemeler yalnız soru KİMLİĞİ olarak tutulur; metin
    // uygulamanın kendi bankasından çözülür (kopyalasaydık uygulama ~4 MB şişerdi).
    return (_digerB[brans] ??= bransDigerCoz(brans));
  }
  return (_genelM ??= (
    require('../assets/genel-denemeler') as { GENEL_DENEMELER: GenelDeneme[] }
  ).GENEL_DENEMELER);
}

let _premium: PremiumDeneme[] | null = null;
function premiumKaynak(): PremiumDeneme[] {
  if (_premium) return _premium;
  const { PREMIUM_SORULAR, PREMIUM_DENEMELER_HAM } = require('../assets/premium-denemeler') as {
    PREMIUM_SORULAR: PremiumSoruHam[];
    PREMIUM_DENEMELER_HAM: PremiumDenemeHam[];
  };
  // Tekil tablodan kur: şıklar denemedeki dizilişe göre sıralanır, doğru cevap indeksi ona göre.
  _premium = PREMIUM_DENEMELER_HAM.map((d) => ({
    no: d.no,
    kod: d.kod,
    baslik: d.baslik,
    brans: d.brans,
    rutbe: d.rutbe,
    sorular: d.r.map(([i, dizilis], n) => {
      const q = PREMIUM_SORULAR[i];
      const sira = [...dizilis].map(Number);
      return {
        id: `${d.kod}-${String(n + 1).padStart(2, '0')}`,
        lawId: q.l,
        soru: q.k,
        siklar: sira.map((j) => q.s[j]),
        dogru: sira.indexOf(q.d),
        aciklama: q.a,
        kaynak: q.y,
        zorluk: 'orta',
        kartId: '',
      };
    }),
  }));
  return _premium;
}

/**
 * Sorunun kanunu, KESİN olarak: denemedeki soru lawId taşıyorsa o, yoksa kanun bankasında durduğu
 * kanun. Addan tahmin YOK (tahmin CMK sorusunu TCK sanıyordu, 15 Ara 2026); bilinmiyorsa null.
 */
let _soruKanun: Map<string, number> | null = null;
export function soruLawId(id: string): number | null {
  const lawId = (soruBul(id) as { lawId?: number } | null)?.lawId;
  if (typeof lawId === 'number') return lawId;
  if (!_soruKanun) {
    _soruKanun = new Map();
    for (const [k, liste] of Object.entries(bank())) for (const q of liste as KartSoru[]) if (q?.id) _soruKanun.set(String(q.id), Number(k));
  }
  return _soruKanun.get(id) ?? null;
}

/**
 * Soru kimliğinden soruyu bulur (banka + müşterek/branş/karma/premium denemeler). Sonuçlar ekranı
 * yanlış listesini cihazda kimlikle tutar, metni buradan çözer (7 Eki 2026). Bulunamazsa null.
 */
let _soruBulHarita: Map<string, KartSoru> | null = null;
export function soruBul(id: string): KartSoru | null {
  if (!_soruBulHarita) {
    const h = new Map(idHarita());
    for (const blok of [undefined, 'karma', 'brans', 'premium'] as const) {
      for (const d of genelKaynak(blok)) for (const q of d.sorular) if (q?.id && !h.has(String(q.id))) h.set(String(q.id), q);
    }
    _soruBulHarita = h;
  }
  const q = _soruBulHarita.get(id);
  if (q) return q;
  // Son çare: eski (kaldırılmış 100 soruluk karma) denemelerin soruları yalnız düello havuzunda kaldı.
  const d = (require('../assets/duello-sorulari') as { DUELLO_SORULARI: KartSoru[] }).DUELLO_SORULARI.find((x) => x.id === id);
  return d ?? null;
}

/** Premium deneme meta bilgisi (kişiye süzme için branş + rütbe dahil). */
export function premiumDenemeler(): { no: number; baslik: string; soruSayisi: number; brans: string; rutbe: string }[] {
  return premiumKaynak().map((d) => ({
    no: d.no, baslik: d.baslik, soruSayisi: d.sorular.length, brans: d.brans, rutbe: d.rutbe,
  }));
}

/** Premium denemenin görünen başlığı ("Jandarma Subay — Premium Deneme 1"). */
export function premiumDenemeBasligi(no: number): string {
  return premiumKaynak().find((d) => d.no === no)?.baslik ?? `Premium Deneme ${no}`;
}

const _karmaB: Record<string, GenelDeneme[]> = {};
function karmaBransCoz(anahtar: string): GenelDeneme[] {
  const kaynak = (
    require('../assets/genel-denemeler-karma-brans') as {
      GENEL_DENEMELER_KARMA_BRANS: Record<string, { no: number; baslik: string; idler: string[] }[]>;
    }
  ).GENEL_DENEMELER_KARMA_BRANS;
  const harita = idHarita();
  return (kaynak[anahtar] ?? [])
    .map((d) => ({
      no: d.no,
      baslik: d.baslik,
      sorular: d.idler.map((id) => harita.get(id)).filter(Boolean) as GenelDeneme['sorular'],
    }))
    .filter((d) => d.sorular.length > 0);
}

/** Karma deneme anahtarı: Jandarma uzman erbaş / uzman jandarma ayrı (müşterekte 4678 ve Sözleşmeli Yön. yok). */
export function karmaAnahtar(brans?: string | null, rutbe?: string | null): string | null {
  if (!brans) return null;
  return brans === 'jandarma' && (rutbe === 'uzmerb' || rutbe === 'uzmj') ? 'jandarma-uzm' : brans;
}

/** Uzman rütbede müşterek denemedeki 4678 / Sözleşmeli Yön. sorusunu yedeğiyle değiştirir (sıra korunur). */
export function uzmIcinMusterek(sorular: KartSoru[], rutbe?: string | null): KartSoru[] {
  if (rutbe !== 'uzmerb' && rutbe !== 'uzmj') return sorular;
  const yedek = (require('../assets/genel-denemeler-karma-brans') as { MUSTEREK_UZM_YEDEK: Record<string, string> })
    .MUSTEREK_UZM_YEDEK;
  const harita = idHarita();
  return sorular.map((q) => (q.id && yedek[q.id] && harita.get(yedek[q.id])) || q);
}

/** Karma deneme sonucunun sunucudaki deneme numarası (branşlar arası sıralama karışmasın). */
export function karmaSunucuNo(anahtar: string, no: number): number {
  return (KARMA_ANAHTAR_ID[anahtar] ?? 99) * 100 + no;
}

/** Bir sınav cevabı: hangi soru, hangi şık seçildi. */
export type SinavCevap = { soruIndex: number; secilenIndex: number };

/**
 * EMİR SÜZGECİ — Ek-1'de her branş için yalnız kanun değil, sınava girebilecek MADDELER de yazılı.
 * Emir bir kanunun sadece birkaç maddesini kapsıyorsa (örn. MEBS'te Merkezî Yönetim Harcama
 * Belgeleri Yönetmeliği: 5, 43, 46, 48, 63, 66, 67) aday, sınavda karşılaşmayacağı maddeye
 * çalışmasın diye o kanunun diğer soruları Talim'de GÖSTERİLMEZ.
 *
 * Aynı kitap başka branşta geniş kapsamlı olabilir (Harcama Belgeleri Maliye'de "1-34 ve 40-46"),
 * bu yüzden süzgeç BRANŞA göredir. Süzgeçte olmayan kanunda süzme yapılmaz (güvenli taraf).
 */
function emirIzin(lawId: number, brans?: string | null): number[] | null {
  if (!brans) return null;
  return EMIR_MADDE_KAPSAM[brans]?.[lawId] ?? EMIR_MADDE_KAPSAM['müşterek']?.[lawId] ?? null;
}
function emirdeMi(kaynak: string | undefined, izin: number[]): boolean {
  const m = /m\.\s*(\d{1,3})/.exec(kaynak ?? '');
  return !m || izin.includes(Number(m[1]));   // madde bilgisi yoksa eleme
}
/** Bir kanunun, branşın emrine göre süzülmüş soru havuzu (süzgeç yoksa havuzun kendisi). */
function havuz(lawId: number, brans?: string | null): KartSoru[] {
  const sorular = bank()[lawId] ?? [];
  const izin = emirIzin(lawId, brans);
  return izin ? sorular.filter((q) => emirdeMi(q.kaynak, izin)) : sorular;
}

/** Bir kanunun deneme sınavı var mı (en az 1 soru)? (sayı manifestinden — banka yüklenmez.) */
export function sinavVarMi(lawId: number, brans?: string | null): boolean {
  return sinavSoruSayisi(lawId, brans) > 0;
}

/** Bir kanunun deneme sınavı soru sayısı (yoksa 0). (sayı manifestinden — banka yüklenmez.) */
export function sinavSoruSayisi(lawId: number, brans?: string | null): number {
  if (brans) {
    const suzulmus = EMIR_SORU_SAYILARI[brans]?.[lawId] ?? EMIR_SORU_SAYILARI['müşterek']?.[lawId];
    if (suzulmus != null) return suzulmus;
  }
  return KART_SORU_SAYILARI[lawId] ?? 0;
}

/** Fisher-Yates karıştırma (enjekte RNG ile). Girdiyi mutasyona uğratmaz. */
function karistir<T>(dizi: readonly T[], rastgele: () => number): T[] {
  const a = [...dizi];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rastgele() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Bir kanunun sınav sorularını (soru sırası karıştırılmış) döndürür.
 * `rastgele` enjekte edilebilir → saf/test edilebilir (default Math.random).
 * Kanunun sorusu yoksa boş dizi.
 */
export function getSinavSorulari(
  lawId: number,
  rastgele: () => number = Math.random,
  brans?: string | null,
): KartSoru[] {
  const sorular = havuz(lawId, brans);
  if (sorular.length === 0) return [];
  return karistir(sorular, rastgele);
}

// --- GENEL DENEMELER (Tatbikat) — karma, çok-kanun; "Genel Deneme 1/2/3" ---

/** Kaç genel deneme var (Tatbikat listesi). blok='brans' → branş denemeleri. */
export function genelDenemeSayisi(blok?: GenelBlok, brans?: string | null): number {
  return genelKaynak(blok, brans).length;
}

/** Genel deneme meta bilgisi (no/başlık/soru sayısı). blok='brans' → branş denemeleri. */
export function genelDenemeler(blok?: GenelBlok, brans?: string | null): { no: number; baslik: string; soruSayisi: number }[] {
  return genelKaynak(blok, brans).map((d) => ({ no: d.no, baslik: d.baslik, soruSayisi: d.sorular.length }));
}

/** Bir genel denemenin sorularını (karışık) döndürür. GenelSoru KartSoru-uyumlu (+ kartId). */
export function getGenelDenemeSorulari(no: number, blok?: GenelBlok, brans?: string | null): KartSoru[] {
  const d = genelKaynak(blok, brans).find((x) => x.no === no);
  if (!d || d.sorular.length === 0) return [];
  // SIRA SABİT (başkan, 23 Ağu: "denemelerin hepsinde sorular random olmamalı, her soru
  // ve sırası sabit olmalı"). Deneme gerçek sınav gibi hep aynı kitapçık: "Soru 14"
  // herkeste aynı soru, yanlış listesindeki numara sonradan da anlamını korur.
  return [...d.sorular];
}

/** Genel denemede kaç soru var (yoksa 0). blok='brans' → branş denemeleri. */
export function genelDenemeSoruSayisi(no: number, blok?: GenelBlok): number {
  return genelKaynak(blok).find((x) => x.no === no)?.sorular.length ?? 0;
}

// --- Testlere bölme (uzun kanunlarda tek seferde 50 soru yorucu → ~20'şerlik Test 1/2/3…) ---

/** Bir testin hedef soru sayısı. */
export const TEST_BOYUT = 20;
// Son parça bundan azsa bir öncekine eklenir (tek/çok küçük soruluk test olmasın; 41 → 20+21).
const MIN_ARTIK = 8;

/**
 * Bir kanunun soru havuzunu STABİL dilimlere böler → [ [başlangıç, bitiş), … ] (registry sırası).
 * Dilim KÜMESİ sabittir (Test 2 hep aynı sorular) → puan/devam test bazında anlamlı.
 */
function testSinirlari(toplam: number): [number, number][] {
  if (toplam <= 0) return [];
  const out: [number, number][] = [];
  let i = 0;
  while (i < toplam) {
    let son = Math.min(i + TEST_BOYUT, toplam);
    if (toplam - son > 0 && toplam - son < MIN_ARTIK) son = toplam; // küçük artığı bu teste kat
    out.push([i, son]);
    i = son;
  }
  return out;
}

/** Bir kanunun test sayısı (0 = sınav yok). Branş verilirse emir süzgecinden sonraki sayı. */
export function testSayisi(lawId: number, brans?: string | null): number {
  return testSinirlari(sinavSoruSayisi(lawId, brans)).length;
}

/** Bir testin soru sayısı (geçersiz test index → 0). */
export function testSoruSayisi(lawId: number, testIndex: number, brans?: string | null): number {
  const s = testSinirlari(sinavSoruSayisi(lawId, brans))[testIndex];
  return s ? s[1] - s[0] : 0;
}

/**
 * Bir testin (sabit dilim) sorularını döndürür — dilim İÇİNDE karıştırılmış. Küme sabit
 * (Test N hep aynı sorular), sıra her denemede değişir (devam için sıra ayrıca saklanır).
 */
export function getTestSorulari(
  lawId: number,
  testIndex: number,
  rastgele: () => number = Math.random,
  brans?: string | null,
): KartSoru[] {
  const sorular = havuz(lawId, brans);
  if (sorular.length === 0) return [];
  const s = testSinirlari(sorular.length)[testIndex];
  if (!s) return [];
  return karistir(sorular.slice(s[0], s[1]), rastgele);
}

/**
 * MADDE ANAHTARI (17 Ara 2026) — aynı numaralı ama AYRI maddeler karışmasın:
 *   "5" = madde 5 · "13/A" = harfli madde · "E9" = Ek Madde 9 · "G4" = Geçici Madde 4.
 * Önce yalnız "m." sonrası sayıya bakılıyordu: "Ek Madde 3" sorusu kartı olduğu hâlde karta gitmiyor,
 * "Ek m.9" sorusu da ilgisiz 9. maddenin kartını açıyordu.
 * 5442'de büyük harf FIKRAYI gösterir ("m.11/D" = 11. maddenin D fıkrası); orada harf maddeye eklenmez.
 */
export function kaynakMaddeAnahtarlari(kaynak: string): string[] {
  const out = new Set<string>();
  const harfFikra = /5442|İl İdaresi/.test(kaynak);
  const sayilar = (x: string) => x.split('-').map((v) => parseInt(v, 10)).filter((v) => !Number.isNaN(v));
  const kalan = kaynak.replace(
    /(?:m\.\s*)?(Ek|Geçici|Geç\.?)\s*(?:Madde|m\.)?\s*(\d+(?:-\d+)*)/gi,
    (_t, tur: string, no: string) => {
      for (const v of sayilar(no)) out.add(`${/^ek/i.test(tur) ? 'E' : 'G'}${v}`);
      return ' ';
    },
  );
  for (const m of kalan.matchAll(/m\.\s*(\d+(?:-\d+)*)(?:\/([A-ZÇĞİÖŞÜ])(?![a-zçğıöşü]))?/g)) {
    const nolar = sayilar(m[1]);
    if (m[2] && !harfFikra && nolar.length === 1) out.add(`${nolar[0]}/${m[2]}`);
    else for (const v of nolar) out.add(String(v));
  }
  return [...out];
}

/** Kartın kapsadığı madde anahtarları (Ek/Geçici/harfli kartlar + birleşik kart üyeleri dahil). */
export function kartMaddeAnahtarlari(k: { madde_no: string; gorsel_yolu: string | null }): Set<string> {
  const oz = ozetMaddeBilgi(k.gorsel_yolu);
  if (oz?.kind === 'ek') return new Set(oz.maddeler.map((v) => `E${v}`));
  if (oz?.kind === 'gec') return new Set(oz.maddeler.map((v) => `G${v}`));
  const s = new Set<string>();
  const mm = k.madde_no.match(/m\.\s*(\d+)(?:\/([A-ZÇĞİÖŞÜ]))?/);
  if (mm) s.add(mm[2] ? `${mm[1]}/${mm[2]}` : mm[1]);
  for (const u of birlesikUyeler(k.gorsel_yolu) ?? []) s.add(String(u));
  return s;
}

/** Zayıf havuz eşleştirmesi için karttan gereken minimum alanlar. */
export type EslesmeKart = { id: number; madde_no: string; gorsel_yolu: string | null }

/**
 * SORUNUN KANUNU — "İlgili kartı çalış" doğru karta gitsin diye (başkan, 23 Ağu).
 *
 * Eski hâli YANLIŞTI: eşleştirme yalnız MADDE NUMARASINA bakıyordu. Genel denemede
 * havuzda TÜM kanunların kartları olduğu için "6284 m.5" sorusu, madde 5 olan ilk
 * karta (TCK m.5 olabilir) gidiyordu. Önce kanun bulunur, sonra o kanunun kartları
 * içinde madde eşleştirilir.
 *
 * Kanun iki yoldan çıkarılır: (1) kaynak künyesindeki kanun numarası ("6284 m.5"),
 * (2) soru metninin başındaki tam ad ("6284 sayılı Ailenin Korunması… Kanun'a göre").
 */
export function soruKanunId(
  soruMetni: string,
  kaynak: string,
  kartlar: readonly { law_id: number; law_ad: string }[],
): number | null {
  if (kartlar.length === 0) return null;
  const kanunlar = new Map<number, string>();
  for (const k of kartlar) if (!kanunlar.has(k.law_id)) kanunlar.set(k.law_id, k.law_ad ?? '');

  // 1) Kanun numarası (kaynak künyesi ya da soru metninin başı)
  const no =
    kaynak.match(/(\d{3,4})/)?.[1] ?? soruMetni.slice(0, 140).match(/(\d{3,4})\s*sayılı/)?.[1] ?? null;
  if (no) {
    for (const [id, ad] of kanunlar) if (ad.includes(no)) return id;
  }

  // 2) Ad benzerliği — soru metninin ilk cümlesindeki kelimeler kanun adıyla örtüşsün.
  const sade = (x: string) =>
    x.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').split(' ').filter((w) => w.length > 4);
  const bas = new Set(sade(soruMetni.slice(0, 160)));
  if (bas.size === 0) return null;
  let enIyi: number | null = null;
  let enSkor = 0;
  for (const [id, ad] of kanunlar) {
    const kel = sade(ad);
    if (kel.length === 0) continue;
    let ortak = 0;
    for (const w of kel) if (bas.has(w)) ortak++;
    const skor = ortak / kel.length;
    if (skor > enSkor) {
      enSkor = skor;
      enIyi = id;
    }
  }
  return enSkor >= 0.5 ? enIyi : null;
};

/**
 * Verilen soru kaynağıyla eşleşen kart id'lerini bulur (saf).
 * Bir kart eşleşir = kaynaktaki madde no'larından en az biri kartın maddesidir.
 * Kart maddeleri: madde_no'daki "m.<no>" + (birleşik/ayırt-özet kartlarda) gorsel
 * anahtarından TÜM üye madde no'ları → ör. m.21-22 ayırt kartı, "m.22" sorusuyla da eşleşir.
 * Eşleşme yoksa boş dizi (çağıran sessiz geçer).
 */
export function eslesenKartIdleri(kaynak: string, kartlar: readonly EslesmeKart[]): number[] {
  const hedef = kaynakMaddeAnahtarlari(kaynak);
  if (hedef.length === 0) return [];
  const ids: number[] = [];
  for (const k of kartlar) {
    const kartinki = kartMaddeAnahtarlari(k);
    if (hedef.some((h) => kartinki.has(h))) ids.push(k.id);
  }
  return ids;
}

/**
 * ÇOK KARTLI MADDEDE DOĞRU KART (16 Eki 2026 — Özge Lavinya, karma denemede 10 bildirim).
 * Bir maddenin birden fazla kartı varken "İlgili kartı çalış" hep İLK kartı açıyordu; sorunun
 * konusu çoğu zaman 2. ya da 3. karttaydı (Mera m.3 "Büyükbaş Hayvan Birimi" → 2. kart).
 * Soru kökü + doğru şıkkın kelime kökleri her adayın anlatım metniyle karşılaştırılır; tırnak
 * içindeki terim ('istihsal vasıtaları') 3 kat sayılır, bütün adaylarda geçen kelime sayılmaz.
 * Hiç örtüşme yoksa (ya da eşitlikte) eski davranış: ilk kart. Saf; metin dışarıdan verilir.
 */
const YAYGIN_KOK = new Set(
  kelimeKokleri('kanun kanunu göre aşağıdakilerden hangisi hangisidir madde maddesi kart kartı komutanım görselde konusu sayılı tanım tanımı olarak ilgili'),
);

function kelimeKokleri(metin: string): Set<string> {
  const out = new Set<string>();
  for (const w of metin.toLocaleLowerCase('tr').split(/[^\p{L}\p{N}]+/u)) {
    if (w.length >= 4 && !/^\d+$/.test(w)) out.add(w.slice(0, 5));
  }
  return out;
}

export function enUygunKartId(
  soru: { soru: string; siklar: string[]; dogru: number },
  adaylar: readonly EslesmeKart[],
  metin: (gorselYolu: string | null) => string | null,
): number | null {
  if (adaylar.length === 0) return null;
  if (adaylar.length === 1) return adaylar[0].id;
  const agir = new Set<string>();
  for (const m of soru.soru.matchAll(/(?:^|\s)['‘“"]([^'’”"]{3,60})['’”"]/g)) {
    for (const k of kelimeKokleri(m[1])) agir.add(k);
  }
  const hedef = kelimeKokleri(`${soru.soru} ${soru.siklar[soru.dogru] ?? ''}`);
  for (const k of YAYGIN_KOK) hedef.delete(k);
  const kokler = adaylar.map((k) => kelimeKokleri(metin(k.gorsel_yolu) ?? ''));
  const ortak = new Set([...kokler[0]].filter((w) => kokler.every((s) => s.has(w))));
  let en = adaylar[0].id;
  let enSkor = 0;
  adaylar.forEach((k, i) => {
    let skor = 0;
    for (const w of hedef) if (kokler[i].has(w) && !ortak.has(w)) skor += agir.has(w) ? 3 : 1;
    if (skor > enSkor) {
      enSkor = skor;
      en = k.id;
    }
  });
  return en;
}

/** Teyit-quiz için karttan gereken alanlar (law_id soru registry'sini seçer). */
export type TeyitKart = { id: number; law_id: number; madde_no: string; gorsel_yolu: string | null };

/**
 * ZAYIF HAVUZ TEYİDİ (saf): verilen (çalışılmış zayıf) kartların HER BİRİ için, o kartın
 * maddesine ait BİR soru döndürür → { soru, cardId }. Öz-rapor ("biliyorum") yerine OBJEKTİF
 * teyit: Etüt sonunda kullanıcı bu soruları çözer; doğru → kart havuzdan çıkışa sayılır.
 * Kartın maddesine soru yoksa kart atlanır (yalnız çalışma değeri sayılır — mevcut davranış).
 * Aynı soru iki karta düşmez. `rastgele` enjekte edilebilir (test + çeşitlilik).
 */
export function teyitSorulari(
  kartlar: readonly TeyitKart[],
  rastgele: () => number = Math.random,
): { soru: KartSoru; cardId: number }[] {
  const out: { soru: KartSoru; cardId: number }[] = [];
  const kullanilmis = new Set<string>();
  for (const k of kartlar) {
    const sorular = bank()[k.law_id];
    if (!sorular || sorular.length === 0) continue;
    const kartNo = kartMaddeAnahtarlari(k);
    if (kartNo.size === 0) continue;
    const adaylar = sorular.filter(
      (s) => !kullanilmis.has(s.id) && kaynakMaddeAnahtarlari(s.kaynak).some((n) => kartNo.has(n)),
    );
    if (adaylar.length === 0) continue;
    const secili = adaylar[Math.floor(rastgele() * adaylar.length)];
    kullanilmis.add(secili.id);
    out.push({ soru: secili, cardId: k.id });
  }
  return out;
}

/** Verilen cevapları puanlar (saf). */
/** Her doğru cevabın puanı (deneme puanı — 50 soruluk genel deneme = 100 puan). */
export const PUAN_KATSAYI = 2;

/**
 * Bir genel denemede soru başına puan. Karma denemeler 100 soruluk (gerçek sınav uzunluğu),
 * orada soru başına 1 puan → toplam 100 (başkan, 23 Ağu). 50 soruluk denemelerde 2 puan.
 * Premium 80 soru: soru başına 1 puan (sunucuda puan tam sayı; 1,25 kesirli olurdu).
 */
export function puanKatsayisi(blok?: GenelBlok): number {
  return blok === 'karma' || blok === 'premium' || blok === 'karmab' ? 1 : PUAN_KATSAYI;
}

export function puanlaSinav(
  cevaplar: SinavCevap[],
  sorular: KartSoru[],
  katsayi: number = PUAN_KATSAYI,
): { dogru: number; toplam: number; yuzde: number; puan: number; toplamPuan: number } {
  const toplam = sorular.length;
  let dogru = 0;
  for (const c of cevaplar) {
    const soru = sorular[c.soruIndex];
    if (soru && c.secilenIndex === soru.dogru) dogru++;
  }
  const yuzde = toplam > 0 ? Math.round((dogru / toplam) * 100) : 0;
  return { dogru, toplam, yuzde, puan: dogru * katsayi, toplamPuan: toplam * katsayi };
}

/** Branş slug → seed branş id (sanal kimlik için; seed.ts ile birebir). */
const BRANS_ID: Record<string, number> = {
  jandarma: 1, mebs: 2, havacilik: 3, personel: 4, maliye: 5, istihkam: 6, ikmal: 7,
  bakim: 8, bando: 9, tabip: 10, eczaci: 12, saglik: 13, kimyager: 14, veteriner: 15,
  muhendis: 16,
};
const KARMA_ANAHTAR_ID: Record<string, number> = { ...BRANS_ID, 'jandarma-uzm': 17 };

/**
 * Genel denemenin SANAL kanun kimliği (sonuç/skor bu kimlikle saklanır).
 *
 * 1 Eyl 2026: branş denemelerinde BRANŞ da hesaba katılır. Eskiden yalnız -(100+no) idi;
 * kullanıcı branşını değiştirince başka branşın denemesinin puanı görünüyordu (başkan
 * bildirdi: MEBS Deneme 1'de eski Jandarma skoru çıktı). Jandarma ESKİ kimliği korur ki
 * geçmiş puanlar kaybolmasın.
 */
export function genelSanalLawId(blok: GenelBlok | undefined, no: number, brans?: string | null): number {
  if (blok === 'karma') return -(200 + no);
  // Premium: -(6000+no) — branş kimlikleri en fazla -(3000+16*100+no)'ya kadar gider, çakışmaz.
  if (blok === 'premium') return -(6000 + no);
  // Branşa göre karma: -(20000 + anahtar*10 + no) → -20010…-20175; diğer kimliklerle çakışmaz.
  if (blok === 'karmab') return -(20000 + (KARMA_ANAHTAR_ID[brans ?? ''] ?? 99) * 10 + no);
  if (blok !== 'brans') return -no;
  if (!brans || brans === 'jandarma') return -(100 + no);
  const bid = BRANS_ID[brans] ?? 99;
  return -(3000 + bid * 100 + no);
}
