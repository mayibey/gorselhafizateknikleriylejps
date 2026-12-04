/**
 * İndirme yöneticisi — bir kanunun TÜM görsellerini cihaza (documentDirectory/jsps/...) indirir;
 * çalışırken yerelden okunur (anında + offline). Per-dosya iner (var olanı atlar → kopan yerden
 * devam). İndirilen kanun klasörleri AsyncStorage'da tutulur; çözümleyici (gorsel-kaynak) bunu
 * SENKRON okur → yerel dosya varsa onu kullanır.
 *
 * Web: documentDirectory yok → indirme desteklenmez (UI butonu gizler; içerik gömülü/uzak okunur).
 * NOT (v2 sertleştirme): per-dosya sha256 (expo-crypto) checksum + createDownloadResumable byte-
 * ilerleme + AES at-rest şifreleme (expo-secure-store anahtar) — bu temelin üstüne eklenir.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import { AppState, Platform } from 'react-native';

import { KANUN_BOYUT } from '../assets/kart-boyutlari';
import { KART_GORSEL_YOLLARI } from '../assets/kart-gorselleri';
import { KART_SES_YOLLARI } from '../assets/kart-sesleri';
import { SES_BOYUT } from '../assets/ses-boyutlari';
import { ICERIK_TABANI, IMZALI_URL_AKTIF } from '@/constants/config';
import { icerikAnahtari } from './cihaz-anahtar';
import { kisiselOzellikAcikMi } from './ozellik';
import { gorselFiligran, imzaliUrller } from './imzali-url';
import { sesTamIndiMi } from './ses-onbellek';
import { aesSifrele, b64ToBytes, bytesToB64 } from './sifreleme';

/** Cihazda indirme destekleniyor mu (web'de hayır). */
export const indirmeDestekli = !!FileSystem.documentDirectory;

/** Bir kanunun indirme boyutu kestirimi (bayt) — manifesten, indirmeden ÖNCE bilinir. */
export function kanunTahminiBoyut(klasor: string): number {
  return KANUN_BOYUT[klasor] ?? 0;
}

