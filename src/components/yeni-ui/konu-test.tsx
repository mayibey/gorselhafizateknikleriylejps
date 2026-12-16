/**
 * YENİ AÇIK TEMA — Konu & Test parçaları (15 Ara 2026, başkan A seçeneğini seçti: numaralı liste
 * + açılan satırda ayrıntılı panel). Yalnız görünüm: kilit, indirme ve test kuralları
 * (tabs)/mevzuat.tsx içindeki useKanunMantik'ten gelir, burada kural yok.
 * Bütün sayılar kullanıcının kendi kaydından hesaplanır; olmayan sayı yazılmaz.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import type { SinavSonuc } from '@/db/schema';
import { hafifDokun } from '@/lib/dokunus';
import { siradakiMadde } from '@/lib/siradaki-madde';

import { Bas, R, Yazi, golge } from './ortak';

/** Son çalışmanın üzerinden bu kadar gün geçince "tekrar zamanı". */
export const TEKRAR_GUN = 30;
/** Kapalıyken görünen test karesi (iki sıra). */
const TEST_ILK = 10;
/** Bu oranın altındaki test sonucu "tekrar çöz" rengini alır. */
const TEST_GECER = 0.7;

export type KonuSuzgec = 'tumu' | 'devam' | 'baslamadi' | 'tamam' | 'tekrar';

function sonCalisma(g: number | null): string {
  if (g === null) return 'Henüz çalışmadın';
  if (g <= 0) return 'Bugün çalıştın';
  if (g === 1) return 'Dün çalıştın';
  return `${g} gün önce çalıştın`;
}

const yuzdeOf = (pay: number, payda: number) => (payda > 0 ? Math.min(100, Math.floor((pay / payda) * 100)) : 0);

function Cubuk({ yuzde, kalin }: { yuzde: number; kalin?: boolean }) {
  return (
    <View style={[s.iz, kalin && s.izKalin]}>
      <View style={[s.dolu, { width: `${yuzde}%` }]} />
    </View>
  );
}

/** Müşterek / Branş seçimi. */
export function BlokSecimi({ blok, onSec }: { blok: 'müşterek' | 'brans'; onSec: (b: 'müşterek' | 'brans') => void }) {
  return (
    <View style={s.segment}>
      {(['müşterek', 'brans'] as const).map((b) => {
        const aktif = blok === b;
        return (
          <Bas
            key={b}
            onPress={() => {
              hafifDokun();
              onSec(b);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: aktif }}
            accessibilityLabel={b === 'müşterek' ? 'Müşterek konular' : 'Branş konuları'}
            style={[s.segmentDugme, aktif && s.segmentAktif]}>
            <Yazi boyut={14.5} agirlik="kalin" renk={aktif ? R.beyaz : R.metin}>
              {b === 'müşterek' ? 'Müşterek' : 'Branş'}
            </Yazi>
          </Bas>
        );
      })}
    </View>
  );
}

