import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { DogrulamaKapisi } from '@/components/auth/dogrulama-kapisi';
import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { Palette, Radius, Spacing } from '@/constants/theme';
import { genelDenemeErisilebilir } from '@/constants/urunler';
import { getSinavSonuclari } from '@/db/database';
import type { SinavSonuc } from '@/db/schema';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useBrans } from '@/lib/brans-context';
import { useRutbe } from '@/lib/rutbe-context';
import { rekorGetir, sonuclariOku, type DenemeSonuc, type DenemeTakim, type SiraSatiri } from '@/lib/deneme-servis';
import { genelDenemeler, genelSanalLawId, karmaAnahtar, karmaSunucuNo, premiumDenemeler, puanKatsayisi } from '@/lib/sinav';
import { useUyelik } from '@/lib/uyelik-context';
import { sinavIlerlemeAnahtarlari } from '@/lib/sinav-ilerleme';
import { useNewUI } from '@/lib/yeni-ui';
import { YeniDenemeler, type DenemeKalemi } from '@/components/yeni-ui/denemeler';

/**
 * DENEMELER — üç takım deneme sınavı: Müşterek Konular (3×50) · Branş (5×50, Jandarma) ·
 * Karma/Genel (5×100, müşterek + branş).
 *
 * 23 Ağu (başkan): "talimi de tatbikatı da kaldır, adam direkt deneme için giriyor zaten;
 * kaldığı yere gidecekse ya da zayıf mevzisini çalışacaksa çalışma bölümüne gitsin —
 * orası ayrı, burası ayrı." Kanun kanun talim artık YALNIZ Mevzuat'taki "Talim Yap"
 * düğmesinden; bu ekranda kanun listesi YOK.
 */
export default function TatbikatScreen() {
  // E-POSTA DOĞRULAMA KAPISI: doğrulanmamış hesap içeriğe giremez (girişe izin var, içerik kilitli).
  return (
    <DogrulamaKapisi>
      <TatbikatIcerik />
    </DogrulamaKapisi>
  );
}

