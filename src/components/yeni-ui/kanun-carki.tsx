/**
 * KANUN TOPU (yeni açık tema, başkan isteği 13 Ara 2026: "rulet silahının yuvası gibi, 3D").
 *
 * Önden görülen altı yuvalı tabanca topu. Mavi çelik gövde, kenarda oluklar, kalınlık (arka disk),
 * ortada mil; yuvalarda pirinç fişek dipleri ve üstlerinde kanun numarası. Tepedeki yuva namlu
 * hizasında (altın çerçeve) = seçili kanun.
 *
 * Çevirme: parmak topun etrafında daire çizer, top parmağın AÇISINI birebir izler. Bırakınca açısal
 * hızla savrulur, sert yayla yuvaya "klak" diye oturur. Her yuva geçişinde çıt + titreşim ve
 * seçim ANINDA bildirilir (alttaki kart beklemeden değişir).
 *
 * Yuva sayısı 6, kanun sayısı daha fazla: yuva içerikleri seçili kanuna göre kaydırılır (tepe = seçili,
 * saat yönünde +1, +2, +3; ters yönde −1, −2). Listenin uçlarında yuvalar boş kalır (gerçek top gibi).
 * Not: gerçek 3D eğim (rotateX) KULLANILMAZ; iOS'ta katman kesilmesi yapıyor (13 Ara kaydı).
 * Derinlik çizimle verilir: arka disk (kalınlık), sabit ışık, iç gölgeli yuvalar.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Modal, Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Reanimated, {
  cancelAnimation,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, LinearGradient as SvgLG, Path, RadialGradient, Stop } from 'react-native-svg';

import { Bas, Yazi } from './ortak';

/** no: kanunun TAM listedeki sıra numarası (aramada süzülse de değişmez). Yoksa sıradaki yeri. */
export type CarkKanun = { id: number; ad: string; yuzde: number; no?: number };

const YUVA = 6;
const ADIM = 360 / YUVA; // derece
// Çizim viewBox ölçüleri (300 birimlik kare, altta kalınlık için +22).
const VB = 300;
const KALINLIK = 22;
const MERKEZ = 150;
const DIS_R = 140;
const HALKA_R = 84; // yuva merkezlerinin yarıçapı
const YUVA_R = 35;

/** Çark sesi kapalı mı (kullanıcı seçimi, kalıcı). */
const SES_ANAHTAR = 'cark_ses_kapali';
let sesKapaliBellek: boolean | null = null;

function useCarkSesKapali(): [boolean, () => void] {
  const [kapali, setKapali] = useState(sesKapaliBellek ?? false);
  useEffect(() => {
    if (sesKapaliBellek !== null) return;
    AsyncStorage.getItem(SES_ANAHTAR)
      .then((v) => {
        sesKapaliBellek = v === '1';
        setKapali(sesKapaliBellek);
      })
      .catch(() => {});
  }, []);
  const degistir = () => {
    const yeni = !kapali;
    sesKapaliBellek = yeni;
    setKapali(yeni);
    AsyncStorage.setItem(SES_ANAHTAR, yeni ? '1' : '0').catch(() => {});
  };
  return [kapali, degistir];
}

/** "Çıt" sesi: küçük oynatıcı havuzu. */
function useTikSesi() {
  const havuz = useRef<AudioPlayer[]>([]);
  const sira = useRef(0);
  useEffect(() => {
    try {
      for (let i = 0; i < 4; i++) {
        const p = createAudioPlayer(require('../../../assets/ui/cark-tik.wav'));
        p.volume = 0.55;
        havuz.current.push(p);
      }
    } catch {
      // Ses açılamazsa top sessiz döner.
    }
    const liste = havuz.current;
    return () => {
      for (const p of liste) {
        try {
          p.remove();
        } catch {}
      }
      havuz.current = [];
    };
  }, []);
  return () => {
    if (sesKapaliBellek) return;
    const liste = havuz.current;
    if (liste.length === 0) return;
    const p = liste[sira.current++ % liste.length];
    try {
      void p.seekTo(0);
      p.play();
    } catch {}
  };
}

