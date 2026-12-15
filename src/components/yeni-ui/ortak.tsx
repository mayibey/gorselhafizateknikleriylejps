/**
 * YENİ AÇIK TEMA — ortak parçalar (13 Ara 2026). Yalnız `useNewUI()` açıkken kullanılır.
 *
 * Cam kart NOT: expo-blur bu derlemede YOK (yerel modül; OTA ile eklenemez, yeni mağaza
 * derlemesi ister). Bu yüzden cam yüzey şimdilik yarı saydam beyaz + beyaz kenar ile
 * çiziliyor. expo-blur derlemeye girince `CamKart` içine BlurView eklemek yeterli.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, RadialGradient, Stop } from 'react-native-svg';

import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { o } from '@/lib/ekran-olcek';

type IkonAdi = keyof typeof MaterialCommunityIcons.glyphMap;

export const YR = {
  zeminUst: '#E9EEF7',
  zeminAlt: '#F3F1EA',
  metin: '#0E1B33',
  metinSoluk: 'rgba(14,27,51,0.62)',
  cam: 'rgba(255,255,255,0.62)',
  camKenar: 'rgba(255,255,255,0.9)',
  heroUst: '#1D3566',
  heroAlt: '#0A1426',
  altinEtiket: '#E7C063',
  altinButonUst: '#F6D98A',
  altinButonAlt: '#E2B048',
  lacivert: '#2B4F9E',
  zumrut: '#16946F',
  petrol: '#1F8FB5',
  kehribar: '#E2A63A',
  indigo: '#5B4BC4',
  kirmizi: '#D9534F',
  beyaz: '#FFFFFF',
} as const;

/** Bir rengi koyulaştır (karo degradesinin alt ucu). */
export function koyulas(hex: string, oran = 0.28): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * (1 - oran));
  const g = Math.round(((n >> 8) & 255) * (1 - oran));
  const b = Math.round((n & 255) * (1 - oran));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Karo renkleri — sırayla dağıtılır. */
export const KARO_RENKLERI = [YR.lacivert, YR.zumrut, YR.petrol, YR.kehribar, YR.indigo, YR.kirmizi] as const;

type Agirlik = 'orta' | 'yari' | 'kalin' | 'cokKalin' | 'serif';
const FONT: Record<Agirlik, string> = {
  orta: 'Inter_500Medium',
  yari: 'Inter_600SemiBold',
  kalin: 'Inter_700Bold',
  cokKalin: 'Inter_800ExtraBold',
  serif: 'PlayfairDisplay_700Bold',
};

/** Yeni tema metni: punto ekran ölçeğiyle büyür, varsayılan renk koyu lacivert. */
export function Yazi({
  boyut = 15,
  agirlik = 'orta',
  renk = YR.metin,
  style,
  ...rest
}: TextProps & { boyut?: number; agirlik?: Agirlik; renk?: string; style?: StyleProp<TextStyle> }) {
  return (
    <Text
      style={[{ fontSize: o(boyut), lineHeight: o(Math.round(boyut * 1.3)), color: renk, fontFamily: FONT[agirlik] }, style]}
      {...rest}
    />
  );
}

/** Zemin: açık degrade + mavi, zümrüt, altın yumuşak ışıklar. Ekranın arkasına konur. */
export function YeniZemin() {
  return (
    // overflow hidden: ekran dışına taşan ışık lekeleri sayfayı yana kaydırılabilir yapıyordu (web ölçümü).
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]} pointerEvents="none">
      <LinearGradient
        colors={[YR.zeminUst, YR.zeminAlt]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Isik ad="isikMavi" renk="#5B8DEF" boyut={340} style={{ top: -120, left: -110 }} />
      <Isik ad="isikZumrut" renk="#2BB38A" boyut={300} style={{ top: '38%', right: -140 }} />
      <Isik ad="isikAltin" renk="#E7C063" boyut={320} style={{ bottom: -120, left: -80 }} />
    </View>
  );
}

