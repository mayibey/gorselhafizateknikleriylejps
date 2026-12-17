import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BackHandler,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

// Komşu kart önyükleme (prefetch) registry — bundle görselleri (require asset id).
import { gorselOnCoz } from '@/lib/gorsel-coz';
import { useImzaliTazele } from '@/hooks/use-imzali-tazele';
import { useYatayEkran } from '@/lib/yatay';
import { calisilabilirZayif, gorselKaynak, gorselVarMi, indirilmisGorsel } from '@/lib/gorsel-kaynak';
import { sesVarMi } from '@/lib/ses-kaynak';
import { useIndirKapisi } from '@/components/mevzuat/indir-kapisi';
import { HatirlaQuiz } from '@/components/card-flow/hatirla-quiz';
import { SesOynatici } from '@/components/card-flow/ses-oynatici';
import { StudyCard } from '@/components/card-flow/study-card';
import { TtsBar } from '@/components/card-flow/tts-bar';
import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { TelegramDaveti } from '@/components/ui/telegram-daveti';
import { Loading } from '@/components/ui/loading';
import { CardFlowMaxWidth, Palette, Spacing } from '@/constants/theme';
import { getAyar } from '@/lib/bildirim';
import { erteleBugun, ertelemeAktifMi } from '@/lib/modal-erteleme';
import {
  getCardsByBolum,
  getCardsByBolumChain,
  getCardsByLaw,
  getDailyQueue,
  getStudyCards,
  getZayifKuyruk,
  kaydetPerformans,
  recordReview,
} from '@/db/database';
import { maddeMetni } from '@/db/madde-metinleri';
import { lawErisilebilirSaf, useKanunKilidi } from '@/lib/icerik-kilidi';
import { useUyelik } from '@/lib/uyelik-context';
import { eslesenKartIdleri, getSinavSorulari, type KartSoru, sinavVarMi, teyitSorulari } from '@/lib/sinav';
import { useKisiselOzellik } from '@/lib/ozellik';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { IpucuOverlay } from '@/components/tanitim/ipucu-overlay';
import { ipucuGoruldu, ipucuIsaretle } from '@/lib/ipuclari';
import type { QueueCard } from '@/lib/queue';
import { useNewUI } from '@/lib/yeni-ui';
import { kisaMaddeEtiket } from '@/lib/kanun-adi';
import { SES_HIZLARI, sesHizDurum } from '@/lib/ses-hiz';
import { sesMetni } from '@/lib/ses-metni';
import { KararDugmeleri, KartUst, SesSeridi } from '@/components/yeni-ui/kart';
import { R } from '@/components/yeni-ui/ortak';
import { StatusBar } from 'expo-status-bar';
import { useFiligranGizle } from '@/lib/filigran-durum';
import { indirimEylemIsaretle } from '@/lib/indirim-hatirlatma';
import type { SrsCevap } from '@/lib/srs';

type Cozulen = { tekrar: number; yeni: number };

// Görselin üstüne binen TEK panel alanı: aynı anda yalnız biri (ses/madde) ya da hiçbiri.
type AcikPanel = 'yok' | 'ses' | 'madde';

// Swipe için yatay eşik (px): bundan fazla yatay sürükleme kartı değiştirir.
const SWIPE_ESIK = 45;

/** Saniye → "d:ss" (kalan süre geri sayımı). */
function bicimSure(s: number): string {
  const v = Number.isFinite(s) && s > 0 ? s : 0;
  const dk = Math.floor(v / 60);
  const sn = Math.floor(v % 60);
  return `${dk}:${sn.toString().padStart(2, '0')}`;
}

/** Günlük kuyruğu kullanıcının "oturum başına kart" hedefine göre sınırlar (Eğitim Planı). */
async function gunlukSinirli(): Promise<QueueCard[]> {
  const [ayar, kuyruk] = await Promise.all([getAyar(), getDailyQueue()]);
  return kuyruk.slice(0, ayar.gunlukKart);
}