/** Üst özet: seçili bölümün ilerlemesi + kaldığın yer. Toplam kart/test YAZILMAZ (başkan, 15 Ara: "göz korkutur"). */
export function OzetKart({
  baslik,
  kanun,
  kart,
  test,
  kaldigin,
}: {
  baslik: string;
  kanun: { biten: number; toplam: number };
  kart: { biten: number; toplam: number };
  test: { biten: number; toplam: number };
  kaldigin?: { ad: string; onPress: () => void };
}) {
  const y = yuzdeOf(kart.biten, kart.toplam);
  return (
    <View style={[s.kart, s.ozet]}>
      <View style={s.satir}>
        <Yazi boyut={15} agirlik="kalin" renk={R.yesilKoyu} style={s.esnek}>
          {baslik}
        </Yazi>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesil}>
          %{y}
        </Yazi>
      </View>
      <Cubuk yuzde={y} kalin />
      <View style={s.ucluk}>
        <Olcu deger={String(kart.biten)} ad="kart çalıştın" />
        <View style={s.dikey} />
        <Olcu deger={String(test.biten)} ad="test çözdün" />
        <View style={s.dikey} />
        <Olcu deger={`${kanun.biten}/${kanun.toplam}`} ad="konu bitti" />
      </View>
      {kaldigin ? (
        <Bas
          onPress={() => {
            hafifDokun();
            kaldigin.onPress();
          }}
          accessibilityRole="button"
          accessibilityLabel={`Kaldığın yerden devam et: ${kaldigin.ad}`}
          style={s.kaldigin}>
          <MaterialCommunityIcons name="bookmark" size={18} color={R.altinKoyu} />
          <Yazi boyut={13} renk={R.metin} numberOfLines={1} style={s.esnek}>
            Kaldığın yer: <Yazi boyut={13} agirlik="kalin" renk={R.metin}>{kaldigin.ad}</Yazi>
          </Yazi>
          <MaterialCommunityIcons name="chevron-right" size={20} color={R.metin} />
        </Bas>
      ) : null}
    </View>
  );
}

function Olcu({ deger, ad }: { deger: string; ad: string }) {
  return (
    <View style={s.olcu}>
      <Yazi boyut={16} agirlik="cokKalin" renk={R.metin} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
        {deger}
      </Yazi>
      <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
        {ad}
      </Yazi>
    </View>
  );
}

/** Süzgeçler, yanlarında kaç konu olduğuyla. Boş olan görünmez. */
export function SuzgecSeridi({
  secili,
  sayilar,
  onSec,
}: {
  secili: KonuSuzgec;
  sayilar: Record<KonuSuzgec, number>;
  onSec: (k: KonuSuzgec) => void;
}) {
  const liste: { k: KonuSuzgec; ad: string }[] = [
    { k: 'tumu', ad: 'Tümü' },
    { k: 'devam', ad: 'Devam eden' },
    { k: 'tekrar', ad: 'Tekrar zamanı' },
    { k: 'baslamadi', ad: 'Başlamadığın' },
    { k: 'tamam', ad: 'Biten' },
  ];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.seritDis} contentContainerStyle={s.serit}>
      {liste
        .filter((x) => x.k === 'tumu' || x.k === secili || sayilar[x.k] > 0)
        .map((x) => {
          const aktif = secili === x.k;
          return (
            <Bas
              key={x.k}
              onPress={() => {
                hafifDokun();
                onSec(x.k);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: aktif }}
              accessibilityLabel={`${x.ad}, ${sayilar[x.k]} konu`}
              hitSlop={4}
              style={[s.cip, aktif && s.cipAktif]}>
              <Yazi boyut={13} agirlik="yari" renk={aktif ? R.beyaz : R.metin}>
                {x.ad} {sayilar[x.k]}
              </Yazi>
            </Bas>
          );
        })}
    </ScrollView>
  );
}

export type KonuSatiriProps = {
  no: number;
  ad: string;
  acik: boolean;
  onAc: () => void;
  /** Kartlı kanun. Branş özet kitabında null. */
  kart: { lawId: number; calisilan: number; toplam: number; sonGun: number | null; zayif: number } | null;
  test: { adet: number; soru: number; soruSayisi: (i: number) => number; yarimMi: (i: number) => boolean; sonuclar?: Map<number, SinavSonuc> };
  kilitli: boolean;
  ucretsiz?: boolean;
  /** İniyorsa yüzde. */
  iniyor?: number | null;
  /** Çalışmak için önce indirilmeli: boyut metni ("12 MB"). */
  indirBoyut?: string | null;
  onCalis: () => void;
  onTest: (i: number) => void;
  onZayif?: () => void;
};