/** Bayt → okunur boyut ("45 MB", "1.2 GB", "820 KB"). 0/negatif → boş. */
export function boyutMetni(bayt: number): string {
  if (!bayt || bayt <= 0) return '';
  const mb = bayt / 1048576;
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
  if (mb >= 10) return `${Math.round(mb)} MB`;
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bayt / 1024))} KB`;
}

const KOK = (FileSystem.documentDirectory ?? '') + 'jsps/';
const DURUM_ANAHTAR = 'jsps.indirilen.kanunlar';

// Modül-içi önbellek: indirilmiş kanun klasörleri (ör. "tck"). Çözümleyici bunu senkron okur.
let indirilmis = new Set<string>();
let yuklendi = false;

const bekle = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Ön plana dönene kadar bekle. Uygulama arka plandayken ağ istekleri OS tarafından kesilir;
 * bunu "hata" saymak yerine ön planı bekleyip devam ederiz → indirme İPTAL olmaz, DURAKLAR.
 * (Ön plan servisi izni almadığımız için gerçek arka-plan indirmesi yok; duraklat-devam et modeli.)
 */
// Uygulama kaç kez arka plana geçti. Bir deneme sürerken bu sayı değiştiyse hata "arka plan
// yüzünden" sayılır (iOS kesilen isteğin hatasını çoğu zaman ön plana DÖNÜNCE verir; o an
// currentState zaten 'active' olduğundan eski kontrol bunu gerçek hata sanıyordu).
let arkaPlanSayaci = 0;
AppState.addEventListener('change', (s) => {
  if (s !== 'active') arkaPlanSayaci++;
});

function onPlanBekle(): Promise<void> {
  if (AppState.currentState === 'active') return Promise.resolve();
  return new Promise<void>((resolve) => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') {
        sub.remove();
        resolve();
      }
    });
  });
}

// ---- İndirme durumu yöneticisi (modül-içi, reaktif) ----
// State ekran hafızasında değil BURADA tutulur → başka sekmeye geçip dönünce / arka plandan
// gelince yüzde kaybolmaz; iki bileşen aynı indirmeyi çift başlatmaz (tek uçuş).
export type AktifIndirme = { yuzde: number; iniyor: boolean; inenBayt: number };
const aktif = new Map<string, AktifIndirme>();
const promiseler = new Map<string, Promise<void>>();
const dinleyiciler = new Map<string, Set<() => void>>();

function bildir(klasor: string) {
  dinleyiciler.get(klasor)?.forEach((fn) => fn());
}

/** Bir kanunun anlık indirme durumu (yüzde + iniyor mu). Yoksa undefined. */
export function indirmeDurumuAl(klasor: string): AktifIndirme | undefined {
  return aktif.get(klasor);
}

/** Bir kanunun indirme durumundaki değişimleri dinle (abonelik). Geri dönen fn ile çöz. */
export function indirmeDinle(klasor: string, fn: () => void): () => void {
  let s = dinleyiciler.get(klasor);
  if (!s) {
    s = new Set();
    dinleyiciler.set(klasor, s);
  }
  s.add(fn);
  return () => {
    s?.delete(fn);
  };
}

/** Uygulama açılışında bir kez çağır → indirilmiş kanun listesini belleğe al. */
export async function indirmeDurumYukle(): Promise<void> {
  if (yuklendi) return;
  try {
    const ham = await AsyncStorage.getItem(DURUM_ANAHTAR);
    if (ham) indirilmis = new Set(JSON.parse(ham) as string[]);
  } catch {
    // sessiz: ilk açılış / bozuk kayıt → boş set
  }
  yuklendi = true;
}

async function durumKaydet() {
  try {
    await AsyncStorage.setItem(DURUM_ANAHTAR, JSON.stringify([...indirilmis]));
  } catch {
    // sessiz
  }
}

/** Bu kanun klasörü tamamen indirilmiş mi? (çözümleyici senkron çağırır) */
export function kanunIndirilmisMi(klasor: string): boolean {
  return indirilmis.has(klasor);
}

/** Bir kanun klasörünün tüm görsel kayıtları (manifest'ten). */
export function kanunGorselleri(klasor: string): { key: string; yol: string }[] {
  return Object.entries(KART_GORSEL_YOLLARI)
    .filter(([, yol]) => yol.startsWith(`${klasor}/`))
    .map(([key, yol]) => ({ key, yol }));
}

/** Bir kanun klasörünün tüm ses kayıtları (manifest'ten). */
export function kanunSesleri(klasor: string): { key: string; yol: string }[] {
  return Object.entries(KART_SES_YOLLARI)
    .filter(([, yol]) => yol.startsWith(`${klasor}/`))
    .map(([key, yol]) => ({ key, yol }));
}

/** İçerik-göreli yolun (ör. "tck/tck_m1.webp") yerel dosya URI'si. */
export function yerelDosyaUri(yol: string): string {
  return KOK + yol;
}

export type IndirmeIlerleme = { toplam: number; biten: number; yuzde: number; inenBayt: number };

/**
 * Bir kanunu indir (per-dosya; var olanı atlar = devam edilebilir). onIlerleme ile yüzde bildirir.
 * Tümü inince kanun "indirildi" işaretlenir (atomik: hepsi bitmeden işaretlenmez).
 */
export async function kanunIndir(
  klasor: string,
  onIlerleme?: (p: IndirmeIlerleme) => void,
): Promise<void> {
  if (!indirmeDestekli) throw new Error('İndirme bu platformda desteklenmiyor.');
  if (!ICERIK_TABANI) throw new Error('İçerik sunucusu ayarlı değil (ICERIK_TABANI boş).');
  // 4 Ara 2026: yeni dayanıklı indirme (sabırlı yeniden deneme + takılan dosya indirmeyi
  // durdurmaz) önce YALNIZ başkanda — bayrak 'indirme-v2'. Kapalıyken eski davranış aynen.
  const v2 = await kisiselOzellikAcikMi('indirme-v2').catch(() => false);
  // 4 Ara 2026 (başkan: "illa bu ekranda görünmem şart mı, arka planda devam etsin"): bayrak
  // 'indirme-arka' açıkken dosyalar ön planı BEKLEMEDEN başlar; iPhone'da hepsi birden telefonun
  // kendi indiricisine (arka plan oturumu) sıraya verilir → başka uygulamadayken de iner.
  // Görselin şifrelenmesi uygulamaya dönünce yapılır. Kapalıyken eski davranış aynen.
  const arka = await kisiselOzellikAcikMi('indirme-arka').catch(() => false);
  const oturum = { sessionType: FileSystem.FileSystemSessionType.BACKGROUND };

  const gorseller = kanunGorselleri(klasor);
  const sesler = kanunSesleri(klasor);
  const toplam = gorseller.length + sesler.length;
  if (toplam === 0) throw new Error(`Kanun bulunamadı: ${klasor}`);

  await FileSystem.makeDirectoryAsync(KOK + klasor, { intermediates: true }).catch(() => {});
  const anahtar = await icerikAnahtari();

  // İMZALI URL: tüm yollar tek çağrıda (batch). Eksikse TEKİL yeniden istenir → retry gerçekten yeni
  // imzalı URL alır. Bucket PRIVATE olduğundan imzalı aktifken public'e DÜŞÜLMEZ: public 76B "Bucket
  // not found" döner ve eskiden bu hata "ses dosyası" diye kaydediliyordu (kart var ama "ses yok").
  const tumYollar = [...gorseller, ...sesler].map((d) => d.yol);
  const imzali = await imzaliUrller(tumYollar).catch(() => new Map<string, string>());
  const indirUrl = async (yol: string): Promise<string | null> => {
    const v = imzali.get(yol);
    if (v) return v;
    if (IMZALI_URL_AKTIF) {
      const m = await imzaliUrller([yol]).catch(() => new Map<string, string>());
      const u = m.get(yol);
      if (u) imzali.set(yol, u);
      return u ?? null; // imzalı alınamadı → public'e DÜŞME (private bucket, bozuk iner)
    }
    return `${ICERIK_TABANI}/${yol}`; // eski/public-bucket kurulumu için geriye uyum
  };
  // GÖRSEL için: filigran fonksiyonu (sunucu e-postayı piksele basar). Aktifse görseller buradan.
  const filigran = await gorselFiligran().catch(() => null);
  const GECERLI_MIN = 1024; // altı = sunucu hata gövdesi (ör. 76B), gerçek içerik değil

  let biten = 0;
  let inenBayt = 0;
  const ilerle = (ekBayt: number) => {
    biten++;
    inenBayt += ekBayt;
    onIlerleme?.({ toplam, biten, yuzde: Math.round((biten / toplam) * 100), inenBayt });
  };

  // Tek dosya: GÖRSEL = (filigran fn / imzalı) indir + AES şifrele; SES = imzalı indir.
  // Var + GERÇEKTEN dolu olanı atlar (minik bozuk dosyayı "inmiş" SAYMA → eski hatalı sesler yeniden
  // iner). HTTP != 200 ya da minik gövde → ATMA (kaydetme), böylece retry temiz yeniden dener.
  //
  // 7 Eki 2026 (Cahit Güçlü: "2-3 saniye ses gelip kesiliyor"): indirme yarıda kopunca (uygulama
  // kapatıldı / ağ gitti) asıl adla YARIM dosya kalıyordu; "1KB'tan büyük" kontrolü onu inmiş
  // sayıp bir daha indirmiyordu. Artık (1) dosya önce `.part` geçici adına iner, tamamı gelince
  // asıl adına taşınır; (2) ses, sunucudaki boyuttan (SES_BOYUT) küçükse yarım sayılıp yeniden iner.
  const indirTek = async (tip: 'gorsel' | 'ses', yol: string) => {
    const hedef = KOK + yol;
    const gecici = hedef + '.part';
    const beklenen = tip === 'ses' ? (SES_BOYUT[yol] ?? 0) : 0;
    const bilgi = await FileSystem.getInfoAsync(hedef);
    if (bilgi.exists && (bilgi.size ?? 0) >= Math.max(GECERLI_MIN, beklenen)) return;
    await FileSystem.deleteAsync(gecici, { idempotent: true }).catch(() => {});
    if (tip === 'gorsel') {
      const url = filigran ? `${filigran.base}?yol=${encodeURIComponent(yol)}` : await indirUrl(yol);
      if (!url) throw new Error('görsel URL alınamadı: ' + yol);
      const res = await FileSystem.downloadAsync(
        url,
        gecici,
        filigran ? { headers: filigran.headers, ...(arka ? oturum : {}) } : arka ? oturum : undefined,
      );
      if (res.status !== 200) throw new Error(`görsel HTTP ${res.status}: ${yol}`);
      const b64 = await FileSystem.readAsStringAsync(gecici, { encoding: FileSystem.EncodingType.Base64 });
      const paket = aesSifrele(b64ToBytes(b64), anahtar);
      await FileSystem.writeAsStringAsync(gecici, bytesToB64(paket), {
        encoding: FileSystem.EncodingType.Base64,
      });
    } else {
      const url = await indirUrl(yol);
      if (!url) throw new Error('ses imzalı URL alınamadı: ' + yol);
      const res = await FileSystem.downloadAsync(url, gecici, arka ? oturum : undefined);
      if (res.status !== 200) throw new Error(`ses HTTP ${res.status}: ${yol}`);
      const s = await FileSystem.getInfoAsync(gecici);
      if (!s.exists || !sesTamIndiMi(s.size ?? 0, beklenen, res.headers)) {
        throw new Error('ses dosyası yarım/geçersiz: ' + yol);
      }
    }
    await FileSystem.deleteAsync(hedef, { idempotent: true }).catch(() => {});
    await FileSystem.moveAsync({ from: gecici, to: hedef });
  };

  // Dayanıklı indirme: ön planı bekle → indir. Hata OLURSA ve bu deneme sırasında uygulama arka
  // plana geçtiyse (OS ağı kesmiştir) bunu BAŞARISIZLIK SAYMA → ön planı bekleyip yeniden dene.
  // 4 Ara 2026 (başkan: "HTTP 546, indirme yavaş"): sunucu yoğunluğu (5xx/429, ör. 546 = işlemci
  // sınırı) geçicidir → 6 denemeye kadar artan bekleme (1,5 → 9 sn). Diğer hatalar 3 deneme.
  const GECICI_HATA = /HTTP (429|5\d\d)/;
  const indirTekRetry = async (tip: 'gorsel' | 'ses', yol: string) => {
    const hedef = KOK + yol;
    let d = 0;
    let ilk = true;
    for (;;) {
      // arka: ilk deneme ön planı beklemez; hata sonrası yeniden deneme yine ön planı bekler.
      if (!(arka && ilk)) await onPlanBekle();
      ilk = false;
      const sayac = arkaPlanSayaci;
      try {
        return await indirTek(tip, yol);
      } catch (e) {
        await FileSystem.deleteAsync(hedef + '.part', { idempotent: true }).catch(() => {});
        // Arka plana geçtiği için düştüyse: sayma, ön planı bekleyip tekrar dene.
        if (AppState.currentState !== 'active' || (v2 && sayac !== arkaPlanSayaci)) continue;
        const gecici = v2 && GECICI_HATA.test(e instanceof Error ? e.message : '');
        if (d++ >= (gecici ? 5 : 2)) throw e;
        await bekle(gecici ? 1500 * d : 600 * d);
      }
    }
  };

  // PARALEL indir (eşzamanlı havuz). Sıralı çok yavaştı: sunucu filigranı görsel başına ~5sn,
  // sıralıyken her istek soğuk başlıyordu. Havuz ile sunucu çok kopya açıp aynı anda işler
  // (ölçüm: 8 paralel ≈ 5.5sn = görsel başına ~700ms, sıralının ~7 katı hız).
  // 4 Ara 2026 canlı ölçüm (sunucu hızlı sıkıştırmaya alındıktan sonra): 6 paralel, TCK 54 görsel
  // 54/54 başarılı, 33 sn.
  const isler: { tip: 'gorsel' | 'ses'; yol: string }[] = [
    ...gorseller.map((g) => ({ tip: 'gorsel' as const, yol: g.yol })),
    ...sesler.map((s) => ({ tip: 'ses' as const, yol: s.yol })),
  ];
  // arka + iPhone: hepsi birden sıraya (telefon aynı anda birkaçını açar, gerisini kendisi bekletir).
  const ESZAMANLI = arka && Platform.OS === 'ios' ? Math.max(6, isler.length) : 6;
  let sira = 0;
  // Bir dosya inmezse indirme DURMAZ: o dosya kenara yazılır, kalanlar inmeye devam eder;
  // en sonda kenardakiler (sakin, tek tek) bir kez daha denenir.
  const kalanlar: { tip: 'gorsel' | 'ses'; yol: string }[] = [];
  let sonHata: unknown = null;
  const calisan = async () => {
    while (sira < isler.length) {
      const is = isler[sira++];
      try {
        await indirTekRetry(is.tip, is.yol);
      } catch (e) {
        if (!v2) throw e; // eski davranış: ilk inmeyen dosya indirmeyi durdurur
        kalanlar.push(is);
        sonHata = e;
        continue;
      }
      // İnen dosyanın cihazda kapladığı boyutu topla (MB göstergesi için). Var olanı atladıysa
      // da boyutu sayılır → devam eden indirmede toplam MB doğru görünür. Okunamzsa 0.
      const sz = await FileSystem.getInfoAsync(KOK + is.yol)
        .then((b) => (b.exists && b.size ? b.size : 0))
        .catch(() => 0);
      ilerle(sz);
    }
  };
  await Promise.all(Array.from({ length: ESZAMANLI }, () => calisan()));
  if (kalanlar.length) {
    await bekle(3000);
    let inemeyen = 0;
    for (const is of kalanlar) {
      try {
        // eslint-disable-next-line no-await-in-loop
        await indirTekRetry(is.tip, is.yol);
        // eslint-disable-next-line no-await-in-loop
        const sz = await FileSystem.getInfoAsync(KOK + is.yol)
          .then((b) => (b.exists && b.size ? b.size : 0))
          .catch(() => 0);
        ilerle(sz);
      } catch (e) {
        inemeyen++;
        sonHata = e;
      }
    }
    if (inemeyen) {
      console.warn('[indirme] inemeyen dosya', inemeyen, sonHata);
      throw new Error(
        `${inemeyen} dosya inemedi. İnenler cihazında duruyor; tekrar denersen yalnız kalanlar iner.`,
      );
    }
  }

  indirilmis.add(klasor);
  await durumKaydet();
}

/**
 * İndirmeyi TEK UÇUŞ başlat/sürdür — durum yöneticisini besler (yüzde + iniyor).
 * Aynı kanun için zaten iniyorsa mevcut promise'i döndürür (çift indirme yok). UI bunu çağırır.
 */
export function kanunIndirBaslat(klasor: string): Promise<void> {
  const mevcut = promiseler.get(klasor);
  if (mevcut) return mevcut;
  aktif.set(klasor, {
    yuzde: aktif.get(klasor)?.yuzde ?? 0,
    iniyor: true,
    inenBayt: aktif.get(klasor)?.inenBayt ?? 0,
  });
  bildir(klasor);
  const p = kanunIndir(klasor, (pr) => {
    aktif.set(klasor, { yuzde: pr.yuzde, iniyor: true, inenBayt: pr.inenBayt });
    bildir(klasor);
  }).then(
    () => {
      aktif.set(klasor, {
        yuzde: 100,
        iniyor: false,
        inenBayt: aktif.get(klasor)?.inenBayt ?? 0,
      });
      promiseler.delete(klasor);
      bildir(klasor);
    },
    (e) => {
      aktif.delete(klasor);
      promiseler.delete(klasor);
      bildir(klasor);
      throw e;
    },
  );
  promiseler.set(klasor, p);
  return p;
}

/** İndirilen kanunu cihazdan sil. */
/**
 * BOZUK yerel içerik dosyasını siler (13 Ağu: TCK m.45'in indirilmiş kopyası bozuktu →
 * kart beyaz açılıyordu; sunucudaki dosya sağlamdı). Silinince kart uzak kaynağa düşer,
 * bir sonraki indirmede dosya yeniden iner. Hata YUTULUR — görüntüleme bundan etkilenmez.
 */
export async function bozukIcerikSil(yol: string): Promise<void> {
  try {
    await FileSystem.deleteAsync(KOK + yol, { idempotent: true });
  } catch {
    /* silinemezse sorun değil: kart yine uzak kaynaktan gösterilir */
  }
}

/**
 * YARIM SES ONARIMI (7 Eki 2026): indirilmiş kanunlarda boyutu sunucudakinden küçük (yarım inmiş)
 * ya da hiç olmayan ses dosyalarını bulur ve o kanunların indirmesini yeniden başlatır (sağlam
 * dosyalar atlanır → yalnız yarım/eksikler iner). Açılışta bir kez çağrılır. Hata yutulur.
 */
export async function yarimSesleriOnar(): Promise<number> {
  if (!indirmeDestekli) return 0;
  let onarilan = 0;
  const klasorler = new Set<string>();
  try {
    for (const klasor of [...indirilmis]) {
      for (const { yol } of kanunSesleri(klasor)) {
        const beklenen = SES_BOYUT[yol];
        if (!beklenen) continue;
        // eslint-disable-next-line no-await-in-loop
        const b = await FileSystem.getInfoAsync(KOK + yol).catch(() => null);
        if (b?.exists && (b.size ?? 0) >= beklenen) continue;
        // Yarım dosya SİLİNMEZ: kanunIndir onu yarım görüp `.part`'a yenisini indirir ve tek
        // hamlede değiştirir → arada kart sessiz kalmaz.
        if (b?.exists) onarilan++;
        klasorler.add(klasor);
      }
    }
    for (const klasor of klasorler) {
      // eslint-disable-next-line no-await-in-loop
      await kanunIndirBaslat(klasor).catch(() => {});
    }
  } catch {
    /* sessiz — onarım kullanıcı akışını asla bozmaz */
  }
  return onarilan;
}

export async function kanunSil(klasor: string): Promise<void> {
  if (!indirmeDestekli) return;
  await FileSystem.deleteAsync(KOK + klasor, { idempotent: true }).catch(() => {});
  indirilmis.delete(klasor);
  await durumKaydet();
}

/** İndirilen bir kanunun kapladığı toplam boyut (bayt). 0 = indirilmemiş. */
export async function kanunBoyut(klasor: string): Promise<number> {
  if (!indirmeDestekli || !kanunIndirilmisMi(klasor)) return 0;
  let toplam = 0;
  for (const { yol } of kanunGorselleri(klasor)) {
    const bilgi = await FileSystem.getInfoAsync(KOK + yol);
    if (bilgi.exists && bilgi.size) toplam += bilgi.size;
  }
  return toplam;
}