export default function AkisScreen() {
  // Kart çalışıldı → indirim hatırlatma tetiği (V2: Karargah'a dönünce çıkar).
  useEffect(() => {
    indirimEylemIsaretle();
  }, []);
  // (Ekran görüntüsü/kayıt engeli artık GLOBAL — root _layout'ta useEkranKoruma.)
  useImzaliTazele(); // web imzalı modda görsel URL'leri gelince yeniden çiz (native no-op)
  const router = useRouter();
  const { lawId, bolumId, mod, kart, kapsam, maddeKart, adet } = useLocalSearchParams<{
    lawId?: string;
    bolumId?: string;
    mod?: string;
    kart?: string; // Arama'dan gelince: kuyrukta bu kart id'sinden başla.
    kapsam?: string; // GECE KARARI M5 (bayraklı): 'bolum' = yalnız o bölüm, zincir yok.
    // PATİKA MADDE ÇIPASI (17 Ağu, madde-kayması fix): kapsamSecimi (Duolingo) düğümü
    // ESKİDEN kart id'sini bolumId sanıp gönderiyordu; kart-id ve bölüm-id AYNI sayı
    // uzayında (law*1000+n) çakıştığı için getCardsByBolumChain YANLIŞ bölümü açıyordu
    // ("Madde 3 → içi Madde 4"). Artık lawId + maddeKart geliyor: tüm kanun yüklenir,
    // bu kart id'sine atlanır. Kanun kuyruğu düğümlerle aynı sıradan → çakışma imkânsız.
    maddeKart?: string;
    /** Zayıf modunda GÜNLÜK DİLİM (30 Eyl): kuyruğun ilk N kartı (Karargâh "N kart kaldı" ile aynı sayı). */
    adet?: string;
  }>();
  const bolumModu = bolumId != null && bolumId !== '';
  const kanunModu = lawId != null && lawId !== '';
  const zayifModu = mod === 'zayif'; // geri-bes oturumu (zayıf mevzi kuyruğu)
  const { premium, yukleniyor: uyelikYukleniyor } = useUyelik();
  const cevapKilit = useRef(false); // çift dokunuş aynı kartı iki kez yazıp sıradakini atlamasın
  // GECE KARARLARI A2/A3/A4/A5 (bayraklı — yalnız başkan + Ahmet Samet).
  // YENİ AÇIK TEMA (15 Ara 2026, başkan A'yı seçti): görünüm yeni-ui/kart.tsx'te.
  const yeniUI = useNewUI();
  const yatay = useYatayEkran();
  const geceKarari = useKisiselOzellik('talim-mevzuata') || yeniUI;
  // ÖNİZLEME (18 Ağu): hata-bildir sağ üste + sesli anlatım ilerleme çizgisi + kalan saniye
  // geri sayımı YALNIZ başkan+Kemalettin'de; herkeste eski düzen. Onaylanınca genele açılır.
  const onIzleme = useKisiselOzellik('on-izleme');
  // 4 Ara (başkan): iki buton arasında durdur/başlat + kalın, noktalı, süreli sarma çubuğu.
  const sesDugme = useKisiselOzellik('ses-dugme');
  const yeniAd = useKisiselOzellik('sade-adlar');
  // Patika/kanun/zayıf modu = günlük kuyruk DEĞİL (mesaj/etiket bunu kullanır).
  const tekKanun = bolumModu || kanunModu || zayifModu;
  // Öğrenme modu (kanun/bölüm) → akış bitince "aktif hatırlama" mini-quiz çıkar (zayıf'ta YOK).
  const ogrenmeModu = kanunModu || bolumModu;
  const [queue, setQueue] = useState<QueueCard[] | null>(null);
  // PREMIUM KAPISI (mekanizma-seviyesi): kanun modu → lawId ile yükleme ÖNCESİ yönlendir. Bölüm/zayıf
  // modunda kuyruk yüklenip premium süzüldükten sonra "hepsi süzüldüyse paywall" kontrolü devreye girer.
  const kanunKilitli = useKanunKilidi(kanunModu ? Number(lawId) : null);
  const [hata, setHata] = useState(false);
  const [index, setIndex] = useState(0);
  // SON KAPI (23 Ağu 2026, başkan: "adam kanunu indirmeden nasıl çalışıyor, önce sorgulasın").
  // Mevzuat ve Patika'da indirme kapısı ZATEN vardı; ama ölçüm gösterdi ki kullanıcı yine de
  // akıtarak çalışabiliyor (giriş yolu ne olursa olsun). Kapıyı ÇALIŞMA EKRANININ KENDİSİNE
  // koyduk: hangi yoldan gelinirse gelinsin, kanun inmemişse bir kez sorulur.
  const { kapidanGec, IndirModal } = useIndirKapisi();
  const kapiSorulduRef = useRef(false);
  // OTURUM BAŞINDAKİ tamamlanmış kartlar (SRS kutu>=1). "Öğrendim" dedikçe ileri giderken
  // bunların ÜSTÜNDEN ATLANIR: başkan kuralı — 1-2-3 bitmiş, 6-7-8 de bitmişse 4-5'i
  // tamamladıktan sonra 9'a geçilir, bitmişler tekrar gösterilmez. Geri kaydırma serbest.
  const bitmisRef = useRef<Set<number>>(new Set());
  const [cozulen, setCozulen] = useState<Cozulen>({ tekrar: 0, yeni: 0 });
  // Aktif hatırlama: akış bitince yüklenen 2-3 soru + tamamlanma bayrağı.
  const [hatirlaSorular, setHatirlaSorular] = useState<KartSoru[] | null>(null);
  const [hatirlaBitti, setHatirlaBitti] = useState(false);
  // ZAYIF TEYİDİ: Etüt bitince çalışılan kartların sorularıyla objektif teyit ({soru, cardId}).
  const [teyitListe, setTeyitListe] = useState<{ soru: KartSoru; cardId: number }[] | null>(null);
  const [teyitBitti, setTeyitBitti] = useState(false);
  // İlk kez kart akışı açılınca bir kez çıkan bağlamsal ipucu (bu ekranda ne var).
  const [kartIpucu, setKartIpucu] = useState(false);
  const [cevapHatasi, setCevapHatasi] = useState(false);
  // Sesli anlatım sonuna kadar okununca true → "sıradakine geç" mesajı çıkar.
  const [anlatimBitti, setAnlatimBitti] = useState(false);
  // TEK panel alanı (görselin üstüne biner): 'ses' kontrolleri / 'madde' metni / 'yok'.
  // Ses OTOMATİK çalar (TtsBar mount'ta, panel kapalıyken de); bu bayrak yalnız
  // hangi panelin görselin üstüne açılacağını seçer (biri açılınca diğeri kapanır).
  const [acikPanel, setAcikPanel] = useState<AcikPanel>('yok');
  // Sesli anlatım ilerlemesi — panel KAPALIYKEN de görünsün diye dışarı taşınır (görselin
  // altındaki ince bar + kalan saniye geri sayımı). SesOynatici/TtsBar onIlerleme ile besler.
  const [sesOran, setSesOran] = useState(0);
  const [sesKalan, setSesKalan] = useState<number | null>(null);
  const [sesSure, setSesSure] = useState<number | null>(null);
  // Durdur/başlat düğmesi: oynatıcı "çal/durdur" işlevini verir, çalıyor mu bilgisini bildirir.
  const sesCalDurRef = useRef<(() => void) | null>(null);
  const [sesCalDurVar, setSesCalDurVar] = useState(false);
  const [sesOynuyor, setSesOynuyor] = useState(false);
  const calDurHazir = useCallback((f: (() => void) | null) => {
    sesCalDurRef.current = f;
    setSesCalDurVar(f != null);
    if (f == null) setSesOynuyor(false);
  }, []);
  const hizDegisRef = useRef<(() => void) | null>(null);
  const [hiz, setHiz] = useState(SES_HIZLARI[sesHizDurum.idx]);
  const hizHazir = useCallback((f: (() => void) | null) => {
    hizDegisRef.current = f;
  }, []);
  const sesIlerlemeAl = useCallback((o: number, k: number | null, sure?: number | null) => {
    setSesOran(o);
    setSesKalan(k);
    setSesSure(sure ?? null);
  }, []);
  // Alttaki ince çubuktan sarma (30 Ağu). Sarma işlevini SesOynatici veriyor; süre bilinmeden
  // null gelir → çubuk o ana kadar sadece gösterge kalır (yanlış yere atlama olmaz).
  const sesSarRef = useRef<((oran: number) => void) | null>(null);
  const [sesBarW, setSesBarW] = useState(0);
  const sesSar = useCallback(
    (x: number) => {
      const sar = sesSarRef.current;
      if (!sar || sesBarW <= 0 || !Number.isFinite(x)) return;
      sar(Math.min(1, Math.max(0, x / sesBarW)));
    },
    [sesBarW],
  );
  // SABİT referans şart: ses çalarken ilerleme her saniye birkaç kez render tetikliyor;
  // satır içi ok fonksiyonu verilirse SesOynatici'deki effect her render'da sökülüp
  // kuruluyor ve sarma işlevi bir an null kalıyor (tam o anda basılırsa sarma yutulur).
  const sarHazir = useCallback((sar: ((oran: number) => void) | null) => {
    sesSarRef.current = sar;
  }, []);

  // Görsel alanı ölçüsü (onLayout) → görsel kutusu doğal orana göre boyutlanır,
  // kalan alana sığar (contain mantığı; boşluk/kırpma yok). Bkz. gorselBoyut.
  const [alan, setAlan] = useState({ w: 0, h: 0 });
  // Görselin DOĞAL oranı (genişlik/yükseklik). expo-image onLoad'dan gelir → web+native
  // AYNI (resolveAssetSource web'de YOK, crash ederdi). Yüklenene kadar null → fallback.
  const [oran, setOran] = useState<number | null>(null);

  // Madde paneli panel-içi scroll: metin kutuya sığmıyorsa "Devamını gör" + scroll.
  const maddeScrollRef = useRef<ScrollView>(null);
  const maddeVpRef = useRef(0); // panel-içi görünür yükseklik
  const maddeIcerikRef = useRef(0); // metnin tam yüksekliği
  const maddeOfsetRef = useRef(0); // mevcut scroll konumu
  const [maddeUzun, setMaddeUzun] = useState(false); // metin sığmıyor mu (buton göster)
  const [maddeSonda, setMaddeSonda] = useState(false); // en alta gelindi mi (butonu gizle)

  // Ses bitince "geçelim mi?" modalı + "bugün sorma" işareti (ekran-içi overlay).
  const [modalAcik, setModalAcik] = useState(false);
  const [bugunSorma, setBugunSorma] = useState(false);

  // Görsel ekranda görünene (yüklenene/hata) kadar "Öğrendim"/ses/madde/swipe KİLİTLİ → görmeden
  // işaretlenmesin. Kart değişince (aşağıda render anında) sıfırlanır; StudyCard onGorundu ile true.
  const [gorselGorundu, setGorselGorundu] = useState(false);
  const [gorunenKartId, setGorunenKartId] = useState<number | null>(null);

  // Madde uzunluğunu (sığmıyor mu) içerik vs görünür yükseklikten hesapla.
  const maddeUzunHesapla = useCallback(() => {
    setMaddeUzun(maddeIcerikRef.current > maddeVpRef.current + 4);
  }, []);

  // Kart değişince: anlatım-bitti sıfırla + paneli kapat + madde scroll durumunu sıfırla.
  useEffect(() => {
    setAnlatimBitti(false);
    setAcikPanel('yok');
    setSesOran(0);
    setSesKalan(null);
    setMaddeUzun(false);
    setMaddeSonda(false);
    maddeOfsetRef.current = 0;
    maddeScrollRef.current?.scrollTo({ y: 0, animated: false });
    setOran(null); // yeni kartın oranı onLoad ile gelene kadar fallback
    setModalAcik(false); // yeni kartta modal kapalı (anlatimBitti zaten sıfırlanıyor)
    setBugunSorma(false);
    // PRELOAD: mevcut + komşu ŞİFRELİ kartları arkada önden çöz → açılış beklemesi gizlenir.
    gorselOnCoz([
      indirilmisGorsel(queue?.[index]?.gorsel_yolu),
      indirilmisGorsel(queue?.[index + 1]?.gorsel_yolu),
      indirilmisGorsel(queue?.[index - 1]?.gorsel_yolu),
    ]);
  }, [index, queue]);

  // Ses (otomatik anlatım) bitince → erteleme penceresinde DEĞİLSEK "geçelim mi?" modalı.
  // onBitti yalnız doğal bitişte gelir (durdur/seek/kart değişimi tetiklemez → yanlış
  // açılma yok). Footer NORMAL kalır; bu modal EK olarak açılır.
  // GECE KARARI A2 (bayraklı): "Anlatım bitti" tam ekran modalı ÖLDÜ — footer'daki
  // düğmeler zaten aynı işi yapıyor, araya perde girmesin.
  useEffect(() => {
    if (!anlatimBitti || geceKarari) return;
    let iptal = false;
    void ertelemeAktifMi().then((aktif) => {
      if (!iptal && !aktif) setModalAcik(true);
    });
    return () => {
      iptal = true;
    };
  }, [anlatimBitti, geceKarari]);

  // GECE KARARI A2 (bayraklı): ekran açık tutma yalnız ses çalarken değil — sessiz
  // incelemede de. Kart akışı açıkken telefon kararmasın; çıkınca serbest.
  useEffect(() => {
    if (!geceKarari) return;
    void activateKeepAwakeAsync('kart-akisi');
    return () => {
      deactivateKeepAwake('kart-akisi').catch(() => {});
    };
  }, [geceKarari]);

  const yukle = useCallback(() => {
    setHata(false);
    setQueue(null);
    setIndex(0);
    setCozulen({ tekrar: 0, yeni: 0 });
    setHatirlaSorular(null);
    setHatirlaBitti(false);
    // Öncelik: zayıf (geri-bes) > bölüm > kanun > günlük kuyruk. (Mevcut davranış korunur.)
    const p = zayifModu
      ? getZayifKuyruk()
      : bolumModu
        // M5 (bayraklı): kapsam='bolum' → yalnız o bölümün kartları; yoksa zincir (kanun sonuna dek).
        ? kapsam === 'bolum'
          ? getCardsByBolum(Number(bolumId))
          : getCardsByBolumChain(Number(bolumId)) // girilen maddeden kanun sonuna kadar sürekli akış
        : kanunModu
          ? getCardsByLaw(Number(lawId))
          : gunlukSinirli();
    void p
      .then((q) => {
        // ZAYIF (geri-besleme): yalnız İNDİRİLMİŞ kanun kartları (indirilmemiş kart görsel/ses
        // çekemeyip bozuk görünüyordu). Karargah sayacıyla AYNI yardımcı → sayı tutarlı.
        const liste0 = zayifModu ? calisilabilirZayif(q) : q;
        // PREMIUM SÜZGEÇ (TÜM modlar): erişilemeyen kanunun kartlarını çıkar. Zayıf/bölüm karmasında
        // TCK kalır, premium düşer → lapsed-premium sızması + deep-link bolumModu içerik-seviyesinde kapanır.
        const liste = liste0.filter((c) => lawErisilebilirSaf(c.law_id, premium));
        // Kartlar vardı ama HEPSİ premium süzüldüyse (bölüm/zayıf modu premium kanun) → paywall.
        if (liste0.length > 0 && liste.length === 0) {
          router.replace('/paywall');
          return;
        }
        // GECE KARARI M6 (bayraklı): kart parametresiyle gelen kısayol (arama sonucu /
        // Günün Maddesi) TEK MADDE telafi oturumu açar — tam kanun kuyruğuna düşmez.
        if (kart && geceKarari) {
          const tek = liste.filter((c) => c.id === Number(kart));
          if (tek.length > 0) {
            setQueue(tek);
            return;
          }
        }
        // PATİKA MADDE ÇIPASI: eski getCardsByBolumChain "o maddeden kanun sonuna dek"
        // zincirini AYNEN üretir ama DOĞRU kart id'siyle → madde-kayması biter. Kuyruğu
        // çıpa kartından dilimle (paydayı/ilerlemeyi eski davranışla birebir korur).
        let sonListe = liste;
        if (zayifModu && adet && Number(adet) > 0) sonListe = liste.slice(0, Number(adet)); // günlük dilim
        if (maddeKart) {
          const i = liste.findIndex((c) => c.id === Number(maddeKart));
          if (i > 0) sonListe = liste.slice(i);
        }
        setQueue(sonListe);
        // Arama sonucundan (kart) gelindiyse eşleşen karta atla (whole queue, index atlar).
        if (kart) {
          const i = sonListe.findIndex((c) => c.id === Number(kart));
          if (i >= 0) setIndex(i);
          return;
        }
        // KALDIĞI YERDEN DEVAM (23 Ağu 2026 — Bünyamin Ak bildirdi: "kapatıp açınca
        // 1'inci karttan başlıyor"). Eskiden kart akışı HER AÇILIŞTA sıfırdan başlıyordu;
        // kaldığı yer hiçbir yere yazılmıyordu.
        //
        // BAŞKANIN KURALI: "son tamamladığı yer" değil, İLK BOŞLUK. Örnek: 1-2-3'ü
        // bitirmiş, sonra 6-7-8'e çalışmışsa DÖRTTEN devam etsin. Yani sırayla ilerleyip
        // atladıklarını da tamamlasın; en sondan devam edip boşluk bırakmasın.
        //
        // "Tamamlandı" ölçütü Mevzuat ekranıyla AYNI: SRS kutusu >= 1 (bir kez öğrenilmiş).
        // Hepsi tamamlanmışsa baştan başlar (tekrar turu). Hata olursa 0'da kalır.
        if (!maddeKart) {
          void getStudyCards()
            .then((calisilmis) => {
              const bitmis = new Set(calisilmis.filter((c) => c.kutu >= 1).map((c) => c.id));
              bitmisRef.current = bitmis;
              const bosluk = sonListe.findIndex((c) => !bitmis.has(c.id));
              if (bosluk > 0) setIndex(bosluk);
            })
            .catch(() => {});
        }
      })
      .catch(() => setHata(true));
  }, [zayifModu, bolumModu, bolumId, kanunModu, lawId, kart, maddeKart, kapsam, premium, router, geceKarari]);

  // Üyelik okunmadan başlama: premium üye ilk anda "premium değil" sayılıp ödeme ekranına gidiyordu.
  useEffect(() => {
    if (!uyelikYukleniyor) yukle();
  }, [yukle, uyelikYukleniyor]);

  // Kuyruk gelince BİR KEZ: bu kanun inmiş mi? İnmemişse indirmeyi teklif et (akış devam
  // eder; "İndirmeden devam" derse eskisi gibi akıtarak çalışır). Zayıf kuyruğu karma
  // kanunlardan geldiği için tek kanun kapısı UYGULANMAZ (zaten yalnız inmişler gelir).
  useEffect(() => {
    if (zayifModu || kapiSorulduRef.current) return;
    const ilk = queue?.[0];
    if (!ilk) return;
    kapiSorulduRef.current = true;
    kapidanGec(ilk.law_id, ilk.law_ad ?? 'Bu kanun', () => {});
  }, [queue, zayifModu, kapidanGec]);

  /** Bir sonraki ÇALIŞILMAMIŞ kartın sırası. Oturum başında zaten bitmiş olanlar atlanır
   *  (4-5 bitince 6-7-8 zaten bitmişse 9'a geçer). Sonrası hep bitmişse akış sonuna gider. */
  function sonrakiCalisilacak(su: number): number {
    if (!queue) return su + 1;
    let j = su + 1;
    while (j < queue.length && bitmisRef.current.has(queue[j].id)) j++;
    return j;
  }

  async function cevapla(cevap: SrsCevap) {
    if (!queue || cevapKilit.current) return;
    const card = queue[index];
    cevapKilit.current = true;
    try {
      setCevapHatasi(false);
      await recordReview(card.id, card.kutu, cevap);
      setCozulen((c) => (card.yeni ? { ...c, yeni: c.yeni + 1 } : { ...c, tekrar: c.tekrar + 1 }));
      setIndex((i) => sonrakiCalisilacak(i));
    } catch {
      // Buton kilitlenmez; kullanıcı tekrar deneyebilir.
      setCevapHatasi(true);
    } finally {
      cevapKilit.current = false;
    }
  }

  // Modal seçimi: "bugün sorma" işaretliyse hangi butona basılırsa basılsın ertele.
  // 'biliyorum'/'zor' → cevapla (SRS kaydı + sonraki kart); 'incele' → sadece kapat
  // (cevapla ÇAĞRILMAZ → index değişmez, kart ekranda kalır).
  function modalSec(aksiyon: SrsCevap | 'incele') {
    if (bugunSorma) void erteleBugun();
    setModalAcik(false);
    if (aksiyon !== 'incele') void cevapla(aksiyon);
  }

  const bitti = queue !== null && queue.length > 0 && index >= queue.length;
  const aktif = !hata && queue !== null && queue.length > 0 && index < queue.length;
  // Kanun/bölüm modu bitince o kanunun deneme sınavı varsa CTA göster (zayıf/günlük hariç).
  // bölüm modunda lawId param yok → biten kuyruğun kartlarından law_id türetilir.
  const bitenLawId = kanunModu ? Number(lawId) : bolumModu ? (queue?.[0]?.law_id ?? null) : null;
  const sinavGoster =
    bitenLawId != null && !Number.isNaN(bitenLawId) && sinavVarMi(bitenLawId);

  // Aktif hatırlama: akış bitince (öğrenme modunda) o kanunun sorularından 2-3 tane yükle (bir kez).
  useEffect(() => {
    if (!bitti || !ogrenmeModu || bitenLawId == null || Number.isNaN(bitenLawId)) return;
    if (hatirlaBitti || hatirlaSorular !== null) return;
    const hepsi = getSinavSorulari(bitenLawId);
    if (hepsi.length === 0) {
      setHatirlaBitti(true); // soru yoksa hatırlamayı atla → doğrudan tamamlandı
      return;
    }
    // GECE KARARI A5 (bayraklı): bitiş soruları OTURUMDAN gelsin — m.1-5 çalışana
    // m.100'den soru sorulmasın. Kaynağı bu oturumun kartlarıyla eşleşen sorular önce;
    // hiç eşleşme yoksa eski davranışa (tüm kanun) düşülür ki soru hep çıksın.
    const oturumdan = geceKarari && queue
      ? hepsi.filter((s) => eslesenKartIdleri(s.kaynak, queue).length > 0)
      : hepsi;
    const havuz = oturumdan.length > 0 ? oturumdan : hepsi;
    setHatirlaSorular([...havuz].sort(() => Math.random() - 0.5).slice(0, Math.min(3, havuz.length)));
  }, [bitti, ogrenmeModu, bitenLawId, hatirlaBitti, hatirlaSorular, geceKarari, queue]);

  const hatirlaGoster =
    bitti && ogrenmeModu && !hatirlaBitti && !!hatirlaSorular && hatirlaSorular.length > 0;

  // Yeni tema, Android geri tuşu: madde metni ya da ses paneli açıksa önce o kapanır, karttan çıkılmaz.
  useEffect(() => {
    if (!yeniUI || acikPanel === 'yok') return;
    const abone = BackHandler.addEventListener('hardwareBackPress', () => {
      setAcikPanel('yok');
      return true;
    });
    return () => abone.remove();
  }, [yeniUI, acikPanel]);

  // İlk kez kart akışı açılınca bağlamsal ipucu göster (bir kez; sonra AsyncStorage'da işaretli).
  useEffect(() => {
    void ipucuGoruldu('kart-akisi').then((g) => {
      if (!g) setKartIpucu(true);
    });
  }, []);

  // ZAYIF TEYİDİ: Etüt bitince, çalışılan kartların maddelerine ait soruları bir kez üret.
  // Soru yoksa teyit atlanır (yalnız çalışma değeri sayılır → mevcut davranış).
  useEffect(() => {
    if (!bitti || !zayifModu || teyitBitti || teyitListe !== null) return;
    if (!queue || queue.length === 0) {
      setTeyitBitti(true);
      return;
    }
    const liste = teyitSorulari(queue);
    if (liste.length === 0) {
      setTeyitBitti(true);
      return;
    }
    setTeyitListe(liste);
  }, [bitti, zayifModu, teyitBitti, teyitListe, queue]);

  const teyitGoster = bitti && zayifModu && !teyitBitti && !!teyitListe && teyitListe.length > 0;
  // Filigran yalnız kart/soru ekrandayken; yükleniyor, hata, boş ve "turu tamamladın" ekranında gizli (başkan, 17 Ara).
  useFiligranGizle(!aktif && !teyitGoster && !hatirlaGoster);

  // Teyit sorusu cevaplanınca: DOĞRU → kart havuz çıkışına ('quiz'/'dogru'), YANLIŞ → havuzda
  // kalır ('quiz'/'yanlis'). Öz-rapor "biliyorum" tek başına yetmez; objektif teyit belirler.
  async function teyitSonuc(soruId: string, dogruMu: boolean) {
    const t = teyitListe?.find((x) => x.soru.id === soruId);
    if (!t) return;
    try {
      await kaydetPerformans(t.cardId, 'quiz', dogruMu ? 'dogru' : 'yanlis');
    } catch {
      // sessiz geç (teyit kaydı başarısızsa akış kesilmesin)
    }
  }
  // Patika/kanun modunda geri = patika (Mevzuat → patika → akış); günlükte Karargah.
  const geriEtiket = tekKanun ? 'Geri dön' : yeniAd ? "Ana Sayfa'ya dön" : "Karargah'a dön";
  const ozetMetin = tekKanun
    ? `${cozulen.tekrar + cozulen.yeni} kart çalıştın.`
    : `Bugün ${cozulen.tekrar} tekrar · ${cozulen.yeni} yeni kart çalıştın.`;

  const c = aktif ? queue![index] : null;
  // Kart değişince görsel-görünme kilidini RENDER ANINDA sıfırla (useEffect render'dan SONRA
  // çalıştığı için bir kare önceki kartın 'true'su taşınıp butonlar erken açılabiliyordu).
  // React "önceki state'i render'da ayarla" deseni → yeni kartta görsel yüklenene kadar KESİN kilit.
  if (c && c.id !== gorunenKartId) {
    setGorunenKartId(c.id);
    if (gorselGorundu) setGorselGorundu(false);
  }
  function hataBildir() {
    if (!c) return;
    router.push({
      pathname: '/geri-bildirim',
      params: { card_id: String(c.id), madde_no: c.madde_no, baslik: c.baslik, kanun: c.law_ad },
    });
  }
  const yuzde = aktif ? Math.round(((index + 1) / queue!.length) * 100) : 0;
  // GECE KARARI A4 (bayraklı): çubuk yalnız CEVAPLANMIŞ karttan dolar (gezinmek doldurmaz).
  const cevaplananYuzde =
    queue && queue.length > 0
      ? Math.min(100, Math.round(((cozulen.tekrar + cozulen.yeni) / queue.length) * 100))
      : 0;
  const maddeTxt = c ? maddeMetni(c.madde_no) : null;
  // Kartın GERÇEK ses dosyası (mp3) var mı → varsa TtsBar (robotik TTS) yerine SesOynatici.
  // sesVarMi: indirilmiş + uzak manifest + gömülü (3 adım). Strip'li build'de gömülü BOŞ olduğu
  // için eskiden hep TtsBar çıkıyordu ("bütün sesler robot sesi") → 3-adım kontrolle gerçek mp3.
  const sesVar = sesVarMi(c?.gorsel_yolu);
  // Kartın görseli var mı (registry'de). Görselli kartta görsel görünmeden "Öğrendim"
  // basılamaz / kart KAYDIRILAMAZ; görselsiz (yer tutucu) kartta beklenecek görsel yok → açık.
  const gorselVar = gorselVarMi(c?.gorsel_yolu);
  const ogrenebilir = !gorselVar || gorselGorundu;

  // Kart üzerinde yatay swipe = ileri/geri (oklarla aynı; SADECE index, SRS'e dokunmaz).
  // Yatay-only: tap zoom'a, dikey sürükleme ScrollView'a kalır. runOnJS → worklet gerekmez.
  // GÖRSEL GÖRÜNMEDEN kaydırma YOK (ogrenebilir false → swipe yutulur).
  const sonIdx = (queue?.length ?? 1) - 1;
  const kartKaydir = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetX([-20, 20])
    .failOffsetY([-15, 15])
    .onEnd((e) => {
      if (!ogrenebilir) return; // görsel görünene kadar kaydırma kilitli
      if (e.translationX <= -SWIPE_ESIK) setIndex((i) => Math.min(sonIdx, i + 1));
      else if (e.translationX >= SWIPE_ESIK) setIndex((i) => Math.max(0, i - 1));
    });

  // GÖRSEL KUTUSU = görselin DOĞAL oranı, kalan alana sığar (contain). Oran expo-image
  // onLoad'dan (oran state) gelir → web+native AYNI, crash YOK. Kutu bu orana göre alan
  // genişliğine kadar büyür ama alan yüksekliğini AŞMAZ (footer/ikon örtülmez). Kutu
  // görselle aynı oranda → letterbox/kırpma YOK. Çok uzun görselde yükseklik sınıra
  // oturur, genişlik orana göre azalır (yine tam + boşluksuz). oran yokken → fallback.
  const gorselBoyut = useMemo(() => {
    if (!oran || oran <= 0 || alan.w <= 0 || alan.h <= 0) return null;
    // Yeni temada kart kenara, ilerleme çizgisine ve ses şeridine değmesin.
    const enCok = { w: alan.w - (yeniUI ? 12 : 0), h: alan.h - (yeniUI ? 14 : 0) };
    let bw = enCok.w;
    let bh = bw / oran;
    if (bh > enCok.h) {
      bh = enCok.h;
      bw = bh * oran;
    }
    return { w: Math.round(bw), h: Math.round(bh) };
  }, [oran, alan.w, alan.h, yeniUI]);

  // Kilitli kanun → içerik gösterme (yukarıdaki effect paywall'a yönlendiriyor). Yanıp sönmeyi önler.
  if (kanunKilitli) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <Loading />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, yeniUI && styles.safeYeni]} edges={['top', 'left', 'right', 'bottom']}>
      {yeniUI ? (
        <>
          <StatusBar style="dark" />
          <KartUst
            baslik={c ? kisaMaddeEtiket(c.madde_no) : 'Kartlar'}
            alt={aktif ? `Kart ${index + 1}/${queue!.length}` : null}
            yuzde={aktif ? cevaplananYuzde : null}
            onKapat={() => router.back()}
            onBildir={c ? hataBildir : null}
          />
        </>
      ) : (
      <>
      {/* SADE header: ✕ (sol) + ortada "X/Y · %Z" + ince ilerleme barı.
          Başlık + Müşterek rozeti KALDIRILDI (görsel içinde künye zaten yazıyor) →
          kazanılan dikey alan görsele gider. İlerleme verisi korunur. */}
      <View style={styles.header}>
        <View style={styles.headerUst}>
          <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Kapat">
            <MaterialCommunityIcons name="close" size={26} color={Palette.kartMetinAcik} />
          </Pressable>
          {onIzleme ? (
            <>
              {/* ÖNİZLEME: meta MUTLAK-ortalı → sağ üstteki "Hata bildir" eklenince bile ortada. */}
              <View pointerEvents="none" style={styles.headerMetaSar}>
                <AppText variant="etiket" bold color="kartMetinAcik">
                  {aktif
                    ? geceKarari
                      ? `Kart ${index + 1}/${queue!.length}`
                      : `${index + 1}/${queue!.length} · %${yuzde}`
                    : 'Kart Akışı'}
                </AppText>
              </View>
              {/* Hata/öneri bildir — SAĞ ÜST köşe (başkan, 18 Ağu). Kart context'iyle Supabase'e. */}
              {aktif ? (
                <Pressable
                  style={({ pressed }) => [styles.headerBildir, pressed && styles.pressed]}
                  hitSlop={8}
                  onPress={hataBildir}
                  accessibilityRole="button"
                  accessibilityLabel="Hata/öneri bildir">
                  <MaterialCommunityIcons name="alert-circle-outline" size={15} color={Palette.kartMetinIkincil} />
                  <AppText variant="etiket" color="kartMetinIkincil">
                    Hata bildir
                  </AppText>
                </Pressable>
              ) : (
                <View style={styles.headerSpacer} />
              )}
            </>
          ) : (
            <>
              {/* GECE KARARI A4 (bayraklı): "5/8 · %62" değil "Kart 5/8". */}
              <AppText variant="etiket" bold color="kartMetinAcik" style={styles.headerMetaMetin}>
                {aktif
                  ? geceKarari
                    ? `Kart ${index + 1}/${queue!.length}`
                    : `${index + 1}/${queue!.length} · %${yuzde}`
                  : 'Kart Akışı'}
              </AppText>
              <View style={styles.headerSpacer} />
            </>
          )}
        </View>

        {aktif ? (
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${geceKarari ? cevaplananYuzde : yuzde}%` }]} />
          </View>
        ) : null}
      </View>
      </>
      )}

      {hata ? (
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <EmptyState
            ikon="alert-circle-outline"
            ikonRenk="kirmizi"
            baslik="Yüklenemedi"
            aciklama="Kartlar yüklenemedi."
            buton={{ etiket: 'Tekrar dene', onPress: yukle }}
          />
        </View>
      ) : queue === null ? (
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <Loading />
        </View>
      ) : queue.length === 0 ? (
        // Boş başlangıç: bu kanunda hiç kart yok ("yakında").
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <EmptyState
            ikon={zayifModu ? 'shield-check-outline' : 'clock-outline'}
            ikonRenk={zayifModu ? 'yesil' : undefined}
            baslik={zayifModu ? (yeniAd ? 'Zorlandığın kart yok' : 'Zayıf mevzin yok') : tekKanun ? 'Yakında' : 'Bugünlük bitti'}
            aciklama={
              zayifModu
                ? yeniAd
                  ? 'Zorlandığın kart kalmadı — tekrar çalışması gerekmiyor.'
                  : 'Zorlandığın kart kalmadı 🎖️'
                : tekKanun
                  ? 'Bu bölümün kartları yakında eklenecek.'
                  : 'Bugün için vakti gelmiş kart yok.'
            }
            buton={{ etiket: geriEtiket, onPress: () => router.back() }}
          />
        </View>
      ) : bitti && teyitGoster ? (
        // Zayıf Etüt bitti → OBJEKTİF TEYİT: çalıştığın kartların sorularını çöz. Doğru → kart
        // havuzdan çıkar, yanlış → kalır ("biliyorum" tek başına yetmez).
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <HatirlaQuiz
            sorular={teyitListe!.map((t) => t.soru)}
            baslik="TEYİT"
            altyazi={yeniAd ? 'Çalıştığın kartları gerçekten öğrendin mi? Doğru çözersen kart listeden çıkar.' : 'Çalıştığın mevzileri gerçekten öğrendin mi? Doğru çözersen mevzi kapanır.'}
            onSonuc={(soruId, dogruMu) => void teyitSonuc(soruId, dogruMu)}
            onTamamla={() => setTeyitBitti(true)}
          />
        </View>
      ) : bitti && hatirlaGoster ? (
        // Akış bitti → önce AKTİF HATIRLAMA (2-3 mini soru), sonra tamamlandı ekranı.
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <HatirlaQuiz sorular={hatirlaSorular!} onTamamla={() => setHatirlaBitti(true)} />
        </View>
      ) : bitti ? (
        // Çalışıp tükenince: tamamlandı.
        <View style={[styles.durumKolon, yeniUI && styles.safeYeni]}>
          <EmptyState
            ikon="check-decagram"
            ikonRenk="yesil"
            baslik="Bu turu tamamladın"
            aciklama={ozetMetin}
            buton={
              sinavGoster
                ? {
                    etiket: 'Deneme sınavına gir',
                    onPress: () =>
                      router.push({
                        pathname: '/sinav',
                        params: { lawId: String(bitenLawId) },
                      }),
                  }
                : { etiket: geriEtiket, onPress: () => router.back() }
            }
            ikincilButon={
              sinavGoster ? { etiket: geriEtiket, onPress: () => router.back() } : undefined
            }
          />
          {/* ÖDÜL ANI (23 Ağu, başkan seçimi): turu bitiren kullanıcı davete en açık olduğu
              anda Telegram grubu teklif edilir. Ayda en fazla bir kez, katılınca bir daha yok. */}
          <TelegramDaveti />
        </View>
      ) : (
        <View style={[styles.kolon, yatay && styles.kolonYatay]}>
          {/* GÖRSEL ALANI — tek ekran sabit (dış scroll YOK). Görsel doğal oranında,
              kalan alana sığacak şekilde ortalı (boşluk/kırpma yok). onLayout ile alan
              ölçülür → gorselBoyut. Panel açıkken alt kısmı overlay ile örtülür. */}
          <View
            style={styles.gorselAlan}
            onLayout={(e: LayoutChangeEvent) => {
              const { width, height } = e.nativeEvent.layout;
              if (width > 0 && height > 0 && (width !== alan.w || height !== alan.h)) {
                setAlan({ w: width, h: height });
              }
            }}>
            {/* Kartı saran katman: yatay swipe (ileri/geri). Gezinme YALNIZ swipe ile
                (saf görünüm — SRS'e dokunmaz, yalnız index değiştirir; sol/sağ ok butonları
                kaldırıldı). */}
            <GestureDetector gesture={kartKaydir}>
              <View style={styles.kartSar}>
                <View
                  style={[
                    styles.gorselSar,
                    gorselBoyut
                      ? { width: gorselBoyut.w, height: gorselBoyut.h }
                      : styles.gorselSarOran,
                  ]}>
                  <StudyCard
                    card={queue[index]}
                    onOran={setOran}
                    onGorundu={() => setGorselGorundu(true)}
                  />
                </View>
              </View>
            </GestureDetector>

            {/* Komşu kartların (index±1) görselini ÖNDEN decode et (opacity 0, tam ölçü →
                cache'e doğru boyutta girer) → swipe/sonraki kart anında hazır. */}
            <View style={styles.onyukle} pointerEvents="none">
              {[index - 1, index + 1].map((i) => {
                const k = queue[i];
                const g = gorselKaynak(k?.gorsel_yolu) ?? null;
                return g ? (
                  <Image
                    key={`pre-${k.id}`}
                    source={g}
                    style={styles.onyukleGorsel}
                    contentFit="contain"
                    cachePolicy="memory-disk"
                  />
                ) : null;
              })}
            </View>

            {/* Panel AÇIKKEN görselin boş bir yerine dokununca panel kapanır (backdrop).
                Panel zIndex'i daha yüksek → panel kontrolleri/✕ çalışmaya devam eder. */}
            {acikPanel !== 'yok' ? (
              <Pressable
                style={styles.panelKapatKatman}
                onPress={() => setAcikPanel('yok')}
                accessibilityLabel="Paneli kapat"
              />
            ) : null}

            {/* PANEL — görselin ALT kısmının ÜSTÜNE biner (absolute overlay). 'yok' iken
                display:none → TtsBar mount KALIR, otomatik çalan ses KESİLMEZ. ✕ ya da
                aktif ikona tekrar basınca kapanır. Panel absolute → görsel boyutunu/akışı
                bozmaz, ekranı uzatmaz. YÜKSEKLİK İÇERİĞE göre: ses kısa (sadece
                kontroller kadar), madde uzun (maks yükseklik + panel-içi scroll). */}
            <View
              style={[
                styles.panel,
                acikPanel === 'madde' && styles.panelMadde,
                acikPanel === 'madde' && yeniUI && styles.panelMaddeYeni,
                acikPanel === 'madde' && yatay && styles.panelMaddeYatay,
                yeniUI && styles.panelYeni,
                acikPanel === 'yok' && styles.gizli,
              ]}>
              <Pressable
                onPress={() => setAcikPanel('yok')}
                style={styles.panelKapat}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Paneli kapat">
                <MaterialCommunityIcons name="close" size={22} color={yeniUI ? R.yesilKoyu : Palette.kartMetinAcik} />
              </Pressable>

              {/* SES kontrolleri — GÖRSEL EKRANDA GÖRÜNENE KADAR mount EDİLMEZ (ogrenebilir
                  false iken) → otomatik başlama görsel yüklenince başlar (görselsiz kartta
                  hemen). Mount olunca display-toggle ile panel kapalıyken/madde'ye geçince
                  KESİLMEZ. Kartın GERÇEK mp3'ü varsa SesOynatici, yoksa TtsBar (robotik TTS).
                  İLK-AÇILIŞ İPUCU açıkken de mount EDİLMEZ → kullanıcı ipucuyu okuyup "Anladım"
                  demeden ses başlamaz (setKartIpucu(false) sonrası mount olup otomatik başlar). */}
              <View style={acikPanel === 'ses' ? null : styles.gizli}>
                {ogrenebilir && !kartIpucu ? (
                  sesVar ? (
                    <SesOynatici
                      key={queue[index].id}
                      sesYolu={queue[index].gorsel_yolu}
                      onBitti={() => setAnlatimBitti(true)}
                      otomatikSor={geceKarari}
                      onIlerleme={sesIlerlemeAl}
                      onSarHazir={sarHazir}
                      onHizHazir={hizHazir}
                      onCalDurHazir={calDurHazir}
                      onOynuyor={setSesOynuyor}
                    />
                  ) : (
                    <TtsBar
                      key={queue[index].id}
                      gorselYolu={queue[index].gorsel_yolu}
                      onBitti={() => setAnlatimBitti(true)}
                      otomatikSor={geceKarari}
                      onIlerleme={sesIlerlemeAl}
                      // Eski ekranda alttaki çubuk bu seste yalnız göstergeydi; öyle kalır.
                      onSarHazir={yeniUI ? sarHazir : undefined}
                      onHizHazir={hizHazir}
                      onCalDurHazir={calDurHazir}
                      onOynuyor={setSesOynuyor}
                    />
                  )
                ) : null}
              </View>

              {/* MADDE metni — kutu SABİT (panelMadde maxHeight), metin kutu İÇİNDE
                  kaydırılır → dış ekran/kutu uzamaz. Kısa metinde buton yok; uzun
                  metinde "Devamını gör →" (basınca bir ekran aşağı kayar). Metin yoksa
                  "yakında". (Ayrı tam-metin sheet KALDIRILDI; panel-içi scroll yeter.) */}
              <View style={acikPanel === 'madde' ? styles.panelIcerikMadde : styles.gizli}>
                {maddeTxt !== null ? (
                  <>
                    <AppText variant="kucuk" bold color={yeniUI ? 'altinMetin' : 'kartMetinAcik'} style={styles.panelBaslik}>
                      Madde Metni
                    </AppText>
                    <ScrollView
                      ref={maddeScrollRef}
                      style={styles.maddeKaydir}
                      showsVerticalScrollIndicator
                      scrollEventThrottle={16}
                      onLayout={(e: LayoutChangeEvent) => {
                        maddeVpRef.current = e.nativeEvent.layout.height;
                        maddeUzunHesapla();
                      }}
                      onContentSizeChange={(_w, h) => {
                        maddeIcerikRef.current = h;
                        maddeUzunHesapla();
                      }}
                      onScroll={(e: NativeSyntheticEvent<NativeScrollEvent>) => {
                        const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
                        maddeOfsetRef.current = contentOffset.y;
                        setMaddeSonda(
                          contentOffset.y + layoutMeasurement.height >= contentSize.height - 4,
                        );
                      }}>
                      <AppText variant="kucuk" color={yeniUI ? 'anaMetin' : 'kartMetinAcik'} style={yeniUI && styles.maddeYazi}>
                        {yeniUI ? maddeTxt.replace(/ (?=\(\d+\) )/g, '\n') : maddeTxt}
                      </AppText>
                    </ScrollView>
                    {maddeUzun && !maddeSonda ? (
                      <Pressable
                        onPress={() =>
                          maddeScrollRef.current?.scrollTo({
                            y: maddeOfsetRef.current + maddeVpRef.current * 0.9,
                            animated: true,
                          })
                        }
                        style={({ pressed }) => [styles.maddeAc, pressed && styles.pressed]}>
                        <AppText variant="kucuk" bold color={yeniUI ? 'altinMetin' : 'altinAcik2'}>
                          Devamını gör →
                        </AppText>
                      </Pressable>
                    ) : null}
                  </>
                ) : (
                  <View style={styles.maddeYakinda}>
                    <MaterialCommunityIcons name="file-document-outline" size={26} color={yeniUI ? Palette.solukMetin : Palette.kartMetinIkincil} />
                    <AppText variant="kucuk" color={yeniUI ? 'solukMetin' : 'kartMetinIkincil'}>
                      Madde metni yakında
                    </AppText>
                  </View>
                )}
              </View>
            </View>
          </View>

          {/* Yan ekranda ses ve karar düğmeleri kartın SAĞINA geçer; kart bütün boyu kullanır. */}
          <View style={yatay ? styles.yanKolon : null}>
          {yeniUI ? (
            <>
              <SesSeridi
                acik={ogrenebilir}
                sesVar={sesVar || !!sesMetni(queue[index].gorsel_yolu)}
                oynuyor={sesOynuyor}
                oran={sesOran}
                sureSn={sesSure}
                hiz={hiz}
                maddeAcik={acikPanel === 'madde'}
                onCalDur={() => sesCalDurRef.current?.()}
                onSar={(x) => sesSarRef.current?.(x)}
                onHiz={() => {
                  hizDegisRef.current?.();
                  setHiz(SES_HIZLARI[sesHizDurum.idx]);
                }}
                onMadde={() => setAcikPanel((p) => (p === 'madde' ? 'yok' : 'madde'))}
              />
              <KararDugmeleri
                acik={ogrenebilir}
                hata={cevapHatasi}
                onOgrendim={() => void cevapla('biliyorum')}
                onTekrar={() => void cevapla('zor')}
              />
            </>
          ) : (
          <>
          {/* 🎧/📄 — GÖRSELİN ALTINDA yan yana 2 buton (görsel üstü TAMAMEN temiz →
              çakışma kökten biter). Aktif altın dolu, pasif altın çerçeve. Biri açılınca
              diğeri kapanır (TEK panel alanı). */}
          <View style={styles.ikonSatir}>
            <Pressable
              disabled={!ogrenebilir}
              onPress={() => setAcikPanel((p) => (p === 'ses' ? 'yok' : 'ses'))}
              style={[
                styles.ikonBtn,
                acikPanel === 'ses' && styles.ikonBtnAktif,
                !ogrenebilir && styles.btnPasif,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !ogrenebilir }}
              accessibilityLabel="Sesli anlatım">
              <MaterialCommunityIcons
                name="headphones"
                size={20}
                color={acikPanel === 'ses' ? Palette.lacivert : Palette.altinAcik2}
              />
              <AppText variant="etiket" bold color={acikPanel === 'ses' ? 'lacivert' : 'kartMetinAcik'}>
                Sesli Anlatım
              </AppText>
            </Pressable>
            {sesDugme ? (
              <Pressable
                disabled={!ogrenebilir || !sesCalDurVar}
                onPress={() => sesCalDurRef.current?.()}
                style={({ pressed }) => [
                  styles.calDurBtn,
                  (!ogrenebilir || !sesCalDurVar) && styles.btnPasif,
                  pressed && styles.pressed,
                ]}
                hitSlop={6}
                accessibilityRole="button"
                accessibilityLabel={sesOynuyor ? 'Sesli anlatımı durdur' : 'Sesli anlatımı başlat'}>
                <MaterialCommunityIcons
                  name={sesOynuyor ? 'pause' : 'play'}
                  size={26}
                  color={Palette.lacivert}
                />
              </Pressable>
            ) : null}
            <Pressable
              disabled={!ogrenebilir}
              onPress={() => setAcikPanel((p) => (p === 'madde' ? 'yok' : 'madde'))}
              style={[
                styles.ikonBtn,
                acikPanel === 'madde' && styles.ikonBtnAktif,
                !ogrenebilir && styles.btnPasif,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !ogrenebilir }}
              accessibilityLabel="Madde metni">
              <MaterialCommunityIcons
                name="file-document-outline"
                size={20}
                color={acikPanel === 'madde' ? Palette.lacivert : Palette.altinAcik2}
              />
              <AppText variant="etiket" bold color={acikPanel === 'madde' ? 'lacivert' : 'kartMetinAcik'}>
                Madde Metni
              </AppText>
            </Pressable>
          </View>

          {onIzleme && sesDugme ? (
            /* 4 Ara (başkan): kalın çubuk + sürüklenebilir nokta + "geçen / toplam" süre. */
            <View style={styles.sesIlerleme}>
              <AppText variant="etiket" bold color="kartMetinAcik" style={styles.sesSureMetin}>
                {sesSure != null ? bicimSure(sesOran * sesSure) : '—'}
              </AppText>
              <View
                style={styles.sesDokunmaAlaniKalin}
                onLayout={(e) => setSesBarW(e.nativeEvent.layout.width)}
                onStartShouldSetResponder={() => sesSarRef.current != null}
                onMoveShouldSetResponder={() => sesSarRef.current != null}
                onResponderGrant={(e) => sesSar(e.nativeEvent.locationX)}
                onResponderMove={(e) => sesSar(e.nativeEvent.locationX)}
                hitSlop={{ top: 12, bottom: 12, left: 6, right: 6 }}
                accessibilityRole="adjustable"
                accessibilityLabel="Sesli anlatımda ileri/geri sar">
                <View style={styles.sesTrackKalin}>
                  <View style={[styles.sesFill, { width: `${Math.round(sesOran * 100)}%` }]} />
                </View>
                <View
                  pointerEvents="none"
                  style={[styles.sesNokta, { left: Math.max(0, sesOran * sesBarW - 8) }]}
                />
              </View>
              <AppText variant="etiket" bold color="kartMetinIkincil" style={styles.sesSureMetin}>
                {sesSure != null ? bicimSure(sesSure) : sesKalan != null ? bicimSure(sesKalan) : '—'}
              </AppText>
            </View>
          ) : onIzleme ? (
            /* ÖNİZLEME: sesli anlatım ilerlemesi — ince sarı bar + en SAĞDA kalan saniye GERİ
               SAYIMI (başkan, 18 Ağu; hata-bildir sağ üste taşındı, çizgi onun yerine geldi).
               Panel kapalıyken de görünür (onIlerleme mount kaldıkça besler); ses yoksa —. */
            <View style={styles.sesIlerleme}>
              {/* 30 Ağu (başkan): bu çubuk yalnız GÖSTERGEYDİ; insan videoyu geri alır gibi
                  basıp hiçbir şey olmuyordu. Artık dokunulan yere atlıyor ve parmak
                  sürüklenirken takip ediyor. Dokunma alanı çubuktan yüksek (5px'e isabet
                  ettirmek imkânsız) → şeffaf sarmalayıcı + hitSlop. */}
              <View
                style={styles.sesDokunmaAlani}
                onLayout={(e) => setSesBarW(e.nativeEvent.layout.width)}
                onStartShouldSetResponder={() => sesSarRef.current != null}
                onMoveShouldSetResponder={() => sesSarRef.current != null}
                onResponderGrant={(e) => sesSar(e.nativeEvent.locationX)}
                onResponderMove={(e) => sesSar(e.nativeEvent.locationX)}
                hitSlop={{ top: 10, bottom: 10, left: 4, right: 4 }}
                accessibilityRole="adjustable"
                accessibilityLabel="Sesli anlatımda ileri/geri sar">
                <View style={styles.sesTrack}>
                  <View style={[styles.sesFill, { width: `${Math.round(sesOran * 100)}%` }]} />
                </View>
              </View>
              <AppText variant="etiket" bold color="kartMetinIkincil" style={styles.sesKalanMetin}>
                {sesKalan != null ? bicimSure(sesKalan) : '—'}
              </AppText>
            </View>
          ) : (
            /* Herkes: eski "Hata/öneri bildir" bağlantısı (görselin altında). */
            <Pressable
              style={({ pressed }) => [styles.bildir, pressed && styles.pressed]}
              onPress={() =>
                router.push({
                  pathname: '/geri-bildirim',
                  params: {
                    card_id: String(queue[index].id),
                    madde_no: queue[index].madde_no,
                    baslik: queue[index].baslik,
                    kanun: queue[index].law_ad,
                  },
                })
              }>
              <MaterialCommunityIcons name="alert-circle-outline" size={16} color={Palette.kartMetinIkincil} />
              <AppText variant="etiket" color="kartMetinIkincil">
                Hata/öneri bildir
              </AppText>
            </Pressable>
          )}

          {/* SABİT footer — cevap butonları her zaman altta. Ses bitince footer NORMAL
              kalır (Öğrendim/Tekrar Hatırlat); "geçelim mi?" sorusu EK modalda sorulur. */}
          <View style={styles.footer}>
            {cevapHatasi ? (
              <AppText variant="kucuk" color="kirmizi" bold style={styles.cevapHata}>
                Kaydedilemedi, tekrar dene.
              </AppText>
            ) : null}
            <View style={styles.butonSatir}>
              {/* Öğrendim — görsel görünene kadar KİLİTLİ (görmeden öğrendim işaretlenmesin). */}
              <Pressable
                disabled={!ogrenebilir}
                style={({ pressed }) => [
                  styles.bildimBtn,
                  pressed && styles.pressed,
                  !ogrenebilir && styles.btnPasif,
                ]}
                onPress={() => void cevapla('biliyorum')}
                accessibilityState={{ disabled: !ogrenebilir }}>
                <View style={styles.bildimDaire}>
                  <MaterialCommunityIcons
                    name={ogrenebilir ? 'check-bold' : 'eye-off-outline'}
                    size={18}
                    color={Palette.lacivert}
                  />
                </View>
                <AppText variant="govde" color="kartMetinAcik" bold>
                  {ogrenebilir ? 'Öğrendim' : 'Önce görseli gör'}
                </AppText>
              </Pressable>
              {/* Tekrar Hatırlat — Öğrendim ile aynı: görsel görünene kadar KİLİTLİ. */}
              <Pressable
                disabled={!ogrenebilir}
                style={({ pressed }) => [
                  styles.tekrarBtn,
                  pressed && styles.pressed,
                  !ogrenebilir && styles.btnPasif,
                ]}
                onPress={() => void cevapla('zor')}
                accessibilityState={{ disabled: !ogrenebilir }}>
                <MaterialCommunityIcons name="refresh" size={20} color={Palette.altinKoyu} />
                {/* GECE KARARI A3 (bayraklı): dürüst ad — düğme 'zor' kaydı atıyor,
                    hatırlatma sözü vermiyor. */}
                <AppText variant="govde" color="altinKoyu" bold>
                  {geceKarari ? 'Tekrar göster' : 'Tekrar Hatırlat'}
                </AppText>
              </Pressable>
            </View>
          </View>
          </>
          )}
          </View>

          {/* SES BİTİNCE "geçelim mi?" MODALI — RN Modal DEĞİL, ekran-içi absoluteFill
              overlay (GorselZoom deseni) → AkisScreen unmount olmaz, TtsBar mount kalır
              (ses kesilmez). Footer'ı kapsayan tam-ekran katman. */}
          {modalAcik ? (
            <View style={styles.modalOverlay}>
              <View style={styles.modalKart}>
                <AppText variant="altBaslik" color="anaMetin" bold style={styles.modalBaslik}>
                  Anlatım bitti
                </AppText>
                <AppText variant="kucuk" color="solukMetin" style={styles.modalAlt}>
                  Bu kartı öğrendin mi, sıradakine geçelim mi?
                </AppText>

                <Pressable
                  style={({ pressed }) => [styles.modalOgrendim, pressed && styles.pressed]}
                  onPress={() => modalSec('biliyorum')}>
                  <MaterialCommunityIcons name="check-bold" size={18} color={Palette.lacivert} />
                  <AppText variant="govde" color="lacivert" bold>
                    Öğrendim
                  </AppText>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [styles.modalTekrar, pressed && styles.pressed]}
                  onPress={() => modalSec('zor')}>
                  <MaterialCommunityIcons name="refresh" size={18} color={Palette.altinKoyu} />
                  <AppText variant="govde" color="altinKoyu" bold>
                    {geceKarari ? 'Tekrar göster' : 'Tekrar Hatırlat'}
                  </AppText>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [styles.modalIncele, pressed && styles.pressed]}
                  onPress={() => modalSec('incele')}>
                  <AppText variant="kucuk" color="solukMetin" bold>
                    Kartı inceleyeceğim
                  </AppText>
                </Pressable>

                <Pressable
                  style={styles.modalBugunSorma}
                  onPress={() => setBugunSorma((v) => !v)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: bugunSorma }}
                  hitSlop={8}>
                  <MaterialCommunityIcons
                    name={bugunSorma ? 'checkbox-marked' : 'checkbox-blank-outline'}
                    size={20}
                    color={bugunSorma ? Palette.altinKoyu : Palette.solukMetin}
                  />
                  <AppText variant="kucuk" color="solukMetin">
                    Bugün tekrar sorma
                  </AppText>
                </Pressable>
              </View>
            </View>
          ) : null}
        </View>
      )}

      {/* İlk kez kart açılınca: bu ekranda ne var (bir kez). Kart yüklüyken göster. */}
      {kartIpucu && aktif ? (
        <IpucuOverlay
          baslik="Kart nasıl çalışır?"
          altyazi="Bu ekranda maddeyi çalışırsın. Kısaca:"
          maddeler={[
            { ikon: 'volume-high', metin: 'Sesli anlatım otomatik başlar; alttaki çubuktan durdurup dinleyebilirsin.' },
            { ikon: 'text-box-outline', metin: yeniUI ? 'Maddenin resmî metnini okumak için "Madde metni" düğmesine bas.' : 'Maddenin resmî metnini okumak için "Madde" düğmesine bas.' },
            { ikon: 'gesture-swipe-horizontal', metin: 'Sonraki veya önceki karta parmağınla kaydırarak geç.' },
            { ikon: 'check-circle-outline', metin: geceKarari ? '"Öğrendim" ya da "Tekrar göster" ile kartı işaretle.' : '"Öğrendim" ya da "Tekrar Hatırlat" ile kartı işaretle.' },
          ]}
          onKapat={() => {
            setKartIpucu(false);
            void ipucuIsaretle('kart-akisi');
          }}
        />
      ) : null}
      {/* İndirme kapısı modalı (yüzdeli) — kanun inmemişse yukarıdaki efekt tetikler. */}
      {yeniUI && kartIpucu && aktif ? null : <IndirModal />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.kartZeminKoyu,
  },
  // Yeni açık tema
  safeYeni: { backgroundColor: R.krem },
  // Madde metni kartın yalnız ALT kısmını kaplar ve kendi içinde kayar (başkan, 16 Ara); resmin üstü görünür kalır.
  panelMaddeYeni: { height: '46%' },
  panelYeni: { backgroundColor: R.kart, borderColor: R.altin, paddingTop: Spacing.three },
  maddeYazi: { fontSize: 16, lineHeight: 25 },
  header: {
    backgroundColor: Palette.kartYuzeyKoyu,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  headerUst: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  headerSpacer: {
    width: 26,
  },
  // Sade header ortası: "X/Y · %Z" — ✕ ile sağdaki spacer arasında ortalanır.
  headerMetaMetin: {
    flex: 1,
    textAlign: 'center',
  },
  track: {
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.kartKenarKoyu,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Palette.altinAcik2,
  },
  // Header ortası MUTLAK-ortalı (sağ üstteki "Hata bildir" eklenince kaymasın).
  headerMetaSar: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBildir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  // Sesli anlatım ilerlemesi (görselin altında) — ince sarı bar + kalan saniye geri sayımı.
  sesIlerleme: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  // Çubuk 5px; parmakla isabet ettirilemez → şeffaf, yüksek bir dokunma alanı sarmalar.
  sesDokunmaAlani: {
    flex: 1,
    height: 22,
    justifyContent: 'center',
  },
  sesTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.kartKenarKoyu,
    overflow: 'hidden',
  },
  sesFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Palette.altinAcik2,
  },
  // 4 Ara: kalın çubuk + nokta (ses-dugme bayrağı).
  sesDokunmaAlaniKalin: {
    flex: 1,
    height: 28,
    justifyContent: 'center',
  },
  sesTrackKalin: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.kartKenarKoyu,
    overflow: 'hidden',
  },
  sesNokta: {
    position: 'absolute',
    top: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Palette.altinAcik2,
    borderWidth: 2,
    borderColor: Palette.beyaz,
  },
  sesSureMetin: {
    minWidth: 34,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  // İki buton arasındaki yuvarlak durdur/başlat.
  calDurBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Palette.altinAcik2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sesKalanMetin: {
    minWidth: 34,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  // Ortak "telefon kolonu": web'de ortalanır, dar ekranda tam en. TEK ekran sabit
  // (scroll YOK) → flex column: görsel alanı (flex) + ikon satırı + footer.
  kolon: {
    flex: 1,
    width: '100%',
    maxWidth: CardFlowMaxWidth,
    alignSelf: 'center',
  },
  kolonYatay: { maxWidth: 1100, flexDirection: 'row' },
  yanKolon: { width: '46%', maxWidth: 440, justifyContent: 'center' },
  panelMaddeYatay: { height: 'auto', top: Spacing.two },
  // Yükleme/hata/boş/bitti — krem zeminli (EmptyState/Loading açık temalı, okunur kalsın).
  durumKolon: {
    flex: 1,
    width: '100%',
    maxWidth: CardFlowMaxWidth,
    alignSelf: 'center',
    backgroundColor: Palette.kremZemin,
  },
  // GÖRSEL ALANI — kalan dikey alanı doldurur (flex). Görsel ortalanır; taşarsa
  // kırpılır (overflow) → ekran SABİT kalır, scroll açılmaz. Panel bu alanın altına
  // absolute biner → görseli/akışı uzatmaz.
  gorselAlan: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // kutu alandan darsa (yüksek görsel) yatay ortalanır
    overflow: 'hidden',
    position: 'relative',
    paddingVertical: Spacing.two,
  },
  kartSar: {
    position: 'relative',
    justifyContent: 'center',
  },
  // Görsel kutusu: ölçü gorselBoyut'tan inline gelir (görselin doğal oranı + alana
  // sığma). Ölçü henüz yokken (ilk layout / oran bilinmiyor) gorselSarOran'a düşer.
  gorselSar: {
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Palette.altin,
    backgroundColor: Palette.kartKremi,
    overflow: 'hidden',
  },
  gorselSarOran: {
    width: '100%',
    aspectRatio: 0.8,
  },
  // Önyükleme katmanı: tam ölçü ama görünmez (opacity 0) + arkada → komşu görselleri
  // doğru boyutta decode edip cache'ler; layout'u/scroll'u etkilemez (absolute).
  onyukle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    opacity: 0,
    zIndex: -1,
  },
  onyukleGorsel: {
    width: '100%',
    aspectRatio: 0.8,
  },
  // Sabit alt footer — cevap butonları her zaman erişilir.
  footer: {
    borderTopColor: Palette.kartKenarKoyu,
    borderTopWidth: 1,
    backgroundColor: Palette.kartZeminKoyu,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  // PANEL — görselin alt kısmının ÜSTÜNE binen koyu overlay (absolute). Üst yarı +
  // künye görünür kalır. Yatay payla görselin içine değil kenarlardan biraz içeride.
  panel: {
    position: 'absolute',
    left: Spacing.two,
    right: Spacing.two,
    bottom: Spacing.two,
    // Yükseklik İÇERİĞE göre (height yok) → ses paneli sadece kontroller kadar yüksek
    // olur, gereksiz boşluk kalmaz. Madde paneli panelMadde ile maks yüksekliğe oturur.
    backgroundColor: Palette.kartYuzeyKoyu,
    borderColor: Palette.altin,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.five, // sağ üst ✕ için boşluk
    paddingBottom: Spacing.three,
    zIndex: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  // Madde paneli: kutu HER ZAMAN AYNI yükseklik (sabit %60) → kısa/uzun metin fark etmez,
  // metin panel-içi ScrollView ile (scroll bar) okunur, kutu/ekran BÜYÜMEZ.
  panelMadde: {
    height: '60%',
  },
  // Panel açıkken görselin boş alanına dokunma katmanı (panel zIndex 5'in altında).
  panelKapatKatman: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 4,
  },
  panelKapat: {
    position: 'absolute',
    top: Spacing.two,
    right: Spacing.two,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 6,
  },
  // Madde içerik sarmalı: flex:1 → panelMadde maks yüksekliğe oturunca ScrollView
  // sınırlı yükseklik alır ve metin İÇERİDE kayar (kutu büyümez).
  panelIcerikMadde: {
    flex: 1,
  },
  panelBaslik: {
    marginBottom: Spacing.one,
  },
  // Madde metni panel İÇİNDE kaydırılır → dış ekran sabit kalır (uzamaz).
  maddeKaydir: {
    flex: 1,
  },
  maddeYakinda: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  maddeAc: {
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
  // 🎧/📄 — görselin ALTINDA yan yana 2 eşit buton.
  ikonSatir: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
  },
  ikonBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Palette.altin,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  ikonBtnAktif: {
    backgroundColor: Palette.altinAcik2,
    borderColor: Palette.altinAcik2,
  },
  gizli: {
    display: 'none',
  },
  bildir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.one,
  },
  cevapHata: {
    textAlign: 'center',
  },
  // Ses bitince "geçelim mi?" modalı — ekran-içi absoluteFill overlay (RN Modal DEĞİL).
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11, 31, 58, 0.62)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
    zIndex: 1000,
    elevation: 1000,
  },
  modalKart: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: 20,
    padding: Spacing.four,
    gap: Spacing.two,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 12,
  },
  modalBaslik: {
    textAlign: 'center',
  },
  modalAlt: {
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
  modalOgrendim: {
    height: 54,
    borderRadius: 16,
    backgroundColor: Palette.altin,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  modalTekrar: {
    height: 54,
    borderRadius: 16,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.altin,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  modalIncele: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
  },
  modalBugunSorma: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingTop: Spacing.one,
  },
  butonSatir: {
    flexDirection: 'row',
    gap: 12,
  },
  bildimBtn: {
    flex: 1,
    height: 58,
    borderRadius: 18,
    backgroundColor: Palette.lacivert,
    borderColor: Palette.altin,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  bildimDaire: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Palette.altin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tekrarBtn: {
    flex: 1,
    height: 58,
    borderRadius: 18,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
  btnPasif: {
    opacity: 0.45,
  },
});
