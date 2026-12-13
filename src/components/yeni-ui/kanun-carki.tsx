/**
 * KANUN ÇARKI (yeni açık tema, başkan isteği 13 Ara 2026).
 * Dikey "tambur": 5 satır görünür, ortadaki seçili. Kaydırınca satırlar tambur gibi eğilir,
 * her satır geçişinde "çıt" sesi + seçim titreşimi gelir, bırakınca en yakın satıra oturur.
 * Kaydırma native sürücüde (Animated.event); JS tarafı yalnız satır DEĞİŞİNCE çalışır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { Bas, Yazi, YR } from './ortak';

// Satır yüksekliği EKRAN ÖLÇEĞİNE göre (olcek-yama StyleSheet ölçülerini çarpar; kaydırma
// hesabı da aynı sayıyı kullanmalı, yoksa seçili satır banttan kayar). Bu yüzden satıra bağlı
// bütün ölçüler aşağıda StyleSheet'te DEĞİL, bu sabitten satır içi verilir.
export const CARK_SATIR = o(66);
const GORUNEN = 5;
const YARIM = (GORUNEN - 1) / 2;
const ZEMIN = '#FBF7EE';

export type CarkKanun = { id: number; ad: string; yuzde: number };

/** "Çıt" sesi: küçük oynatıcı havuzu (hızlı kaydırmada sesler üst üste binebilsin). */
function useTikSesi() {
  const havuz = useRef<AudioPlayer[]>([]);
  const sira = useRef(0);
  useEffect(() => {
    try {
      for (let i = 0; i < 3; i++) {
        const p = createAudioPlayer(require('../../../assets/ui/cark-tik.wav'));
        p.volume = 0.45;
        havuz.current.push(p);
      }
    } catch {
      // Ses açılamazsa çark sessiz çalışır.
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

function secimTitresimi() {
  if (Platform.OS === 'web') return;
  Haptics.selectionAsync().catch(() => {});
}

export function KanunCarki({
  kanunlar,
  secili,
  onSecim,
}: {
  kanunlar: CarkKanun[];
  secili: number;
  onSecim: (i: number) => void;
}) {
  const kaydirma = useRef(new Animated.Value(secili * CARK_SATIR)).current;
  const scrollRef = useRef<ScrollView>(null);
  const sonSatir = useRef(secili);
  const ilkKonum = useRef(false);
  const tik = useTikSesi();

  // Dışarıdan seçim değişirse (ok tuşu, arama) çarkı oraya çevir.
  useEffect(() => {
    if (!ilkKonum.current) return;
    if (sonSatir.current !== secili) {
      sonSatir.current = secili;
      scrollRef.current?.scrollTo({ y: secili * CARK_SATIR, animated: true });
    }
  }, [secili]);

  const satiraGit = (i: number) => {
    const hedef = Math.max(0, Math.min(kanunlar.length - 1, i));
    scrollRef.current?.scrollTo({ y: hedef * CARK_SATIR, animated: true });
  };

  // Kaydırma durunca (son olaydan 140 ms sonra) en yakın satıra otur. Telefonda snapToInterval
  // zaten oturtur (fark < 1 → bir şey yapmaz); web'de ve yavaş bırakmada bu yedek devreye girer.
  const durTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (durTimer.current) clearTimeout(durTimer.current);
  }, []);

  const kaydirmaDinle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    if (durTimer.current) clearTimeout(durTimer.current);
    durTimer.current = setTimeout(() => {
      const k = Math.max(0, Math.min(kanunlar.length - 1, Math.round(y / CARK_SATIR)));
      if (Math.abs(y - k * CARK_SATIR) > 1) scrollRef.current?.scrollTo({ y: k * CARK_SATIR, animated: true });
    }, 140);
    const i = Math.max(0, Math.min(kanunlar.length - 1, Math.round(y / CARK_SATIR)));
    if (i !== sonSatir.current) {
      sonSatir.current = i;
      tik();
      secimTitresimi();
      onSecim(i);
    }
  };

  // Bırakınca tam satıra otur (snapToInterval'ın çalışmadığı yerlerde de).
  const yerineOtur = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    const i = Math.round(y / CARK_SATIR);
    if (Math.abs(y - i * CARK_SATIR) > 1) satiraGit(i);
  };

  return (
    <View style={st.kap}>
      <Bas
        onPress={() => satiraGit(secili - 1)}
        disabled={secili <= 0}
        accessibilityRole="button"
        accessibilityLabel="Önceki kanun"
        style={st.ok}>
        <MaterialCommunityIcons name="chevron-up" size={26} color={secili <= 0 ? '#E7DCC7' : '#B88917'} />
      </Bas>
      <View style={[st.tambur, { height: GORUNEN * CARK_SATIR + 2 }]}>
        {/* Seçili satır bandı (çarkın arkasında, ortada sabit). */}
        <View pointerEvents="none" style={[st.band, { top: YARIM * CARK_SATIR + 3, height: CARK_SATIR - 6 }]} />
        <Animated.ScrollView
          ref={scrollRef as never}
          style={st.liste}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          snapToInterval={CARK_SATIR}
          decelerationRate="fast"
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingVertical: YARIM * CARK_SATIR }}
          onLayout={() => {
            if (ilkKonum.current) return;
            ilkKonum.current = true;
            scrollRef.current?.scrollTo({ y: secili * CARK_SATIR, animated: false });
          }}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: kaydirma } } }], {
            useNativeDriver: true,
            listener: kaydirmaDinle,
          })}
          onMomentumScrollEnd={yerineOtur}
          onScrollEndDrag={(e) => {
            // Hız yoksa momentum olayı gelmez; burada otur.
            if (Math.abs(e.nativeEvent.velocity?.y ?? 0) < 0.05) yerineOtur(e);
          }}>
          {kanunlar.map((k, i) => {
            const merkez = i * CARK_SATIR;
            const aralik = [-3, -2, -1, 0, 1, 2, 3].map((d) => merkez + d * CARK_SATIR);
            const stil = {
              opacity: kaydirma.interpolate({
                inputRange: aralik,
                outputRange: [0.15, 0.4, 0.75, 1, 0.75, 0.4, 0.15],
                extrapolate: 'clamp',
              }),
              transform: [
                { perspective: 700 },
                {
                  rotateX: kaydirma.interpolate({
                    inputRange: aralik,
                    outputRange: ['-62deg', '-44deg', '-24deg', '0deg', '24deg', '44deg', '62deg'],
                    extrapolate: 'clamp',
                  }),
                },
                {
                  scale: kaydirma.interpolate({
                    inputRange: aralik,
                    outputRange: [0.8, 0.86, 0.93, 1, 0.93, 0.86, 0.8],
                    extrapolate: 'clamp',
                  }),
                },
              ],
            };
            const aktif = i === secili;
            return (
              <Pressable
                key={k.id}
                onPress={() => (aktif ? undefined : satiraGit(i))}
                accessibilityRole="button"
                accessibilityLabel={`${i + 1}. ${k.ad}, yüzde ${k.yuzde}`}
                accessibilityState={{ selected: aktif }}>
                <Animated.View style={[st.satir, { height: CARK_SATIR }, stil]}>
                  <View style={[st.no, aktif && st.noAktif]}>
                    <Yazi boyut={14} agirlik="cokKalin" renk={aktif ? YR.lacivert : '#B88917'}>
                      {i + 1}
                    </Yazi>
                  </View>
                  <Yazi
                    boyut={aktif ? 16 : 15}
                    agirlik="cokKalin"
                    renk={aktif ? '#0B1F3A' : '#3B4660'}
                    numberOfLines={2}
                    style={st.ad}>
                    {k.ad}
                  </Yazi>
                  <Yazi boyut={14} agirlik="cokKalin" renk={aktif ? '#B88917' : YR.metinSoluk}>
                    %{k.yuzde}
                  </Yazi>
                </Animated.View>
              </Pressable>
            );
          })}
        </Animated.ScrollView>
        {/* Üst/alt sönme: tamburun kenarları gölgede kalır. */}
        <LinearGradient
          pointerEvents="none"
          colors={[ZEMIN, 'rgba(251,247,238,0)']}
          style={[st.solma, st.solmaUst, { height: CARK_SATIR * 1.3 }]}
        />
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(251,247,238,0)', ZEMIN]}
          style={[st.solma, st.solmaAlt, { height: CARK_SATIR * 1.3 }]}
        />
      </View>
      <Bas
        onPress={() => satiraGit(secili + 1)}
        disabled={secili >= kanunlar.length - 1}
        accessibilityRole="button"
        accessibilityLabel="Sonraki kanun"
        style={st.ok}>
        <MaterialCommunityIcons
          name="chevron-down"
          size={26}
          color={secili >= kanunlar.length - 1 ? '#E7DCC7' : '#B88917'}
        />
      </Bas>
      <View style={st.ipucu}>
        <MaterialCommunityIcons name="gesture-swipe-vertical" size={18} color={YR.metinSoluk} />
        <Yazi boyut={12} renk={YR.metinSoluk}>
          Kanunlar arasında yukarı aşağı kaydırarak gez
        </Yazi>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  kap: { alignItems: 'stretch', gap: 2 },
  ok: { alignSelf: 'center', width: 52, height: 32, alignItems: 'center', justifyContent: 'center' },
  tambur: {
    borderRadius: 26,
    backgroundColor: ZEMIN,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderLeftColor: '#C9A227',
    borderRightColor: '#C9A227',
    borderTopColor: '#E7DCC7',
    borderBottomColor: '#E7DCC7',
    overflow: 'hidden',
    shadowColor: '#0B1F3A',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  liste: { flex: 1 },
  band: {
    position: 'absolute',
    left: 8,
    right: 8,
    borderRadius: 16,
    backgroundColor: '#F3E7C1',
    borderWidth: 1.5,
    borderColor: '#C9A227',
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
  },
  no: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(184,137,23,0.55)',
  },
  noAktif: { backgroundColor: '#FFFCF5', borderColor: '#B88917' },
  ad: { flex: 1, lineHeight: 20 },
  solma: { position: 'absolute', left: 0, right: 0 },
  solmaUst: { top: 0 },
  solmaAlt: { bottom: 0 },
  ipucu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 2,
  },
});