/** Numaralı konu satırı. Dokununca altında ayrıntılı panel açılır. */
export function KonuSatiri(p: KonuSatiriProps) {
  const parca = /^(\d+)\s+sayılı\s+(.+)$/i.exec(p.ad);
  const kanunNo = parca?.[1] ?? null;
  const ad = parca?.[2] ?? p.ad;
  const testBiten = [...(p.test.sonuclar?.entries() ?? [])].filter(([i, x]) => i < p.test.adet && x.toplam > 0).length;
  const yuzde = p.kart ? yuzdeOf(p.kart.calisilan, p.kart.toplam) : yuzdeOf(testBiten, p.test.adet);
  const bitti = p.kart ? p.kart.toplam > 0 && p.kart.calisilan >= p.kart.toplam : false;
  const tekrar = p.kart?.sonGun != null && p.kart.sonGun >= TEKRAR_GUN;

  const bilgi = [
    kanunNo,
    p.kart ? (p.kilitli || p.kart.calisilan === 0 ? `${p.kart.toplam} kart` : `${p.kart.calisilan}/${p.kart.toplam} kart`) : 'Özet kitap',
    p.test.adet > 0 ? (p.kilitli || testBiten === 0 ? `${p.test.adet} test` : `${testBiten}/${p.test.adet} test`) : null,
  ]
    .filter(Boolean)
    .join('  ·  ');

  return (
    <View style={[s.kart, s.konu, p.acik && s.konuAcik]}>
      <Bas
        onPress={() => {
          hafifDokun();
          p.onAc();
        }}
        accessibilityRole="button"
        accessibilityState={{ expanded: p.acik }}
        accessibilityLabel={`${p.no}. ${p.ad}, ${bilgi}${p.kilitli ? ', Tam Erişim' : ''}`}
        style={s.konuUst}>
        <LinearGradient colors={p.acik ? ['#2A7A50', R.yesilKoyu] : ['#F3DC96', '#DDB652']} style={s.no}>
          <Yazi boyut={15} agirlik="cokKalin" renk={p.acik ? R.altinZemin : R.yesilKoyu}>
            {p.no}
          </Yazi>
        </LinearGradient>
        <View style={s.konuOrta}>
          <Yazi boyut={15.5} agirlik="kalin" renk={R.metin} numberOfLines={p.acik ? undefined : 2}>
            {ad}
          </Yazi>
          <View style={[s.bilgiSatir, s.sar]}>
            <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1} style={s.daral}>
              {bilgi}
            </Yazi>
            {p.ucretsiz ? <Etiket metin="Ücretsiz" zemin={R.yesilAcik} renk={R.yesil} /> : null}
            {tekrar && !p.acik ? <Etiket metin="Tekrar zamanı" zemin={R.sari} renk={R.altinKoyu} /> : null}
          </View>
          {!p.kilitli && yuzde > 0 ? <Cubuk yuzde={yuzde} /> : null}
        </View>
        <View style={s.sag}>
          {p.kilitli ? (
            <MaterialCommunityIcons name="lock" size={18} color={R.altinKoyu} />
          ) : bitti ? (
            <MaterialCommunityIcons name="check-circle" size={20} color={R.yesil} />
          ) : yuzde > 0 ? (
            <Yazi boyut={12.5} agirlik="kalin" renk={R.yesil}>
              %{yuzde}
            </Yazi>
          ) : null}
          <MaterialCommunityIcons name={p.acik ? 'chevron-up' : 'chevron-down'} size={22} color={R.soluk} />
        </View>
      </Bas>
      {p.acik ? <Panel {...p} testBiten={testBiten} bitti={bitti} tekrar={tekrar} /> : null}
    </View>
  );
}

function Etiket({ metin, zemin, renk }: { metin: string; zemin: string; renk: string }) {
  return (
    <View style={[s.etiket, { backgroundColor: zemin }]}>
      <Yazi boyut={11} agirlik="kalin" renk={renk} numberOfLines={1}>
        {metin}
      </Yazi>
    </View>
  );
}

