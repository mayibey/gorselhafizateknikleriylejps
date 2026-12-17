import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFiligranGizle } from '@/lib/filigran-durum';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { TakdirBelgeAlani } from '@/components/sicil/takdir-belge-alani';
import { EmptyState } from '@/components/ui/empty-state';
import { CardFlowMaxWidth, Palette, Radius, Spacing } from '@/constants/theme';
import { ekleSinavSonucu, getAllCards, getCardsByLaw, getSinavSonuclari, kaydetPerformans } from '@/db/database';
import type { CardWithLaw } from '@/db/schema';
import { useBrans } from '@/lib/brans-context';
import { useRutbe } from '@/lib/rutbe-context';
import { degerlendirSicil } from '@/lib/sicil-servis';
import { genelDenemeErisilebilir } from '@/constants/urunler';
import { lawErisilebilirSaf } from '@/lib/icerik-kilidi';
import { useUyelik } from '@/lib/uyelik-context';
import { type BransKitap, bransKitaplari } from '@/lib/brans-kitap';
import { useKisiselOzellik } from '@/lib/ozellik';
import {
  eslesenKartIdleri,
  enUygunKartId,
  soruKanunId,
  soruLawId,
  genelSanalLawId,
  getGenelDenemeSorulari,
  karmaSunucuNo,
  uzmIcinMusterek,
  getTestSorulari,
  type KartSoru,
  puanlaSinav,
  type SinavCevap,
  genelDenemeSayisi,
  premiumDenemeBasligi,
  puanKatsayisi,
  testSayisi,
  testSoruSayisi,
} from '@/lib/sinav';
import {
  sinavIlerlemeKaydet,
  sinavIlerlemeOku,
  sinavIlerlemeSil,
} from '@/lib/sinav-ilerleme';
import { HataBildirDugmesi } from '@/components/sinav/hata-bildir';
import { sonucKaydet, type Yanlis } from '@/lib/deneme-servis';
import { indirimEylemIsaretle } from '@/lib/indirim-hatirlatma';
import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import { bugunISO } from '@/lib/srs';
import { IpucuOverlay } from '@/components/tanitim/ipucu-overlay';
import { ipucuGoruldu, ipucuIsaretle } from '@/lib/ipuclari';
import { useMesgul } from '@/lib/mesgul';
import { sesMetni } from '@/lib/ses-metni';
import { useNewUI } from '@/lib/yeni-ui';
import { kisaAd } from '@/lib/kanun-adi';
import { KartUst } from '@/components/yeni-ui/kart';
import { R } from '@/components/yeni-ui/ortak';
import { YeniSoru } from '@/components/yeni-ui/test';
import { YeniTestSonuc } from '@/components/yeni-ui/test-sonuc';
import { StatusBar } from 'expo-status-bar';

/** Doğru/yanlış geri bildirim renkleri (tema: yeşil onay, kırmızı uyarı). */
const DOGRU_YESIL = Palette.yesil;
const YANLIS_KIRMIZI = Palette.kirmizi;

/**
 * Tatbikat deneme sınavı — küratörlü gerçek SORULAR.json sorularını gösterir.
 * Akış: soru + şıklar → seç → doğru/yanlış + açıklama → ilerle → sonda skor.
 * - YANLIŞ cevap → sorunun kaynak maddesine eşleşen kartlar ZAYIF HAVUZA düşer
 *   (kaydetPerformans 'quiz'/'yanlis'; Karargah→Etüt'te 2 ardışık doğruyla çıkar).
 *   DOĞRU cevap loglanmaz (havuzdan çıkış yalnız Etüt'le). SRS kutusuna dokunulmaz.
 * - Sınav bitince skor `sinav_sonuclari`'na kalıcı yazılır (Tatbikat'ta gösterilir).
 */
