/**
 * KANUN MAKARASI (yeni açık tema, başkan isteği 13 Ara 2026: "gerçek oyun animasyonu gibi, 3D").
 *
 * Slot makinesi makarası: kanun plakaları gerçek bir SİLİNDİRİN üstünde durur. Her plaka
 * silindir açısına göre konumlanır (y = R·sinθ), yüksekliği cosθ ile basılır (silindir izdüşümü) ve
 * arkaya döndükçe kararır (gölge = 1 − cosθ). Parmakla fırlatılır; bırakınca hız korunarak
 * savrulur, dişliye oturur gibi yayla (hafif esneyerek) en yakın plakaya oturur.
 * Her plaka geçişinde "çıt" sesi + seçim titreşimi, oturunca tok titreşim.
 * Bütün hareket UI iş parçacığında (Reanimated); JS yalnız plaka değişince ve oturunca çalışır.
 */
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Reanimated, {
  cancelAnimation,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  type SharedValue,
} from 'react-native-reanimated';

import { o } from '@/lib/ekran-olcek';

import { Yazi } from './ortak';

// Geometri ekran ölçeğine bağlı (olcek-yama StyleSheet'i çarpar; hareket hesabı da aynı sayıyı
// kullanmalı). Bu yüzden geometriye bağlı ölçüler StyleSheet'te değil, satır içi verilir.
const H = o(68); // plaka adımı
const ADIM = (21 * Math.PI) / 180; // komşu plakalar arası silindir açısı
const R = H / (2 * Math.sin(ADIM / 2)); // silindir yarıçapı (komşu plakalar tam bitişik)
const MAKARA_YUK = Math.round(2 * R * Math.sin((70 * Math.PI) / 180)); // ±70° görünür
const PLAKA = H - 4;
const RAY = o(16);

export type CarkKanun = { id: number; ad: string; yuzde: number };

