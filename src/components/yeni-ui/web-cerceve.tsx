/**
 * YENİ AÇIK TEMA — gömülü web sayfası ekranları için ortak kap ve yükleme/hata katmanı
 * (kitap, eksik taraması, oyunlar). Web sayfasının kendisine dokunmaz.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { o } from '@/lib/ekran-olcek';

import { R, Yazi } from './ortak';
import { BosDurum, YuvarlakDugme, type IkonAdi } from './parcalar';

/** Krem zeminli ekran kabı; üst çubuk (geri, başlık, sağ düğme) varsa gösterilir. `tam`: çubuksuz tam ekran. */
export function WebCerceve({
  baslik,
  onGeri,
  sag,
  tam,
  tamZemin = R.krem,
  children,
}: {
  baslik?: string;
  onGeri?: () => void;
  sag?: ReactNode;
  tam?: boolean;
  tamZemin?: string;
  children?: ReactNode;
}) {
  return (
    <SafeAreaView style={[w.ekran, tam && { backgroundColor: tamZemin }]} edges={['top', 'left', 'right']}>
      <StatusBar hidden={!!tam} style="dark" />
      {!tam && (baslik || onGeri) ? (
        <View style={w.ust}>
          {onGeri ? <YuvarlakDugme ikon="chevron-left" ad="Geri" onPress={onGeri} /> : null}
          <Yazi boyut={22} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} accessibilityRole="header" style={w.baslik}>
            {baslik}
          </Yazi>
          {sag}
        </View>
      ) : null}
      <View style={w.govde}>{children}</View>
    </SafeAreaView>
  );
}

/** Tam ekrandan çıkış düğmesi (sağ üstte yüzer). */
export function TamCikis({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} accessibilityRole="button" accessibilityLabel="Tam ekrandan çık" style={w.tamCik}>
      <MaterialCommunityIcons name="fullscreen-exit" size={o(24)} color={R.yesilKoyu} />
    </Pressable>
  );
}

/**
 * Sayfanın üstünü örten yükleme ya da hata katmanı. Hata varsa açıklama + isteğe bağlı düğme;
 * hata yoksa dönen simge ve kısa metin (`satir`: sırayla değişen alt satır).
 */
export function WebDurum({
  baslik,
  satir,
  hata,
  hataBaslik = 'Açılamadı',
  hataMetin,
  ikon = 'alert-circle-outline',
  dugme,
}: {
  baslik: string;
  satir?: string;
  hata?: boolean;
  hataBaslik?: string;
  hataMetin?: string;
  ikon?: IkonAdi;
  dugme?: { metin: string; onPress: () => void };
}) {
  return (
    <View style={w.durum} pointerEvents={hata ? 'auto' : 'none'} accessibilityLiveRegion="polite">
      {hata ? (
        <BosDurum ikon={ikon} baslik={hataBaslik} metin={hataMetin} dugme={dugme} />
      ) : (
        <View style={w.yukleme}>
          <ActivityIndicator color={R.yesil} size="large" />
          <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} style={w.orta}>
            {baslik}
          </Yazi>
          {satir ? (
            <Yazi boyut={14} renk={R.soluk} style={w.orta}>
              {satir}
            </Yazi>
          ) : null}
        </View>
      )}
    </View>
  );
}

const w = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: R.krem },
  ust: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingTop: 6, paddingBottom: 10 },
  baslik: { flex: 1 },
  govde: { flex: 1 },
  tamCik: {
    position: 'absolute',
    top: 24,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  durum: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: R.krem, paddingHorizontal: 24 },
  yukleme: { alignItems: 'center', gap: 12 },
  orta: { textAlign: 'center' },
});