export default function SinavScreen() {
  const router = useRouter();
  // YENİ AÇIK TEMA (15 Ara 2026, başkan B'yi seçti): soru görünümü yeni-ui/test.tsx'te.
  const yeniUI = useNewUI();
  // Branş denemesinde sorular kullanıcının branşına göre çözülür (1 Eyl 2026).
  const { brans } = useBrans();
  const { lawId, test, genel, gblok, kb } = useLocalSearchParams<{
    lawId?: string;
    test?: string;
    genel?: string;
    gblok?: string;
    /** Branşa göre karma anahtarı (gblok=karmab): branş slug'ı ya da 'jandarma-uzm'. */
    kb?: string;
  }>();
  // Uzman rütbede müşterek denemedeki 4678 / Sözleşmeli Yön. soruları yedekle değişir (önizleme).
  const { rutbe } = useRutbe();
  const yeniDenemeler = true; // başkan onayıyla herkese (27 Eyl 2026)
  // GENEL DENEME (Tatbikat): genel=1/2/3 (müşterek) · gblok=brans 1..5 (branş) · gblok=karma 1..5 (karma, 100 soru).
  // Sanal law_id: müşterek -genelNo (-1..-3), branş -(100+genelNo) (-101..-105) → sonuç/skor
  // AYRIŞIR (getSinavSonuclari law_id<0 ile genel deneme sayar; iki blok çakışmaz).
  const genelBlok =
    gblok === 'brans' || gblok === 'karma' || gblok === 'premium' || gblok === 'karmab'
      ? (gblok as 'brans' | 'karma' | 'premium' | 'karmab')
      : undefined;
  // BRANŞA GÖRE KARMA (26 Eyl 2026): sorular/kimlik branş yerine karma anahtarıyla çözülür.
  const genelKarmaB = genelBlok === 'karmab';
  const kaynakBrans = genelKarmaB ? (kb ?? null) : brans;
  // Premium deneme (24 Eyl 2026): 80 soru, branş+rütbeye özel; sanal law_id -(6000+no).
  const genelPremium = genelBlok === 'premium';
  const genelBrans = genelBlok === 'brans';
  // Karma denemenin sanal law_id'si -(200+no) (-201..-205) → müşterek/branş sonuçlarına karışmaz.
  const genelKarma = genelBlok === 'karma' || genelKarmaB;
  const katsayi = puanKatsayisi(genelBlok); // karma 100 soru -> soru basi 1 puan
  const genelNo = genel != null && genel !== '' ? Number(genel) : null;
  const genelModu = genelNo != null && !Number.isNaN(genelNo);
  const denemeSorulari = () => {
    const l = getGenelDenemeSorulari(genelNo!, genelBlok, kaynakBrans);
    return yeniDenemeler && !genelBlok ? uzmIcinMusterek(l, rutbe) : l; // müşterek = blok yok
  };
  const lawIdNum = genelModu
    ? genelSanalLawId(genelBlok, genelNo!, kaynakBrans)
    : lawId != null && lawId !== ''
      ? Number(lawId)
      : null;
  const testNum = test != null && test !== '' ? Number(test) : 0; // kanunun kaçıncı testi (0 tabanlı)
  // Hata bildiriminde ve sonuç kaydında "nerede" bilgisi: karma-3 / musterek-1 / talim-12-0
  const takim: 'musterek' | 'brans' | 'karma' | 'premium' = genelPremium
    ? 'premium'
    : genelKarma
      ? 'karma'
      : genelBrans
        ? 'brans'
        : 'musterek';
  const nereden = genelModu
    ? genelKarmaB
      ? `karmab-${kb ?? '?'}-${genelNo}`
      : `${takim}-${genelNo}`
    : `talim-${lawId ?? '?'}-${testNum}`;
  // Sınav süresi (sonuç kaydında tutulur).
  const baslangicRef = useRef<number>(Date.now());
  const denemeBasligi = genelPremium
    ? premiumDenemeBasligi(genelNo ?? 0)
    : genelKarmaB
    ? `Karma Deneme ${genelNo}`
    : genelModu
    ? `${takim === 'karma' ? 'Genel Deneme' : takim === 'brans' ? 'Branş Deneme' : 'Müşterek Konular Deneme'} ${genelNo}`
    : '';
  // PREMIUM KAPISI: genel deneme → premium şart; kanun sınavı → o kanun erişilebilir olmalı. Erişim
  // yoksa (yükleme bitince) soru+cevap GÖSTERİLMEDEN paywall'a. (Sınav soruları gömülü, tek kapı bu.)
  const { premium, yukleniyor: uyelikYukleniyor } = useUyelik();
  // İLGİLİ KART / KİTAP bayrağı (önce yalnız başkan) + branşın PDF kitapları (kanuna bağlı olanlar + Altın Özetler).
  const kartKitapBayrak = useKisiselOzellik('ilgili-kart-kitap');
  // En uygun kart seçimi (16 Eki) önce yalnız başkanda; kapalıyken eski davranış (ilk kart).
  const uygunKartAcik = useKisiselOzellik('ilgili-kart-uygun');
  const kitaplarRef = useRef<{ kanun: Map<number, BransKitap>; brans: BransKitap | null; musterek: BransKitap | null } | null>(null);
  useEffect(() => {
    if (!kartKitapBayrak) return;
    let yasiyor = true;
    void (async () => {
      const [b, ab, am] = await Promise.all([
        brans ? bransKitaplari(brans) : Promise.resolve([] as BransKitap[]),
        brans ? bransKitaplari(`altin_${brans}`) : Promise.resolve([] as BransKitap[]),
        bransKitaplari('musterek'),
      ]);
      if (!yasiyor) return;
      const kanun = new Map<number, BransKitap>();
      for (const k of b) if (k.lawId != null && !kanun.has(k.lawId)) kanun.set(k.lawId, k);
      kitaplarRef.current = { kanun, brans: ab[0] ?? null, musterek: am[0] ?? null };
    })().catch(() => {});
    return () => {
      yasiyor = false;
    };
  }, [kartKitapBayrak, brans]);
  const kilitli =
    !uyelikYukleniyor &&
    (genelPremium
      ? !premium // Premium denemeler YALNIZ premium üyeye (başkan, 24 Eyl 2026)
      : genelModu
      ? !genelDenemeErisilebilir() // Tatbikat sınavları HERKESE ücretsiz (başkan kararı)
      : lawId != null && lawId !== '' && !lawErisilebilirSaf(Number(lawId), premium));
  useEffect(() => {
    if (kilitli) router.replace('/paywall');
  }, [kilitli, router]);
  const [sorular, setSorular] = useState<KartSoru[] | null>(null);
  const [lawAd, setLawAd] = useState<string | null>(null);
  const [hata, setHata] = useState(false);
  const [bos, setBos] = useState(false);
  const [index, setIndex] = useState(0);
  // Kanunun TÜM testleri %100 mü → sonuç ekranında Takdir Belgesi görseli SADECE o zaman çıkar
  // (tek testi %100 yapmak belgeyi hak ettirmez; sicile de öyle yazılıyor — gösterim eşiği ile hizalı).
  const [belgeHak, setBelgeHak] = useState(false);
  // İlk kez sınav açılınca bir kez çıkan bağlamsal ipucu.
  const [sinavIpucu, setSinavIpucu] = useState(false);
  // Soru başına seçilen şık (null = cevaplanmadı). Tek kaynak → önceki soruya dönüş + devam
  // (kaldığın yerden) BUNDAN türer. sorular ile aynı uzunlukta.
  const [secimler, setSecimler] = useState<(number | null)[]>([]);
  // O kanunun kartları (zayıf havuz eşleştirmesi için) — bir kez yüklenir, cache'lenir.
  const kartlarRef = useRef<CardWithLaw[] | null>(null);
  // Skor BİR KEZ kaydedilsin (bitiş ekranı yeniden render'larında tekrar yazılmasın).
  const kaydedildiRef = useRef(false);

  // Kartları (zayıf havuz eşleştirmesi + Takdir Belgesi adı) önden yükle.
  // Genel deneme = çok-kanun → TÜM kartlar; kanun sınavı → o kanunun kartları.
  const kartlariYukle = useCallback(() => {
    const p = genelModu ? getAllCards() : lawIdNum != null ? getCardsByLaw(lawIdNum) : null;
    if (!p) return;
    void p
      .then((c) => {
        kartlarRef.current = c;
        if (!genelModu && c[0]?.law_ad) setLawAd(c[0].law_ad);
      })
      .catch(() => {});
  }, [lawIdNum, genelModu]);

  // Açılış: yarım kalan sınav varsa KALDIĞIN YERDEN devam et; yoksa yeni (karıştırılmış) sınav.
  const yukle = useCallback(() => {
    setHata(false);
    setBos(false);
    setSorular(null);
    setIndex(0);
    setSecimler([]);
    setLawAd(null);
    kartlarRef.current = null;
    kaydedildiRef.current = false;
    if (lawIdNum == null || Number.isNaN(lawIdNum)) {
      setHata(true);
      return;
    }
    void (async () => {
      const kayit = await sinavIlerlemeOku(lawIdNum, testNum).catch(() => null);
      const liste = genelModu ? denemeSorulari() : getTestSorulari(lawIdNum, testNum, undefined, brans);
      // Yarım sınav SORULARIYLA BİRLİKTE kaydediliyor. Soru bankası güncellenince (23 Ağu:
      // sorular çıkmış sınav standardına çekildi) kayıt ESKİ METNİ oynatmaya devam ediyordu —
      // başkan düzeltilmiş soruyu eski hâliyle gördü. Kaydın metinleri bankayla uyuşmuyorsa
      // kayıt geçersiz sayılır ve sınav baştan (güncel metinle) kurulur.
      const guncelMetin = new Map(liste.map((s) => [s.id, s.soru]));
      const kayitGecerli =
        !!kayit &&
        kayit.sorular.length === liste.length &&
        kayit.sorular.every((s) => guncelMetin.get(s.id) === s.soru);
      if (kayit && kayitGecerli) {
        // Devam: saklanan soru sırası + işaretler + konum.
        setSorular(kayit.sorular);
        setSecimler(kayit.secimler);
        setIndex(Math.min(kayit.index, kayit.sorular.length));
      } else {
        if (kayit) void sinavIlerlemeSil(lawIdNum, testNum); // bayat kayıt temizlenir
        if (liste.length === 0) {
          setBos(true);
          return;
        }
        setSorular(liste);
        setSecimler(new Array(liste.length).fill(null));
        setIndex(0);
      }
      kartlariYukle();
    })().catch(() => setHata(true));
  }, [lawIdNum, testNum, kartlariYukle, genelModu, genelNo, genelBlok, kaynakBrans, yeniDenemeler, rutbe]);

  /**
   * SIRADAKİ SINAV (başkan, 23 Ağu: "deneme bitince sıradaki denemeye geç gelmiyor").
   * Kanun sınavında bir sonraki test, genel denemede bir sonraki deneme. Yoksa null.
   * router.replace ile aynı ekrana yeni parametrelerle gidilir; `yukle` bağımlılıkları
   * (testNum/genelNo) değiştiği için sınav baştan kurulur — ayrı sıfırlama gerekmez.
   */
  const sonraki = (() => {
    // Premium listede başka branşların denemeleri de var → "sıradaki" başka branşa atlamasın.
    if (genelPremium) return null;
    if (genelModu) {
      const toplam = genelDenemeSayisi(genelBlok, kaynakBrans);
      if (genelNo == null || genelNo + 1 > toplam) return null;
      return {
        etiket: 'Sıradaki deneme',
        params: genelBlok
          ? { genel: String(genelNo + 1), gblok: genelBlok, ...(genelKarmaB && kb ? { kb } : {}) }
          : { genel: String(genelNo + 1) },
      };
    }
    if (lawIdNum == null || testNum + 1 >= testSayisi(lawIdNum, brans)) return null;
    return {
      etiket: `Sıradaki test (${testNum + 2}/${testSayisi(lawIdNum, brans)})`,
      params: { lawId: String(lawIdNum), test: String(testNum + 1) },
    };
  })();

  // "Tekrar çöz" → kaydı sil + YENİ karıştırılmış sınav (baştan).
  const yenidenBasla = useCallback(() => {
    if (lawIdNum == null) return;
    void sinavIlerlemeSil(lawIdNum, testNum);
    const liste = genelModu ? denemeSorulari() : getTestSorulari(lawIdNum, testNum, undefined, brans);
    setSorular(liste);
    setSecimler(new Array(liste.length).fill(null));
    setIndex(0);
    kaydedildiRef.current = false;
  }, [lawIdNum, testNum, genelModu, genelNo, genelBlok]);

  useEffect(() => {
    yukle();
  }, [yukle]);

  /** YANLIŞ cevap → eşleşen kartları zayıf havuza sok (UI'yı bloklamaz). */
  async function zayifaDusur(soru: KartSoru) {
    try {
      let kartlar = kartlarRef.current;
      if (!kartlar) {
        kartlar = genelModu ? await getAllCards() : lawIdNum != null ? await getCardsByLaw(lawIdNum) : null;
        kartlarRef.current = kartlar;
      }
      if (!kartlar) return;
      // İLGİLİ KART bayrağı: kanunu belli sorunun yanlışı yalnız O KANUNUN kartlarını zayıf havuza soksun
      // (eski kod madde numarasıyla başka kanunun kartını — ör. 5809 m.3 → TCK m.3 — havuza düşürüyordu).
      const sk = (soru as { lawId?: number }).lawId ?? (genelModu ? soruLawId(soru.id) : lawIdNum);
      const aday = kartKitapBayrak && sk != null ? kartlar.filter((k) => k.law_id === sk) : kartlar;
      const ids = eslesenKartIdleri(soru.kaynak, aday);
      // Genel deneme (Tatbikat) yanlışı 'genel', Talim (kanun sınavı) yanlışı 'quiz' kaynağıyla
      // düşer → zayıf mevzide "Tatbikat/Talim" etiketi buradan ayrışır (tek havuz, ayrı etiket).
      const kaynakTip = genelModu ? 'genel' : 'quiz';
      for (const id of ids) {
        await kaydetPerformans(id, kaynakTip, 'yanlis').catch(() => {});
      }
    } catch {
      // sessiz geç: zayıf havuz logu kritik değil, sınav akışını bozmamalı.
    }
  }

  /**
   * Maddenin birden çok kartı varsa sorunun konusuna en uygun olanı (16 Eki, Özge Lavinya bildirimi).
   * kartHedefi her render'da çağrıldığı için sonuç soru id'sine göre saklanır; metinler tembel yüklenir.
   */
  const kartSecimRef = useRef(new Map<string, number>());
  function secKart(soru: KartSoru, havuz: CardWithLaw[], ids: number[]): number {
    if (ids.length === 1 || !uygunKartAcik) return ids[0];
    const anahtar = `${soru.id}|${ids.join(',')}`;
    const kayitli = kartSecimRef.current.get(anahtar);
    if (kayitli != null) return kayitli;
    const adaylar = ids.map((id) => havuz.find((k) => k.id === id)).filter((k): k is CardWithLaw => !!k);
    const secilen = enUygunKartId(soru, adaylar, sesMetni) ?? ids[0];
    kartSecimRef.current.set(anahtar, secilen);
    return secilen;
  }

  /** Sonuç ekranındaki yanlış soru → ilgili kartın akışına git (o kanunun kartında). */
  /**
   * Bir sorunun çalışma hedefi: önce KANUN, sonra o kanunun içinde madde kartı.
   *
   * Başkan (23 Ağu): önce "yanlış karta götürüyor" (kanun bakılmıyordu), sonra
   * "branşta hiç çalışmıyor" dedi. İkincisinin sebebi: kanunla sınırlayınca o
   * kanunda O MADDENİN kartı yoksa düğme sessizce hiçbir şey yapmıyordu. Ölçüm:
   * branş 250 sorunun 28'inde, karmada 500'ün 125'inde madde kartı yok.
   * Artık kart yoksa KANUNUN kendisine gidiliyor; kanunun da kartı yoksa düğme
   * hiç çizilmiyor (ölü düğme kalmasın).
   */
  function kartHedefi(soru: KartSoru): { lawId: number; kartId?: number; kitap?: BransKitap } | null {
    const kartlar = kartlarRef.current;
    if (kartKitapBayrak) return kartHedefiYeni(soru, kartlar);
    if (!kartlar || kartlar.length === 0) return null;
    // Deneme soruları kanun kimliğini ÜSTÜNDE taşır (üreteç yazıyor) → tahmin yok.
    // Kanun talimlerinde zaten ekranın law_id'si var. Kalanlarda metinden çıkarılır.
    const kanunId =
      (soru as { lawId?: number }).lawId ??
      (genelModu ? (soruLawId(soru.id) ?? soruKanunId(soru.soru, soru.kaynak ?? '', kartlar)) : lawIdNum);
    const havuz = kanunId != null ? kartlar.filter((k) => k.law_id === kanunId) : [];
    if (havuz.length > 0) {
      const ids = eslesenKartIdleri(soru.kaynak, havuz);
      const kart = ids.length > 0 ? havuz.find((k) => k.id === secKart(soru, havuz, ids)) : undefined;
      return kart ? { lawId: kart.law_id, kartId: kart.id } : { lawId: havuz[0].law_id };
    }
    // Kanun çözülemediyse eski davranış: madde numarasıyla en yakın kart.
    const ids = eslesenKartIdleri(soru.kaynak, kartlar);
    const kart = ids.length > 0 ? kartlar.find((k) => k.id === ids[0]) : undefined;
    return kart ? { lawId: kart.law_id, kartId: kart.id } : null;
  }

  /**
   * İLGİLİ KART / KİTAP (4 Eki 2026, bayrak 'ilgili-kart-kitap'; Mehmet Ali: 5809 m.3 sorusunda TCK açılıyordu).
   * Eski kod sorunun kanununda kart bulamayınca BÜTÜN kanunlarda aynı madde numarasını arayıp başka kanunun
   * kartını açıyordu. Başkan kuralı: kart varsa ilgili kart, yoksa ilgili kanunun PDF kitabı.
   * Sıra: (1) o kanundaki madde kartı → (2) branşın o kanuna ait PDF'i → (3) kanunu içeren Altın Özet kitabı
   * (müşterek / branş) → (4) kanunun kartları varsa "Bu kanunu çalış" → yoksa düğme yok. Kanun bilinmiyorsa eski yol.
   */
  function kartHedefiYeni(soru: KartSoru, kartlar: CardWithLaw[] | null): { lawId: number; kartId?: number; kitap?: BransKitap } | null {
    const liste = kartlar ?? [];
    const kanunId =
      (soru as { lawId?: number }).lawId ??
      (genelModu ? (soruLawId(soru.id) ?? (liste.length ? soruKanunId(soru.soru, soru.kaynak ?? '', liste) : null)) : lawIdNum);
    if (kanunId == null) {
      if (liste.length === 0) return null;
      const ids = eslesenKartIdleri(soru.kaynak, liste);
      const kart = ids.length > 0 ? liste.find((k) => k.id === ids[0]) : undefined;
      return kart ? { lawId: kart.law_id, kartId: kart.id } : null;
    }
    const havuz = liste.filter((k) => k.law_id === kanunId);
    if (havuz.length > 0) {
      const ids = eslesenKartIdleri(soru.kaynak, havuz);
      const kart = ids.length > 0 ? havuz.find((k) => k.id === secKart(soru, havuz, ids)) : undefined;
      if (kart) return { lawId: kart.law_id, kartId: kart.id };
    }
    const kt = kitaplarRef.current;
    const kanunKitabi = kt?.kanun.get(kanunId);
    if (kanunKitabi) return { lawId: kanunId, kitap: kanunKitabi };
    const altin = havuz[0]?.blok === 'müşterek' ? kt?.musterek : kt?.brans;
    if (altin) return { lawId: kanunId, kitap: altin };
    return havuz.length > 0 ? { lawId: kanunId } : null;
  }

  function kartaGit(soru: KartSoru) {
    const hedef = kartHedefi(soru);
    if (!hedef) return;
    if (hedef.kitap) {
      // PDF kitapları üyelik kapılı (imzalı URL); üye değilse ödeme ekranı.
      if (!premium) {
        router.push('/paywall');
        return;
      }
      router.push({ pathname: '/kitap', params: { yol: hedef.kitap.dosyaYolu, baslik: hedef.kitap.baslik } });
      return;
    }
    // Başkan (23 Ağu): "deneme ücretsiz olacak ama ilgili karta git deyince, premium
    // değilse ve TCK dışıysa üyelik ekranı gelsin." Kart içeriği ücretli; kapı burada.
    if (!lawErisilebilirSaf(hedef.lawId, premium)) {
      router.push('/paywall');
      return;
    }
    router.push({
      pathname: '/akis',
      params: hedef.kartId
        ? { lawId: String(hedef.lawId), kart: String(hedef.kartId) }
        : { lawId: String(hedef.lawId) },
    });
  }

  // Bu sorunun seçili şıkkı (yoksa null). Önceki soruya dönünce o sorunun cevabı BURADAN gelir.
  const secilen = sorular && index < secimler.length ? secimler[index] : null;

  // DENEME = GERÇEK SINAV (başkan, 17 Ara 2026): şık seçilince doğru cevap gösterilmez, sınav
  // bitene kadar her soruya dönüp cevap değiştirilebilir, soru boş geçilebilir. Kanun testleri
  // eskisi gibi: cevap anında görünür, geri dönünce yalnız verilen cevap görülür (değişmez).
  const sinavModu = genelModu;

  function sec(i: number) {
    if (!sorular) return;
    if (sinavModu) {
      setSecimler((s) => {
        const y = [...s];
        y[index] = y[index] === i ? null : i; // aynı şıkka yeniden dokunmak işareti kaldırır
        return y;
      });
      return;
    }
    if (secilen !== null) return; // soru zaten cevaplandı → değiştirilemez (kilitli)
    setSecimler((s) => {
      const y = [...s];
      y[index] = i;
      return y;
    });
    const soruO = sorular[index];
    if (i !== soruO.dogru) void zayifaDusur(soruO); // yalnız yanlışta (ilk cevapta) logla
  }

  function ileri() {
    if (!sinavModu && secilen === null) return; // testte cevaplanmadan ilerleme yok
    setIndex((i) => i + 1);
  }

  function geri() {
    setIndex((i) => Math.max(0, i - 1)); // önceki soru (cevaplı → salt görüntüleme)
  }

  const bitti = sorular !== null && index >= sorular.length;
  const aktif = sorular !== null && !bitti;
  // Filigran yalnız soru ve sonuç (yanlışlar açılabiliyor) ekranında; yükleniyor/hata/boş ekranda gizli (başkan, 17 Ara).
  useFiligranGizle(hata || bos || sorular === null);
  const soru = aktif ? sorular[index] : null;
  // Sınav sürerken uygulama kendini YENİLEMESİN — cevaplar uçmasın.
  useMesgul(aktif, 'sinav');

  // Puanlama/sonuç için cevap listesi — secimler'den türetilir (cevaplanmayan -1 = yanlış sayılır).
  const cevaplar = useMemo<SinavCevap[]>(
    () => secimler.map((s, i) => ({ soruIndex: i, secilenIndex: s ?? -1 })),
    [secimler],
  );

  // İlk kez sınav açılınca bağlamsal ipucu göster (bir kez; sonra AsyncStorage'da işaretli).
  useEffect(() => {
    void ipucuGoruldu(sinavModu ? 'deneme' : 'sinav').then((g) => {
      if (!g) setSinavIpucu(true);
    });
  }, [sinavModu]);

  // Sınav bitince skoru BİR KEZ kalıcı kaydet (kaydedildiRef guard; yukle'de sıfırlanır).
  // %100 ise: kayıttan SONRA sicil değerlendir → Takdir Belgesi kaydı düşer (idempotent).
  useEffect(() => {
    if (!bitti || !sorular || lawIdNum == null || kaydedildiRef.current) return;
    kaydedildiRef.current = true;
    void sinavIlerlemeSil(lawIdNum, testNum); // sınav bitti → "devam" kaydı temizlenir
    if (sinavModu) {
      // Denemede cevap değişebildiği için yanlışlar zayıf havuza sınav bitince, son cevaba göre düşer.
      const yanlisSorular = sorular.filter((q, i) => secimler[i] != null && secimler[i] !== q.dogru);
      void (async () => {
        for (const q of yanlisSorular) await zayifaDusur(q);
      })();
    }
    const { dogru, toplam, puan, toplamPuan } = puanlaSinav(cevaplar, sorular, katsayi);
    // DENEME SONUCU (başkan, 23 Ağu): "hangi kanun maddesinde yanlış yapmış, kaç puan
    // almış görebilsin, sonuçlar bölümünde kalsın." Yanlışların TAMAMI künyesiyle
    // kaydedilir; önce cihaza, sonra sunucuya (bkz. lib/deneme-servis).
    if (genelModu) {
      const yanlislar: Yanlis[] = sorular
        .map((q, i) => ({ q, secilen: secimler[i] ?? -1 }))
        .filter((x) => x.secilen !== x.q.dogru)
        .map(({ q, secilen }) => ({
          id: q.id,
          kaynak: q.kaynak ?? '',
          soru: q.soru,
          siklar: q.siklar,
          secilen,
          dogru: q.dogru,
          aciklama: q.aciklama,
        }));
      indirimEylemIsaretle(); // deneme bitti → indirim hatırlatma tetiği (V2)
      void sonucKaydet({
        takim,
        // Branşa göre karma: sunucuda branş başına ayrı numara (sıralama branşlar arası karışmasın).
        denemeNo: genelKarmaB && kb ? karmaSunucuNo(kb, genelNo ?? 0) : (genelNo ?? 0),
        baslik: denemeBasligi,
        dogru,
        toplam,
        puan,
        toplamPuan,
        sureSn: Math.max(0, Math.round((Date.now() - baslangicRef.current) / 1000)),
        yanlislar,
        // Kart skorunun sunucudan geri yüklenebilmesi için (7 Eki 2026).
        brans: genelBrans ? brans : genelKarmaB ? (kb ?? null) : null,
        sanalLawId: lawIdNum,
      });
    }
    void (async () => {
      try {
        await ekleSinavSonucu(lawIdNum, testNum, dogru, toplam, bugunISO());
        // Takdir Belgesi yalnız KANUN denemelerinde (genel deneme = -law_id → atla).
        if (!genelModu && toplam > 0 && dogru === toplam) {
          await degerlendirSicil();
          // Kanunun TÜM testleri %100 mu → tam Takdir Belgesi hakkı (sicil-servis ile aynı ölçüt).
          const hepsi = (await getSinavSonuclari()).filter((s) => s.law_id === lawIdNum);
          const aced = new Set(
            hepsi
              .filter((s) => s.toplam > 0 && s.dogru === s.toplam && s.toplam === testSoruSayisi(lawIdNum, s.test, brans))
              .map((s) => s.test),
          );
          setBelgeHak(aced.size >= testSayisi(lawIdNum, brans));
        }
      } catch {
        // sessiz geç (skor/ödül kaydı başarısızsa sonuç ekranı yine görünsün)
      }
    })();
  }, [bitti, sorular, cevaplar, lawIdNum, testNum]);

  // Yarım sınavı kaydet → ekrandan çıkıp dönünce KALDIĞIN YERDEN devam. En az bir soru
  // cevaplanmışsa ve sınav bitmemişse sakla (bitince yukarıdaki efekt siler).
  useEffect(() => {
    if (lawIdNum == null || sorular === null || bitti) return;
    if (!secimler.some((s) => s !== null)) return; // hiç cevap yok → saklama
    void sinavIlerlemeKaydet(lawIdNum, testNum, { sorular, secimler, index });
  }, [secimler, index, bitti, sorular, lawIdNum, testNum]);

  const testToplam = !genelModu && lawIdNum != null ? testSayisi(lawIdNum, brans) : 1;
  const hedef = soru && secilen !== null ? kartHedefi(soru) : null;

  // Premium kilidi: erişim yoksa içerik gösterme (yukarıdaki effect paywall'a yönlendiriyor).
  if (kilitli || (genelPremium && uyelikYukleniyor)) return null;

  return (
    <SafeAreaView style={[styles.safe, yeniUI && styles.safeYeni]} edges={yeniUI && !hata && !bos && sorular && !bitti ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}>
      {yeniUI ? (
        <>
          <StatusBar style="dark" />
          <KartUst
            baslik={genelModu ? denemeBasligi.replace('Konular ', '') : lawAd ? kisaAd(lawAd) : 'Test'}
            alt={`${testToplam > 1 ? `Test ${testNum + 1}, ` : ''}${aktif ? `Soru ${index + 1}/${sorular!.length}` : bitti ? 'Sonuç' : ''}` || null}
            yuzde={null}
            onKapat={() => router.back()}
            onBildir={null}
            sag={
              soru ? (
                <HataBildirDugmesi
                  yeni
                  soru={{
                    soruId: soru.id,
                    soruMetni: soru.soru,
                    siklar: soru.siklar,
                    dogru: soru.dogru,
                    kaynak: soru.kaynak ?? '',
                    nerede: nereden,
                  }}
                />
              ) : null
            }
          />
        </>
      ) : (
      // Üst krom: kapat + ilerleme
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Kapat">
          <MaterialCommunityIcons name="close" size={26} color={Palette.beyaz} />
        </Pressable>
        <View style={styles.headerMeta}>
          <AppText variant="govde" color="beyaz" bold>
            {aktif ? `Soru ${index + 1} / ${sorular!.length}` : 'Deneme Sınavı'}
          </AppText>
          {lawIdNum != null && testSayisi(lawIdNum, brans) > 1 ? (
            <AppText variant="etiket" color="altinAcik2" bold>
              TEST {testNum + 1} / {testSayisi(lawIdNum, brans)}
            </AppText>
          ) : null}
        </View>
        {/* Başkan (23 Ağu): her soruda sağ üstte HATA BİLDİR. Kayıt sunucuya gerçekten
            yazılır (kim, hangi soru, hangi denemede) — bkz. lib/deneme-servis. */}
        {soru ? (
          <HataBildirDugmesi
            soru={{
              soruId: soru.id,
              soruMetni: soru.soru,
              siklar: soru.siklar,
              dogru: soru.dogru,
              kaynak: soru.kaynak ?? '',
              nerede: nereden,
            }}
          />
        ) : (
          <View style={styles.headerSpacer} />
        )}
      </View>
      )}

      {hata ? (
        <View style={styles.kolon}>
          <EmptyState
            ikon="alert-circle-outline"
            ikonRenk="kirmizi"
            baslik="Yüklenemedi"
            aciklama="Sınav yüklenemedi."
            buton={{ etiket: 'Geri dön', onPress: () => router.back() }}
          />
        </View>
      ) : bos ? (
        <View style={styles.kolon}>
          <EmptyState
            ikon="clipboard-text-clock-outline"
            baslik="Soru yok"
            aciklama="Bu kanun için henüz deneme sorusu eklenmedi."
            buton={{ etiket: 'Geri dön', onPress: () => router.back() }}
          />
        </View>
      ) : sorular === null ? null : bitti ? (
        <Sonuc
          cevaplar={cevaplar}
          sorular={sorular}
          lawAd={lawAd}
          lawId={lawIdNum}
          genelModu={genelModu}
          belgeHak={belgeHak}
          katsayi={katsayi}
          // Burada da PUSH: yanlışları çalışıp geri gelince sonuç ekranı yerinde dursun.
          onZayif={() => router.push({ pathname: '/akis', params: { mod: 'zayif' } })}
          kartHedefi={kartHedefi}
          onTekrar={yenidenBasla}
          onBitir={() => router.back()}
          // PUSH (replace DEĞİL): başkan "sonuç ekranından geri gelince başa atıyor" dedi.
          // replace sınav ekranını yığından siliyordu; geri tuşu sonuç ekranına dönemiyordu.
          onSonuclar={genelModu ? () => router.push('/sonuclar') : undefined}
          sonraki={sonraki}
          onSonraki={() =>
            sonraki && router.replace({ pathname: '/sinav', params: sonraki.params })
          }
          onKartGit={(s) => kartaGit(s)}
        />
      ) : yeniUI ? (
        <YeniSoru
          sorular={sorular}
          secimler={secimler}
          index={index}
          kartEtiketi={hedef ? (hedef.kartId ? 'İlgili kartı çalış' : hedef.kitap ? 'İlgili kitabı aç' : 'Bu kanunu çalış') : null}
          onSec={sec}
          onKart={() => kartaGit(soru!)}
          onGeri={geri}
          onIleri={ileri}
          sinav={sinavModu}
        />
      ) : (
        <View style={styles.kolon}>
          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${((index + 1) / sorular.length) * 100}%` }]} />
            </View>

            {/* 23 Ağu (başkan): soru sorulurken kaynak künyesi ("5070 m.4/b") GÖSTERİLMEZ —
                kullanıcıya bir şey ifade etmiyor, üstelik cevabı ele veriyor. Kaynak, sınav
                bitince yanlış özetinde (HataKart) duruyor; asıl işe yaradığı yer orası. */}

            <View style={styles.soruKart}>
              <SoruMetni variant="altBaslik" bold metin={soru!.soru} />
            </View>

            <View style={styles.secenekler}>
              {soru!.siklar.map((metin, i) => (
                <Secenek
                  key={`${index}-${i}`}
                  harf={String.fromCharCode(65 + i)}
                  metin={metin}
                  durum={sinavModu ? (secilen === i ? 'secili' : 'notr') : secenekDurum(i, secilen, soru!.dogru)}
                  onPress={() => sec(i)}
                  disabled={!sinavModu && secilen !== null}
                />
              ))}
            </View>

            {/* Açıklama — cevaptan sonra görünür (doğru cevabın gerekçesi). */}
            {/* 16 Eyl (Ünal Kutlu önerisi, başkan onayı): cevaptan SONRA dayanak künyesi
                ("5237 m.240") + "İlgili kartı çalış" düğmesi de burada; sınav sonunu beklemeden
                yanlış yapılan maddeye gidilir. Cevaptan ÖNCE yine gösterilmez (23 Ağu kararı). */}
            {!sinavModu && secilen !== null && (soru!.aciklama || soru!.kaynak) ? (
              <View
                style={[
                  styles.aciklama,
                  secilen === soru!.dogru ? styles.aciklamaDogru : styles.aciklamaYanlis,
                ]}>
                <AppText
                  variant="etiket"
                  bold
                  color={secilen === soru!.dogru ? 'yesil' : 'kirmizi'}>
                  {secilen === soru!.dogru ? 'Doğru' : 'Yanlış'}
                </AppText>
                {soru!.aciklama ? (
                  <AciklamaMetni variant="kucuk" color="anaMetin" style={styles.aciklamaMetin} metin={soru!.aciklama} />
                ) : null}
                {soru!.kaynak ? (
                  <AppText variant="etiket" bold color="altinMetin">
                    Dayanak: {soru!.kaynak}
                  </AppText>
                ) : null}
                {kartHedefi(soru!) ? (
                  <Pressable
                    style={({ pressed }) => [styles.kartGitBtn, pressed && styles.pressed]}
                    onPress={() => kartaGit(soru!)}>
                    <MaterialCommunityIcons name="card-text-outline" size={15} color={Palette.lacivert} />
                    <AppText variant="etiket" bold color="lacivert">
                      {kartHedefi(soru!)?.kartId ? 'İlgili kartı çalış' : kartHedefi(soru!)?.kitap ? 'İlgili kitabı aç' : 'Bu kanunu çalış'}
                    </AppText>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </ScrollView>

          {/* Alt gezinme: Önceki (cevaplarını gör) + Sonraki (cevaplandıktan sonra aktif) */}
          <View style={styles.altBlok}>
            <Pressable
              disabled={index === 0}
              style={({ pressed }) => [
                styles.onceki,
                index === 0 && styles.oncekiPasif,
                pressed && index !== 0 && styles.pressed,
              ]}
              onPress={geri}
              accessibilityLabel="Önceki soru">
              <MaterialCommunityIcons
                name="chevron-left"
                size={22}
                color={index === 0 ? Palette.solukMetin : Palette.lacivert}
              />
              <AppText variant="govde" bold color={index === 0 ? 'solukMetin' : 'lacivert'}>
                Önceki
              </AppText>
            </Pressable>
            <Pressable
              disabled={!sinavModu && secilen === null}
              style={({ pressed }) => [
                styles.sonraki,
                !sinavModu && secilen === null && styles.sonrakiPasif,
                pressed && (sinavModu || secilen !== null) && styles.pressed,
              ]}
              onPress={ileri}>
              <AppText variant="govde" color="beyaz" bold>
                {index + 1 >= sorular.length ? (sinavModu ? 'Sınavı bitir' : 'Sonucu gör') : 'Sonraki'}
              </AppText>
            </Pressable>
          </View>
        </View>
      )}

      {/* İlk kez sınav açılınca: nasıl çözülür (bir kez). Soru varken göster. */}
      {sinavIpucu && aktif ? (
        <IpucuOverlay
          baslik="Sınav nasıl çözülür?"
          altyazi="Kısaca:"
          maddeler={
            sinavModu
              ? [
                  { ikon: 'gesture-tap', metin: 'Bir şık seç. Doğru cevap ve açıklamalar gerçek sınavdaki gibi sınav bitince görünür.' },
                  { ikon: 'swap-horizontal', metin: '"Önceki" ile geri dönüp cevabını değiştirebilir, emin olmadığın soruyu boş geçebilirsin.' },
                  { ikon: 'content-save-outline', metin: 'Yarıda bırakırsan kaldığın yerden devam edersin.' },
                ]
              : [
                  { ikon: 'gesture-tap', metin: 'Bir şık seç; doğru mu yanlış mı anında görünür, altında kısa açıklama çıkar.' },
                  { ikon: 'chevron-left', metin: '"Önceki" ile geri dönüp verdiğin cevapları görebilirsin.' },
                  { ikon: 'content-save-outline', metin: 'Yarıda bırakırsan kaldığın yerden devam edersin.' },
                  { ikon: 'medal-outline', metin: 'Tüm testleri %100 çözersen Takdir Belgesi kazanırsın.' },
                ]
          }
          onKapat={() => {
            setSinavIpucu(false);
            void ipucuIsaretle(sinavModu ? 'deneme' : 'sinav');
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}

type SecenekDurum = 'notr' | 'dogru' | 'yanlis' | 'soluk' | 'secili';

function secenekDurum(i: number, secilen: number | null, dogruIndex: number): SecenekDurum {
  if (secilen === null) return 'notr';
  if (i === dogruIndex) return 'dogru';
  if (i === secilen) return 'yanlis';
  return 'soluk';
}

function Secenek({
  harf,
  metin,
  durum,
  onPress,
  disabled,
}: {
  harf: string;
  metin: string;
  durum: SecenekDurum;
  onPress: () => void;
  disabled: boolean;
}) {
  const arka =
    durum === 'dogru' ? DOGRU_YESIL : durum === 'yanlis' ? YANLIS_KIRMIZI : durum === 'secili' ? Palette.lacivert2 : Palette.kartKremi;
  const metinRenk = durum === 'dogru' || durum === 'yanlis' || durum === 'secili' ? 'beyaz' : 'anaMetin';
  return (
    <Pressable
      disabled={disabled}
      style={({ pressed }) => [
        styles.secenek,
        { backgroundColor: arka },
        durum === 'soluk' && styles.secenekSoluk,
        pressed && !disabled && styles.pressed,
      ]}
      onPress={onPress}>
      <AppText variant="govde" bold color={metinRenk} style={styles.secenekHarf}>
        {harf}
      </AppText>
      <View style={styles.secenekMetinSar}>
        <AppText variant="govde" color={metinRenk}>
          {metin}
        </AppText>
      </View>
      {durum === 'dogru' ? (
        <MaterialCommunityIcons name="check-circle" size={22} color={Palette.beyaz} />
      ) : durum === 'yanlis' ? (
        <MaterialCommunityIcons name="close-circle" size={22} color={Palette.beyaz} />
      ) : null}
    </Pressable>
  );
}

/** Sonuç ekranındaki tek yanlış soru kartı: soru + senin cevabın + doğru cevap + açıklama + karta git. */
function HataKart({
  no,
  soru,
  secilen,
  hedef,
  onKartGit,
}: {
  /** Sınavdaki soru numarası (1 tabanlı) — başkan: "soru numarası yazmıyor". */
  no: number;
  soru: KartSoru;
  secilen: number;
  hedef: { lawId: number; kartId?: number; kitap?: BransKitap } | null;
  onKartGit: () => void;
}) {
  const H = ['A', 'B', 'C', 'D', 'E'];
  return (
    <View style={styles.hataKart}>
      <AppText variant="etiket" bold color="altinMetin">
        SORU {no}
        {soru.kaynak ? ` · ${soru.kaynak}` : ''}
      </AppText>
      <SoruMetni variant="kucuk" bold color="anaMetin" metin={soru.soru} />
      <View style={styles.hataSatir}>
        <MaterialCommunityIcons name="close-circle" size={16} color={Palette.kirmizi} />
        <AppText variant="etiket" color="kirmizi" style={styles.hataMetin}>
          Senin cevabın: {secilen >= 0 ? `${H[secilen]}) ${soru.siklar[secilen]}` : 'Boş bıraktın'}
        </AppText>
      </View>
      <View style={styles.hataSatir}>
        <MaterialCommunityIcons name="check-circle" size={16} color={Palette.yesil} />
        <AppText variant="etiket" color="yesil" style={styles.hataMetin}>
          Doğru cevap: {H[soru.dogru]}) {soru.siklar[soru.dogru]}
        </AppText>
      </View>
      {soru.aciklama ? (
        <AciklamaMetni variant="etiket" color="solukMetin" style={styles.hataAciklama} metin={soru.aciklama} />
      ) : null}
      {/* Hedef yoksa düğme ÇİZİLMEZ (dokunup hiçbir şey olmasın diye). Madde kartı
          bulunamadıysa kanunun kendisine götürür ve etiketi ona göre değişir. */}
      {hedef ? (
        <Pressable style={({ pressed }) => [styles.kartGitBtn, pressed && styles.pressed]} onPress={onKartGit}>
          <MaterialCommunityIcons name="card-text-outline" size={15} color={Palette.lacivert} />
          <AppText variant="etiket" bold color="lacivert">
            {hedef.kartId ? 'İlgili kartı çalış' : hedef.kitap ? 'İlgili kitabı aç' : 'Bu kanunu çalış'}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

function Sonuc({
  cevaplar,
  sorular,
  lawAd,
  lawId,
  genelModu,
  belgeHak,
  katsayi,
  onZayif,
  kartHedefi,
  onTekrar,
  onBitir,
  onKartGit,
  onSonuclar,
  sonraki,
  onSonraki,
}: {
  cevaplar: SinavCevap[];
  sorular: KartSoru[];
  lawAd: string | null;
  lawId: number | null;
  genelModu: boolean;
  belgeHak: boolean;
  katsayi: number;
  onZayif: () => void;
  kartHedefi: (soru: KartSoru) => { lawId: number; kartId?: number; kitap?: BransKitap } | null;
  onTekrar: () => void;
  onBitir: () => void;
  onKartGit: (soru: KartSoru) => void;
  onSonuclar?: () => void;
  sonraki: { etiket: string } | null;
  onSonraki: () => void;
}) {
  const yeniUI = useNewUI();
  const yeniAd = useKisiselOzellik('sade-adlar');
  const [ozetAcik, setOzetAcik] = useState(false);
  const { dogru, toplam, yuzde, puan, toplamPuan } = puanlaSinav(cevaplar, sorular, katsayi);
  // Takdir Belgesi yalnız KANUN denemesinde + kanunun tümü %100 ise.
  const tamBelge = !genelModu && lawId != null && (testSayisi(lawId) === 1 || belgeHak);
  // Soru numarası da taşınır (başkan: "yanlış yapılan soruların soru numarası yazmıyor").
  const yanlislar = sorular
    .map((s, i) => ({ soru: s, secilen: cevaplar[i]?.secilenIndex ?? -1, no: i + 1 }))
    .filter((x) => x.secilen !== x.soru.dogru);

  if (yeniUI) {
    return (
      <YeniTestSonuc
        dogru={dogru}
        toplam={toplam}
        yuzde={yuzde}
        puan={puan}
        toplamPuan={toplamPuan}
        bos={yanlislar.filter((y) => y.secilen < 0).length}
        yanlislar={yanlislar.map((y) => {
          const h = kartHedefi(y.soru);
          return {
            no: y.no,
            kaynak: y.soru.kaynak,
            soru: y.soru.soru,
            benim: y.secilen,
            dogru: y.soru.dogru,
            siklar: y.soru.siklar,
            aciklama: y.soru.aciklama,
            eylem: h ? (h.kartId ? 'İlgili kartı çalış' : h.kitap ? 'İlgili kitabı aç' : 'Bu kanunu çalış') : null,
            onEylem: () => onKartGit(y.soru),
          };
        })}
        tamNot={
          yuzde === 100
            ? tamBelge || genelModu
              ? 'Bütün soruları doğru çözdün.'
              : 'Bütün soruları doğru çözdün. Kanunun bütün testlerini böyle çözünce Takdir Belgesi kazanırsın.'
            : null
        }
        belge={yuzde === 100 && tamBelge ? <TakdirBelgeAlani kanunAd={lawAd ?? 'Bu kanun'} tarih={bugunISO()} /> : null}
        sonraki={sonraki?.etiket ?? null}
        onSonraki={onSonraki}
        onZayif={onZayif}
        onSonuclar={onSonuclar}
        onTekrar={onTekrar}
        onBitir={onBitir}
      />
    );
  }

  // %100 — tam isabet.
  if (yuzde === 100) {
    return (
      <ScrollView style={styles.kolon} contentContainerStyle={styles.sonucContent}>
        {tamBelge ? (
          <>
            <AppText variant="altBaslik" bold color="altinMetin" style={styles.tamIsabet}>
              🎖️ Tam isabet — {dogru}/{toplam} · {puan} puan
            </AppText>
            <TakdirBelgeAlani kanunAd={lawAd ?? 'Bu kanun'} tarih={bugunISO()} />
          </>
        ) : (
          <>
            <AppText variant="altBaslik" bold color="altinMetin" style={styles.tamIsabet}>
              🎯 Tam isabet — {dogru}/{toplam} · {puan} puan
            </AppText>
            {!genelModu ? (
              <AppText variant="kucuk" color="solukMetin" style={styles.belgeIpucu}>
                Bu testi tam çözdün. Kanunun TÜM testlerini %100 yapınca Takdir Belgesi kazanırsın.
              </AppText>
            ) : null}
          </>
        )}
        {sonraki ? <SonrakiBtn etiket={sonraki.etiket} onPress={onSonraki} /> : null}
        <View style={styles.sonucButonlar}>
          <Pressable style={({ pressed }) => [styles.sonucBtnIkincil, yeniUI && styles.yesilKenar, pressed && styles.pressed]} onPress={onTekrar}>
            <AppText variant="govde" bold color="lacivert">
              Tekrar çöz
            </AppText>
          </Pressable>
          <Pressable
            style={({ pressed }) => [sonraki ? styles.sonucBtnIkincil : styles.sonucBtn, yeniUI && (sonraki ? styles.yesilKenar : styles.yesilDolu), pressed && styles.pressed]}
            onPress={onBitir}>
            <AppText variant="govde" bold color={sonraki ? 'lacivert' : 'beyaz'}>
              Bitir
            </AppText>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  const basarili = yuzde >= 70;
  return (
    <ScrollView style={styles.kolon} contentContainerStyle={styles.sonucContent}>
      <View style={styles.skorOzet}>
        <MaterialCommunityIcons
          name={basarili ? 'trophy-outline' : 'school-outline'}
          size={48}
          color={basarili ? Palette.altin : Palette.solukMetin}
        />
        <AppText variant="altBaslik" bold color="lacivert">
          Skorun: {dogru}/{toplam}
        </AppText>
        {/* Her soru 2 puan → toplam puan (başkan: "kaç aldığı yazılsın"). */}
        <AppText variant="govde" bold color="altinMetin">
          {puan} / {toplamPuan} puan
        </AppText>
        <AppText variant="kucuk" color="solukMetin">
          %{yuzde} doğru{basarili ? ' — tebrikler!' : ' — biraz daha çalış.'}
        </AppText>
      </View>

      {/* Sınav→eylem köprüsü: yanlışlar zayıf havuza düştü → hemen çalışmaya yönlendir. */}
      {yanlislar.length > 0 ? (
        <Pressable style={({ pressed }) => [styles.zayifBtn, yeniUI && styles.yesilDolu, pressed && styles.pressed]} onPress={onZayif}>
          <MaterialCommunityIcons name="target" size={18} color={Palette.beyaz} />
          <AppText variant="govde" bold color="beyaz">
            {yeniAd || yeniUI ? 'Yanlış kartları çalış' : 'Yanlış mevzileri çalış'}
          </AppText>
        </Pressable>
      ) : null}

      {/* Hatalı soru özeti (açılır): her yanlış → doğru cevap + açıklama + ilgili kart. */}
      {yanlislar.length > 0 ? (
        <>
          <Pressable
            style={({ pressed }) => [styles.ozetBtn, pressed && styles.pressed]}
            onPress={() => setOzetAcik((a) => !a)}>
            <MaterialCommunityIcons
              name={ozetAcik ? 'chevron-up' : 'clipboard-list-outline'}
              size={18}
              color={Palette.lacivert}
            />
            <AppText variant="kucuk" bold color="lacivert">
              {ozetAcik ? 'Yanlışları gizle' : `Yanlışlarımı ve çözümleri gör (${yanlislar.length})`}
            </AppText>
          </Pressable>
          {ozetAcik
            ? yanlislar.map((y, i) => (
                <HataKart
                  key={i}
                  no={y.no}
                  soru={y.soru}
                  secilen={y.secilen}
                  hedef={kartHedefi(y.soru)}
                  onKartGit={() => onKartGit(y.soru)}
                />
              ))
            : null}
        </>
      ) : null}

      {/* Başkan (23 Ağu): sınav bitince sıradakine geçiş yoktu; ana eylem olarak eklendi. */}
      {sonraki ? <SonrakiBtn etiket={sonraki.etiket} onPress={onSonraki} /> : null}
      {onSonuclar ? (
        <Pressable style={({ pressed }) => [styles.sonucBtnIkincil, yeniUI && styles.yesilKenar, pressed && styles.pressed]} onPress={onSonuclar}>
          <AppText variant="govde" bold color="lacivert">
            Sonuçlarım ve sıralama
          </AppText>
        </Pressable>
      ) : null}

      <View style={styles.sonucButonlar}>
        <Pressable style={({ pressed }) => [styles.sonucBtnIkincil, yeniUI && styles.yesilKenar, pressed && styles.pressed]} onPress={onTekrar}>
          <AppText variant="govde" bold color="lacivert">
            Tekrar çöz
          </AppText>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.sonucBtnIkincil, yeniUI && styles.yesilKenar, pressed && styles.pressed]} onPress={onBitir}>
          <AppText variant="govde" bold color="lacivert">
            Bitir
          </AppText>
        </Pressable>
      </View>
    </ScrollView>
  );
}

/** Sonuç ekranının ana eylemi: bir sonraki test/denemeye geç. */
function SonrakiBtn({ etiket, onPress }: { etiket: string; onPress: () => void }) {
  const yeniUI = useNewUI();
  return (
    <Pressable style={({ pressed }) => [styles.sonrakiBtn, yeniUI && styles.yesilDolu, pressed && styles.pressed]} onPress={onPress}>
      <AppText variant="govde" bold color="beyaz">
        {etiket}
      </AppText>
      <MaterialCommunityIcons name="arrow-right" size={20} color={Palette.beyaz} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sonrakiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingVertical: 14,
    paddingHorizontal: Spacing.three,
  },
  safe: {
    flex: 1,
    backgroundColor: Palette.kremZemin,
  },
  // Yeni açık tema
  safeYeni: { backgroundColor: R.krem },
  yesilDolu: { backgroundColor: R.yesilKoyu },
  yesilKenar: { borderColor: R.yesilKoyu },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.lacivert,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  headerSpacer: {
    width: 26,
  },
  headerMeta: {
    flex: 1,
    alignItems: 'center',
  },
  kolon: {
    flex: 1,
    width: '100%',
    maxWidth: CardFlowMaxWidth,
    alignSelf: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.kenarlik,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: Palette.altinKoyu,
  },
  soruKart: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.four,
  },
  secenekler: {
    gap: Spacing.two,
  },
  secenek: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
  },
  secenekSoluk: {
    opacity: 0.5,
  },
  secenekHarf: {
    minWidth: 20,
  },
  secenekMetin: {
    // Uzun şık alt satıra geçsin (bkz. hatirla-quiz sikMetin, 8 Eyl 2026).
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  // Bkz. hatirla-quiz.tsx sikMetinSar (şık sarma 2. deneme, 11 Eyl 2026).
  secenekMetinSar: {
    flex: 1,
    minWidth: 0,
  },
  aciklama: {
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  aciklamaDogru: {
    backgroundColor: Palette.altinSolukYuzey,
    borderColor: Palette.yesil,
  },
  aciklamaYanlis: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kirmizi,
  },
  aciklamaMetin: {
    lineHeight: 22,
  },
  altBlok: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
  },
  onceki: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1.5,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  oncekiPasif: {
    opacity: 0.4,
  },
  sonraki: {
    flex: 1,
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sonrakiPasif: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.85,
  },
  // %100 Takdir Belgesi sonuç ekranı
  sonucContent: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  tamIsabet: {
    textAlign: 'center',
  },
  belgeIpucu: {
    textAlign: 'center',
    lineHeight: 20,
  },
  sonucButonlar: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  sonucBtn: {
    flex: 1,
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  zayifBtn: {
    flexDirection: 'row',
    gap: Spacing.one,
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skorOzet: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.three,
  },
  sonucBtnIkincil: {
    flex: 1,
    borderColor: Palette.lacivert,
    borderWidth: 1.5,
    borderRadius: Radius.m,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  ozetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    borderColor: Palette.kenarlik,
    borderWidth: 1.5,
    borderRadius: Radius.m,
    paddingVertical: Spacing.two,
  },
  hataKart: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  hataSatir: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.one,
  },
  hataMetin: {
    flex: 1,
    lineHeight: 18,
  },
  hataAciklama: {
    lineHeight: 18,
    marginTop: Spacing.half,
  },
  kartGitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    alignSelf: 'flex-start',
    marginTop: Spacing.one,
  },
});