/** Yumuşak ışık lekesi: merkezden dışa sönen dairesel degrade (SVG). */
function Isik({ ad, renk, boyut, style }: { ad: string; renk: string; boyut: number; style: ViewStyle }) {
  return (
    <View style={[{ position: 'absolute', width: boyut, height: boyut }, style]}>
      <Svg width={boyut} height={boyut}>
        <Defs>
          <RadyalIsik id={ad} renk={renk} />
        </Defs>
        <Circle cx={boyut / 2} cy={boyut / 2} r={boyut / 2} fill={`url(#${ad})`} />
      </Svg>
    </View>
  );
}

function RadyalIsik({ id, renk }: { id: string; renk: string }) {
  return (
    <RadialGradient id={id} cx="50%" cy="50%" r="50%">
      <Stop offset="0%" stopColor={renk} stopOpacity={0.28} />
      <Stop offset="100%" stopColor={renk} stopOpacity={0} />
    </RadialGradient>
  );
}

/** Pressable'ın canlandırılabilir hâli: ölçek dönüşümü kabın KENDİSİNE uygulanır. */
const CanliPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Basınca 0.97'ye küçülen dokunulabilir kap. Stil (genişlik, flex, kenar) doğrudan dokunulan
 * kaba verilir; ara bir katman yok — yoksa yüzde genişlikler (ör. %47 karo) iç katmana gidip
 * dış kap daralıyordu (13 Ara web kontrolünde görüldü).
 */
