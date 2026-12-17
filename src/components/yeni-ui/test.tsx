/**
 * YENİ AÇIK TEMA — Test çözme ekranı (15 Ara 2026, başkan B'yi seçti; çekmece doğruda YEŞİL,
 * yanlışta KIRMIZI). Üstte soru başına renk, büyük soru yazısı, şıklar tek kartta, açıklama altta
 * açılan çekmecede. Çekmece şıkların ÜSTÜNE binmez: şıklar yukarıda kalan alanda kayar.
 * Cevap, kayıt, puan ve ilgili kart kuralları app/sinav.tsx'te; burada yalnız görünüm var.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import { hafifDokun } from '@/lib/dokunus';
import type { KartSoru } from '@/lib/sinav';
import { useYatayEkran } from '@/lib/yatay';

import { Bas, golge, R, Yazi } from './ortak';

/** Bu sayıya kadar ayrı yuvarlak, üstünde (80-100 soruluk deneme) bitişik ince dilimler. */
const YUVARLAK_SINIR = 25;

function Gidisat({ sorular, secimler, index, sinav }: { sorular: KartSoru[]; secimler: (number | null)[]; index: number; sinav: boolean }) {
  const yuvarlak = sorular.length <= YUVARLAK_SINIR;
  const cevapli = secimler.filter((x) => x !== null).length;
  const dogru = sorular.filter((q, i) => secimler[i] === q.dogru).length;
  return (
    <View
      style={yuvarlak ? s.yuvarlaklar : s.dilimler}
      accessible
      accessibilityLabel={sinav ? `${sorular.length} sorunun ${cevapli} tanesi cevaplandı` : `${cevapli} soru cevaplandı, ${dogru} doğru, ${cevapli - dogru} yanlış`}>
      {sorular.map((q, i) => {
        const x = secimler[i] ?? null;
        // Denemede doğru/yanlış sınav bitene kadar belli olmaz: cevaplanan soru yalnız lacivert görünür.
        const renk = x === null ? null : sinav ? R.yesilKoyu : x === q.dogru ? R.yesil : R.kirmizi;
        return yuvarlak ? (
          <View key={q.id + i} style={s.yuvaKap}>
            <View
              style={[s.yuva, renk ? { backgroundColor: renk, borderColor: renk } : null, i === index && s.yuvaSira]}
            />
          </View>
        ) : (
          <View key={q.id + i} style={[s.dilim, { backgroundColor: i === index ? R.altin : (renk ?? R.iz) }]} />
        );
      })}
    </View>
  );
}

