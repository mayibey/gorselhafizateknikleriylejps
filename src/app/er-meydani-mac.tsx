import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Modal, Pressable, ScrollView, Share, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { Palette, Radius, Spacing } from '@/constants/theme';
import {
  type DuelloSoru,
  type GolgeRakip,
  type MacAdim,
  SORU_SAYISI,
  SORU_SURE_MS,
  getErMeydaniSorulari,
  golgeRakipUret,
  normalizePuan,
  puanSoru,
  seedUret,
  toplamPuan,
} from '@/lib/er-meydani-mantik';
import {
  type DereceliDurum,
  type ErMeydaniSonuc,
  type LigSonuc,
  type OdaOyuncu,
  cevapKaydet,
  dereceliDurumSorgu,
  dereceliSkor,
  ligEslesme,
  ligSonuc,
  odaDurum,
  odaNabiz,
  odaSkor,
  sonucKaydet,
  zayifKanunEkle,
  zayifMaddeEkle,
} from '@/lib/er-meydani';
import { gonderGeriBildirim } from '@/lib/geri-bildirim';
import { useNewUI } from '@/lib/yeni-ui';
import { YeniMacDereceli, YeniMacHata, YeniMacIncele, YeniMacOda, YeniMacOyun, YeniMacSonuc } from '@/components/yeni-ui/mac';

type Faz = 'oyun' | 'geribildirim' | 'bitti' | 'inceleme';

/** Kaynak referansından madde no çıkar ("5237 m.4/2" → "4", "MADDE 7" → "7"). */
function maddeAyikla(kaynak: string): string {
  // Ek/Geçici madde aynı numaralı asıl maddeyle karışmasın (Ek m.9 ≠ m.9) → zayıf listesine yazılmaz.
  if (/(?:^|[\s.])(?:Ek|Geçici)\s*(?:m\.|madde|\d)/i.test(kaynak)) return '';
  const m = /m\.?\s*(\d+)/i.exec(kaynak) ?? /madde\s*(\d+)/i.exec(kaynak);
  return m ? m[1] : '';
}

/** Yeni tema sonuç ekranındaki paylaşım (eski ekrandaki paylaş ile aynı metin). */
async function macPaylas(benSkor: number, kazandim: boolean) {
  try {
    await Share.share({
      message: `Er Meydanı'nda ${benSkor} puan yaptım! ${kazandim ? 'Rakibimi yendim 💪' : 'Sen de dene 👉'} Mevzu — JSPS Hazırlık uygulamasında beni geçebilir misin?`,
    });
  } catch {
    /* kullanıcı iptal etti */
  }
}