/** Topun dönen gövdesi (çelik, oluklar, boş yuva delikleri, mil). */
function Govde() {
  const oluklar = [];
  const delikler = [];
  for (let k = 0; k < YUVA; k++) {
    const a = k * ADIM;
    oluklar.push(
      <G key={`o${k}`} rotation={a + ADIM / 2} origin={`${MERKEZ}, ${MERKEZ}`}>
        <Ellipse cx={MERKEZ} cy={MERKEZ - 136} rx={13} ry={26} fill="url(#oluk)" clipPath="url(#govdeKes)" />
      </G>,
    );
    const r = (a * Math.PI) / 180;
    const x = MERKEZ + HALKA_R * Math.sin(r);
    const y = MERKEZ - HALKA_R * Math.cos(r);
    delikler.push(
      <G key={`d${k}`}>
        <Circle cx={x} cy={y} r={YUVA_R + 3} fill="url(#pah)" />
        <Circle cx={x} cy={y} r={YUVA_R} fill="url(#delik)" />
      </G>,
    );
  }
  return (
    <>
      <Defs>
        <ClipPath id="govdeKes">
          <Circle cx={MERKEZ} cy={MERKEZ} r={DIS_R} />
        </ClipPath>
      </Defs>
      <Circle cx={MERKEZ} cy={MERKEZ} r={DIS_R} fill="url(#celik)" />
      <Circle cx={MERKEZ} cy={MERKEZ} r={DIS_R - 6} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth={2} />
      {oluklar}
      {delikler}
      <Circle cx={MERKEZ} cy={MERKEZ} r={24} fill="url(#mil)" />
      <Circle cx={MERKEZ} cy={MERKEZ} r={9} fill="#0A0F18" />
      <Circle cx={MERKEZ - 3} cy={MERKEZ - 3} r={3} fill="rgba(255,255,255,0.35)" />
    </>
  );
}