export function YeniSoru({
  sorular,
  secimler,
  index,
  kartEtiketi,
  onSec,
  onKart,
  onGeri,
  onIleri,
  sinav = false,
}: {
  sorular: KartSoru[];
  secimler: (number | null)[];
  index: number;
  /** "İlgili kartı çalış" vb.; null = gidilecek kart yok, düğme çizilmez. */
  kartEtiketi: string | null;
  onSec: (i: number) => void;
  onKart: () => void;
  onGeri: () => void;
  onIleri: () => void;
  /** Deneme: gerçek sınav gibi. Doğru cevap ve açıklama gösterilmez, cevap değiştirilebilir, soru boş geçilebilir. */
  sinav?: boolean;
}) {
  const yatay = useYatayEkran();
  const altKenar = useSafeAreaInsets().bottom; // ekranın altı buraya ait: çekmece rengi en alta kadar iner
  const soru = sorular[index];
  const secilen = secimler[index] ?? null;
  // Çekmece (doğru/yanlış + açıklama) yalnız testte açılır; denemede sınav bitince sonuç ekranında görülür.
  const cevapli = secilen !== null && !sinav;
  const bos = secimler.filter((x) => x === null).length;
  const dogruMu = secilen === soru.dogru;
  const son = index + 1 >= sorular.length;

  // Çekmece açılınca dokunulan ve doğru şık görünür kalsın: yerleri ölçülür, gerekirse kaydırılır.
  const kaydir = useRef<ScrollView>(null);
  const ofset = useRef(0);
  const kartY = useRef(0);
  const satir = useRef<Record<number, { y: number; h: number }>>({});
  useEffect(() => {
    satir.current = {};
    ofset.current = 0;
  }, [index]);
  function gorunurYap(boy: number) {
    if (secilen === null) return;
    const a = satir.current[secilen];
    const b = satir.current[soru.dogru];
    if (!a || !b) return;
    const ust = kartY.current + Math.min(a.y, b.y);
    const alt = kartY.current + Math.max(a.y + a.h, b.y + b.h);
    const hedef = Math.min(Math.max(0, alt - boy + 10), Math.max(0, ust - 10));
    if (hedef > ofset.current) kaydir.current?.scrollTo({ y: hedef, animated: true });
  }

  const [acilma] = useState(() => new Animated.Value(0));
  useEffect(() => {
    acilma.setValue(0);
    if (cevapli) Animated.timing(acilma, { toValue: 1, duration: 200, useNativeDriver: true }).start();
  }, [acilma, cevapli, index]);

  const gezinme = (
    <View style={s.gezinme}>
      <Bas
        disabled={index === 0}
        onPress={onGeri}
        accessibilityRole="button"
        accessibilityState={{ disabled: index === 0 }}
        accessibilityLabel="Önceki soru"
        style={[s.dugme, s.onceki, index === 0 && s.pasif]}>
        <MaterialCommunityIcons name="chevron-left" size={22} color={R.yesilKoyu} />
        <Yazi boyut={15.5} agirlik="kalin" renk={R.yesilKoyu}>
          Önceki
        </Yazi>
      </Bas>
      {sinav ? (
        <Bas
          onPress={() => {
            hafifDokun();
            onIleri();
          }}
          accessibilityRole="button"
          style={[s.dugme, s.sonraki]}>
          <Yazi boyut={15.5} agirlik="kalin" renk={R.beyaz}>
            {son ? 'Sınavı bitir' : secilen === null ? 'Boş geç' : 'Sonraki'}
          </Yazi>
          <MaterialCommunityIcons name={son ? 'flag-checkered' : 'chevron-right'} size={22} color={R.beyaz} />
        </Bas>
      ) : (
        <Bas
          disabled={!cevapli}
          onPress={() => {
            hafifDokun();
            onIleri();
          }}
          accessibilityRole="button"
          accessibilityState={{ disabled: !cevapli }}
          style={[s.dugme, s.sonraki, cevapli ? s.sonrakiAcik : s.pasif]}>
          <Yazi boyut={15.5} agirlik="kalin" renk={cevapli ? (dogruMu ? R.yesilKoyu : R.kirmiziKoyu) : R.beyaz}>
            {son ? 'Sonucu gör' : 'Sonraki'}
          </Yazi>
          <MaterialCommunityIcons name="chevron-right" size={22} color={cevapli ? (dogruMu ? R.yesilKoyu : R.kirmiziKoyu) : R.beyaz} />
        </Bas>
      )}
    </View>
  );

  return (
    <View style={s.kok}>
      <Gidisat sorular={sorular} secimler={secimler} index={index} sinav={sinav} />
      <ScrollView
        key={index}
        ref={kaydir}
        style={s.esnek}
        contentContainerStyle={s.icerik}
        scrollEventThrottle={32}
        onScroll={(e) => {
          ofset.current = e.nativeEvent.contentOffset.y;
        }}
        onLayout={(e) => gorunurYap(e.nativeEvent.layout.height)}>
        <SoruMetni yeni variant="altBaslik" bold metin={soru.soru} />
        <View
          style={s.siklar}
          onLayout={(e) => {
            kartY.current = e.nativeEvent.layout.y;
          }}>
          {soru.siklar.map((metin, i) => {
            const d = sinav ? (i === secilen ? 'secili' : 'bos') : !cevapli ? 'bos' : i === soru.dogru ? 'dogru' : i === secilen ? 'yanlis' : 'soluk';
            const renk = d === 'dogru' ? R.yesil : d === 'yanlis' ? R.kirmiziKoyu : d === 'secili' ? R.yesilKoyu : R.metin;
            return (
              <View
                key={i}
                onLayout={(e) => {
                  const { y, height } = e.nativeEvent.layout;
                  satir.current[i] = { y, h: height };
                }}>
                <Bas
                  disabled={cevapli}
                  onPress={() => {
                    hafifDokun();
                    onSec(i);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${String.fromCharCode(65 + i)} şıkkı: ${metin}${d === 'dogru' ? ', doğru cevap' : d === 'yanlis' ? ', senin cevabın, yanlış' : d === 'secili' ? ', senin cevabın' : ''}`}
                  accessibilityState={{ selected: d === 'secili' }}
                  style={[
                    s.sik,
                    i > 0 && s.sikCizgi,
                    d === 'dogru' && s.sikDogru,
                    d === 'yanlis' && s.sikYanlis,
                    d === 'soluk' && s.sikSoluk,
                    d === 'secili' && s.sikSecili,
                  ]}>
                  <Yazi boyut={15.5} agirlik="cokKalin" renk={d === 'bos' || d === 'soluk' ? R.yesil : renk} style={s.harf}>
                    {String.fromCharCode(65 + i)}
                  </Yazi>
                  <View style={s.sikMetin}>
                    <Yazi boyut={15} agirlik={d === 'dogru' || d === 'yanlis' || d === 'secili' ? 'kalin' : 'orta'} renk={renk}>
                      {metin}
                    </Yazi>
                  </View>
                  {d === 'dogru' || d === 'yanlis' ? (
                    <MaterialCommunityIcons name={d === 'dogru' ? 'check-circle' : 'close-circle'} size={22} color={renk} />
                  ) : d === 'secili' ? (
                    <MaterialCommunityIcons name="checkbox-marked-circle" size={22} color={renk} />
                  ) : null}
                </Bas>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {cevapli ? (
        <Animated.View
          key={`c${index}`}
          style={[
            s.cekmece,
            yatay && s.cekmeceYatay,
            { backgroundColor: dogruMu ? R.yesilKoyu : R.kirmiziKoyu, paddingBottom: 10 + altKenar },
            { transform: [{ translateY: acilma.interpolate({ inputRange: [0, 1], outputRange: [60, 0] }) }] },
          ]}>
          <ScrollView style={s.aciklamaKaydir} contentContainerStyle={s.aciklamaIc}>
            <View style={s.sonucSatir} accessibilityLiveRegion="polite">
              <MaterialCommunityIcons name={dogruMu ? 'check-circle' : 'close-circle'} size={23} color={R.beyaz} />
              <Yazi boyut={17} agirlik="cokKalin" renk={R.beyaz}>
                {dogruMu ? 'Doğru' : 'Yanlış'}
              </Yazi>
              {!dogruMu ? (
                <Yazi boyut={14} agirlik="yari" renk={R.beyaz}>
                  Doğru cevap {String.fromCharCode(65 + soru.dogru)}
                </Yazi>
              ) : null}
            </View>
            {soru.aciklama ? <AciklamaMetni koyuZemin variant="kucuk" color="beyaz" style={s.aciklama} metin={soru.aciklama} /> : null}
          </ScrollView>
          {soru.kaynak || kartEtiketi ? (
            <View style={s.dayanak}>
              <Yazi boyut={13} agirlik="yari" renk={R.beyaz} numberOfLines={2} style={s.esnek}>
                {soru.kaynak ? `Dayanak: ${soru.kaynak}` : ''}
              </Yazi>
              {kartEtiketi ? (
                <Bas onPress={onKart} hitSlop={4} accessibilityRole="button" style={s.kartGit}>
                  <MaterialCommunityIcons name="book-open-variant" size={16} color={R.beyaz} />
                  <Yazi boyut={13} agirlik="kalin" renk={R.beyaz}>
                    {kartEtiketi}
                  </Yazi>
                </Bas>
              ) : null}
            </View>
          ) : null}
          {gezinme}
        </Animated.View>
      ) : (
        <View style={[s.altBos, { paddingBottom: 10 + altKenar }]}>
          {sinav && son && bos > 0 ? (
            <Yazi boyut={13.5} agirlik="yari" renk={R.soluk} style={s.bosNot}>
              {`${bos} soru boş. Bitirmeden önce "Önceki" ile dönüp cevaplayabilirsin.`}
            </Yazi>
          ) : null}
          {gezinme}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  kok: { flex: 1, width: '100%', maxWidth: 620, alignSelf: 'center' },
  esnek: { flex: 1 },
  pasif: { opacity: 0.4 },
  yuvarlaklar: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 5 },
  yuvaKap: { flex: 1, alignItems: 'center', justifyContent: 'center', height: 16 },
  yuva: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.5, borderColor: '#CFC3A6', backgroundColor: R.kart },
  yuvaSira: { width: 14, height: 14, borderRadius: 7, borderWidth: 2.5, borderColor: R.altin },
  dilimler: { flexDirection: 'row', height: 7, borderRadius: 4, overflow: 'hidden', marginHorizontal: 14, marginVertical: 9, backgroundColor: R.iz },
  dilim: { flex: 1 },
  icerik: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 14, gap: 14 },
  siklar: { backgroundColor: R.kart, borderRadius: 18, borderWidth: 1, borderColor: R.kenar, padding: 6, ...golge },
  sik: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 50, paddingHorizontal: 11, paddingVertical: 10, borderWidth: 1.5, borderColor: 'transparent' },
  sikCizgi: { borderTopColor: R.kenar },
  sikDogru: { backgroundColor: '#E6F1E0', borderColor: R.yesil, borderTopColor: R.yesil, borderRadius: 12 },
  sikYanlis: { backgroundColor: R.pembe, borderColor: R.kirmizi, borderTopColor: R.kirmizi, borderRadius: 12 },
  sikSoluk: { opacity: 0.6 },
  sikSecili: { backgroundColor: '#E4EEE6', borderColor: R.yesilKoyu, borderTopColor: R.yesilKoyu, borderRadius: 12 },
  bosNot: { textAlign: 'center', marginBottom: 8 },
  harf: { minWidth: 20 },
  sikMetin: { flex: 1, minWidth: 0 },
  altBos: { paddingHorizontal: 14, paddingTop: 8, paddingBottom: 10 },
  cekmece: { maxHeight: '52%', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 14, paddingTop: 14, paddingBottom: 10, gap: 9 },
  // Yan ekranda yükseklik az: sabit parçalar yüksekliğin çoğunu yerdi, açıklamaya bir satır kalıyordu.
  cekmeceYatay: { maxHeight: '82%', paddingTop: 10, gap: 6 },
  aciklamaKaydir: { flexShrink: 1, flexGrow: 0 },
  aciklamaIc: { gap: 6 },
  sonucSatir: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  aciklama: { fontSize: 15, lineHeight: 22 },
  dayanak: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.3)', paddingTop: 8 },
  kartGit: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 38, paddingHorizontal: 12, borderRadius: 19, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.8)' },
  gezinme: { flexDirection: 'row', gap: 10 },
  dugme: { height: 50, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 },
  onceki: { flex: 2, backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.kenar },
  sonraki: { flex: 3, backgroundColor: R.yesilKoyu },
  sonrakiAcik: { backgroundColor: R.beyaz },
});