function Panel(p: KonuSatiriProps & { testBiten: number; bitti: boolean; tekrar: boolean }) {
  const { kart, test } = p;
  const [siradaki, setSiradaki] = useState<string | null>(null);
  const lawId = kart?.lawId;
  const calisilan = kart?.calisilan ?? 0;
  useEffect(() => {
    if (lawId == null || p.kilitli || p.bitti) {
      setSiradaki(null);
      return;
    }
    let iptal = false;
    siradakiMadde(lawId)
      .then((v) => !iptal && setSiradaki(v))
      .catch(() => {});
    return () => {
      iptal = true;
    };
  }, [lawId, calisilan, p.kilitli, p.bitti]);

  if (p.kilitli) {
    return (
      <View style={s.panel}>
        <View style={s.kutular}>
          {kart ? <Kutu deger={String(kart.toplam)} ad="kart" /> : <Kutu deger="1" ad="özet kitap" />}
          {test.adet > 0 ? <Kutu deger={String(test.adet)} ad="test" /> : null}
          {test.soru > 0 ? <Kutu deger={String(test.soru)} ad="soru" /> : null}
        </View>
        <Dugme ana ikon="lock-open-variant-outline" metin="Tam Erişimi Gör" onPress={p.onCalis} />
      </View>
    );
  }

  let dogru = 0;
  let cozulen = 0;
  for (const [i, x] of test.sonuclar ?? []) {
    if (i >= test.adet) continue;
    dogru += x.dogru;
    cozulen += x.toplam;
  }
  // Sıradaki test: yarım kalan, sonra ilk çözülmemiş, hepsi bittiyse en düşük sonuçlu.
  const hepsi = Array.from({ length: test.adet }, (_, i) => i);
  const oran = (i: number) => {
    const x = test.sonuclar?.get(i);
    return x && x.toplam > 0 ? x.dogru / x.toplam : null;
  };
  const yarim = hepsi.find(test.yarimMi);
  const yeni = hepsi.find((i) => oran(i) === null);
  const hedef = yarim ?? yeni ?? [...hepsi].sort((a, b) => (oran(a) ?? 0) - (oran(b) ?? 0))[0];
  const testAlt =
    hedef === undefined ? '' : yarim !== undefined ? `Test ${hedef + 1} yarım kaldı` : yeni !== undefined ? `Sıradaki: Test ${hedef + 1}` : `En düşük sonucun: Test ${hedef + 1}`;

  const konuAlt =
    p.iniyor != null
      ? `İniyor %${p.iniyor}`
      : p.indirBoyut != null
        ? `Önce indir${p.indirBoyut ? `, ${p.indirBoyut}` : ''}`
        : !kart
          ? 'Kitabı aç'
          : p.bitti
            ? 'Baştan tekrar et'
            : siradaki
              ? `Sıradaki: ${siradaki}`
              : 'Kartlarla çalış';

  return (
    <View style={s.panel}>
      <View style={s.kutular}>
        {kart ? <Kutu deger={`${kart.calisilan}/${kart.toplam}`} ad="kart" /> : null}
        {test.adet > 0 ? <Kutu deger={`${p.testBiten}/${test.adet}`} ad="test" /> : null}
        {test.soru > 0 ? <Kutu deger={`${cozulen}/${test.soru}`} ad="soru" /> : null}
        {cozulen > 0 ? <Kutu deger={`%${Math.round((dogru / cozulen) * 100)}`} ad="doğru" /> : null}
      </View>

      {kart ? (
        <View style={s.bilgiSatir}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={p.tekrar ? R.altinKoyu : R.soluk} />
          <Yazi boyut={13} agirlik={p.tekrar ? 'kalin' : 'orta'} renk={p.tekrar ? R.altinKoyu : R.soluk} style={s.esnek}>
            {sonCalisma(kart.sonGun)}
            {p.tekrar ? ', tekrar et' : ''}
          </Yazi>
          {kart.zayif > 0 && p.onZayif ? (
            <Bas onPress={p.onZayif} hitSlop={10} accessibilityRole="button" accessibilityLabel={`Zorlandığın ${kart.zayif} kart`} style={s.zayif}>
              <Yazi boyut={13} agirlik="kalin" renk={R.kirmiziKoyu}>
                {kart.zayif} zor kart
              </Yazi>
              <MaterialCommunityIcons name="chevron-right" size={18} color={R.kirmiziKoyu} />
            </Bas>
          ) : null}
        </View>
      ) : null}

      <View style={s.dugmeler}>
        <Dugme ana ikon={p.indirBoyut != null ? 'cloud-download-outline' : 'play'} metin="Konu Çalış" alt={konuAlt} onPress={p.onCalis} />
        {hedef !== undefined ? <Dugme ikon="clipboard-check-outline" metin="Test Çöz" alt={testAlt} onPress={() => p.onTest(hedef)} /> : null}
      </View>

      {test.adet > 1 ? <TestKareleri {...p} hedef={hedef} oran={oran} /> : null}
    </View>
  );
}