/** Bir yuvadaki fişek dibi (dik durur, yalnız konumu döner). */
function Fisek({
  k,
  aci,
  olcek,
  no,
  secili,
}: {
  k: number;
  aci: SharedValue<number>;
  olcek: number;
  no: number | null;
  secili: boolean;
}) {
  const boy = (YUVA_R - 5) * 2 * olcek;
  const stil = useAnimatedStyle(() => {
    const r = ((aci.value + k * ADIM) * Math.PI) / 180;
    return {
      transform: [
        { translateX: (MERKEZ + HALKA_R * Math.sin(r)) * olcek - boy / 2 },
        { translateY: (MERKEZ - HALKA_R * Math.cos(r)) * olcek - boy / 2 },
      ],
    };
  });
  if (no === null) return null;
  return (
    <Reanimated.View pointerEvents="none" style={[st.fisekKap, { width: boy, height: boy }, stil]}>
      <LinearGradient
        colors={['#FFF1C2', '#E2B048', '#A87C14', '#6E4F08']}
        locations={[0, 0.35, 0.75, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={[st.fisek, { borderRadius: boy / 2 }]}>
        <View style={[st.fisekIc, { borderRadius: boy / 2 }]}>
          <Yazi boyut={secili ? 19 : 16} agirlik="cokKalin" renk="#2A1C02" style={st.fisekNo}>
            {no}
          </Yazi>
        </View>
      </LinearGradient>
    </Reanimated.View>
  );
}

const ISIM_SATIR = 66;
/** İsim sütununun üstündeki "Konular" başlığının yüksekliği. */
const BASLIK_YUK = 26;
const LISTE_SATIR = 68;

/** Bir isim satırı: topun açısına göre kayar, ortadan uzaklaştıkça söner ve küçülür. */
function IsimSatiri({
  i,
  k,
  aci,
  orta,
  secili,
  onSec,
}: {
  i: number;
  k: CarkKanun;
  aci: SharedValue<number>;
  orta: number;
  secili: boolean;
  onSec: (i: number) => void;
}) {
  const stil = useAnimatedStyle(() => {
    const d = i + aci.value / ADIM; // 0 = ortada
    const m = Math.abs(d);
    return {
      // Soluk satır yok: önceki/seçili/sonraki tam okunur, daha uzaktakiler görünmez.
      opacity: m <= 1.05 ? 1 : Math.max(0, 1 - (m - 1.05) * 3),
      transform: [{ translateY: orta - ISIM_SATIR / 2 + d * ISIM_SATIR }],
    };
  });
  return (
    <Reanimated.View style={[st.isimSatir, { height: ISIM_SATIR }, stil]}>
      <Pressable onPress={() => onSec(i)} style={st.isimBas} accessibilityRole="button" accessibilityLabel={`${k.no ?? i + 1}. ${k.ad}`}>
        <Yazi boyut={13} agirlik="cokKalin" renk={secili ? '#0B1F3A' : '#1B2A4A'} numberOfLines={3} style={{ lineHeight: 17 }}>
          <Yazi boyut={13} agirlik="cokKalin" renk="#B88917">
            {k.no ?? i + 1}.{' '}
          </Yazi>
          {k.ad}
        </Yazi>
      </Pressable>
    </Reanimated.View>
  );
}

/** Topun sağındaki isim sütunu: seçili ortada, öncekiler üstte, sonrakiler altta. Kaydırınca top döner. */
function IsimSutunu({
  kanunlar,
  aci,
  yuk,
  secili,
  onSec,
  onDokunma,
  oturt,
  sesKapali,
  onSes,
}: {
  sesKapali: boolean;
  onSes: () => void;
  kanunlar: CarkKanun[];
  aci: SharedValue<number>;
  yuk: number;
  secili: number;
  onSec: (i: number) => void;
  onDokunma: (a: boolean) => void;
  oturt: (hedef: number, hiz?: number) => void;
}) {
  const n = kanunlar.length;
  const bas = useSharedValue(0);
  // Üstte sabit "Konular" başlığı; isim alanı topun boyunda kalır (başlık topun üstüne taşar).
  const sutunYuk = yuk;
  const orta = sutunYuk / 2;
  const surukle = Gesture.Pan()
    .activeOffsetY([-6, 6])
    .onBegin(() => {
      cancelAnimation(aci);
      bas.value = aci.value;
      runOnJS(onDokunma)(true);
    })
    .onUpdate((e) => {
      // Yukarı çekince sonraki kanunlar gelir (açı azalır).
      let yeni = bas.value + (e.translationY / ISIM_SATIR) * ADIM;
      const enAz = -(n - 1) * ADIM;
      if (yeni > 0) yeni *= 0.3;
      if (yeni < enAz) yeni = enAz + (yeni - enAz) * 0.3;
      aci.value = yeni;
    })
    .onEnd((e) => {
      const w = (e.velocityY / ISIM_SATIR) * ADIM;
      const tahmin = aci.value + w * 0.2;
      oturt(Math.round(-tahmin / ADIM), w);
    })
    .onFinalize(() => {
      runOnJS(onDokunma)(false);
    });
  return (
    <View style={st.sutunKap}>
      <View style={[st.sutunBaslik, { height: BASLIK_YUK }]}>
        <Yazi boyut={15} agirlik="cokKalin" renk="#6E6047" style={st.sutunBaslikYazi}>
          Konular
        </Yazi>
        <Pressable
          onPress={onSes}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={sesKapali ? 'Çark sesini aç' : 'Çark sesini kapat'}
          style={st.sesDugme}>
          <MaterialCommunityIcons name={sesKapali ? 'volume-off' : 'volume-high'} size={20} color="#6E6047" />
        </Pressable>
      </View>
      <GestureDetector gesture={surukle}>
        <View style={[st.sutun, { height: sutunYuk }]}>
          <View pointerEvents="none" style={[st.sutunBant, { top: orta - ISIM_SATIR / 2, height: ISIM_SATIR }]} />
          {kanunlar.map((k, i) =>
            Math.abs(i - secili) > 4 ? null : (
              <IsimSatiri key={k.id} i={i} k={k} aci={aci} orta={orta} secili={i === secili} onSec={onSec} />
            ),
          )}
        </View>
      </GestureDetector>
    </View>
  );
}

export function KanunCarki({
  kanunlar,
  secili,
  onSecim,
  onDokunma,
}: {
  kanunlar: CarkKanun[];
  secili: number;
  /** Seçili kanun değiştiği AN çağrılır (çevirirken her yuva geçişinde). */
  onSecim: (i: number) => void;
  /** Parmak topa değince true, kalkınca false (sayfa kaydırmasını durdurmak için). */
  onDokunma?: (aktif: boolean) => void;
}) {
  const { width, height: ekranYuk } = useWindowDimensions();
  // Top solda, isim sütunu sağda: top ekranın yarısı kadar.
  const cap = Math.min(Math.round((width - 40) * 0.46), 210);
  const olcek = cap / VB;
  const n = kanunlar.length;
  const enAz = -(n - 1) * ADIM; // en son kanun tepede

  // Açı (derece, saat yönü +). Kanun i tepedeyken aci = −i·60.
  // Açılışta top hafifçe sallanır: çevrilebilir olduğu anlaşılsın.
  const aci = useSharedValue(-secili * ADIM + 22);
  const oncekiAci = useSharedValue(0);
  const tik = useTikSesi();
  const [sesKapali, sesDegistir] = useCarkSesKapali();
  const [taban, setTaban] = useState(secili);
  const sonSecim = useRef(secili);
  // Dönerken bildirdiğimiz seçimler: ekran bir adım geriden gelirse bunlar 'dış seçim' sayılmaz.
  const bildirilen = useRef(new Map<number, number>());
  const [listeAcik, setListeAcik] = useState(false);

  const gecis = (i: number) => {
    tik();
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
    setTaban(i);
    if (i !== sonSecim.current) {
      sonSecim.current = i;
      bildirilen.current.set(i, Date.now());
      onSecim(i);
    }
  };
  const klak = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
  };
  const dokunma = (a: boolean) => onDokunma?.(a);
  const listeAc = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setListeAcik(true);
  };

  const yay = { damping: 24, stiffness: 420, mass: 0.7 };

  const yuvayaOtur = (hedef: number, hiz = 0) => {
    'worklet';
    const t = Math.max(0, Math.min(n - 1, hedef));
    aci.value = withSpring(-t * ADIM, { ...yay, velocity: hiz }, (bitti) => {
      if (bitti) runOnJS(klak)();
    });
  };

  useEffect(() => {
    aci.value = withSpring(-secili * ADIM, { damping: 9, stiffness: 260, mass: 0.6 });
    // yalnız ilk açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Dışarıdan seçim değişirse (liste yenilendi) topu oraya çevir.
  useEffect(() => {
    const t = bildirilen.current.get(secili);
    const bayat = t !== undefined && Date.now() - t < 4000;
    if (secili !== sonSecim.current && !bayat) {
      sonSecim.current = secili;
      setTaban(secili);
      aci.value = withSpring(-secili * ADIM, yay);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili]);

  // Her yuva geçişi → çıt + titreşim + seçim (anında).
  useAnimatedReaction(
    () => Math.max(0, Math.min(n - 1, Math.round(-aci.value / ADIM))),
    (simdi, once) => {
      if (once !== null && simdi !== once) runOnJS(gecis)(simdi);
    },
  );

  const merkezPx = MERKEZ * olcek;
  const cevir = Gesture.Pan()
    .minDistance(6)
    .onBegin((e) => {
      cancelAnimation(aci);
      oncekiAci.value = (Math.atan2(e.x - merkezPx, -(e.y - merkezPx)) * 180) / Math.PI;
      runOnJS(dokunma)(true);
    })
    .onUpdate((e) => {
      const a = (Math.atan2(e.x - merkezPx, -(e.y - merkezPx)) * 180) / Math.PI;
      let d = a - oncekiAci.value;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      oncekiAci.value = a;
      let yeni = aci.value + d;
      // Uçlarda direnç.
      if (yeni > 0) yeni = aci.value + d * 0.3;
      if (yeni < enAz) yeni = aci.value + d * 0.3;
      aci.value = yeni;
    })
    .onEnd((e) => {
      const rx = e.x - merkezPx;
      const ry = e.y - merkezPx;
      const r2 = Math.max(400, rx * rx + ry * ry);
      const w = (((rx * e.velocityY - ry * e.velocityX) / r2) * 180) / Math.PI; // derece/sn, saat yönü +
      const tahmin = aci.value + w * 0.22;
      yuvayaOtur(Math.round(-tahmin / ADIM), w);
    })
    .onFinalize(() => {
      runOnJS(dokunma)(false);
    });

  // Bir yuvaya dokununca o yuva tepeye gelir.
  const dokun = Gesture.Tap().onEnd((e) => {
    const rx = e.x - merkezPx;
    const ry = e.y - merkezPx;
    const r = Math.sqrt(rx * rx + ry * ry) / olcek;
    if (Math.abs(r - HALKA_R) > YUVA_R + 8) return;
    const a = (Math.atan2(rx, -ry) * 180) / Math.PI;
    const d = Math.round(a / ADIM);
    if (d === 0) return;
    const simdi = Math.round(-aci.value / ADIM);
    yuvayaOtur(simdi + d);
  });

  // Basılı tutunca bütün kanunların listesi açılır.
  const uzun = Gesture.LongPress()
    .minDuration(450)
    .onStart(() => {
      runOnJS(listeAc)();
    });

  const hareket = Gesture.Race(cevir, uzun, dokun);

  const govdeStil = useAnimatedStyle(() => ({ transform: [{ rotate: `${aci.value}deg` }] }));

  // Yuva k'nin gösterdiği kanun: tepe = taban, saat yönünde +1..+3, ters yönde −1..−2.
  const yuvaKanun = (k: number) => {
    let d = (((k - taban) % YUVA) + YUVA) % YUVA;
    if (d > 3) d -= YUVA;
    const i = taban + d;
    return i >= 0 && i < n ? i : null;
  };

  const adimAt = (yon: number) => {
    const t = Math.max(0, Math.min(n - 1, sonSecim.current + yon));
    aci.value = withSpring(-t * ADIM, yay, (bitti) => {
      if (bitti) runOnJS(klak)();
    });
  };

  const yuk = (VB + KALINLIK) * olcek;

  /** Listeden / isim sütunundan seçilen kanuna top dönerek gelir (geçtiği her yuvada çıt). */
  const kanunaCevir = (i: number) => {
    const t = Math.max(0, Math.min(n - 1, i));
    const uzak = Math.abs(t - sonSecim.current);
    aci.value = withSpring(
      -t * ADIM,
      uzak > 2 ? { damping: 26, stiffness: 90, mass: 0.8 } : yay,
      (bitti) => {
        if (bitti) runOnJS(klak)();
      },
    );
  };

  return (
    <View style={st.kap}>
      <View style={st.sira}>
        <GestureDetector gesture={hareket}>
          <View style={{ width: cap, height: yuk }}>
            {/* Zemin gölgesi + kalınlık (arka disk) — sabit. */}
            <Svg width={cap} height={yuk} viewBox={`0 0 ${VB} ${VB + KALINLIK}`} style={StyleSheet.absoluteFill}>
              <Defs>
                <RadialGradient id="zemin" cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor="#0B1F3A" stopOpacity="0.45" />
                  <Stop offset="1" stopColor="#0B1F3A" stopOpacity="0" />
                </RadialGradient>
                <SvgLG id="yan" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#0A1220" />
                  <Stop offset="0.3" stopColor="#2C3E5E" />
                  <Stop offset="0.55" stopColor="#4A6088" />
                  <Stop offset="0.8" stopColor="#1C2A44" />
                  <Stop offset="1" stopColor="#070C16" />
                </SvgLG>
              </Defs>
              <Ellipse cx={MERKEZ} cy={MERKEZ + KALINLIK + 8} rx={DIS_R + 6} ry={DIS_R - 10} fill="url(#zemin)" />
              <Circle cx={MERKEZ} cy={MERKEZ + KALINLIK} r={DIS_R} fill="url(#yan)" />
              {/* Arka diskte de oluk izleri: kalınlık hissi. */}
              <Path
                d={`M ${MERKEZ - DIS_R} ${MERKEZ} L ${MERKEZ - DIS_R} ${MERKEZ + KALINLIK} M ${MERKEZ + DIS_R} ${MERKEZ} L ${MERKEZ + DIS_R} ${MERKEZ + KALINLIK}`}
                stroke="#05080E"
                strokeWidth={1}
              />
            </Svg>

            {/* Dönen gövde. */}
            <Reanimated.View style={[{ width: cap, height: cap }, govdeStil]}>
              <Svg width={cap} height={cap} viewBox={`0 0 ${VB} ${VB}`}>
                <Defs>
                  <RadialGradient id="celik" cx="38%" cy="32%" r="75%">
                    <Stop offset="0" stopColor="#8A9CBF" />
                    <Stop offset="0.35" stopColor="#4C6189" />
                    <Stop offset="0.75" stopColor="#22314F" />
                    <Stop offset="1" stopColor="#0C1424" />
                  </RadialGradient>
                  <SvgLG id="oluk" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#060B14" />
                    <Stop offset="0.5" stopColor="#1A2740" />
                    <Stop offset="1" stopColor="#5D7298" />
                  </SvgLG>
                  <RadialGradient id="delik" cx="50%" cy="50%" r="50%">
                    <Stop offset="0" stopColor="#000000" />
                    <Stop offset="0.75" stopColor="#05080E" />
                    <Stop offset="1" stopColor="#2A3550" />
                  </RadialGradient>
                  <SvgLG id="pah" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#0A1220" />
                    <Stop offset="1" stopColor="#9DB0D2" />
                  </SvgLG>
                  <RadialGradient id="mil" cx="40%" cy="35%" r="65%">
                    <Stop offset="0" stopColor="#C9D4E8" />
                    <Stop offset="0.5" stopColor="#6A7DA2" />
                    <Stop offset="1" stopColor="#1A2540" />
                  </RadialGradient>
                </Defs>
                <Govde />
              </Svg>
            </Reanimated.View>

            {/* Fişek dipleri (dik durur, topla birlikte konum değiştirir). */}
            {Array.from({ length: YUVA }, (_, k) => {
              const i = yuvaKanun(k);
              return (
                <Fisek
                  key={k}
                  k={k}
                  aci={aci}
                  olcek={olcek}
                  no={i === null ? null : (kanunlar[i]?.no ?? i + 1)}
                  secili={i === taban}
                />
              );
            })}

            {/* Sabit ışık (metal döner, ışık dönmez) + namlu hizası. */}
            <Svg
              pointerEvents="none"
              width={cap}
              height={cap}
              viewBox={`0 0 ${VB} ${VB}`}
              style={StyleSheet.absoluteFill}>
              <Defs>
                <SvgLG id="parlama" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.38" />
                  <Stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" />
                </SvgLG>
              </Defs>
              <Circle cx={MERKEZ} cy={MERKEZ} r={DIS_R} fill="url(#parlama)" />
              <Circle cx={MERKEZ} cy={MERKEZ} r={DIS_R} fill="none" stroke="#0A1220" strokeWidth={2} />
              <Circle
                cx={MERKEZ}
                cy={MERKEZ - HALKA_R}
                r={YUVA_R + 6}
                fill="none"
                stroke="#F6D98A"
                strokeWidth={4}
              />
              <Circle
                cx={MERKEZ}
                cy={MERKEZ - HALKA_R}
                r={YUVA_R + 10}
                fill="none"
                stroke="rgba(246,217,138,0.35)"
                strokeWidth={3}
              />
              {/* Namlu işareti (tepede altın üçgen). */}
              <Path
                d={`M ${MERKEZ - 12} 0 L ${MERKEZ + 12} 0 L ${MERKEZ} 14 Z`}
                fill="#F6D98A"
                stroke="#8A5A12"
                strokeWidth={1}
              />
            </Svg>
          </View>
        </GestureDetector>

        <IsimSutunu
          kanunlar={kanunlar}
          aci={aci}
          yuk={yuk}
          secili={taban}
          onSec={kanunaCevir}
          onDokunma={dokunma}
          oturt={yuvayaOtur}
          sesKapali={sesKapali}
          onSes={sesDegistir}
        />
      </View>
      <View style={st.kontrol}>
        <Bas
          onPress={() => adimAt(-1)}
          disabled={secili <= 0}
          accessibilityRole="button"
          accessibilityLabel="Önceki kanun"
          style={[st.kucukDugme, secili <= 0 && st.pasif]}>
          <MaterialCommunityIcons name="rotate-left" size={20} color="#0B1F3A" />
        </Bas>
        <Bas
          onPress={listeAc}
          accessibilityRole="button"
          accessibilityLabel="Bütün kanunların listesini aç"
          style={st.listeDugme}>
          <MaterialCommunityIcons name="format-list-numbered" size={20} color="#FFFFFF" />
          <Yazi boyut={14} agirlik="cokKalin" renk="#FFFFFF">
            Tüm kanunlar ({n})
          </Yazi>
        </Bas>
        <Bas
          onPress={() => adimAt(1)}
          disabled={secili >= n - 1}
          accessibilityRole="button"
          accessibilityLabel="Sonraki kanun"
          style={[st.kucukDugme, secili >= n - 1 && st.pasif]}>
          <MaterialCommunityIcons name="rotate-right" size={20} color="#0B1F3A" />
        </Bas>
      </View>

      <Modal visible={listeAcik} transparent animationType="slide" onRequestClose={() => setListeAcik(false)}>
        <Pressable style={st.perde} onPress={() => setListeAcik(false)} accessibilityLabel="Listeyi kapat" />
        <View style={[st.sayfa, { maxHeight: ekranYuk * 0.8 }]}>
          <View style={st.tutamac} />
          <View style={st.sayfaUst}>
            <Yazi boyut={18} agirlik="cokKalin" renk="#0B1F3A">
              Tüm kanunlar · {n}
            </Yazi>
            <Pressable onPress={() => setListeAcik(false)} hitSlop={12} accessibilityRole="button" accessibilityLabel="Kapat">
              <MaterialCommunityIcons name="close" size={24} color="#0B1F3A" />
            </Pressable>
          </View>
          <FlatList
            data={kanunlar}
            keyExtractor={(k) => String(k.id)}
            initialScrollIndex={Math.max(0, taban - 3)}
            getItemLayout={(_, i) => ({ length: LISTE_SATIR, offset: LISTE_SATIR * i, index: i })}
            renderItem={({ item, index }) => {
              const aktif = index === taban;
              return (
                <Pressable
                  onPress={() => {
                    setListeAcik(false);
                    kanunaCevir(index);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.no ?? index + 1}. ${item.ad}, yüzde ${item.yuzde}`}
                  style={[st.listeSatir, aktif && st.listeSatirAktif]}>
                  <View style={[st.listeNo, aktif && st.listeNoAktif]}>
                    <Yazi boyut={13} agirlik="cokKalin" renk={aktif ? '#FFFFFF' : '#8A5A12'}>
                      {item.no ?? index + 1}
                    </Yazi>
                  </View>
                  <Yazi boyut={14} agirlik="kalin" renk="#0B1F3A" numberOfLines={3} style={st.listeAd}>
                    {item.ad}
                  </Yazi>
                  <Yazi boyut={13} agirlik="cokKalin" renk={item.yuzde >= 100 ? '#2E7D32' : '#8A5A12'}>
                    %{item.yuzde}
                  </Yazi>
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
}

const st = StyleSheet.create({
  kap: { alignItems: 'center', gap: 6 },
  sira: { flexDirection: 'row', alignItems: 'flex-end', alignSelf: 'stretch', gap: 8 },
  yanDugme: {
    width: 42,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    gap: 2,
    backgroundColor: '#F3E7C1',
    borderWidth: 1,
    borderColor: '#C9A227',
  },
  pasif: { opacity: 0.35 },
  fisekKap: { position: 'absolute', left: 0, top: 0 },
  fisek: {
    flex: 1,
    padding: 4,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 3,
    shadowOffset: { width: 1, height: 2 },
    elevation: 3,
  },
  fisekIc: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(110,79,8,0.7)',
    backgroundColor: 'rgba(255,241,194,0.18)',
  },
  fisekNo: { textAlign: 'center' },
  sutunKap: { flex: 1 },
  sutunBaslik: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10 },
  sesDugme: { padding: 2 },
  sutunBaslikYazi: { letterSpacing: 0.3 },
  sutun: { overflow: 'hidden' },
  sutunBant: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderRadius: 12,
    backgroundColor: '#F3E7C1',
    borderWidth: 1.5,
    borderColor: '#C9A227',
  },
  sutunSolma: { position: 'absolute', left: 0, right: 0, height: 40 },
  isimSatir: { position: 'absolute', left: 0, right: 0, top: 0, justifyContent: 'center' },
  isimBas: { flex: 1, justifyContent: 'center', paddingHorizontal: 10 },
  kontrol: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  kucukDugme: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3E7C1',
    borderWidth: 1,
    borderColor: '#C9A227',
  },
  listeDugme: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: '#0B1F3A',
  },
  perde: { flex: 1, backgroundColor: 'rgba(11,31,58,0.45)' },
  sayfa: {
    backgroundColor: '#FFFCF5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 28,
  },
  tutamac: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: '#E7DCC7', marginTop: 8 },
  sayfaUst: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  listeSatir: {
    height: LISTE_SATIR,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EFE6D6',
  },
  listeSatirAktif: { backgroundColor: '#F3E7C1' },
  listeNo: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#C9A227',
  },
  listeNoAktif: { backgroundColor: '#0B1F3A', borderColor: '#0B1F3A' },
  listeAd: { flex: 1, lineHeight: 18 },
});
