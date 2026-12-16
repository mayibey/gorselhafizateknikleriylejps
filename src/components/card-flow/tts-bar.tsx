import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { sesMetni } from '@/lib/ses-metni';
import { AppText } from '@/components/ui/app-text';
import { Palette, Spacing } from '@/constants/theme';
import { otoBaslatTercihi } from '@/lib/ses-tercih';
import { SES_HIZLARI, sesHizDurum } from '@/lib/ses-hiz';

/**
 * Sesli anlatım — kartın ses metnini cihazın TTS'i (expo-speech) ile okur.
 * Kayıtlı ses DOSYASI YOK → metin `KART_SES_METINLERI[gorsel_yolu]`'dan gelir.
 *
 * expo-speech bir TTS MOTORU'dur (ses dosyası değil) → saniye bazında ileri/geri
 * sarma + GERÇEK süre + GERÇEK waveform YOK. Bunun yerine metin CÜMLELERE bölünür;
 * ◀ önceki / ▶ sonraki CÜMLE ile gezinme. Waveform DEKORATİF: dolu kısım cümle
 * ilerlemesini (kaçıncı cümle) gösterir — saniye/süre DEĞİL (dürüst gösterge).
 *
 * Auto-play VAR: kart açılınca (mount) otomatik 0. cümleden başlar. Kart değişince
 * component remount olur (akis'te key=card.id) → eski durur, yeni otomatik başlar.
 */

/** Dekoratif waveform çubuk sayısı. */
const BAR_SAYISI = 40;
const DALGA_Y = 27;

/** Metni cümlelere böler; çok kısa parçaları (kısaltma vb.) öncekine ekler. */
function cumlelereBol(metin: string): string[] {
  const ham = metin.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) ?? [metin];
  const out: string[] = [];
  for (const p of ham.map((s) => s.trim()).filter(Boolean)) {
    if (out.length > 0 && p.length < 15) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out.length > 0 ? out : [metin];
}