function Kutu({ deger, ad }: { deger: string; ad: string }) {
  return (
    <View style={s.kutu}>
      <Yazi boyut={deger.length > 6 ? 13 : 15} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {deger}
      </Yazi>
      <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
        {ad}
      </Yazi>
    </View>
  );
}

function Dugme({
  ana,
  ikon,
  metin,
  alt,
  onPress,
}: {
  ana?: boolean;
  ikon: keyof typeof MaterialCommunityIcons.glyphMap;
  metin: string;
  alt?: string;
  onPress: () => void;
}) {
  const renk = ana ? R.beyaz : R.yesilKoyu;
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={alt ? `${metin}, ${alt}` : metin}
      style={[s.dugme, !ana && s.dugmeAcik]}>
      {ana ? <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={StyleSheet.absoluteFill} /> : null}
      <MaterialCommunityIcons name={ikon} size={20} color={renk} />
      <View style={s.daral}>
        <Yazi boyut={15} agirlik="kalin" renk={renk} numberOfLines={1}>
          {metin}
        </Yazi>
        {alt ? (
          <Yazi boyut={11.5} renk={ana ? 'rgba(255,255,255,0.88)' : R.soluk} numberOfLines={2}>
            {alt}
          </Yazi>
        ) : null}
      </View>
    </Bas>
  );
}

