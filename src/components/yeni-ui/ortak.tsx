/**
 * YENİ AÇIK TEMA — ortak parçalar. Yalnız `useNewUI()` açıkken kullanılır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { useYatayEkran } from '@/lib/yatay';
import { o } from '@/lib/ekran-olcek';

/** Yeni tasarımın renkleri (krem zemin, koyu yeşil, altın). */
export const R = {
  krem: '#F8F2E4',
  kart: '#FFFBF2',
  kenar: '#EADFC6',
  yesil: '#1F6B43',
  yesilKoyu: '#173F2A',
  altin: '#C9A227',
  altinKoyu: '#8A5A12',
  altinZemin: '#F6E3A6',
  metin: '#1F2A22',
  soluk: '#5E5A4E',
  iz: '#E6DDCB',
  pembe: '#FBEAE4',
  pembeKenar: '#F1CFC5',
  kirmizi: '#D24B3E',
  kirmiziKoyu: '#A93226',
  sari: '#FCF1D2',
  sariKenar: '#EBCB78',
  yesilAcik: '#EFF3E4',
  yesilAcikKenar: '#D7E0C3',
  beyaz: '#FFFFFF',
} as const;

/** Kartların yumuşak gölgesi. */
export const golge = {
  shadowColor: '#5A4A20',
  shadowOpacity: 0.1,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
} as const;

/** Playfair rakamları varsayılan olarak küçük harf boyunda ("Deneme 1" ezik duruyordu): tam boy rakam. */
const RAKAM: TextStyle = { fontVariant: ['lining-nums'] };
type Agirlik = 'orta' | 'yari' | 'kalin' | 'cokKalin' | 'serif';
const FONT: Record<Agirlik, string> = {
  orta: 'Inter_500Medium',
  yari: 'Inter_600SemiBold',
  kalin: 'Inter_700Bold',
  cokKalin: 'Inter_800ExtraBold',
  serif: 'PlayfairDisplay_700Bold',
};

/** Yeni tema metni: punto ekran ölçeğiyle büyür, varsayılan renk koyu. */
export function Yazi({
  boyut = 15,
  agirlik = 'orta',
  renk = R.metin,
  style,
  adjustsFontSizeToFit,
  ...rest
}: TextProps & { boyut?: number; agirlik?: Agirlik; renk?: string; style?: StyleProp<TextStyle> }) {
  // 17 Ara: iPhone'da sığdırma, genişliği sonradan belli olan kutularda (yan yana düğme, fiyat)
  // yazıyı okunmayacak kadar küçültüyordu (ödeme ekranı "Geri yükle", ömür boyu fiyatı).
  // iPhone'da kapalı: sığmayan yazı küçülmek yerine "…" ile kesilir.
  return (
    <Text
      adjustsFontSizeToFit={Platform.OS === 'ios' ? false : adjustsFontSizeToFit}
      style={[{ fontSize: o(boyut), lineHeight: o(Math.round(boyut * 1.3)), color: renk, fontFamily: FONT[agirlik] }, agirlik === 'serif' && RAKAM, style]}
      {...rest}
    />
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

/** Ekran başlığı (büyük, serif). */
export function EkranBaslik({ baslik }: { baslik: string }) {
  return (
    <Yazi boyut={28} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1} accessibilityRole="header">
      {baslik}
    </Yazi>
  );
}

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

/** Yeni tema ekran kabı: krem zemin. `sigdir`: sayfa her cihazda tek ekrana sığar, kaymaz (bkz. Sigdir). */
export function YeniEkran({ children, sigdir }: { children?: ReactNode; sigdir?: boolean }) {
  // Yan çevrilince tek ekrana sığdırmak yazıyı okunmaz küçültür; o durumda sayfa kayar.
  const yatay = useYatayEkran();
  return (
    <SafeAreaView style={st.ekran} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      {sigdir && !yatay ? (
        <Sigdir>{children}</Sigdir>
      ) : (
        <ScrollView contentContainerStyle={st.ekranIcerik} keyboardShouldPersistTaps="handled">
          <View style={st.ekranGovde}>{children}</View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

/** Yükleniyor / hata kartı. */
export function DurumKart({ hata, onTekrar }: { hata?: boolean; onTekrar?: () => void }) {
  return (
    <View style={st.durum}>
      {hata ? (
        <>
          <MaterialCommunityIcons name="alert-circle-outline" size={32} color={R.kirmizi} />
          <Yazi boyut={15} agirlik="kalin">
            Yüklenemedi
          </Yazi>
          {onTekrar ? (
            <Bas onPress={onTekrar} accessibilityRole="button" accessibilityLabel="Tekrar dene" style={st.tekrar}>
              <Yazi boyut={15} agirlik="kalin" renk={R.beyaz}>
                Tekrar dene
              </Yazi>
            </Bas>
          ) : null}
        </>
      ) : (
        <>
          <ActivityIndicator color={R.yesil} />
          <Yazi boyut={14} renk={R.soluk}>
            Yükleniyor…
          </Yazi>
        </>
      )}
    </View>
  );
}

/** Yükleniyor / hata ekranı. */
export function YeniDurum({ baslik, hata, onTekrar }: { baslik: string; hata?: boolean; onTekrar?: () => void }) {
  return (
    <YeniEkran>
      <EkranBaslik baslik={baslik} />
      <DurumKart hata={hata} onTekrar={onTekrar} />
    </YeniEkran>
  );
}

const st = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: R.krem, overflow: 'hidden' },
  ekranIcerik: { flexGrow: 1, alignItems: 'center', paddingBottom: 24 },
  ekranGovde: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: 16, paddingTop: 8, gap: 12 },
  // Kırpmaz: ana sayfanın fotoğrafı yukarı, durum çubuğunun altına taşar (ekran kabı kırpar).
  sigdirKap: { flex: 1 },
  sigdirGovde: { position: 'absolute', paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8, gap: 8, justifyContent: 'space-between' },
  durum: {
    alignItems: 'center',
    gap: 10,
    padding: 28,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  tekrar: { height: 48, paddingHorizontal: 24, borderRadius: 14, justifyContent: 'center', backgroundColor: R.yesilKoyu },
});