/** "Çıt" sesi: küçük oynatıcı havuzu (hızlı savurmada sesler üst üste binebilsin). */
function useTikSesi() {
  const havuz = useRef<AudioPlayer[]>([]);
  const sira = useRef(0);
  useEffect(() => {
    try {
      for (let i = 0; i < 4; i++) {
        const p = createAudioPlayer(require('../../../assets/ui/cark-tik.wav'));
        p.volume = 0.5;
        havuz.current.push(p);
      }
    } catch {
      // Ses açılamazsa makara sessiz döner.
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
    const liste = havuz.current;
    if (liste.length === 0) return;
    const p = liste[sira.current++ % liste.length];
    try {
      void p.seekTo(0);
      p.play();
    } catch {}
  };
}

/** Silindir üstündeki tek plaka. */
function Plaka({ i, k, off }: { i: number; k: CarkKanun; off: SharedValue<number> }) {
  const konum = useAnimatedStyle(() => {
    const th = ((i * H - off.value) / H) * ADIM;
    if (Math.abs(th) > 1.5) return { opacity: 0, transform: [{ translateY: 0 }, { scaleY: 1 }, { scaleX: 1 }] };
    const c = Math.cos(th);
    // GERÇEK rotateX KULLANILMAZ: iOS'ta eğik katmanın arkaya düşen yarısı düz kardeş katmanların
    // arkasına gömülüp plaka yarıdan kesiliyordu (13 Ara telefon kaydı). Silindir izdüşümü:
    // yükseklik cosθ ile basılır (iOS tarih seçicisinin yaptığı gibi), kenarlar hafif daralır.
    return {
      opacity: 1,
      zIndex: Math.round(c * 100),
      transform: [{ translateY: R * Math.sin(th) }, { scaleY: Math.max(0.05, c) }, { scaleX: 0.9 + 0.1 * c }],
    };
  });
  const golge = useAnimatedStyle(() => {
    const th = ((i * H - off.value) / H) * ADIM;
    return { opacity: Math.min(0.8, (1 - Math.cos(th)) * 2.2) };
  });
  return (
    <Reanimated.View
      style={[st.plakaKap, { top: (MAKARA_YUK - PLAKA) / 2, height: PLAKA }, konum]}
      accessible
      accessibilityLabel={`${i + 1}. ${k.ad}, yüzde ${k.yuzde}`}>
      <LinearGradient colors={['#FFFDF7', '#F6EEDB', '#E9DCBC']} locations={[0, 0.55, 1]} style={st.plaka}>
        <LinearGradient colors={['#F6D98A', '#C9A227', '#9A7413']} style={st.madalya}>
          <Yazi boyut={14} agirlik="cokKalin" renk="#0B1F3A">
            {i + 1}
          </Yazi>
        </LinearGradient>
        <Yazi boyut={15} agirlik="cokKalin" renk="#0B1F3A" numberOfLines={2} style={st.ad}>
          {k.ad}
        </Yazi>
        <Yazi boyut={14} agirlik="cokKalin" renk="#8A5A12">
          %{k.yuzde}
        </Yazi>
      </LinearGradient>
      {/* Plakanın üst kenarı parlak, alt kenarı koyu: kabartma hissi. */}
      <View pointerEvents="none" style={st.plakaUstIsik} />
      <Reanimated.View pointerEvents="none" style={[st.plakaGolge, golge]} />
    </Reanimated.View>
  );
}

function Percin() {
  return <LinearGradient colors={['#FFF1C2', '#B88917', '#5E4308']} style={st.percin} />;
}

function Ray({ sag }: { sag?: boolean }) {
  return (
    <LinearGradient
      colors={sag ? ['#7A5A0C', '#E9C766', '#B88917', '#5E4308'] : ['#5E4308', '#B88917', '#E9C766', '#7A5A0C']}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={[st.ray, { width: RAY }]}>
      <Percin />
      <Percin />
      <Percin />
      <Percin />
    </LinearGradient>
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
  /** Makara bir plakaya OTURUNCA çağrılır (savrulurken değil). */
  onSecim: (i: number) => void;
  /** Parmak makaraya değince true, kalkınca false (sayfa kaydırmasını durdurmak için). */
  onDokunma?: (aktif: boolean) => void;
}) {
  const n = kanunlar.length;
  const enCok = Math.max(0, (n - 1) * H);
  const azHareket = useReducedMotion();
  // Açılışta makara birkaç plaka geriden dönerek gelir (oyun makinesi gibi).
  const off = useSharedValue(azHareket ? secili * H : Math.min(n - 1, secili + 6) * H);
  const bas = useSharedValue(0);
  // Bırakınca gidilen plaka (-1 = yok). Makara gözle oraya varınca tok titreşim verilir.
  const hedefSv = useSharedValue(-1);
  const tik = useTikSesi();
  const sonSecim = useRef(secili);

  const gecis = () => {
    tik();
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
  };
  const otur = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  };
  // Alttaki kart parmak kalktığı AN hedef kanuna geçer (yayın uzun sönüm kuyruğunu beklemez;
  // 13 Ara web ölçümü: withSpring "bitti" geri çağrısı gözle durduktan 3+ sn sonra geliyordu).
  const secimBildir = (i: number) => {
    if (i !== sonSecim.current) {
      sonSecim.current = i;
      onSecim(i);
    }
  };
  const dokunma = (a: boolean) => onDokunma?.(a);

  const oturt = (hedef: number, hiz = 0) => {
    'worklet';
    const t = Math.max(0, Math.min(n - 1, hedef));
    hedefSv.value = t;
    runOnJS(secimBildir)(t);
    off.value = withSpring(t * H, { velocity: hiz, damping: 17, stiffness: 150, mass: 1 });
  };

  // Açılış dönüşü.
  useEffect(() => {
    if (!azHareket) {
      off.value = withSpring(secili * H, { damping: 15, stiffness: 55, mass: 1.2 });
    }
    // yalnız ilk açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Dışarıdan seçim değişirse (liste yenilendi) makarayı oraya çevir.
  useEffect(() => {
    if (secili !== sonSecim.current) {
      sonSecim.current = secili;
      off.value = withSpring(secili * H, { damping: 17, stiffness: 150 });
    }
  }, [secili, off]);

  // Her plaka geçişi → çıt + titreşim.
  useAnimatedReaction(
    () => Math.max(0, Math.min(n - 1, Math.round(off.value / H))),
    (simdi, once) => {
      if (once !== null && simdi !== once) runOnJS(gecis)();
    },
  );

  // Makara hedefe ilk vardığı an "klak" (tok titreşim).
  useAnimatedReaction(
    () => hedefSv.value >= 0 && Math.abs(off.value - hedefSv.value * H) < 2,
    (vardi, once) => {
      if (vardi && !once) {
        hedefSv.value = -1;
        runOnJS(otur)();
      }
    },
  );

  const surukle = Gesture.Pan()
    .activeOffsetY([-4, 4])
    .onBegin(() => {
      cancelAnimation(off);
      hedefSv.value = -1;
      bas.value = off.value;
      runOnJS(dokunma)(true);
    })
    .onUpdate((e) => {
      const x = bas.value - e.translationY;
      // Uçlarda lastik gibi direnç.
      off.value = x < 0 ? x * 0.35 : x > enCok ? enCok + (x - enCok) * 0.35 : x;
    })
    .onEnd((e) => {
      const hiz = -e.velocityY;
      const tahmin = off.value + hiz * 0.32;
      oturt(Math.round(tahmin / H), hiz);
    })
    .onFinalize(() => {
      runOnJS(dokunma)(false);
    });

  // Üstteki/alttaki plakaya dokununca oraya döner.
  const dokun = Gesture.Tap().onEnd((e) => {
    const dy = e.y - MAKARA_YUK / 2;
    const th = Math.asin(Math.max(-0.99, Math.min(0.99, dy / R)));
    const k = Math.round(th / ADIM);
    const simdiki = Math.round(off.value / H);
    if (k !== 0) oturt(simdiki + k);
  });

  const hareket = Gesture.Race(surukle, dokun);

  return (
    <View style={st.kasaGolge}>
      <LinearGradient colors={['#2A4A7E', '#0E2444', '#091A33', '#1B3A6B']} locations={[0, 0.3, 0.75, 1]} style={st.kasa}>
        <View style={st.icCerceve}>
          <Ray />
          <GestureDetector gesture={hareket}>
            <View style={[st.makara, { height: MAKARA_YUK }]}>
              {/* Silindir yatağı: uçlar karanlık, orta aydınlık → kavis hissi. */}
              <LinearGradient
                pointerEvents="none"
                colors={['#02060D', '#10284A', '#1E4478', '#10284A', '#02060D']}
                locations={[0, 0.25, 0.5, 0.75, 1]}
                style={StyleSheet.absoluteFill}
              />
              {kanunlar.map((k, i) => (
                <Plaka key={k.id} i={i} k={k} off={off} />
              ))}
              {/* Üst/alt derinlik gölgesi. */}
              <LinearGradient
                pointerEvents="none"
                colors={['rgba(2,6,13,0.85)', 'rgba(2,6,13,0)']}
                style={[st.derinlik, { top: 0, height: MAKARA_YUK * 0.2 }]}
              />
              <LinearGradient
                pointerEvents="none"
                colors={['rgba(2,6,13,0)', 'rgba(2,6,13,0.85)']}
                style={[st.derinlik, { bottom: 0, height: MAKARA_YUK * 0.2 }]}
              />
              {/* Seçim penceresi: altın çerçeve + cam yansıması. */}
              <View
                pointerEvents="none"
                style={[st.pencere, { top: (MAKARA_YUK - (PLAKA + 10)) / 2, height: PLAKA + 10 }]}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.32)', 'rgba(255,255,255,0.04)', 'rgba(255,255,255,0)']}
                  locations={[0, 0.45, 1]}
                  style={st.cam}
                />
              </View>
            </View>
          </GestureDetector>
          <Ray sag />
        </View>
        {/* Seçim okları (kasanın iki yanında). */}
        <View pointerEvents="none" style={[st.okSol, { top: 10 + MAKARA_YUK / 2 - 9 }]} />
        <View pointerEvents="none" style={[st.okSag, { top: 10 + MAKARA_YUK / 2 - 9 }]} />
      </LinearGradient>
    </View>
  );
}

const st = StyleSheet.create({
  kasaGolge: {
    borderRadius: 28,
    shadowColor: '#0B1F3A',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  kasa: {
    borderRadius: 28,
    padding: 10,
    borderWidth: 1.5,
    borderColor: '#C9A227',
  },
  icCerceve: {
    flexDirection: 'row',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(246,217,138,0.55)',
  },
  ray: { justifyContent: 'space-evenly', alignItems: 'center' },
  percin: {
    width: 7,
    height: 7,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.45)',
  },
  makara: { flex: 1, overflow: 'hidden', backgroundColor: '#02060D' },
  plakaKap: { position: 'absolute', left: 6, right: 6 },
  plaka: {
    flex: 1,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#B9A57A',
  },
  plakaUstIsik: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 1,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  plakaGolge: { ...StyleSheet.absoluteFillObject, borderRadius: 10, backgroundColor: '#02060D' },
  madalya: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,241,194,0.9)',
  },
  ad: { flex: 1, lineHeight: 19 },
  derinlik: { position: 'absolute', left: 0, right: 0 },
  pencere: {
    position: 'absolute',
    left: 2,
    right: 2,
    borderRadius: 13,
    borderWidth: 2.5,
    borderColor: '#E9C766',
    shadowColor: '#F6D98A',
    shadowOpacity: 0.9,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    overflow: 'hidden',
  },
  cam: { position: 'absolute', left: 0, right: 0, top: 0, height: '55%' },
  okSol: {
    position: 'absolute',
    left: -1,
    width: 0,
    height: 0,
    borderTopWidth: 9,
    borderBottomWidth: 9,
    borderLeftWidth: 12,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#F6D98A',
  },
  okSag: {
    position: 'absolute',
    right: -1,
    width: 0,
    height: 0,
    borderTopWidth: 9,
    borderBottomWidth: 9,
    borderRightWidth: 12,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#F6D98A',
  },
});