/** Testler kare kare: numara + sonuç. Yeşil = iyi, pembe = %70 altı, sarı = yarım, boş = çözülmedi. */
function TestKareleri({
  test,
  onTest,
  hedef,
  oran,
}: Pick<KonuSatiriProps, 'test' | 'onTest'> & { hedef?: number; oran: (i: number) => number | null }) {
  const [hepsiAcik, setHepsiAcik] = useState(false);
  const uzun = test.adet > TEST_ILK;
  // Kapalıyken sıradaki testin bulunduğu iki sıra görünür.
  const bas = !uzun || hepsiAcik ? 0 : Math.min(Math.floor((hedef ?? 0) / 5) * 5, Math.ceil(test.adet / 5) * 5 - TEST_ILK);
  const son = !uzun || hepsiAcik ? test.adet : Math.min(bas + TEST_ILK, test.adet);
  const siralar: ReactNode[] = [];
  for (let i = bas; i < son; i += 5) {
    siralar.push(
      <View key={i} style={s.kareSira}>
        {Array.from({ length: 5 }, (_, k) => i + k).map((t) => {
          if (t >= son) return <View key={t} style={s.kareBos} />;
          const y = oran(t);
          const yarim = test.yarimMi(t);
          const x = test.sonuclar?.get(t);
          const stil = yarim ? s.kareYarim : y === null ? null : y >= TEST_GECER ? s.kareIyi : s.kareZayif;
          const alt = yarim ? 'yarım' : y === null ? `${test.soruSayisi(t)} soru` : `${x?.dogru}/${x?.toplam}`;
          return (
            <Bas
              key={t}
              onPress={() => {
                hafifDokun();
                onTest(t);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Test ${t + 1}, ${yarim ? 'yarım kaldı' : y === null ? `çözülmedi, ${alt}` : `${alt} doğru`}`}
              style={[s.kare, stil, t === hedef && s.kareHedef]}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.metin}>
                {t + 1}
              </Yazi>
              <Yazi boyut={11} agirlik="yari" renk={y !== null && !yarim ? (y >= TEST_GECER ? R.yesil : R.kirmiziKoyu) : R.soluk} numberOfLines={1}>
                {alt}
              </Yazi>
            </Bas>
          );
        })}
      </View>,
    );
  }
  return (
    <View style={s.kareler}>
      <View style={s.satir}>
        <Yazi boyut={13} agirlik="kalin" renk={R.metin} style={s.esnek}>
          Testler
        </Yazi>
        {uzun ? (
          <Bas onPress={() => setHepsiAcik((v) => !v)} hitSlop={12} accessibilityRole="button" accessibilityLabel={hepsiAcik ? 'Testleri daralt' : 'Bütün testleri göster'}>
            <Yazi boyut={13} agirlik="kalin" renk={R.yesil}>
              {hepsiAcik ? 'Daralt' : `Hepsini göster (${test.adet})`}
            </Yazi>
          </Bas>
        ) : null}
      </View>
      {siralar}
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  daral: { flexShrink: 1 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  kart: { backgroundColor: R.kart, borderColor: R.kenar, borderWidth: 1, borderRadius: 18, ...golge },

  segment: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  segmentDugme: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segmentAktif: { backgroundColor: R.yesilKoyu },

  iz: { height: 5, borderRadius: 3, backgroundColor: R.iz, overflow: 'hidden', marginTop: 4 },
  izKalin: { height: 8, borderRadius: 4, marginTop: 0 },
  dolu: { height: '100%', borderRadius: 4, backgroundColor: R.yesil },

  ozet: { padding: 14, gap: 10 },
  ucluk: { flexDirection: 'row', alignItems: 'center' },
  olcu: { flex: 1, alignItems: 'center', paddingHorizontal: 4 },
  dikey: { width: 1, height: 28, backgroundColor: R.kenar },
  kaldigin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: R.sari,
  },

  seritDis: { marginHorizontal: -16, flexGrow: 0 },
  serit: { gap: 8, paddingHorizontal: 16 },
  cip: { height: 38, paddingHorizontal: 14, borderRadius: 19, justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  cipAktif: { backgroundColor: R.yesilKoyu, borderColor: R.yesilKoyu },

  konu: { paddingHorizontal: 12 },
  konuAcik: { borderColor: R.sariKenar, backgroundColor: '#FFF9EA' },
  konuUst: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, minHeight: 64 },
  no: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  konuOrta: { flex: 1, gap: 2 },
  bilgiSatir: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sar: { flexWrap: 'wrap', rowGap: 4 },
  etiket: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  sag: { flexDirection: 'row', alignItems: 'center', gap: 2 },

  panel: { gap: 12, paddingTop: 12, paddingBottom: 14, borderTopWidth: 1, borderTopColor: R.kenar },
  kutular: { flexDirection: 'row', gap: 8 },
  kutu: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 12,
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  zayif: { flexDirection: 'row', alignItems: 'center' },
  dugmeler: { flexDirection: 'row', gap: 10 },
  dugme: {
    flex: 1,
    minHeight: 54,
    borderRadius: 14,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  dugmeAcik: { backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.altin },

  kareler: { gap: 8 },
  kareSira: { flexDirection: 'row', gap: 8 },
  kareBos: { flex: 1 },
  kare: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  kareIyi: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar },
  kareZayif: { backgroundColor: R.pembe, borderColor: R.pembeKenar },
  kareYarim: { backgroundColor: R.sari, borderColor: R.sariKenar },
  kareHedef: { borderWidth: 2, borderColor: R.altin },
});