export function Bas({
  style,
  children,
  onPress,
  ...rest
}: Omit<PressableProps, 'style' | 'children'> & { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  const olcek = useRef(new Animated.Value(1)).current;
  const git = (v: number) =>
    Animated.spring(olcek, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
  return (
    <CanliPressable
      onPress={onPress}
      onPressIn={() => git(0.97)}
      onPressOut={() => git(1)}
      {...rest}
      style={[style, { transform: [{ scale: olcek }] }]}>
      {children}
    </CanliPressable>
  );
}

/** Cam kart (yarı saydam beyaz + beyaz kenar). */
export function CamKart({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return <View style={[st.cam, style]}>{children}</View>;
}

/** Altın buton (degrade). */
export function AltinButon({
  metin,
  onPress,
  ikon = 'arrow-right',
  style,
  erisim,
}: {
  metin: string;
  onPress: () => void;
  ikon?: IkonAdi | null;
  style?: StyleProp<ViewStyle>;
  erisim?: string;
}) {
  return (
    <Bas onPress={onPress} accessibilityRole="button" accessibilityLabel={erisim ?? metin} style={[st.altinBtn, style]}>
      <LinearGradient
        colors={[YR.altinButonUst, YR.altinButonAlt]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Yazi boyut={15} agirlik="cokKalin" renk={YR.heroAlt}>
        {metin}
      </Yazi>
      {ikon ? <MaterialCommunityIcons name={ikon} size={18} color={YR.heroAlt} /> : null}
    </Bas>
  );
}

/** Küçük hap (etiket). */
export function Hap({
  metin,
  ikon,
  zemin = 'rgba(255,255,255,0.12)',
  renk = YR.beyaz,
  kenar,
}: {
  metin: string;
  ikon?: IkonAdi;
  zemin?: string;
  renk?: string;
  kenar?: string;
}) {
  return (
    <View style={[st.hap, { backgroundColor: zemin }, kenar ? { borderWidth: 1, borderColor: kenar } : null]}>
      {ikon ? <MaterialCommunityIcons name={ikon} size={13} color={renk} /> : null}
      <Yazi boyut={12} agirlik="kalin" renk={renk} numberOfLines={1}>
        {metin}
      </Yazi>
    </View>
  );
}

/** Lacivert hero kart (degrade, köşe 26). */
export function HeroKart({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return (
    <View style={[st.hero, style]}>
      <LinearGradient
        colors={[YR.heroUst, YR.heroAlt]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

/** Altın ilerleme halkası: ortada "x / y" ve alt etiket. */
export function IlerlemeHalka({
  deger,
  toplam,
  etiket,
  boyut = 92,
  ortaMetin,
}: {
  deger: number;
  toplam: number;
  etiket: string;
  boyut?: number;
  /** Ortadaki büyük yazı (verilmezse "deger/toplam"). */
  ortaMetin?: string;
}) {
  const k = o(boyut);
  const kalinlik = 8;
  const r = (k - kalinlik) / 2;
  const cevre = 2 * Math.PI * r;
  const oran = toplam > 0 ? Math.min(1, Math.max(0, deger / toplam)) : 0;
  return (
    <View style={{ width: k, height: k, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={k} height={k} style={StyleSheet.absoluteFill}>
        <Defs>
          <SvgGradient id="halkaAltin" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={YR.altinButonUst} />
            <Stop offset="1" stopColor={YR.altinButonAlt} />
          </SvgGradient>
        </Defs>
        <Circle cx={k / 2} cy={k / 2} r={r} stroke="rgba(255,255,255,0.14)" strokeWidth={kalinlik} fill="none" />
        <Circle
          cx={k / 2}
          cy={k / 2}
          r={r}
          stroke="url(#halkaAltin)"
          strokeWidth={kalinlik}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${cevre} ${cevre}`}
          strokeDashoffset={cevre * (1 - oran)}
          transform={`rotate(-90 ${k / 2} ${k / 2})`}
        />
      </Svg>
      <Yazi boyut={19} agirlik="cokKalin" renk={YR.beyaz}>
        {ortaMetin ?? `${deger}/${toplam}`}
      </Yazi>
      <Yazi boyut={11} agirlik="kalin" renk="rgba(255,255,255,0.7)">
        {etiket}
      </Yazi>
    </View>
  );
}

/** Küçük ilerleme halkası (liste satırı): altın yay, ortada yüzde; bitince yeşil tik. */
export function MiniHalka({ yuzde, boyut = 42 }: { yuzde: number; boyut?: number }) {
  const k = o(boyut);
  const kalinlik = 4;
  const r = (k - kalinlik) / 2;
  const cevre = 2 * Math.PI * r;
  const oran = Math.min(1, Math.max(0, yuzde / 100));
  const bitti = yuzde >= 100;
  return (
    <View style={{ width: k, height: k, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={k} height={k} style={StyleSheet.absoluteFill}>
        <Circle cx={k / 2} cy={k / 2} r={r} stroke="rgba(14,27,51,0.10)" strokeWidth={kalinlik} fill="none" />
        {oran > 0 ? (
          <Circle
            cx={k / 2}
            cy={k / 2}
            r={r}
            stroke={bitti ? YR.zumrut : YR.altinButonAlt}
            strokeWidth={kalinlik}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${cevre} ${cevre}`}
            strokeDashoffset={cevre * (1 - oran)}
            transform={`rotate(-90 ${k / 2} ${k / 2})`}
          />
        ) : null}
      </Svg>
      {bitti ? (
        <MaterialCommunityIcons name="check-bold" size={o(18)} color={YR.zumrut} />
      ) : (
        <Yazi boyut={11} agirlik="cokKalin" renk={YR.metin}>
          %{Math.round(yuzde)}
        </Yazi>
      )}
    </View>
  );
}

/** Altın ilerleme çubuğu. */
export function IlerlemeCubuk({ yuzde, koyu = false, ince = false }: { yuzde: number; /** Koyu zeminde (hero) iz rengi. */ koyu?: boolean; ince?: boolean }) {
  const w = Math.min(100, Math.max(0, yuzde));
  return (
    <View style={[st.cubukIz, koyu && { backgroundColor: 'rgba(255,255,255,0.16)' }, ince && { height: 6, borderRadius: 3 }]}>
      {w > 0 ? (
        <LinearGradient
          colors={[YR.altinButonUst, YR.altinButonAlt]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ width: `${w}%`, height: '100%', borderRadius: 4 }}
        />
      ) : null}
    </View>
  );
}

/** Renkli karo (koyulaşan degrade, köşe 22). */
export function Karo({
  renk,
  ikon,
  baslik,
  alt,
  onPress,
  style,
}: {
  renk: string;
  ikon: IkonAdi;
  baslik: string;
  alt?: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Bas onPress={onPress} accessibilityRole="button" accessibilityLabel={alt ? `${baslik}, ${alt}` : baslik} style={[st.karo, style]}>
      <LinearGradient
        colors={[renk, koyulas(renk)]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={st.karoIkon}>
        <MaterialCommunityIcons name={ikon} size={22} color={YR.beyaz} />
      </View>
      <View style={st.karoMetin}>
        <Yazi boyut={15} agirlik="cokKalin" renk={YR.beyaz} numberOfLines={2}>
          {baslik}
        </Yazi>
        {alt ? (
          <Yazi boyut={12} agirlik="yari" renk="rgba(255,255,255,0.82)" numberOfLines={1}>
            {alt}
          </Yazi>
        ) : null}
      </View>
    </Bas>
  );
}

/** Cam liste satırı. */
export function CamSatir({
  ikon,
  ikonRenk = YR.lacivert,
  baslik,
  deger,
  onPress,
  rozet,
  son,
}: {
  ikon: IkonAdi;
  ikonRenk?: string;
  baslik: string;
  deger?: string;
  onPress: () => void;
  rozet?: boolean;
  son?: boolean;
}) {
  return (
    <Bas onPress={onPress} accessibilityRole="button" accessibilityLabel={baslik} style={[st.satir, !son && st.satirAyrac]}>
      <View style={[st.satirIkon, { backgroundColor: `${ikonRenk}1A` }]}>
        <MaterialCommunityIcons name={ikon} size={20} color={ikonRenk} />
      </View>
      <Yazi boyut={15} agirlik="kalin" style={st.esnek} numberOfLines={1}>
        {baslik}
      </Yazi>
      {rozet ? <View style={st.rozet} /> : null}
      {deger ? (
        <Yazi boyut={13} agirlik="yari" renk={YR.metinSoluk} numberOfLines={1} style={st.deger}>
          {deger}
        </Yazi>
      ) : null}
      <MaterialCommunityIcons name="chevron-right" size={20} color={YR.metinSoluk} />
    </Bas>
  );
}

/** Ekran başlığı (büyük, koyu). */
export function EkranBaslik({ baslik, sag }: { baslik: string; sag?: ReactNode }) {
  return (
    <View style={st.baslikSatir}>
      <Yazi boyut={28} agirlik="serif" style={st.esnek} numberOfLines={1}>
        {baslik}
      </Yazi>
      {sag}
    </View>
  );
}

/** Yeni tema ekran kabı: açık zemin + kaydırılan içerik (alt bar payı dahil). */
/**
 * HER CİHAZDA TEK EKRAN (15 Ara 2026, başkan: "cihazın boyutu ne olursa olsun tek ekrana sığsın").
 * Gövde ekranın boyunu doldurur; içindeki esnek parça (kapak) boşluğu alır. İçerik yine de taşarsa
 * (küçük telefon, büyük yazı ayarı) sayfanın TAMAMI aynı oranda küçülür: gövde H/k boyunda, W/k
 * eninde yerleşir, k ile ölçeklenir. k yalnız küçülür (aç-kapa titremesi olmasın); ekran ölçüsü
 * değişince baştan ölçülür.
 */
function Sigdir({ children }: { children?: ReactNode }) {
  const [kap, setKap] = useState({ w: 0, h: 0 });
  const [k, setK] = useState(1);
  // Çok geniş ekranda (tablet) içerik ortalanır.
  const w = Math.min(kap.w / k, MaxContentWidth / k);
  const h = kap.h / k;
  return (
    <View
      style={st.sigdirKap}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (Math.abs(width - kap.w) < 1 && Math.abs(height - kap.h) < 1) return;
        setKap({ w: width, h: height });
        setK(1);
      }}>
      {kap.h > 0 ? (
        <View
          onLayout={(e) => {
            const boy = e.nativeEvent.layout.height;
            if (boy > h + 1) setK((eski) => Math.min(eski, kap.h / boy));
          }}
          style={[
            st.sigdirGovde,
            { width: w, minHeight: h, left: (kap.w - w) / 2, top: (kap.h - h) / 2, transform: [{ scale: k }] },
          ]}>
          {children}
        </View>
      ) : null}
    </View>
  );
}

export function YeniEkran({
  children,
  ust,
  kaydirma,
  kaydirmaKapali,
  zemin,
  sigdir,
}: {
  children?: ReactNode;
  ust?: ReactNode;
  /** 'krem': Ana Sayfa tasarımının krem zemini (15 Ara). Verilmezse açık mavi degrade. */
  zemin?: 'krem';
  /** true: sayfa HER cihazda tek ekrana sığar, kaymaz (bkz. Sigdir). */
  sigdir?: boolean;
  /** Verilirse dikey kaydırma konumu bu değere akar (kaydırmaya bağlı efektler için). */
  kaydirma?: Animated.Value;
  /** true iken sayfa kaydırması durur (ör. parmak kanun çarkının üstündeyken). */
  kaydirmaKapali?: boolean;
}) {
  return (
    <SafeAreaView style={[st.ekran, zemin === 'krem' && { backgroundColor: '#F8F2E4' }]} edges={['top', 'left', 'right']}>
      {zemin === 'krem' ? null : <YeniZemin />}
      <StatusBar style="dark" />
      {ust}
      {sigdir ? <Sigdir>{children}</Sigdir> : <Animated.ScrollView
        contentContainerStyle={st.ekranIcerik}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={!kaydirmaKapali}
        scrollEventThrottle={16}
        onScroll={
          kaydirma
            ? Animated.event([{ nativeEvent: { contentOffset: { y: kaydirma } } }], { useNativeDriver: true })
            : undefined
        }>
        <View style={st.ekranGovde}>{children}</View>
      </Animated.ScrollView>}
    </SafeAreaView>
  );
}

/** Yükleniyor / hata durumu (yeni tema). */
export function YeniDurum({ baslik, hata, onTekrar }: { baslik: string; hata?: boolean; onTekrar?: () => void }) {
  return (
    <YeniEkran>
      <EkranBaslik baslik={baslik} />
      <CamKart style={st.durum}>
        {hata ? (
          <>
            <MaterialCommunityIcons name="alert-circle-outline" size={32} color={YR.kirmizi} />
            <Yazi boyut={15} agirlik="kalin">
              Yüklenemedi
            </Yazi>
            {onTekrar ? <AltinButon metin="Tekrar dene" ikon="refresh" onPress={onTekrar} style={st.durumBtn} /> : null}
          </>
        ) : (
          <>
            <ActivityIndicator color={YR.lacivert} />
            <Yazi boyut={14} renk={YR.metinSoluk}>
              Yükleniyor…
            </Yazi>
          </>
        )}
      </CamKart>
    </YeniEkran>
  );
}

/** Yüzen alt bar kadar alt boşluk (liste sonu bar altında kalmasın). */
export const ALT_BAR_PAYI = 112;

export const st = StyleSheet.create({
  esnek: { flex: 1 },
  ekran: { flex: 1, backgroundColor: YR.zeminUst, overflow: 'hidden' },
  ekranIcerik: { flexGrow: 1, alignItems: 'center', paddingBottom: 112 },
  sigdirKap: { flex: 1, overflow: 'hidden' },
  sigdirGovde: { position: 'absolute', paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8, gap: 8, justifyContent: 'space-between' },
  ekranGovde: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: 16, paddingTop: 8, gap: 14 },
  cam: {
    backgroundColor: YR.cam,
    borderColor: YR.camKenar,
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    shadowColor: '#0E1B33',
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  altinBtn: {
    height: 52,
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  hap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  hero: {
    borderRadius: 26,
    overflow: 'hidden',
    padding: 18,
    gap: 14,
  },
  cubukIz: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(14,27,51,0.08)',
    overflow: 'hidden',
  },
  karo: {
    borderRadius: 22,
    overflow: 'hidden',
    padding: 14,
    minHeight: 118,
    justifyContent: 'space-between',
  },
  karoIkon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  karoMetin: { gap: 2, marginTop: 10 },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  satirAyrac: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(14,27,51,0.12)',
  },
  satirIkon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rozet: { width: 9, height: 9, borderRadius: 5, backgroundColor: YR.kirmizi },
  deger: { maxWidth: '40%' },
  durum: { alignItems: 'center', gap: 10, paddingVertical: 28 },
  durumBtn: { alignSelf: 'stretch', marginTop: 6 },
  baslikSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
});
