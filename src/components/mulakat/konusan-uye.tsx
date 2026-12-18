/**
 * KOMİSYON ÜYESİ (16 Ara 2026). Soru sesli sorulurken karşında oturur, hafifçe nefes alır.
 * AĞIZ OYNATILMAZ: iki resim arasında açılıp kapanan ağız denendi, başkan "son derece yapay" deyip reddetti.
 * Konuşan videosu hazırsa soru sorulurken resmin üstünde o oynar (uye-videosu.tsx); başkan bu videoyu beğendi.
 * "Hareketi azalt" açıksa tamamen durağandır.
 */
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { UyeVideosu } from '@/components/mulakat/uye-videosu';
import { R } from '@/components/yeni-ui/ortak';
import { flowAcik, zorKomisyon } from '@/lib/mulakat-ses';
import { taniAcik, taniBasla, taniEkle, taniGonder, type Tani } from '@/lib/video-tani';

// 17 Ara (başkan): soruları videodaki rütbeli yüzler sorar; albay normal, yarbay zor komisyonda.
const ANA = require('../../../assets/images/mulakat-albay.webp');
const YEDEK = require('../../../assets/images/mulakat-yarbay.webp');
// 18 Ara: Flow videolarının son karesinden; video başlarken yüz yerinden oynamasın.
const FLOW_ANA = require('../../../assets/images/mulakat-albay-flow.webp');
const FLOW_YEDEK = require('../../../assets/images/mulakat-yarbay-flow.webp');

export function KonusanUye({ yedek, konusuyor, kucuk, video, konum, onVideoHazir, yarbay }: { /** Soruyu yarbay soruyor (iki üye sırayla sorar). */ yarbay?: boolean; yedek: boolean; konusuyor: boolean; kucuk?: boolean; video: string | null; konum: () => number; /** Video oynamaya hazır; ses bunu bekler. Video gösterilmeyecekse hemen çağrılır. */ onVideoHazir?: (sn?: number) => void }) {
  const [nefes] = useState(() => new Animated.Value(0));
  const [duragan, setDuragan] = useState(false);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setDuragan);
  }, []);

  useEffect(() => {
    if (duragan) return;
    const n = Animated.loop(
      Animated.sequence([
        Animated.timing(nefes, { toValue: 1, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(nefes, { toValue: 0, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    n.start();
    return () => n.stop();
  }, [duragan, nefes]);

  // Zor komisyonda soruyu yarbay sorar; videosu varsa onda da oynar.
  const kadin = yedek || (yarbay ?? zorKomisyon.acik());
  const flow = flowAcik();
  const u = kadin ? (flow ? FLOW_YEDEK : YEDEK) : flow ? FLOW_ANA : ANA;
  const videoVar = !!video && !yedek && !duragan && Platform.OS !== 'web';
  // Tanı (yalnız ekip, 'video-tani' bayrağı): bu kartın video durumu.
  const tani = useRef<Tani | null>(taniAcik() ? taniBasla() : null);
  useEffect(() => {
    taniEkle(tani.current, `durum kadin=${kadin} flow=${flow} yedek=${yedek} duragan=${duragan} video=${video ? video.split('?')[0].slice(-16) : 'YOK'}`);
  }, [kadin, flow, yedek, duragan, video]);
  useEffect(() => {
    taniEkle(tani.current, `konusuyor=${konusuyor}`);
  }, [konusuyor]);
  useEffect(() => () => taniGonder(tani.current, 'konusan-uye'), []);
  // Video gösterilmeyecekse ses onu beklemesin.
  // Ses, soru başlarken (konusuyor) videoyu bekler; video yoksa hemen bırakılır.
  useEffect(() => {
    // Video henüz inmediyse (adres yok) beklenir: hook 3 sn'de akışa geçer, ses en çok 5 sn bekler.
    if (yedek || duragan || Platform.OS === 'web') onVideoHazir?.();
  }, [yedek, duragan, onVideoHazir]);
  return (
    <View style={[s.kap, kucuk && s.kucuk]} accessible accessibilityLabel={konusuyor ? 'Komisyon üyesi soruyu soruyor' : 'Komisyon üyesi seni dinliyor'}>
      <Animated.View style={[s.resim, { transform: [{ scale: nefes.interpolate({ inputRange: [0, 1], outputRange: [1, 1.012] }) }] }]}>
        <Animated.Image source={u} style={s.kat} resizeMode="cover" fadeDuration={0} />
      </Animated.View>
      {/* Nefes katmanının dışında: video kendi hareketini taşır, büyüyüp küçülmesin. */}
      {videoVar && video ? (
        <View style={s.resim} pointerEvents="none">
          <UyeVideosu key={video} url={video} oynuyor={konusuyor} konum={konum} onYuklendi={onVideoHazir} onOlay={(m) => taniEkle(tani.current, m)} />
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  kap: { width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: 16 / 10, borderRadius: 20, overflow: 'hidden', backgroundColor: R.sari },
  kucuk: { width: 230 },
  // Resim 4:3; kutu daha basık, fazlası alttan kesilir, yüz hep görünür.
  resim: { position: 'absolute', left: 0, right: 0, top: 0, aspectRatio: 4 / 3 },
  kat: { position: 'absolute', width: '100%', height: '100%' },
});