function TatbikatIcerik() {
  const router = useRouter();
  const { brans } = useBrans();
  // law_id → (test → SON deneme sonucu). Genel denemelerde sanal law_id kullanılır.
  const [sonucMap, setSonucMap] = useState<Map<number, Map<number, SinavSonuc>>>(new Map());
  // 23 Ağu (başkan: "talimi de tatbikatı da kaldır, adam direkt deneme için giriyor"):
  // bu ekran ARTIK YALNIZ DENEMELER. Kanun kanun talim Mevzuat'taki "Talim Yap" düğmesinde,
  // kaldığın yer / zayıf mevzi ise çalışma bölümünde — burası ayrı, orası ayrı.
  // Takım seçimi: Müşterek Konular / Branş / Karma (Genel).
  const [blok, setBlok] = useState<'müşterek' | 'brans' | 'karma'>('müşterek');
  // Bu branşta kaç branş denemesi var? (0 ise "Yakında" gösterilir)
  const bransDenemeSayisi = useMemo(() => genelDenemeler('brans', brans).length, [brans]);
  // 23 Ağu: karma denemeler ÖNCE BAŞKANDA. Onay gelince sunucudan (ozellik_herkes)
  // herkese açılır — yeni yayın gerekmez.
  const karmaAcik = useKisiselOzellik('karma-deneme');
  // Başkan (23 Ağu): "bu alandaki arka planı uygulamada neyse öyle yap." Karargâh ve
  // Mevzuat gece temasındayken Denemeler krem kalıyordu — aynı bayrağa bağlandı.
  const geceTema = useKisiselOzellik('talim-mevzuata');
  const yeniAd = useKisiselOzellik('sade-adlar');
  const yanlisSonu = yeniAd
    ? 'Yanlışların Zorlandığın Kartlar listesine eklenir.'
    : 'Yanlışların zayıf mevzilerine düşer.';
  // PREMIUM DENEMELER (başkan, 25 Eyl 2026): ayrı sekme YOK — denemelerin altına aynı satırlarla
  // sıralanır, sağda altın premium kilidi. Premium üye girer, ücretsiz dokununca paywall.
  // Önce yalnız başkanda ('on-izleme'), onaydan sonra herkese.
  // Başkan onayıyla 27 Eyl 2026'da herkese açıldı (önizleme bitti).
  const premiumAcik = true;
  // DENEMELER DÜZENİ (başkan, 26 Eyl 2026 — önce 'on-izleme'de):
  //  - sekme sırası KARMA · MÜŞTEREK · BRANŞ, sayfa KARMA ile açılır;
  //  - karma denemeler kişinin BRANŞINA göre (müşterek + yalnız kendi branşı, gerçek sınav oranı);
  //  - premium denemeler YALNIZ karma sekmesinde ve YALNIZ kendi branş + rütbesine uyanlar.
  const yeniDuzen = premiumAcik;
  const { rutbe } = useRutbe();
  const { premium } = useUyelik();
  const karmaKey = karmaAnahtar(brans, rutbe);
  const karmaBDenemeler = useMemo(() => (karmaKey ? genelDenemeler('karmab', karmaKey) : []), [karmaKey]);
  // Kişinin branş + rütbesine uyan premium denemeler (başkası görünmez).
  const premiumListe = useMemo(
    () =>
      premiumDenemeler()
        .filter((d) => d.brans === brans && d.rutbe === rutbe)
        .map((d, i) => ({ ...d, baslik: `Premium Deneme ${i + 1}` })),
    [brans, rutbe],
  );
  // Açılışta KARMA seçili gelsin — bayraklar sonradan yüklendiği için bir kez, kullanıcı
  // henüz sekme seçmediyse uygulanır.
  const secildiRef = useRef(false);
  useEffect(() => {
    if (yeniDuzen && karmaAcik && !secildiRef.current) setBlok('karma');
  }, [yeniDuzen, karmaAcik]);
  const yeniUI = useNewUI();
  // Yarım kalan denemeler ("<sanal law_id>.0"), yalnız yeni tasarımda gösterilir.
  const [yarimlar, setYarimlar] = useState<Set<string>>(new Set());
  const yukle = useCallback(() => {
    void sinavIlerlemeAnahtarlari().then(setYarimlar);
    // Son deneme skorları (law_id → en güncel; getSinavSonuclari id artan → son yazan kalır).
    void getSinavSonuclari()
      .then((sonuclar) => {
        const sm = new Map<number, Map<number, SinavSonuc>>();
        for (const s of sonuclar) {
          let m = sm.get(s.law_id);
          if (!m) {
            m = new Map();
            sm.set(s.law_id, m);
          }
          m.set(s.test, s); // id artan → son yazan (en güncel) kalır
        }
        setSonucMap(sm);
        // 7 Eki 2026 (başkan: "bazı denemelerin sonuçları görünmüyor"): cihazda skoru olmayan
        // denemeye hesabın sunucudaki son sonucu yazılır (yeniden kurulum / telefon değişimi).
        void sonuclariOku(false)
          .then((liste) => {
            let ek = false;
            for (const d of liste) {
              const id = sonucKimligi(d, karmaKey);
              if (id == null || sm.get(id)?.has(0)) continue;
              let m = sm.get(id);
              if (!m) {
                m = new Map();
                sm.set(id, m);
              }
              m.set(0, { id: 0, law_id: id, test: 0, dogru: d.dogru, toplam: d.toplam, tarih: d.tarih.slice(0, 10) });
              ek = true;
            }
            if (ek) setSonucMap(new Map(sm));
          })
          .catch(() => undefined);
      })
      .catch(() => setSonucMap(new Map()));
  }, [karmaKey]);

  useFocusEffect(yukle);

  // REKOR (başkan, 27 Eyl 2026: "her denemede rekor kimde görülmüyor"): açık sekmedeki her denemenin
  // sıralama birincisi. Branş denemeleri sunucuda branş ayrımsız numaralandığı için orada gösterilmez.
  const [rekor, setRekor] = useState<Record<string, SiraSatiri | null | undefined>>({});
  const rekorAnahtarlari = useMemo((): [string, DenemeTakim, number][] => {
    if (blok === 'müşterek') return genelDenemeler(undefined).map((d) => [`m${d.no}`, 'musterek', d.no]);
    // Branş: sunucu numarası branş ayrımsız → yalnız Jandarma'da doğru rekor verir.
    if (blok === 'brans' && brans === 'jandarma') return genelDenemeler('brans', brans).map((d) => [`b${d.no}`, 'brans', d.no]);
    if (blok === 'karma' && karmaKey)
      return [
        ...karmaBDenemeler.map((d): [string, DenemeTakim, number] => [`k${d.no}`, 'karma', karmaSunucuNo(karmaKey, d.no)]),
        ...premiumListe.map((d): [string, DenemeTakim, number] => [`p${d.no}`, 'premium', d.no]),
      ];
    return [];
  }, [blok, brans, karmaKey, karmaBDenemeler, premiumListe]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void Promise.all(rekorAnahtarlari.map(([k, t, n]) => rekorGetir(t, n).then((r) => [k, r] as const))).then(
        (liste) => !iptal && setRekor(Object.fromEntries(liste)),
      );
      return () => {
        iptal = true;
      };
    }, [rekorAnahtarlari]),
  );

  function genelDenemeGit(no: number, takim: 'müşterek' | 'brans' | 'karma' = 'müşterek') {
    router.push({
      pathname: '/sinav',
      params: takim === 'müşterek' ? { genel: String(no) } : { genel: String(no), gblok: takim },
    });
  }

  // Tatbikat sınavları (genel denemeler) HERKESE ücretsiz (başkan kararı) — müşterek + branş.
  const genelKilitli = !genelDenemeErisilebilir();

  // YENİ TASARIM (15 Ara 2026, başkan B'yi seçti): aynı listeler, kilitler ve adresler; yalnız görünüm ayrı.
  if (yeniUI) {
    const kalem = (
      anahtar: string,
      d: { no: number; baslik: string; soruSayisi: number },
      sira: number,
      katsayi: number,
      lawId: number,
      kilitli: boolean,
      git: () => void,
      premiumMu = false,
    ): DenemeKalemi => {
      const son = sonucMap.get(lawId)?.get(0);
      return {
        anahtar,
        no: sira,
        baslik: d.baslik,
        soruSayisi: d.soruSayisi,
        toplamPuan: d.soruSayisi * katsayi,
        premium: premiumMu,
        kilitli,
        puan: son ? son.dogru * katsayi : undefined,
        puanToplam: son ? son.toplam * katsayi : undefined,
        yarim: yarimlar.has(`${lawId}.0`),
        rekor: rekor[anahtar],
        onGit: () => (kilitli ? router.push('/paywall') : git()),
      };
    };
    const liste: DenemeKalemi[] =
      blok === 'karma'
        ? [
            ...karmaBDenemeler.map((d) =>
              kalem(`k${d.no}`, d, d.no, puanKatsayisi('karmab'), genelSanalLawId('karmab', d.no, karmaKey), genelKilitli, () =>
                router.push({ pathname: '/sinav', params: { genel: String(d.no), gblok: 'karmab', kb: karmaKey ?? '' } }),
              ),
            ),
            // Premium numarası bütün branşlarda ortak sayılır (ör. 37); ekranda kendi sırası yazar.
            ...premiumListe.map((d, i) =>
              kalem(`p${d.no}`, d, i + 1, puanKatsayisi('premium'), genelSanalLawId('premium', d.no), !premium, () =>
                router.push({ pathname: '/sinav', params: { genel: String(d.no), gblok: 'premium' } }), true),
            ),
          ]
        : genelDenemeler(blok === 'müşterek' ? undefined : blok, brans).map((d) =>
            kalem(
              blok === 'müşterek' ? `m${d.no}` : `b${d.no}`,
              { ...d, baslik: blok === 'müşterek' ? `Müşterek Deneme ${d.no}` : d.baslik },
              d.no,
              puanKatsayisi(blok === 'müşterek' ? undefined : blok),
              genelSanalLawId(blok === 'müşterek' ? undefined : blok, d.no, brans),
              genelKilitli,
              () => genelDenemeGit(d.no, blok),
            ),
          );
    return (
      <YeniDenemeler
        bloklar={karmaAcik ? ['karma', 'müşterek', 'brans'] : ['müşterek', 'brans']}
        blok={blok}
        onBlok={(b) => {
          secildiRef.current = true;
          setBlok(b);
        }}
        liste={liste}
        aciklama={
          blok === 'karma'
            ? 'Gerçek sınav gibi: önce müşterek, sonra branş soruları gelir.'
            : blok === 'brans'
              ? 'Sorular kendi branşının kanunlarından gelir.'
              : 'Sorular müşterek kanunların hepsinden karışık gelir.'
        }
        bosMetin="Branşının denemeleri hazırlanıyor. Müşterek denemeleri üstteki sekmeden çözebilirsin."
        onSonuclar={() => router.push('/sonuclar')}
        onSiralama={() => router.push({ pathname: '/sonuclar', params: { sekme: 'siralama' } })}
      />
    );
  }

  return (
    <Screen title="Denemeler" koyu={geceTema} kompaktBaslik={geceTema}>
      {/* TAKIM SEÇİMİ: Müşterek Konular · Branş · Karma (Genel). */}
      <View style={[styles.blokSecici, geceTema && styles.blokSeciciGece]}>
        {(yeniDuzen
          ? ([...(karmaAcik ? (['karma'] as const) : []), 'müşterek', 'brans'] as const)
          : (['müşterek', 'brans', ...(karmaAcik ? (['karma'] as const) : [])] as const)
        ).map((b, _i, sekmeler) => {
          const aktif = blok === b;
          return (
            <Pressable
              key={b}
              onPress={() => {
                secildiRef.current = true;
                setBlok(b);
              }}
              style={[
                styles.blokSeg,
                geceTema && styles.blokSegGece,
                aktif && (geceTema ? styles.blokSegAktifGece : styles.blokSegAktif),
              ]}
              accessibilityRole="button"
              accessibilityLabel={
                b === 'müşterek'
                  ? 'Müşterek sınavlar'
                  : b === 'brans'
                    ? 'Branş sınavları'
                    : b === 'karma'
                      ? 'Karma genel denemeler'
                      : 'Premium denemeler'
              }>
              {/* Dört sekmede ikonlar sığmıyor → yalnız yazı. */}
              {sekmeler.length < 4 ? (
                <MaterialCommunityIcons
                  name={b === 'müşterek' ? 'account-group' : b === 'brans' ? 'medal-outline' : 'shuffle-variant'}
                  size={16}
                  color={aktif ? (geceTema ? Palette.altinParlak : Palette.beyaz) : geceTema ? 'rgba(226,236,240,0.75)' : Palette.solukMetin}
                />
              ) : null}
              <AppText
                variant="etiket"
                bold
                color={aktif ? (geceTema ? 'altinParlak' : 'beyaz') : geceTema ? 'beyaz' : 'anaMetin'}>
                {b === 'müşterek' ? 'Müşterek' : b === 'brans' ? 'Branş' : b === 'karma' ? 'Karma' : 'Premium'}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {/* Başkan (23 Ağu): "sonuçlar bölümü olsun orada kalsın, istediği zaman baksın." */}
      <Pressable
        onPress={() => router.push('/sonuclar')}
        style={({ pressed }) => [styles.sonucSerit, geceTema && styles.genelSatirGece, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Sonuçlarım ve puan sıralaması">
        <MaterialCommunityIcons name="history" size={20} color={geceTema ? Palette.altinParlak : Palette.lacivert} />
        <AppText variant="kucuk" bold color={geceTema ? 'beyaz' : 'anaMetin'} style={styles.sonucSeritYazi}>
          Sonuçlarım ve puan sıralaması
        </AppText>
        <MaterialCommunityIcons name="chevron-right" size={20} color={geceTema ? Palette.altinParlak : Palette.solukMetin} />
      </Pressable>

      {/* 1 Eyl 2026: branş denemeleri artık 15 branşta da var (Jandarma'nın kendi 5×50'si,
          diğerlerinde bankadaki branş kanunu sorularından derlenmiş 5×50). Kapı artık
          "Jandarma mı?" diye değil, "bu branşta deneme VAR MI?" diye soruyor. */}
      {yeniDuzen && blok === 'karma' ? (
        <>
          <AppText variant="kucuk" color={geceTema ? 'kartMetinIkincil' : 'solukMetin'}>
            {brans === 'mebs'
              ? 'Karma denemeler gerçek sınav düzenindedir: önce 50 müşterek, sonra 30 MEBS branş sorusu. Her soru 1 puan (toplam 80). ' + yanlisSonu
              : 'Karma denemeler gerçek sınav düzenindedir: önce 40 müşterek, sonra 40 branş sorusu. Her soru 1 puan (toplam 80). ' + yanlisSonu}
          </AppText>
          {karmaBDenemeler.length === 0 ? (
            <DurumKutu
              ikon="flag-checkered"
              baslik="Yakında"
              aciklama="Branşının karma denemeleri hazırlanıyor. Müşterek ve Branş denemelerini üstteki sekmelerden çözebilirsin."
            />
          ) : (
            karmaBDenemeler.map((d) => (
              <GenelDenemeSatir
                key={`kb${d.no}`}
                rekor={rekor[`k${d.no}`]}
                deneme={d}
                katsayi={puanKatsayisi('karmab')}
                sonuc={sonucMap.get(genelSanalLawId('karmab', d.no, karmaKey))?.get(0)}
                kilitli={genelKilitli}
                gece={geceTema}
                onGit={() =>
                  genelKilitli
                    ? router.push('/paywall')
                    : router.push({
                        pathname: '/sinav',
                        params: { genel: String(d.no), gblok: 'karmab', kb: karmaKey ?? '' },
                      })
                }
              />
            ))
          )}
          {premiumListe.map((d) => (
            <GenelDenemeSatir
              key={`p${d.no}`}
              rekor={rekor[`p${d.no}`]}
              deneme={d}
              katsayi={puanKatsayisi('premium')}
              sonuc={sonucMap.get(genelSanalLawId('premium', d.no))?.get(0)}
              kilitli={!premium}
              premiumRozet
              gece={geceTema}
              onGit={() =>
                premium
                  ? router.push({ pathname: '/sinav', params: { genel: String(d.no), gblok: 'premium' } })
                  : router.push('/paywall')
              }
            />
          ))}
        </>
      ) : blok === 'brans' && bransDenemeSayisi === 0 ? (
          <DurumKutu
            ikon="flag-checkered"
            baslik="Yakında"
            aciklama="Bu branşın denemeleri hazırlanıyor. Müşterek ve Karma denemeleri üstteki sekmelerden çözebilirsin."
          />
        ) : (
        <>
          <AppText variant="kucuk" color={geceTema ? 'kartMetinIkincil' : 'solukMetin'}>
            {blok === 'karma'
              ? 'Genel denemeler müşterek + branş konularından 100 sorudur (50 + 50) — gerçek sınav uzunluğu. Her soru 1 puan (toplam 100). ' + yanlisSonu
              : blok === 'brans'
                ? 'Branş denemeleri branş kanunlarından karma 50 sorudur. Her soru 2 puan (toplam 100). ' + yanlisSonu
                : 'Müşterek Konular denemeleri 25 müşterek kanundan karma 50 sorudur. Her soru 2 puan (toplam 100). ' + yanlisSonu}
          </AppText>
          {genelDenemeler(blok === 'müşterek' ? undefined : blok, brans).map((d) => (
            <GenelDenemeSatir
              key={d.no}
              rekor={blok === 'müşterek' ? rekor[`m${d.no}`] : blok === 'brans' ? rekor[`b${d.no}`] : undefined}
              // Branş denemesi kendi başlığını taşır ("MEBS Branş Denemesi 1") — ezme.
              deneme={{ ...d, baslik: blok === 'brans' ? d.baslik : denemeAdi(blok, d.no) }}
              katsayi={puanKatsayisi(blok === 'müşterek' ? undefined : blok)}
              // Sanal law_id: karma -(200+no), branş -(100+no), müşterek -no (sinav.tsx ile birebir).
              sonuc={sonucMap
                .get(genelSanalLawId(blok === 'müşterek' ? undefined : blok, d.no, brans))
                ?.get(0)}
              kilitli={genelKilitli}
              gece={geceTema}
              onGit={() => (genelKilitli ? router.push('/paywall') : genelDenemeGit(d.no, blok))}
            />
          ))}
        </>
      )}
    </Screen>
  );
}

/**
 * Deneme sonucunun kart skor kimliği (genelSanalLawId). Yeni kayıtlar kimliği taşır; sunucudan
 * gelen eski kayıtta takım + numaradan çıkarılır. Branşı bilinmeyen eski branş sonucu eşlenmez
 * (sunucuda branş numarası branşlar arası aynı — başka branşın puanı görünmesin).
 */
function sonucKimligi(s: DenemeSonuc, karmaKey: string | null): number | null {
  if (s.sanalLawId != null) return s.sanalLawId;
  if (s.takim === 'musterek') return genelSanalLawId(undefined, s.denemeNo);
  if (s.takim === 'premium') return genelSanalLawId('premium', s.denemeNo);
  if (s.takim === 'brans') return s.brans ? genelSanalLawId('brans', s.denemeNo, s.brans) : null;
  // karma: 1-5 eski 100 soruluk; 100+ branşa göre karma (sunucu no = anahtar*100 + no)
  if (s.denemeNo <= 100) return genelSanalLawId('karma', s.denemeNo);
  if (karmaKey && s.denemeNo - (s.denemeNo % 100) === karmaSunucuNo(karmaKey, 0)) {
    return genelSanalLawId('karmab', s.denemeNo % 100, karmaKey);
  }
  return null;
}

/**
 * Deneme adı (başkan, 23 Ağu): müşterek → "Müşterek Konular Deneme 1",
 * branş → "Branş Deneme 1", karma → "Genel Deneme 1". Veri dosyalarındaki `baslik`
 * yerine burada üretilir (üreteçleri yeniden çalıştırmaya gerek kalmasın).
 */
function denemeAdi(blok: 'müşterek' | 'brans' | 'karma', no: number): string {
  if (blok === 'karma') return `Genel Deneme ${no}`;
  // Başlık branşı söyler: kullanıcı branş değiştirince hangi denemeye baktığı belli olsun.
  if (blok === 'brans') return `Branş Deneme ${no}`;
  return `Müşterek Konular Deneme ${no}`;
}

/** Genel deneme (Tatbikat) satırı: başlık + soru sayısı + son puan + kilit. */
function GenelDenemeSatir({
  deneme,
  katsayi,
  sonuc,
  kilitli,
  premiumRozet,
  rekor,
  gece,
  onGit,
}: {
  deneme: { no: number; baslik: string; soruSayisi: number };
  katsayi: number;
  sonuc: SinavSonuc | undefined;
  kilitli: boolean;
  /** Sıralama birincisi (yoksa satır gösterilmez). */
  rekor?: SiraSatiri | null;
  /** Premium deneme: sağda altın kilit (ücretsiz) / açık altın kilit (premium üye). Taç YASAK (marka kuralı). */
  premiumRozet?: boolean;
  gece?: boolean;
  onGit: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.genelSatir, gece && styles.genelSatirGece, pressed && styles.pressed]}
      onPress={onGit}
      accessibilityRole="button"
      accessibilityLabel={deneme.baslik}>
      <View style={[styles.monogram, gece && styles.monogramGece]}>
        <MaterialCommunityIcons name="flag-checkered" size={22} color={Palette.altin} />
      </View>
      <View style={styles.satirMetin}>
        <AppText variant="govde" bold color={gece ? 'beyaz' : 'anaMetin'}>
          {deneme.baslik}
        </AppText>
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
          {deneme.soruSayisi} soru · {deneme.soruSayisi * katsayi} puan
          {sonuc ? ` · Son: ${sonuc.dogru * katsayi}/${sonuc.toplam * katsayi} puan` : ''}
        </AppText>
        {/* undefined = yüklenmedi/gösterilmez · null = kimse çözmedi */}
        {rekor ? (
          <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'altinMetin'}>
            Rekor: {rekor.puan}/{rekor.toplam_puan} · {rekor.ad}
          </AppText>
        ) : rekor === null ? (
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            Rekor henüz kırılmadı
          </AppText>
        ) : null}
      </View>
      <MaterialCommunityIcons
        name={premiumRozet ? (kilitli ? 'lock' : 'lock-open-variant') : kilitli ? 'lock' : 'chevron-right'}
        size={22}
        color={
          premiumRozet
            ? gece
              ? Palette.altinParlak
              : Palette.altinKoyu
            : kilitli
              ? Palette.altinKoyu
              : Palette.solukMetin
        }
      />
    </Pressable>
  );
}


/** Yükleniyor/hata/placeholder kutusu (krem zemin). */
function DurumKutu({
  ikon,
  baslik,
  aciklama,
  buton,
}: {
  ikon: keyof typeof MaterialCommunityIcons.glyphMap;
  baslik: string;
  aciklama: string;
  buton?: { etiket: string; onPress: () => void };
}) {
  return (
    <View style={styles.merkezKutu}>
      <MaterialCommunityIcons name={ikon} size={40} color={Palette.solukMetin} />
      <AppText variant="altBaslik" bold color="lacivert">
        {baslik}
      </AppText>
      {aciklama ? (
        <AppText variant="kucuk" color="solukMetin" style={styles.merkezAciklama}>
          {aciklama}
        </AppText>
      ) : null}
      {buton ? (
        <Pressable onPress={buton.onPress} style={({ pressed }) => [styles.retryBtn, pressed && styles.pressed]}>
          <AppText variant="kucuk" bold color="lacivert">
            {buton.etiket}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  blokSecici: {
    flexDirection: 'row',
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.l,
    padding: Spacing.half,
    gap: Spacing.half,
  },
  // Gece temasında krem çerçeve sırıtıyordu (başkan, 23 Ağu) → zemin ve kenar kalkar,
  // haplar kendi saydam petrol zeminleriyle durur.
  blokSeciciGece: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    gap: Spacing.one,
  },
  blokSeg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.two,
    borderRadius: Radius.m,
  },
  blokSegAktif: {
    backgroundColor: Palette.lacivert,
  },
  // GECE TEMASI (Mevzuat ekranıyla aynı dil): saydam petrol hap + altın kenar.
  blokSegGece: {
    backgroundColor: 'rgba(3,40,56,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(126,205,218,0.3)',
    borderRadius: 999,
  },
  blokSegAktifGece: {
    backgroundColor: 'rgba(3,47,69,0.9)',
    borderWidth: 1,
    borderColor: '#F3C24A',
    borderRadius: 999,
  },
  // Lacivert monogram, koyu kartın üstünde kayboluyordu → altın tuşlu saydam kare.
  monogramGece: {
    backgroundColor: 'rgba(243,194,74,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(243,194,74,0.45)',
  },
  sonucSerit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  sonucSeritYazi: { flex: 1 },
  genelSatirGece: {
    backgroundColor: 'rgba(3,40,56,0.55)',
    borderColor: 'rgba(126,205,218,0.3)',
  },
  satir: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  genelSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    padding: Spacing.three,
  },
  satirMetin: {
    flex: 1,
    gap: Spacing.half,
  },
  satirBas: {
    gap: Spacing.two,
  },
  testler: {
    marginTop: Spacing.one,
    borderTopWidth: 1,
    borderTopColor: Palette.ayirici,
    paddingTop: Spacing.two,
    gap: Spacing.two,
  },
  testSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.kremZemin,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
  },
  testOrta: {
    flex: 1,
    gap: Spacing.half,
  },
  satirUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  kanunAd: {
    flex: 1,
  },
  ucretsizChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: Palette.yesil,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    marginTop: Spacing.half,
  },
  altSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  monogram: {
    width: 48,
    height: 48,
    borderRadius: Radius.m,
    backgroundColor: Palette.lacivert,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Kanun no (örn. 5237) kutuya TEK SATIR sığsın — küçülerek (alt satıra taşmaz).
  monoNo: {
    width: '100%',
    textAlign: 'center',
    paddingHorizontal: 2,
  },
  merkezKutu: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
  },
  merkezAciklama: {
    textAlign: 'center',
  },
  retryBtn: {
    marginTop: Spacing.two,
    backgroundColor: Palette.altin,
    borderRadius: Radius.s,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
});