/** ER MEYDANI — MAÇ. 10 soru, süreli, gölge rakibe karşı hız yarışı. Sonuç aynı ekranda. */
export default function ErMeydaniMacScreen() {
  const yeniUI = useNewUI();
  // GECE TEMASI (bayraklı, 15 Ağu): yalnız başkan + Kemalettin. Bayrak kapalıysa
  // ekran BİREBİR eskisi gibi kalır — orijinal renklere dokunulmadı.
  const gece = useKisiselOzellik('gece-er-meydani');
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  const router = useRouter();
  // TEKRAR OYNA (29 Eki, Serkan Demirci): düğme süreyi/konuyu aktarmıyordu → 2. maç 15 sn + tüm
  // banka. Bayrak açıkken hızlı eşleşmeyle aynı: 45 sn + aynı konular. Önce yalnız başkanda.
  const tekrarAyarli = useKisiselOzellik('er-tekrar-45');
  // 24 Kas 2026: oda nabzı (kapatan = ayrıldı) + soru kaydı. Önce başkan, 'yay' ile herkese (ozellik_herkes).
  const odaNabizAcik = useKisiselOzellik('oda-nabiz');
  const params = useLocalSearchParams<{
    seed?: string;
    mod?: string;
    soru?: string;
    sure?: string;
    kanun?: string;
    oda?: string;
    rakip_skor?: string;
    rakip_rating?: string;
    rakip_id?: string;
    rakip_rumuz?: string;
    sonuc?: string; // '1' → oda maçı zaten oynandı; maç yerine sonuç/bekleme ekranı
    skor?: string; // sonuc=1 iken sunucudaki skorum
  }>();

  // Tohum: verilmezse üret (doğrudan açılırsa). useMemo → tek sefer sabit.
  const seed = useMemo(() => {
    const p = Number(params.seed);
    return Number.isFinite(p) && p > 0 ? p : seedUret();
  }, [params.seed]);
  const ligMod = params.mod === 'lig';
  const odaMod = params.mod === 'oda';
  const dereceliMod = params.mod === 'dereceli';
  const odaId = params.oda ?? '';
  // ODA ADALETİ (11 Eyl 2026): skoru olan oyuncu odaya tekrar girince maç oynatılmaz.
  const sonucModu = odaMod && params.sonuc === '1';
  const sunucuSkor = Math.max(0, Number(params.skor) || 0);
  const mod = (params.mod === 'arkadas' ? 'arkadas' : 'hizli') as 'hizli' | 'arkadas';
  // Dereceli maçta rakip = eşleşmeden gelen gölge (yenilecek hedef skor).
  const ligRakip = useMemo(
    () => ({
      skor: Number(params.rakip_skor) || 0,
      rating: Number(params.rakip_rating) || 1000,
      id: params.rakip_id && params.rakip_id.length > 0 ? params.rakip_id : null,
      rumuz: params.rakip_rumuz || 'Rakip',
    }),
    [params.rakip_skor, params.rakip_rating, params.rakip_id, params.rakip_rumuz],
  );
  // Oda ayarları (yoksa varsayılan 10 soru / 15 sn).
  const adet = useMemo(() => {
    const n = Number(params.soru);
    return [5, 10, 15, 20].includes(n) ? n : SORU_SAYISI;
  }, [params.soru]);
  const sureMs = useMemo(() => {
    const n = Number(params.sure);
    return [20, 30, 45, 60].includes(n) ? n * 1000 : SORU_SURE_MS;
  }, [params.sure]);

  // Oda konu seçimi (kanun id'leri virgülle). Yoksa → tüm banka (karışık; lig hep karışık).
  const kanunlar = useMemo(() => {
    if (!params.kanun) return undefined;
    const arr = params.kanun.split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0);
    return arr.length ? arr : undefined;
  }, [params.kanun]);

  const sorular = useMemo(() => getErMeydaniSorulari(seed, adet, kanunlar), [seed, adet, kanunlar]);
  const golge = useMemo<GolgeRakip>(() => golgeRakipUret(seed, adet, sureMs), [seed, adet, sureMs]);

  const [index, setIndex] = useState(0);
  const [faz, setFaz] = useState<Faz>(sonucModu ? 'bitti' : 'oyun');
  const [secili, setSecili] = useState<number | null>(null);
  const [kalanMs, setKalanMs] = useState(sureMs);
  const [benAdimlar, setBenAdimlar] = useState<MacAdim[]>([]);
  const [sunucu, setSunucu] = useState<ErMeydaniSonuc | null>(null);
  const [ligSonucState, setLigSonucState] = useState<LigSonuc | null>(null);
  const [dereceliSonuc, setDereceliSonuc] = useState<DereceliDurum | null>(null);
  const [odaSonuc, setOdaSonuc] = useState<OdaOyuncu[] | null>(null);
  const [odaRakipler, setOdaRakipler] = useState<string[]>([]);
  const [kaydediliyor, setKaydediliyor] = useState(false);

  const baslangicRef = useRef<number>(Date.now());
  const cevaplandiRef = useRef(false); // bu soru cevaplandı mı (süre+tıklama çift tetik guard)
  // Ekran kapandı mı (sonuç gelince state yazılmasın). Efektin temizliği yetmez: 'İncele'ye erken basınca `faz`
  // değişiyor, temizlik çalışıyor ve 'Puan kaydediliyor' yazısı takılı kalıyordu (16 Ara).
  const kapandiRef = useRef(false);
  useEffect(() => {
    kapandiRef.current = false;
    return () => {
      kapandiRef.current = true;
    };
  }, []);
  const kaydettiRef = useRef(sonucModu); // sonuç bir kez yazıldı mı (offline'da bile döngü olmasın)

  const benSkor = sonucModu ? sunucuSkor : toplamPuan(benAdimlar);
  const golgeSkorSuana = golge.adimlar.slice(0, benAdimlar.length).reduce((t, a) => t + a.puan, 0);

  // Bir soruyu bitir: adımı kaydet, geri bildirim fazına geç. Ref guard → çift sayım yok
  // (süre dolması + tıklama aynı anda gelse bile; StrictMode'da da güvenli).
  const soruyuBitir = useCallback(
    (secilenIndex: number | null) => {
      if (cevaplandiRef.current) return;
      cevaplandiRef.current = true;
      const gecenMs = Math.min(sureMs, Date.now() - baslangicRef.current);
      const soru = sorular[index];
      const dogru = secilenIndex !== null && soru != null && secilenIndex === soru.dogru;
      setSecili(secilenIndex);
      setBenAdimlar((a) => [...a, { dogru, gecenMs, puan: puanSoru(dogru, gecenMs, sureMs), secilen: secilenIndex }]);
      setFaz('geribildirim');
    },
    [index, sorular, sureMs],
  );

  // Sayaç: yalnız 'oyun' fazında işler; 0'a inince süre doldu → yanlış say.
  useEffect(() => {
    if (faz !== 'oyun') return;
    cevaplandiRef.current = false;
    baslangicRef.current = Date.now();
    setKalanMs(sureMs);
    const t = setInterval(() => {
      const kalan = sureMs - (Date.now() - baslangicRef.current);
      if (kalan <= 0) {
        setKalanMs(0);
        soruyuBitir(null);
      } else {
        setKalanMs(kalan);
      }
    }, 100);
    return () => clearInterval(t);
  }, [faz, index, soruyuBitir, sureMs]);

  // Geri bildirim gösterildikten sonra ilerle (sonraki soru veya bitiş).
  useEffect(() => {
    if (faz !== 'geribildirim') return;
    const t = setTimeout(() => {
      if (index + 1 >= adet || index + 1 >= sorular.length) {
        setFaz('bitti');
      } else {
        setIndex((i) => i + 1);
        setSecili(null);
        setFaz('oyun');
      }
    }, 1300);
    return () => clearTimeout(t);
  }, [faz, index, adet, sorular.length]);

  // Maç bitince sonucu yaz — REF guard ile TAM BİR KEZ. Dereceli → ELO (ligSonuc); değilse haftalık.
  useEffect(() => {
    if (faz !== 'bitti' || kaydettiRef.current) return;
    kaydettiRef.current = true;
    setKaydediliyor(true);
    const benim = toplamPuan(benAdimlar);
    // Yanlış yapılan kanunları zayıf-kanun sayacına ekle (premium hunisi; tüm modlarda).
    const yanlisKanunlar = benAdimlar
      .map((a, i) => (a.dogru ? null : (sorular[i]?.kanun ?? null)))
      .filter((k): k is number => k != null && k > 0);
    void zayifKanunEkle(yanlisKanunlar);
    // Madde bazlı: yanlış soruların maddesini kaydet (Güç Kazandırma detay modalı).
    const yanlisMadde = benAdimlar
      .map((a, i) => {
        const s = sorular[i];
        if (a.dogru || !s || s.kanun <= 0) return null;
        const md = maddeAyikla(s.kaynak);
        return md ? { kanun: s.kanun, madde: md } : null;
      })
      .filter((x): x is { kanun: number; madde: string } => x != null);
    if (yanlisMadde.length) {
      void zayifMaddeEkle(yanlisMadde.map((x) => x.kanun), yanlisMadde.map((x) => x.madde));
    }
    // Soru kaydı: hangi sorular geldi, ne işaretlendi (yönetim incelemesi).
    if (odaNabizAcik) void cevapKaydet(
      dereceliMod ? 'dereceli' : odaMod ? 'oda' : ligMod ? 'lig' : mod,
      odaMod && odaId ? odaId : null,
      seed,
      benAdimlar.map((ad, i) => ({ s: sorular[i]?.id ?? '', k: sorular[i]?.kanun ?? 0, i: ad.secilen ?? null, d: ad.dogru })),
    );
    const yaz = dereceliMod
      ? dereceliSkor(benim).then((d) => {
          if (!kapandiRef.current && d) setDereceliSonuc(d); // 'bitti' ise ELO hazır; değilse poll bekler
        })
      : odaMod
      ? odaSkor(odaId, benim).then((r) => {
          if (!kapandiRef.current && r && r.durum === 'bitti') setOdaSonuc(r.oyuncular); // herkes bitmişse sıralama hazır
        })
      : ligMod
        ? ligSonuc({
            seed,
            benimSkor: benim,
            rakipSkor: ligRakip.skor,
            rakipRating: ligRakip.rating,
            rakipId: ligRakip.id,
          }).then((s) => {
            if (!kapandiRef.current) setLigSonucState(s);
          })
        : sonucKaydet({
            mod,
            seed,
            benimPuan: normalizePuan(benim, adet), // sıralama adaleti: 0-2000 ölçek
            rakipPuan: normalizePuan(golge.toplam, adet),
            golge: true,
            rakipId: null,
            rakipRumuz: golge.rumuz,
          }).then((s) => {
            if (!kapandiRef.current) setSunucu(s);
          });
    void yaz.finally(() => {
      if (!kapandiRef.current) setKaydediliyor(false);
    });
  }, [faz, benAdimlar, golge, mod, seed, adet, ligMod, ligRakip, sorular, odaMod, odaId, dereceliMod]);

  // Dereceli (ASYNC): maç bitince rakip skorunu ~60sn poll et (rakip AYNI ANDA oynuyorsa sonuç hemen
  // gelsin). Rakip hemen oynamıyorsa 60sn sonra BIRAK → "sonuç bekleniyor" gösterilir; iki taraf da
  // bitince sunucu PUSH atar (rakibe bildirim skor RPC'sinde). Sonsuz poll YOK.
  useEffect(() => {
    if (!dereceliMod || faz !== 'bitti' || dereceliSonuc?.durum === 'bitti') return;
    let dur = false;
    let n = 0;
    const tik = async () => {
      if (dur) return;
      const d = await dereceliDurumSorgu();
      if (dur || !d) return;
      setDereceliSonuc(d);
      if (d.durum === 'bitti' || ++n >= 20) dur = true;
    };
    const t = setInterval(() => void tik(), 3000);
    return () => {
      dur = true;
      clearInterval(t);
    };
  }, [dereceliMod, faz, dereceliSonuc?.durum]);

  // Oda modu: rakip isimlerini bir kez çek (maç üstünde göstermek için).
  useEffect(() => {
    if (!odaMod) return;
    let iptal = false;
    void odaDurum(odaId).then((d) => {
      if (iptal || !d) return;
      setOdaRakipler(d.oyuncular.filter((o) => !o.ben).map((o) => o.rumuz));
    });
    return () => {
      iptal = true;
    };
  }, [odaMod, odaId]);

  // Oda modu: maç SÜRERKEN 10 sn'de bir "buradayım". Uygulamayı kapatan 45 sn sonra "ayrıldı" sayılır,
  // diğerlerinin sonucu beklemeden çıkar (24 Kas 2026).
  const oyunda = odaNabizAcik && odaMod && !sonucModu && faz !== 'bitti' && faz !== 'inceleme';
  useEffect(() => {
    if (!oyunda || !odaId) return;
    void odaNabiz(odaId);
    const t = setInterval(() => void odaNabiz(odaId), 10000);
    return () => clearInterval(t);
  }, [oyunda, odaId]);

  // Oda modu: maç bitince herkes skorlayana kadar poll → oda sıralaması.
  useEffect(() => {
    if (!odaMod || faz !== 'bitti' || odaSonuc != null) return;
    let dur = false;
    const tik = async () => {
      if (dur) return;
      const d = await odaDurum(odaId);
      if (dur || !d) return;
      if (d.durum === 'bitti') {
        setOdaSonuc(d.oyuncular);
        dur = true;
      }
    };
    void tik();
    const t = setInterval(() => void tik(), 3000);
    return () => {
      dur = true;
      clearInterval(t);
    };
  }, [odaMod, faz, odaSonuc, odaId]);

  // Yeni tohum/ayar (Yeni Rakip / Kodla Katıl aynı ekrana replace edince) → maçı baştan başlat.
  useEffect(() => {
    setIndex(0);
    setFaz(sonucModu ? 'bitti' : 'oyun');
    setSecili(null);
    setKalanMs(sureMs);
    setBenAdimlar([]);
    setSunucu(null);
    setLigSonucState(null);
    setOdaSonuc(null);
    kaydettiRef.current = sonucModu;
    cevaplandiRef.current = false;
  }, [seed, adet, sureMs, sonucModu]);

  // Dereceli: yeni rakip bul → aynı ekrana lig paramlarıyla replace.
  const yeniLigMac = useCallback(async () => {
    const e = await ligEslesme();
    if (e) {
      router.replace({
        pathname: '/er-meydani-mac',
        params: {
          seed: String(e.seed),
          mod: 'lig',
          soru: '10',
          sure: '60',
          rakip_skor: String(e.rakip_skor),
          rakip_rating: String(e.rakip_rating),
          rakip_id: e.rakip_id ?? '',
          rakip_rumuz: e.rakip_rumuz,
        },
      });
    } else {
      router.replace('/er-meydani');
    }
  }, [router]);

  // YENİ AÇIK TEMA: bütün hook'lardan sonra; oyun kuralı yukarıda aynen çalışır, burada yalnız görünüm.
  if (yeniUI) {
    if (sorular.length === 0) return <YeniMacHata onGeri={() => router.back()} />;
    const rakipSonuc = ligMod ? { ad: ligRakip.rumuz, skor: ligRakip.skor } : { ad: golge.rumuz, skor: golge.toplam };
    const durumOf = (b: number, r: number) => (b === r ? 'berabere' : b > r ? 'kazandi' : 'kaybetti') as 'kazandi' | 'berabere' | 'kaybetti';
    if (faz === 'inceleme') {
      return <InceleGorunum sorular={sorular} adimlar={benAdimlar} onGeri={() => setFaz('bitti')} />;
    }
    if (faz === 'bitti' && odaMod) {
      return (
        <YeniMacOda
          oyuncular={odaSonuc}
          benSkor={benSkor}
          sorular={sorular}
          adimlar={benAdimlar}
          onIncele={() => setFaz('inceleme')}
          onCik={() => router.replace('/er-meydani')}
        />
      );
    }
    if (faz === 'bitti' && dereceliMod) {
      const bitti = dereceliSonuc?.durum === 'bitti';
      const dd = dereceliSonuc?.delta ?? 0;
      const rs = dereceliSonuc?.rakip_skor ?? 0;
      return (
        <YeniMacDereceli
          bitti={bitti}
          durum={dd === 0 ? 'berabere' : dd > 0 ? 'kazandi' : 'kaybetti'}
          ben={{ ad: 'Sen', skor: benSkor }}
          rakip={{ ad: dereceliSonuc?.rakip_rumuz ?? 'Rakip', skor: rs }}
          delta={dd}
          rating={dereceliSonuc?.yeni_rating}
          kademe={dereceliSonuc?.kademe}
          sorular={sorular}
          adimlar={benAdimlar}
          onIncele={() => setFaz('inceleme')}
          onYeni={() => router.replace('/dereceli-kuyruk')}
          onLig={() => router.replace('/er-meydani-lig')}
          onCik={() => router.replace('/er-meydani')}
        />
      );
    }
    if (faz === 'bitti') {
      return (
        <YeniMacSonuc
          durum={durumOf(benSkor, rakipSonuc.skor)}
          ben={{ ad: 'Sen', skor: benSkor }}
          rakip={rakipSonuc}
          sorular={sorular}
          adimlar={benAdimlar}
          mesgul={kaydediliyor}
          mesgulYazi={ligMod ? 'Derece hesaplanıyor…' : 'Puan kaydediliyor…'}
          elo={ligMod && ligSonucState ? { delta: ligSonucState.delta, rating: ligSonucState.rating, kademe: ligSonucState.kademe } : null}
          puanYazi={
            !ligMod && sunucu
              ? sunucu.verilen > 0
                ? `Bu haftaki puanına +${sunucu.verilen} eklendi (toplam ${sunucu.haftalik_toplam}).`
                : 'Bugünkü sınıra ulaştın; bu maç sıralamaya sayılmadı ama pratik oldu.'
              : null
          }
          anaMetin={ligMod ? 'Yeni Dereceli Maç' : 'Yeni Rakip'}
          siralamaMetin={ligMod ? 'Lig Tablosu' : 'Sıralamayı Gör'}
          paylasGoster={!ligMod}
          onAna={() =>
            ligMod
              ? void yeniLigMac()
              : router.replace({
                  pathname: '/er-meydani-mac',
                  params: {
                    seed: String(seedUret()),
                    mod: 'hizli',
                    ...(tekrarAyarli ? { sure: '45', ...(params.kanun ? { kanun: params.kanun } : {}) } : {}),
                  },
                })
          }
          onIncele={() => setFaz('inceleme')}
          onPaylas={() => void macPaylas(benSkor, benSkor > rakipSonuc.skor)}
          onSiralama={() => router.replace(ligMod ? '/er-meydani-lig' : '/er-meydani-siralama')}
          onCik={() => router.replace('/er-meydani')}
        />
      );
    }
    const yeniSoru = sorular[index];
    const yeniSaniye = Math.ceil(kalanMs / 1000);
    const odaRakipYazi = odaRakipler.length ? odaRakipler.join(', ') : 'bekleniyor';
    return (
      <YeniMacOyun
        ben={{ ad: 'Sen', deger: `${benSkor} puan` }}
        rakip={
          ligMod
            ? { ad: ligRakip.rumuz, deger: `hedef ${ligRakip.skor}` }
            : odaMod
              ? { ad: odaRakipler.length > 1 ? 'Rakipler' : 'Rakip', deger: odaRakipYazi }
              : dereceliMod
                ? { ad: 'Rakip', deger: params.rakip_rumuz || 'Rakip' }
                : { ad: golge.rumuz, deger: `${golgeSkorSuana} puan` }
        }
        index={index}
        adet={adet}
        saniye={yeniSaniye}
        sureOran={Math.max(0, kalanMs / sureMs)}
        soru={yeniSoru}
        secili={secili}
        cevapGoster={faz === 'geribildirim'}
        onSec={(i) => soruyuBitir(i)}
        onGeri={() => router.back()}
      />
    );
  }

  if (sorular.length === 0) {
    return (
      <Screen koyu={gece} title="Er Meydanı" onGeri={() => router.back()}>
        <AppText variant="govde" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ortala}>
          Soru havuzu yüklenemedi. Lütfen tekrar dene.
        </AppText>
      </Screen>
    );
  }

  if (faz === 'inceleme') {
    return <InceleGorunum sorular={sorular} adimlar={benAdimlar} onGeri={() => setFaz('bitti')} />;
  }

  // Oda modu: herkes bitene kadar bekleme, sonra ODA SIRALAMASI (tüm oyuncular).
  if (faz === 'bitti' && odaMod) {
    return (
      <Screen koyu={gece} title="Oda Sonucu" onGeri={() => router.replace('/er-meydani')}>
        {odaSonuc == null ? (
          <View style={styles.odaBekle}>
            <ActivityIndicator size="large" color={(gece ? Palette.altinParlak : Palette.altinKoyu)} />
            <AppText variant="baslik" color={gece ? 'altinParlak' : 'altinMetin'} bold style={styles.ortala}>Skorun: {benSkor}</AppText>
            <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ortala}>
              Diğer oyuncular hâlâ oynuyor — hepsi bitince sıralama burada çıkacak.
            </AppText>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => setFaz('inceleme')}>
              <MaterialCommunityIcons name="book-open-page-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
              <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>İncele / Hata Bildir</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => router.replace('/er-meydani')}>
              <AppText variant="govde" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>Çıkış</AppText>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.sonucUst}>
              <MaterialCommunityIcons name="podium-gold" size={56} color={Palette.altin} />
              <AppText variant="dev" color={gece ? 'altinParlak' : 'altinMetin'} bold style={styles.ortala}>Oda Sıralaması</AppText>
            </View>
            {odaSonuc.map((o, i) => {
              const kazanan = i === 0;
              return (
                <View key={i} style={[styles.odaSira, o.ben && styles.odaSiraBen, kazanan && styles.odaSiraKazanan]}>
                  <View style={[styles.odaSiraNo, kazanan && styles.odaSiraNoAltin]}>
                    {kazanan ? (
                      <MaterialCommunityIcons name="crown" size={18} color={Palette.beyaz} />
                    ) : (
                      <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>{i + 1}</AppText>
                    )}
                  </View>
                  <View style={styles.odaSiraAdKol}>
                    <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold numberOfLines={1}>
                      {o.rumuz}{o.ben ? ' (sen)' : ''}
                    </AppText>
                    {o.ayrildi ? (
                      <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>Ayrıldı</AppText>
                    ) : null}
                    {kazanan ? <AppText variant="etiket" color={gece ? 'altinParlak' : 'altinMetin'} bold>👑 KAZANAN</AppText> : null}
                  </View>
                  <AppText variant="altBaslik" color={gece ? 'altinParlak' : 'altinMetin'} bold>{o.skor ?? 0}</AppText>
                </View>
              );
            })}
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => setFaz('inceleme')}>
              <MaterialCommunityIcons name="book-open-page-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
              <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>İncele / Hata Bildir</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.anaBtn, pressed && styles.basili]} onPress={() => router.replace('/er-meydani')}>
              <MaterialCommunityIcons name="sword-cross" size={22} color={Palette.beyaz} />
              <AppText variant="govde" color="beyaz" bold>Er Meydanı'na Dön</AppText>
            </Pressable>
          </>
        )}
      </Screen>
    );
  }

  // Dereceli sonuç: rakip bitene kadar bekle → ELO.
  if (faz === 'bitti' && dereceliMod) {
    const bitti = dereceliSonuc?.durum === 'bitti';
    const d = dereceliSonuc?.delta ?? 0;
    const kazandim = bitti && d > 0;
    const berabere = bitti && d === 0;
    return (
      <Screen koyu={gece} title="Dereceli Maç" onGeri={() => router.replace('/er-meydani')}>
        {!bitti ? (
          <View style={styles.odaBekle}>
            <ActivityIndicator size="large" color={(gece ? Palette.altinParlak : Palette.altinKoyu)} />
            <AppText variant="baslik" color={gece ? 'altinParlak' : 'altinMetin'} bold style={styles.ortala}>Skorun: {benSkor}</AppText>
            <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ortala}>
              Maçını tamamladın. Rakibin sınavını bitirdiğinde sonuç hesaplanacak ve dereceni
              bildirimle öğreneceksin. Beklemen gerekmez — çıkabilirsin.
            </AppText>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => setFaz('inceleme')}>
              <MaterialCommunityIcons name="book-open-page-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
              <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>İncele / Hata Bildir</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => router.replace('/er-meydani')}>
              <AppText variant="govde" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>Çıkış</AppText>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.sonucUst}>
              <MaterialCommunityIcons
                name={berabere ? 'shield-half-full' : kazandim ? 'trophy' : 'shield-outline'}
                size={64}
                color={kazandim ? Palette.altin : berabere ? (gece ? Palette.kartMetinIkincil : Palette.solukMetin) : (gece ? Palette.kartMetinIkincil : Palette.lacivert2)}
              />
              <AppText variant="dev" color={kazandim ? (gece ? 'altinParlak' : 'altinMetin') : (gece ? 'kartMetinAcik' : 'anaMetin')} bold style={styles.ortala}>
                {berabere ? 'Berabere!' : kazandim ? 'Kazandın!' : 'Kaybettin'}
              </AppText>
            </View>
            <View style={styles.sonucSkorlar}>
              <View style={styles.sonucSkorKutu}>
                <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>SEN</AppText>
                <AppText variant="dev" color={gece ? 'altinParlak' : 'altinMetin'} bold>{benSkor}</AppText>
              </View>
              <AppText variant="baslik" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>–</AppText>
              <View style={styles.sonucSkorKutu}>
                <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold numberOfLines={1}>
                  {(dereceliSonuc?.rakip_rumuz ?? 'RAKİP').toUpperCase()}
                </AppText>
                <AppText variant="dev" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold>{dereceliSonuc?.rakip_skor ?? 0}</AppText>
              </View>
            </View>
            <View style={styles.ligSonucKutu}>
              <View style={styles.ligDeltaSatir}>
                <MaterialCommunityIcons
                  name={d >= 0 ? 'trending-up' : 'trending-down'}
                  size={24}
                  color={d >= 0 ? (gece ? Palette.yesilParlak : Palette.yesil) : (gece ? Palette.kirmiziParlak : Palette.kirmizi)}
                />
                <AppText variant="baslik" color={d >= 0 ? (gece ? 'yesilParlak' : 'yesil') : (gece ? 'kirmiziParlak' : 'kirmizi')} bold>
                  {d >= 0 ? '+' : ''}{d}
                </AppText>
              </View>
              <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold>
                Yeni derecen: {dereceliSonuc?.yeni_rating} · {dereceliSonuc?.kademe}
              </AppText>
            </View>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => setFaz('inceleme')}>
              <MaterialCommunityIcons name="book-open-page-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
              <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>İncele / Hata Bildir</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.anaBtn, pressed && styles.basili]} onPress={() => router.replace('/dereceli-kuyruk')}>
              <MaterialCommunityIcons name="sword-cross" size={22} color={Palette.beyaz} />
              <AppText variant="govde" color="beyaz" bold>Yeni Dereceli Maç</AppText>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={() => router.replace('/er-meydani-lig')}>
              <MaterialCommunityIcons name="podium-gold" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
              <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>Lig Tablosu</AppText>
            </Pressable>
          </>
        )}
      </Screen>
    );
  }

  if (faz === 'bitti') {
    return (
      <SonucGorunum
        ligMod={ligMod}
        benSkor={benSkor}
        rakipSkor={ligMod ? ligRakip.skor : golge.toplam}
        rakipRumuz={ligMod ? ligRakip.rumuz : golge.rumuz}
        sunucu={sunucu}
        ligSonuc={ligSonucState}
        kaydediliyor={kaydediliyor}
        onIncele={() => setFaz('inceleme')}
        onTekrar={() =>
          router.replace({
            pathname: '/er-meydani-mac',
            params: {
              seed: String(seedUret()),
              mod: 'hizli',
              ...(tekrarAyarli ? { sure: '45', ...(params.kanun ? { kanun: params.kanun } : {}) } : {}),
            },
          })
        }
        onYeniLig={() => void yeniLigMac()}
        onSiralama={() => router.replace(ligMod ? '/er-meydani-lig' : '/er-meydani-siralama')}
        onCik={() => router.replace('/er-meydani')}
      />
    );
  }

  const soru = sorular[index];
  const saniye = Math.ceil(kalanMs / 1000);
  const sureOran = Math.max(0, kalanMs / sureMs);

  return (
    <Screen koyu={gece} title="Er Meydanı" onGeri={() => router.back()} scroll={false}>
      {/* Skor barı: Sen vs Rakip */}
      <View style={styles.skorBar}>
        <SkorKutu ad="Sen" skor={benSkor} vurgu />
        <View style={styles.ortaBilgi}>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>
            SORU {index + 1}/{adet}
          </AppText>
          <View style={[styles.sureRozet, saniye <= 5 && styles.sureRozetAcil]}>
            <MaterialCommunityIcons name="timer-outline" size={16} color={saniye <= 5 ? Palette.beyaz : (gece ? Palette.kartMetinIkincil : Palette.lacivert)} />
            <AppText variant="kucuk" color={saniye <= 5 ? 'beyaz' : (gece ? 'kartMetinIkincil' : 'lacivert')} bold>
              {saniye}
            </AppText>
          </View>
        </View>
        {ligMod ? (
          <SkorKutu ad={ligRakip.rumuz} skor={ligRakip.skor} altEtiket="hedef" />
        ) : odaMod ? (
          <View style={styles.skorKutu}>
            <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold numberOfLines={1}>
              {odaRakipler.length > 1 ? 'RAKİPLER' : 'RAKİP'}
            </AppText>
            <MaterialCommunityIcons name="account-group" size={20} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
            <AppText variant="etiket" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold numberOfLines={2} style={styles.ortala}>
              {odaRakipler.length ? odaRakipler.join(', ') : 'bekleniyor'}
            </AppText>
          </View>
        ) : dereceliMod ? (
          <View style={styles.skorKutu}>
            <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold numberOfLines={1}>RAKİP</AppText>
            <MaterialCommunityIcons name="sword-cross" size={20} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
            <AppText variant="etiket" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold numberOfLines={1} style={styles.ortala}>
              {params.rakip_rumuz || 'Rakip'}
            </AppText>
          </View>
        ) : (
          <SkorKutu ad={golge.rumuz} skor={golgeSkorSuana} />
        )}
      </View>

      {/* Süre çubuğu */}
      <View style={styles.sureTrack}>
        <View style={[styles.sureDolu, { width: `${sureOran * 100}%` }, saniye <= 5 && styles.sureDoluAcil]} />
      </View>

      {/* Soru + şıklar KAYDIRILABİLİR: uzun sorularda son şıklar (E) kesilmesin, HUD/süre üstte sabit. */}
      <ScrollView
        style={styles.oyunKaydir}
        contentContainerStyle={styles.oyunKaydirIc}
        showsVerticalScrollIndicator>
      {/* Soru */}
      <View style={styles.soruKart}>
        <AppText variant="govde" bold color={gece ? 'kartMetinAcik' : 'anaMetin'} style={styles.soruMetin}>
          {soru.soru}
        </AppText>
      </View>

      {/* Şıklar */}
      <View style={styles.siklar}>
        {soru.siklar.map((s, i) => {
          const gosterCevap = faz === 'geribildirim';
          const dogruSik = gosterCevap && i === soru.dogru;
          const yanlisSecim = gosterCevap && i === secili && i !== soru.dogru;
          return (
            <Pressable
              key={`${index}-${i}`}
              disabled={faz !== 'oyun'}
              onPress={() => soruyuBitir(i)}
              style={({ pressed }) => [
                styles.sik,
                pressed && faz === 'oyun' && styles.sikBasili,
                dogruSik && styles.sikDogru,
                yanlisSecim && styles.sikYanlis,
              ]}>
              <View style={[styles.sikHarf, (dogruSik || yanlisSecim) && styles.sikHarfVurgu]}>
                <AppText variant="kucuk" color={dogruSik || yanlisSecim ? 'beyaz' : (gece ? 'kartMetinIkincil' : 'lacivert')} bold>
                  {String.fromCharCode(65 + i)}
                </AppText>
              </View>
              <View style={styles.sikMetinSar}>
                <AppText variant="kucuk" color={dogruSik ? (gece ? 'yesilParlak' : 'yesil') : yanlisSecim ? (gece ? 'kirmiziParlak' : 'kirmizi') : (gece ? 'kartMetinAcik' : 'anaMetin')} style={styles.sikMetinIc}>
                  {s}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </View>
      </ScrollView>
    </Screen>
  );
}

function SkorKutu({
  ad,
  skor,
  vurgu,
  altEtiket,
}: {
  ad: string;
  skor: number;
  vurgu?: boolean;
  altEtiket?: string;
}) {
  const gece = useKisiselOzellik('gece-er-meydani');
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  return (
    <View style={styles.skorKutu}>
      <AppText variant="etiket" color={vurgu ? (gece ? 'kartMetinIkincil' : 'lacivert') : (gece ? 'kartMetinIkincil' : 'solukMetin')} bold numberOfLines={1}>
        {ad}
      </AppText>
      <AppText variant="altBaslik" color={vurgu ? (gece ? 'altinParlak' : 'altinMetin') : (gece ? 'kartMetinAcik' : 'anaMetin')} bold>
        {skor}
      </AppText>
      {altEtiket ? (
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
          {altEtiket}
        </AppText>
      ) : null}
    </View>
  );
}

function SonucGorunum({
  ligMod,
  benSkor,
  rakipSkor,
  rakipRumuz,
  sunucu,
  ligSonuc: ligS,
  kaydediliyor,
  onIncele,
  onTekrar,
  onYeniLig,
  onSiralama,
  onCik,
}: {
  ligMod: boolean;
  benSkor: number;
  rakipSkor: number;
  rakipRumuz: string;
  sunucu: ErMeydaniSonuc | null;
  ligSonuc: LigSonuc | null;
  kaydediliyor: boolean;
  onIncele: () => void;
  onTekrar: () => void;
  onYeniLig: () => void;
  onSiralama: () => void;
  onCik: () => void;
}) {
  const gece = useKisiselOzellik('gece-er-meydani');
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  const kazandim = benSkor > rakipSkor;
  const berabere = benSkor === rakipSkor;

  async function paylas() {
    try {
      await Share.share({
        message: `Er Meydanı'nda ${benSkor} puan yaptım! ${kazandim ? 'Rakibimi yendim 💪' : 'Sen de dene 👉'} Mevzu — JSPS Hazırlık uygulamasında beni geçebilir misin?`,
      });
    } catch {
      /* kullanıcı iptal etti */
    }
  }

  return (
    <Screen koyu={gece} title={ligMod ? 'Dereceli Maç' : 'Er Meydanı'} onGeri={onCik}>
      <View style={styles.sonucUst}>
        <MaterialCommunityIcons
          name={berabere ? 'shield-half-full' : kazandim ? 'trophy' : 'shield-outline'}
          size={64}
          color={kazandim ? Palette.altin : berabere ? (gece ? Palette.kartMetinIkincil : Palette.solukMetin) : (gece ? Palette.kartMetinIkincil : Palette.lacivert2)}
        />
        <AppText variant="dev" color={kazandim ? (gece ? 'altinParlak' : 'altinMetin') : (gece ? 'kartMetinAcik' : 'anaMetin')} bold style={styles.ortala}>
          {berabere ? 'Berabere!' : kazandim ? 'Kazandın!' : 'Kaybettin'}
        </AppText>
      </View>

      <View style={styles.sonucSkorlar}>
        <View style={styles.sonucSkorKutu}>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>SEN</AppText>
          <AppText variant="dev" color={gece ? 'altinParlak' : 'altinMetin'} bold>{benSkor}</AppText>
        </View>
        <AppText variant="baslik" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>–</AppText>
        <View style={styles.sonucSkorKutu}>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold numberOfLines={1}>{rakipRumuz.toUpperCase()}</AppText>
          <AppText variant="dev" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold>{rakipSkor}</AppText>
        </View>
      </View>

      {kaydediliyor ? (
        <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ortala}>
          {ligMod ? 'Derece hesaplanıyor…' : 'Puan kaydediliyor…'}
        </AppText>
      ) : ligMod && ligS ? (
        <View style={styles.ligSonucKutu}>
          <View style={styles.ligDeltaSatir}>
            <MaterialCommunityIcons
              name={ligS.delta >= 0 ? 'trending-up' : 'trending-down'}
              size={24}
              color={ligS.delta >= 0 ? (gece ? Palette.yesilParlak : Palette.yesil) : (gece ? Palette.kirmiziParlak : Palette.kirmizi)}
            />
            <AppText variant="baslik" color={ligS.delta >= 0 ? (gece ? 'yesilParlak' : 'yesil') : (gece ? 'kirmiziParlak' : 'kirmizi')} bold>
              {ligS.delta >= 0 ? '+' : ''}{ligS.delta}
            </AppText>
          </View>
          <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold>
            Yeni derecen: {ligS.rating} · {ligS.kademe}
          </AppText>
        </View>
      ) : !ligMod && sunucu ? (
        <View style={styles.puanBilgi}>
          <MaterialCommunityIcons name="star-four-points" size={18} color={(gece ? Palette.altinParlak : Palette.altinKoyu)} />
          <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'anaMetin'}>
            {sunucu.verilen > 0
              ? `Bu haftaki puanına +${sunucu.verilen} eklendi (toplam ${sunucu.haftalik_toplam}).`
              : 'Bugünkü sınıra ulaştın; bu maç sıralamaya sayılmadı ama pratik oldu.'}
          </AppText>
        </View>
      ) : null}

      <Pressable
        style={({ pressed }) => [styles.anaBtn, pressed && styles.basili]}
        onPress={ligMod ? onYeniLig : onTekrar}>
        <MaterialCommunityIcons name="sword-cross" size={22} color={Palette.beyaz} />
        <AppText variant="govde" color="beyaz" bold>{ligMod ? 'Yeni Dereceli Maç' : 'Yeni Rakip'}</AppText>
      </Pressable>
      <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={onIncele}>
        <MaterialCommunityIcons name="book-open-page-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
        <View style={styles.inceleBtnMetin}>
          <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>İncele / Hata Bildir</AppText>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>Doğru cevaplar + açıklamalarıyla öğren</AppText>
        </View>
      </Pressable>
      {!ligMod ? (
        <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={paylas}>
          <MaterialCommunityIcons name="share-variant" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
          <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>Sonucu Paylaş</AppText>
        </Pressable>
      ) : null}
      <Pressable style={({ pressed }) => [styles.ikincilBtn, pressed && styles.basili]} onPress={onSiralama}>
        <MaterialCommunityIcons name="podium-gold" size={20} color={gece ? Palette.kartMetinAcik : Palette.lacivert} />
        <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>{ligMod ? 'Lig Tablosu' : 'Sıralamayı Gör'}</AppText>
      </Pressable>
    </Screen>
  );
}

/** MAÇ SONU İNCELEME — 10 sorunun tekrarı: doğru cevap + açıklama; yanlışların vurgulu. */
function InceleGorunum({
  sorular,
  adimlar,
  onGeri,
}: {
  sorular: DuelloSoru[];
  adimlar: MacAdim[];
  onGeri: () => void;
}) {
  const gece = useKisiselOzellik('gece-er-meydani');
  const yeniUI = useNewUI();
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  // Android geri tuşu da geri düğmesi gibi sonuç ekranına döner.
  useEffect(() => {
    const d = BackHandler.addEventListener('hardwareBackPress', () => {
      onGeri();
      return true;
    });
    return () => d.remove();
  }, [onGeri]);
  const [hataSoru, setHataSoru] = useState<DuelloSoru | null>(null);
  const [hataMetin, setHataMetin] = useState('');
  const [durum, setDurum] = useState<'yaz' | 'gonderiliyor' | 'ok' | 'hata'>('yaz');

  async function bildir() {
    if (!hataSoru || !hataMetin.trim()) return;
    setDurum('gonderiliyor');
    try {
      await gonderGeriBildirim({
        tip: 'hata',
        mesaj: `Er Meydanı soru hatası — ${hataSoru.id} (${hataSoru.kaynak})\nSoru: ${hataSoru.soru}\n\nKullanıcı açıklaması: ${hataMetin.trim()}`,
        card_id: null,
        madde_no: hataSoru.kaynak,
        baslik: `Er Meydanı soru: ${hataSoru.id}`,
        kanun: String(hataSoru.kanun),
        tarih: '',
        cihaz_kimlik: '',
      });
      setDurum('ok');
    } catch {
      setDurum('hata');
    }
  }
  function kapatModal() {
    setHataSoru(null);
    setHataMetin('');
    setDurum('yaz');
  }

  if (yeniUI) {
    return (
      <YeniMacIncele
        sorular={sorular}
        adimlar={adimlar}
        hataSoru={hataSoru}
        hataMetin={hataMetin}
        durum={durum}
        onHataAc={(q) => {
          setHataSoru(q);
          setHataMetin('');
          setDurum('yaz');
        }}
        onHataMetin={setHataMetin}
        onBildir={() => void bildir()}
        onKapat={kapatModal}
        onGeri={onGeri}
      />
    );
  }

  return (
    <Screen koyu={gece} title="İncele / Hata Bildir" onGeri={onGeri} headerAltinCizgi>
      {adimlar.map((a, i) => {
        const soru = sorular[i];
        if (!soru) return null;
        return (
          <View key={i} style={styles.inceleKart}>
            <View style={styles.inceleUst}>
              <View style={[styles.inceleRozet, a.dogru ? styles.inceleDogruRozet : styles.inceleYanlisRozet]}>
                <MaterialCommunityIcons name={a.dogru ? 'check' : 'close'} size={14} color={Palette.beyaz} />
                <AppText variant="etiket" color="beyaz" bold>{a.dogru ? 'Doğru' : a.secilen == null ? 'Boş' : 'Yanlış'}</AppText>
              </View>
              <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} numberOfLines={1} style={styles.inceleKaynak}>
                {i + 1}/{adimlar.length}{soru.kaynak ? ` · ${soru.kaynak}` : ''}
              </AppText>
            </View>

            <AppText variant="kucuk" bold color={gece ? 'kartMetinAcik' : 'anaMetin'} style={styles.inceleSoru}>{soru.soru}</AppText>

            {soru.siklar.map((s, j) => {
              const dogruSik = j === soru.dogru;
              const benimYanlis = j === a.secilen && j !== soru.dogru;
              return (
                <View key={j} style={[styles.inceleSik, dogruSik && styles.sikDogru, benimYanlis && styles.sikYanlis]}>
                  <AppText variant="kucuk" color={dogruSik ? (gece ? 'yesilParlak' : 'yesil') : benimYanlis ? (gece ? 'kirmiziParlak' : 'kirmizi') : (gece ? 'kartMetinIkincil' : 'solukMetin')} bold>
                    {String.fromCharCode(65 + j)}
                  </AppText>
                  <AppText
                    variant="kucuk"
                    color={dogruSik ? (gece ? 'yesilParlak' : 'yesil') : benimYanlis ? (gece ? 'kirmiziParlak' : 'kirmizi') : (gece ? 'kartMetinAcik' : 'anaMetin')}
                    style={styles.inceleSikMetin}>
                    {s}
                  </AppText>
                </View>
              );
            })}

            {soru.aciklama ? (
              <View style={styles.aciklamaKutu}>
                <AppText variant="etiket" color={gece ? 'altinParlak' : 'altinKoyu'} bold>AÇIKLAMA</AppText>
                <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'anaMetin'} style={styles.aciklamaMetin}>{soru.aciklama}</AppText>
                {soru.celdirici ? (
                  <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.celdiriciMetin}>
                    Neden diğerleri yanlış: {soru.celdirici}
                  </AppText>
                ) : null}
              </View>
            ) : null}

            <Pressable
              onPress={() => {
                setHataSoru(soru);
                setHataMetin('');
                setDurum('yaz');
              }}
              style={({ pressed }) => [styles.hataBildirBtn, pressed && styles.basili]}>
              <MaterialCommunityIcons name="flag-outline" size={15} color={gece ? Palette.kirmiziParlak : Palette.kirmizi} />
              <AppText variant="etiket" color={gece ? 'kirmiziParlak' : 'kirmizi'} bold>Bu soruda hata var — bildir</AppText>
            </Pressable>
          </View>
        );
      })}

      <Modal supportedOrientations={['portrait', 'landscape']} visible={hataSoru != null} transparent animationType="fade" onRequestClose={kapatModal}>
        <View style={styles.modalArka}>
          <View style={styles.modalKart}>
            {durum === 'ok' ? (
              <>
                <MaterialCommunityIcons name="check-circle" size={40} color={(gece ? Palette.yesilParlak : Palette.yesil)} style={styles.ortala} />
                <AppText variant="govde" bold color={gece ? 'kartMetinAcik' : 'anaMetin'} style={styles.ortala}>Teşekkürler! Bildirimin bize ulaştı.</AppText>
                <Pressable style={({ pressed }) => [styles.modalTekBtn, pressed && styles.basili]} onPress={kapatModal}>
                  <AppText variant="govde" color="beyaz" bold>Tamam</AppText>
                </Pressable>
              </>
            ) : (
              <>
                <AppText variant="altBaslik" bold color={gece ? 'kartMetinAcik' : 'anaMetin'}>Hata Bildir</AppText>
                <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>Seçilen soru: {hataSoru?.id} · {hataSoru?.kaynak}</AppText>
                <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'anaMetin'} numberOfLines={3} style={styles.modalSoru}>{hataSoru?.soru}</AppText>
                <TextInput
                  value={hataMetin}
                  onChangeText={setHataMetin}
                  placeholder="Hata nedir? (yanlış cevap, yazım hatası, madde no… açıkla)"
                  placeholderTextColor={Palette.solukMetin}
                  multiline
                  style={styles.modalInput}
                />
                {durum === 'hata' ? <AppText variant="etiket" color={gece ? 'kirmiziParlak' : 'kirmizi'} bold>Gönderilemedi, tekrar dene.</AppText> : null}
                <View style={styles.modalBtnSatir}>
                  <Pressable style={({ pressed }) => [styles.modalVazgec, pressed && styles.basili]} onPress={kapatModal}>
                    <AppText variant="govde" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>Vazgeç</AppText>
                  </Pressable>
                  <Pressable
                    disabled={!hataMetin.trim() || durum === 'gonderiliyor'}
                    style={({ pressed }) => [styles.modalGonder, (!hataMetin.trim() || durum === 'gonderiliyor') && styles.pasif, pressed && styles.basili]}
                    onPress={() => void bildir()}>
                    {durum === 'gonderiliyor' ? <ActivityIndicator color={Palette.beyaz} /> : <AppText variant="govde" color="beyaz" bold>Gönder</AppText>}
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const stilOlustur = (gece: boolean) => StyleSheet.create({
  ortala: { textAlign: 'center' },
  odaBekle: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.three, paddingBottom: Spacing.six },
  odaSira: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.three,
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m, padding: Spacing.three,
  },
  odaSiraBen: { borderColor: Palette.altin, backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey },
  odaSiraNo: {
    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey,
  },
  odaSiraNoAltin: { backgroundColor: Palette.altin },
  odaSiraKazanan: { borderColor: Palette.altin, backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey },
  odaSiraAd: { flex: 1 },
  odaSiraAdKol: { flex: 1, gap: 2 },
  inceleBtnMetin: { flex: 1, gap: 2 },
  inceleKart: {
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.l, padding: Spacing.three, gap: Spacing.two,
  },
  inceleUst: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  inceleRozet: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    borderRadius: Radius.s, paddingHorizontal: Spacing.two, paddingVertical: 2,
  },
  inceleDogruRozet: { backgroundColor: Palette.yesil },
  inceleYanlisRozet: { backgroundColor: Palette.kirmizi },
  inceleKaynak: { flex: 1, textAlign: 'right' },
  inceleSoru: { lineHeight: 21 },
  inceleSik: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.two,
    borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik, borderRadius: Radius.m,
    paddingHorizontal: Spacing.two, paddingVertical: Spacing.two,
  },
  inceleSikMetin: { flex: 1, flexShrink: 1, minWidth: 0, lineHeight: 20 },
  aciklamaKutu: {
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey, borderRadius: Radius.m, padding: Spacing.three, gap: 3,
  },
  aciklamaMetin: { lineHeight: 21 },
  celdiriciMetin: { lineHeight: 18, marginTop: Spacing.one, fontStyle: 'italic' },
  skorBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  skorKutu: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi,
    borderWidth: 1,
    borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.one,
    gap: 2,
  },
  ortaBilgi: { alignItems: 'center', gap: Spacing.one, minWidth: 64 },
  sureRozet: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey, borderRadius: Radius.s,
    paddingHorizontal: Spacing.two, paddingVertical: 2,
  },
  sureRozetAcil: { backgroundColor: Palette.kirmizi },
  sureTrack: { height: 6, backgroundColor: gece ? 'rgba(255,255,255,0.13)' : Palette.ilerlemeTrack, borderRadius: 3, overflow: 'hidden' },
  sureDolu: { height: '100%', backgroundColor: Palette.altin },
  sureDoluAcil: { backgroundColor: Palette.kirmizi },
  soruKart: {
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.l, padding: Spacing.three,
  },
  soruMetin: { lineHeight: 26 },
  siklar: { gap: Spacing.two, marginTop: Spacing.one },
  oyunKaydir: { flex: 1 },
  oyunKaydirIc: { gap: Spacing.three, paddingBottom: Spacing.four },
  sik: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.two,
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m, padding: Spacing.three,
  },
  sikBasili: { opacity: 0.7 },
  sikDogru: { borderColor: Palette.yesil, backgroundColor: '#F0F7F0' },
  sikYanlis: { borderColor: Palette.kirmizi, backgroundColor: '#FBF0F0' },
  sikHarf: {
    width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey,
  },
  sikHarfVurgu: { backgroundColor: Palette.lacivert },
  sikMetin: { flex: 1, flexShrink: 1, minWidth: 0, lineHeight: 21 },
  // Bkz. hatirla-quiz.tsx sikMetinSar (şık sarma 2. deneme, 11 Eyl 2026).
  sikMetinSar: { flex: 1, minWidth: 0 },
  sikMetinIc: { lineHeight: 21 },
  sonucUst: { alignItems: 'center', gap: Spacing.two, marginTop: Spacing.three },
  sonucSkorlar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.four },
  sonucSkorKutu: { alignItems: 'center', gap: 2, minWidth: 96 },
  puanBilgi: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.two,
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey, borderRadius: Radius.m, padding: Spacing.three,
  },
  ligSonucKutu: {
    alignItems: 'center', gap: Spacing.one,
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey, borderRadius: Radius.m, padding: Spacing.three,
  },
  ligDeltaSatir: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  anaBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.two,
    backgroundColor: Palette.lacivert, borderRadius: Radius.m, paddingVertical: Spacing.three, marginTop: Spacing.two,
  },
  ikincilBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.two,
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m, paddingVertical: Spacing.three,
  },
  basili: { opacity: 0.8 },
  pasif: { opacity: 0.45 },
  hataBildirBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.one,
    marginTop: Spacing.two, paddingVertical: Spacing.two,
    borderTopWidth: 1, borderTopColor: Palette.kenarlik,
  },
  modalArka: {
    flex: 1, backgroundColor: 'rgba(11,31,58,0.45)',
    alignItems: 'center', justifyContent: 'center', padding: Spacing.four,
  },
  modalKart: {
    width: '100%', maxWidth: 420, gap: Spacing.two,
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderRadius: Radius.l, padding: Spacing.four,
    borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
  },
  modalSoru: { marginTop: Spacing.one },
  modalInput: {
    minHeight: 90, textAlignVertical: 'top',
    backgroundColor: gece ? '#08202F' : Palette.kremZemin, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m, padding: Spacing.three, color: gece ? Palette.kartMetinAcik : Palette.anaMetin,
  },
  modalBtnSatir: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.one },
  modalVazgec: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik, borderRadius: Radius.m, paddingVertical: Spacing.three,
  },
  modalGonder: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: Palette.lacivert, borderRadius: Radius.m, paddingVertical: Spacing.three,
  },
  modalTekBtn: {
    alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center',
    backgroundColor: Palette.lacivert, borderRadius: Radius.m, paddingVertical: Spacing.three,
    marginTop: Spacing.one,
  },
});