export function TtsBar({
  gorselYolu,
  duzMetin,
  onBitti,
  otomatikSor,
  onIlerleme,
  onCalDurHazir,
  onOynuyor,
  onHizHazir,
  onSarHazir,
}: {
  gorselYolu: string | null;
  /** Genel Kültür konuları: kayıt listesi yerine doğrudan okunacak metin. */
  duzMetin?: string;
  /** Son cümle de okunup anlatım bitince çağrılır (kullanıcı durdurursa ÇAĞRILMAZ). */
  onBitti?: () => void;
  /** GECE KARARI A2 (bayraklı): ilk kartta "otomatik başlasın mı?" bir kez sorulur. */
  otomatikSor?: boolean;
  /** İlerlemeyi dışarı bildir (akış üstteki bar). TTS cümle-tabanlı → gerçek saniye YOK
   *  (kalanSn = null; akış geri sayım göstermez, yalnız bar dolar). */
  onIlerleme?: (oran: number, kalanSn: number | null) => void;
  /** 4 Ara (başkan): kartın altındaki durdur/başlat düğmesi için "çal/durdur" işlevi. */
  onCalDurHazir?: (calDur: (() => void) | null) => void;
  /** Okuyor mu — dışarıdaki düğmenin simgesi buna göre. */
  onOynuyor?: (oynuyor: boolean) => void;
  /** Yeni tema (15 Ara): dışarıdaki hız düğmesi için "sonraki hıza geç" işlevi. */
  onHizHazir?: (degis: (() => void) | null) => void;
  /** Yeni tema: dışarıdaki çubuktan sarma; orana en yakın CÜMLEDEN okur. */
  onSarHazir?: (sar: ((oran: number) => void) | null) => void;
}) {
  const metin = duzMetin ?? sesMetni(gorselYolu) ?? undefined;
  const cumleler = useMemo(() => (metin ? cumlelereBol(metin) : []), [metin]);

  const [aktif, setAktif] = useState(0); // okunan cümle indeksi
  const [oynuyor, setOynuyor] = useState(false);
  // İlerlemeyi dışarı bildir — cümle oranı (aktif/N); saniye geri sayımı yok (kalanSn=null).
  useEffect(() => {
    const N = cumleler.length;
    onIlerleme?.(N > 0 ? Math.min(1, aktif / N) : 0, null);
  }, [aktif, cumleler.length, onIlerleme]);
  const [hizIdx, setHizIdx] = useState(sesHizDurum.idx); // paylaşılan hız (mp3 ile aynı, korunur)
  const [W, setW] = useState(0); // waveform genişliği (onLayout)
  const aktifRef = useRef(0);
  const oynuyorRef = useRef(false);
  const hizRef = useRef<number>(SES_HIZLARI[sesHizDurum.idx]);
  // Her oynat/durdur "nesil"i artırır; eski okumanın onDone'u geç gelirse (seek/stop)
  // nesli tutmadığı için zincirlemez → çakışma olmaz.
  const nesilRef = useRef(0);
  // Akıcı dolgu/playhead oranı (0..1). Cümle okunurken hedefe doğru animasyonla akar.
  const oranAnim = useRef(new Animated.Value(0)).current;

  // Sabit (dekoratif) genlik deseni — gerçek ses genliği DEĞİL.
  const amplitudler = useMemo(
    () =>
      Array.from(
        { length: BAR_SAYISI },
        (_, i) => 0.3 + 0.7 * Math.abs(Math.sin(i * 0.6) * Math.cos(i * 0.27)),
      ),
    [],
  );

  // Dışarıdaki durdur/başlat düğmesi: sabit sarmalayıcı, içi güncel calistirDurdur.
  const calDurRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (!onCalDurHazir) return;
    onCalDurHazir(() => calDurRef.current());
    return () => onCalDurHazir(null);
  }, [onCalDurHazir]);
  const sarRef = useRef<(oran: number) => void>(() => {});
  useEffect(() => {
    if (!onSarHazir) return;
    onSarHazir((x) => sarRef.current(x));
    return () => onSarHazir(null);
  }, [onSarHazir]);
  const hizDegisRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (!onHizHazir) return;
    onHizHazir(() => hizDegisRef.current());
    return () => onHizHazir(null);
  }, [onHizHazir]);
  useEffect(() => {
    onOynuyor?.(oynuyor);
  }, [oynuyor, onOynuyor]);

  // Mount: OTOMATİK başla (kart açılınca ses kendiliğinden çalar, 0. cümleden).
  // Unmount / kart değişimi → okumayı durdur. (oynat hoisted → mount effect'te kullanılır.)
  useEffect(() => {
    // A2: bayraklıda otomatik başlama TERCİHE bağlı (ilk seferde bir kez sorulur).
    let iptal = false;
    if (metin && cumleler.length > 0) {
      void otoBaslatTercihi(!!otomatikSor).then((basla) => {
        if (!iptal && basla) oynat(0);
      });
    }
    return () => {
      iptal = true;
      nesilRef.current += 1;
      oynuyorRef.current = false;
      void Speech.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Akıcı ilerleme: cümle OKUNURKEN playhead/dolgu, o cümlenin başından sonuna
  // TAHMİNİ sürede (karakter sayısı / hız) yumuşakça akar. Gerçek saniye DEĞİL.
  // Durunca olduğu yerde donar; cümle değişince yeni cümlenin başından akar.
  useEffect(() => {
    const N = cumleler.length;
    if (N === 0) return;
    if (oynuyor) {
      oranAnim.setValue(aktif / N);
      const len = cumleler[aktif]?.length ?? 20;
      const sure = Math.min(8000, Math.max(800, ((len / 13) * 1000) / hizRef.current));
      Animated.timing(oranAnim, {
        toValue: (aktif + 1) / N,
        duration: sure,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    } else {
      oranAnim.stopAnimation();
    }
  }, [aktif, oynuyor, cumleler, oranAnim]);

  if (!metin) return null;

  // i. cümleyi oku; bitince (aynı nesilse ve durdurulmadıysa) sonrakine zincirle.
  function cumleOku(i: number, nesil: number) {
    // Savunma: geçersiz/sınır-dışı indeks (cumleler[i] undefined) → okuma yok, çökme yok.
    const cumle = cumleler[i];
    if (cumle === undefined) return;
    aktifRef.current = i;
    setAktif(i);
    Speech.speak(cumle, {
      language: 'tr-TR',
      rate: hizRef.current, // canlı hız (sonraki cümle yeni hızla okunur)
      onDone: () => {
        if (nesil !== nesilRef.current || !oynuyorRef.current) return;
        const sonraki = i + 1;
        if (sonraki < cumleler.length) {
          cumleOku(sonraki, nesil);
        } else {
          oynuyorRef.current = false;
          setOynuyor(false);
          onBitti?.();
        }
      },
      onStopped: () => {},
      onError: () => {
        if (nesil !== nesilRef.current) return;
        oynuyorRef.current = false;
        setOynuyor(false);
      },
    });
  }

  // Verilen cümleden oynatmaya başla (önce mevcut okumayı kes, nesli artır).
  function oynat(i: number) {
    if (cumleler[i] === undefined) return; // geçersiz indeks → "oynuyor"a düşme
    nesilRef.current += 1;
    const nesil = nesilRef.current;
    void Speech.stop();
    oynuyorRef.current = true;
    setOynuyor(true);
    cumleOku(i, nesil);
  }

  function durdur() {
    nesilRef.current += 1; // mevcut zinciri geçersiz kıl
    oynuyorRef.current = false;
    setOynuyor(false);
    void Speech.stop();
  }

  function calistirDurdur() {
    if (oynuyorRef.current) durdur();
    else oynat(aktifRef.current); // durduğu cümleden devam
  }
  calDurRef.current = calistirDurdur;
  hizDegisRef.current = hizDegis;
  sarRef.current = (x) => {
    const i = Math.max(0, Math.min(cumleler.length - 1, Math.floor(x * cumleler.length)));
    if (i !== aktifRef.current || !oynuyorRef.current) oynat(i);
  };

  // Seek: her zaman yeni CÜMLEDEN sesli oynat (kaçırılan yeri duy).
  function sar(delta: number) {
    const yeni = Math.min(cumleler.length - 1, Math.max(0, aktifRef.current + delta));
    oynat(yeni);
  }

  // Waveform'a dokun → o orana en yakın CÜMLEDEN başlat (saniye değil, cümle hassasiyeti).
  function dalgaDokun(e: GestureResponderEvent) {
    const N = cumleler.length;
    if (W <= 0 || N === 0) return;
    // locationX bazı web olaylarında undefined olabilir → NaN clamp'leri geçer,
    // cumleler[NaN] undefined olup çökerdi. finite değilse hiçbir şey yapma.
    const lx = e.nativeEvent.locationX;
    if (!Number.isFinite(lx)) return;
    const o = Math.min(1, Math.max(0, lx / W));
    const i = Math.max(0, Math.min(N - 1, Math.floor(o * N)));
    oynat(i);
  }

  function hizDegis() {
    const yeni = (hizIdx + 1) % SES_HIZLARI.length;
    setHizIdx(yeni);
    hizRef.current = SES_HIZLARI[yeni];
    sesHizDurum.idx = yeni; // seçimi paylaş (mp3 + sonraki kartlar aynı hız)
  }

  const olc = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && w !== W) setW(w);
  };

  const ilkCumle = aktif === 0;
  const sonCumle = aktif >= cumleler.length - 1;
  const barW = W > 0 ? (W / BAR_SAYISI) * 0.55 : 0;
  // Animasyonlu dolu genişliği / playhead konumu (oranAnim 0..1 → 0..W).
  const doluGenislik = oranAnim.interpolate({ inputRange: [0, 1], outputRange: [0, W] });

  return (
    <View style={styles.panel}>
      {/* Başlık YOK — "Sesli Anlatım" etiketi sekme butonunda (çift başlık kaldırıldı). */}
      {/* DEKORATİF waveform (gerçek ses genliği değil; dolu = cümle ilerlemesi).
          Dokun → o orana en yakın cümleden başlar (saniye değil, CÜMLE hassasiyeti). */}
      <Pressable style={styles.dalgaSar} onLayout={olc} onPress={dalgaDokun} accessibilityLabel="Cümleye atla">
        {W > 0 ? (
          <>
            {/* Sönük taban çubukları */}
            <Svg width={W} height={DALGA_Y} style={StyleSheet.absoluteFill} pointerEvents="none">
              {amplitudler.map((a, i) => {
                const cx = (i + 0.5) * (W / BAR_SAYISI);
                const bh = a * DALGA_Y * 0.86;
                return (
                  <Rect
                    key={i}
                    x={cx - barW / 2}
                    y={(DALGA_Y - bh) / 2}
                    width={barW}
                    height={bh}
                    rx={barW / 2}
                    fill={Palette.kartMetinIkincil}
                    opacity={0.3}
                  />
                );
              })}
            </Svg>
            {/* Dolu (altın) çubuklar — animasyonlu genişlikle soldan açılır (akıcı) */}
            <Animated.View
              pointerEvents="none"
              style={[styles.doluKatman, { width: doluGenislik }]}>
              <Svg width={W} height={DALGA_Y}>
                {amplitudler.map((a, i) => {
                  const cx = (i + 0.5) * (W / BAR_SAYISI);
                  const bh = a * DALGA_Y * 0.86;
                  return (
                    <Rect
                      key={i}
                      x={cx - barW / 2}
                      y={(DALGA_Y - bh) / 2}
                      width={barW}
                      height={bh}
                      rx={barW / 2}
                      fill={Palette.altinAcik2}
                    />
                  );
                })}
              </Svg>
            </Animated.View>
            {/* Playhead — akıcı çizgi + üstte nokta */}
            <Animated.View
              pointerEvents="none"
              style={[styles.playheadCizgi, { transform: [{ translateX: doluGenislik }] }]}
            />
            <Animated.View
              pointerEvents="none"
              style={[styles.playheadNokta, { transform: [{ translateX: doluGenislik }] }]}
            />
          </>
        ) : null}
      </Pressable>

      {/* Tek satır (kompakt): cümle sayacı (dürüst — süre/saat YOK) + legend */}
      <View style={styles.altSatir}>
        <AppText variant="etiket" bold color="kartMetinAcik">
          Cümle {aktif + 1} / {cumleler.length}
        </AppText>
        <View style={styles.legend}>
          <View style={[styles.lgNokta, { backgroundColor: Palette.altinAcik2 }]} />
          <AppText variant="etiket" color="kartMetinIkincil">
            Dinlenen
          </AppText>
          <View style={[styles.lgNokta, styles.lgNoktaGri]} />
          <AppText variant="etiket" color="kartMetinIkincil">
            Kalan
          </AppText>
        </View>
      </View>

      {/* Kontroller: ◀ önceki cümle · büyük dur/devam · ▶ sonraki cümle · hız */}
      <View style={styles.kontroller}>
        <Pressable
          onPress={() => sar(-1)}
          disabled={ilkCumle && !oynuyor}
          style={({ pressed }) => [styles.yan, pressed && styles.pressed, ilkCumle && !oynuyor && styles.pasif]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Önceki cümle">
          <MaterialCommunityIcons name="skip-previous" size={22} color={Palette.kartMetinAcik} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.oynat, pressed && styles.pressed]}
          onPress={calistirDurdur}
          accessibilityRole="button"
          accessibilityLabel={oynuyor ? 'Sesli anlatımı durdur' : 'Sesli anlatımı dinle'}>
          <MaterialCommunityIcons
            name={oynuyor ? 'pause' : 'play'}
            size={26}
            color={Palette.lacivert}
          />
        </Pressable>

        <Pressable
          onPress={() => sar(1)}
          disabled={sonCumle}
          style={({ pressed }) => [styles.yan, pressed && styles.pressed, sonCumle && styles.pasif]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Sonraki cümle">
          <MaterialCommunityIcons name="skip-next" size={22} color={Palette.kartMetinAcik} />
        </Pressable>

        <Pressable
          onPress={hizDegis}
          style={({ pressed }) => [styles.hizBtn, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Okuma hızı">
          <AppText variant="kucuk" bold color="altinAcik2">
            {SES_HIZLARI[hizIdx]}x
          </AppText>
          <AppText variant="etiket" color="kartMetinIkincil">
            HIZ
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: Palette.kartPanelKoyu,
    borderColor: Palette.kartKenarKoyu,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    gap: Spacing.one,
    marginTop: Spacing.two,
  },
  dalgaSar: {
    width: '100%',
    height: DALGA_Y,
  },
  doluKatman: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: DALGA_Y,
    overflow: 'hidden',
  },
  playheadCizgi: {
    position: 'absolute',
    left: -1,
    top: 0,
    width: 2,
    height: DALGA_Y,
    borderRadius: 1,
    backgroundColor: Palette.altinAcik2,
  },
  playheadNokta: {
    position: 'absolute',
    left: -3.5,
    top: -2,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Palette.altinAcik2,
  },
  altSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  lgNokta: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 2,
  },
  lgNoktaGri: {
    backgroundColor: Palette.kartMetinIkincil,
    opacity: 0.4,
    marginLeft: Spacing.two,
  },
  kontroller: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  yan: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oynat: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Palette.altin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hizBtn: {
    width: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pasif: {
    opacity: 0.3,
  },
  pressed: {
    opacity: 0.85,
  },
});
