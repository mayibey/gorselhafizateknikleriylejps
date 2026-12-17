/**
 * YENİ AÇIK TEMA — iç ekranların ortak parçaları (16 Ara 2026, gece çalışması): geri oklu sayfa,
 * düğme, yazı kutusu, seçim çipleri, liste satırı, boş durum, pencere. Yalnız yeni temada kullanılır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { hafifDokun } from '@/lib/dokunus';
import { KlavyeKap } from '@/components/ui/klavye-kap';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi, golge } from './ortak';
import { KenarGeri } from './kenar-geri';

export type IkonAdi = keyof typeof MaterialCommunityIcons.glyphMap;

/** Yuvarlak ikon düğmesi (geri, kapat, paylaş). */
export function YuvarlakDugme({ ikon, ad, onPress, renk = R.yesilKoyu }: { ikon: IkonAdi; ad: string; onPress: () => void; renk?: string }) {
  return (
    <Bas onPress={onPress} hitSlop={8} accessibilityRole="button" accessibilityLabel={ad} style={p.yuvarlak}>
      <MaterialCommunityIcons name={ikon} size={o(24)} color={renk} />
    </Bas>
  );
}

/**
 * İç ekran kabı: krem zemin, solda yuvarlak geri, serif başlık. `kaydir={false}`: gövde esner
 * (kendi listesi olan ekran). `altSabit`: altta hep görünen düğme alanı. Klavye düğmeyi örtmez.
 */
export function YeniSayfa({
  baslik,
  alt,
  onGeri,
  geriOzel,
  geriIkon = 'chevron-left',
  sag,
  sabitUst,
  altSabit,
  kaydir = true,
  ortala,
  devam,
  children,
}: {
  baslik?: string;
  alt?: string;
  onGeri?: () => void;
  /** Geri düğmesi yalnız sayfayı kapatmıyorsa: kaydırma da aynı işi yapar. */
  geriOzel?: boolean;
  geriIkon?: IkonAdi;
  sag?: ReactNode;
  sabitUst?: ReactNode;
  altSabit?: ReactNode;
  kaydir?: boolean;
  /** Kısa içerik dikeyde ortalansın. */
  ortala?: boolean;
  /** Sayfa ekrana sığmıyorsa altta bu yazıyla küçük düğme çıkar, sona yaklaşınca kaybolur. */
  devam?: string;
  children?: ReactNode;
}) {
  const kaydirRef = useRef<ScrollView>(null);
  const olcu = useRef({ y: 0, pencere: 0, icerik: 0 });
  const [devamVar, setDevamVar] = useState(false);
  const devamBak = (yeni: Partial<{ y: number; pencere: number; icerik: number }>) => {
    const x = Object.assign(olcu.current, yeni);
    if (devam && x.pencere && x.icerik) setDevamVar(x.icerik - x.pencere - x.y > 48);
  };
  const govde = [p.govde, ortala && p.ortala];
  const sayfa = (
    <SafeAreaView style={p.ekran} edges={altSabit ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <KlavyeKap style={p.esnek}>
        {baslik || onGeri || sag ? (
          <View style={p.ust}>
            {onGeri ? <YuvarlakDugme ikon={geriIkon} ad="Geri" onPress={onGeri} /> : null}
            <View style={p.esnek}>
              {baslik ? (
                <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} accessibilityRole="header">
                  {baslik}
                </Yazi>
              ) : null}
              {alt ? (
                <Yazi boyut={13} renk={R.soluk} numberOfLines={1}>
                  {alt}
                </Yazi>
              ) : null}
            </View>
            {sag}
          </View>
        ) : null}
        {sabitUst ? <View style={p.sabitUst}>{sabitUst}</View> : null}
        {kaydir ? (
          <View style={p.esnek}>
            <ScrollView
              ref={kaydirRef}
              style={p.esnek}
              contentContainerStyle={p.kaydirIc}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={!!devam}
              scrollEventThrottle={64}
              onScroll={devam ? (e) => devamBak({ y: e.nativeEvent.contentOffset.y }) : undefined}
              onLayout={devam ? (e) => devamBak({ pencere: e.nativeEvent.layout.height }) : undefined}
              onContentSizeChange={devam ? (_, h) => devamBak({ icerik: h }) : undefined}>
              <View style={govde}>{children}</View>
            </ScrollView>
            {devam && devamVar ? (
              <View pointerEvents="box-none" style={p.devamKap}>
                <LinearGradient pointerEvents="none" colors={['rgba(247,243,234,0)', R.krem]} style={StyleSheet.absoluteFill} />
                <Bas
                  onPress={() => {
                    hafifDokun();
                    kaydirRef.current?.scrollTo({ y: olcu.current.y + olcu.current.pencere * 0.75, animated: true });
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${devam}. Aşağı kaydır`}
                  style={p.devamDugme}>
                  <Yazi boyut={14} agirlik="kalin" renk={R.yesilKoyu}>
                    {devam}
                  </Yazi>
                  <MaterialCommunityIcons name="chevron-double-down" size={o(20)} color={R.altinKoyu} />
                </Bas>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={[govde, p.esnek, p.kenarOrta]}>{children}</View>
        )}
        {altSabit ? <View style={p.altSabit}>{altSabit}</View> : null}
      </KlavyeKap>
    </SafeAreaView>
  );
  return geriOzel && onGeri ? (
    <KenarGeri sayfa onGeri={onGeri}>
      {sayfa}
    </KenarGeri>
  ) : (
    sayfa
  );
}

/** Sıcak beyaz kart. */
export function Kart({ children, style, vurgu }: { children?: ReactNode; style?: StyleProp<ViewStyle>; vurgu?: boolean }) {
  return <View style={[p.kart, vurgu && p.kartVurgu, style]}>{children}</View>;
}

/** Düğme. ana = koyu yeşil, kirmizi = dolu kırmızı (kayıt sürüyor), ikinci = çerçeveli, altin = altın, tehlike = kırmızı yazı, sade = yalnız yazı. */
export function Dugme({
  metin,
  ikon,
  sagIkon,
  tur = 'ana',
  onPress,
  pasif,
  yukleniyor,
  kucuk,
  style,
}: {
  metin: string;
  ikon?: IkonAdi;
  sagIkon?: IkonAdi;
  tur?: 'ana' | 'kirmizi' | 'ikinci' | 'altin' | 'tehlike' | 'sade';
  onPress: () => void;
  pasif?: boolean;
  yukleniyor?: boolean;
  kucuk?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const renk = tur === 'ana' || tur === 'kirmizi' ? R.beyaz : tur === 'tehlike' ? R.kirmiziKoyu : R.yesilKoyu;
  const ic = (
    <>
      {yukleniyor ? <ActivityIndicator color={renk} /> : ikon ? <MaterialCommunityIcons name={ikon} size={o(kucuk ? 18 : 21)} color={renk} /> : null}
      <Yazi boyut={kucuk ? 14 : 16} agirlik="cokKalin" renk={renk} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={p.dugmeYazi}>
        {metin}
      </Yazi>
      {sagIkon ? <MaterialCommunityIcons name={sagIkon} size={o(20)} color={renk} /> : null}
    </>
  );
  const kapali = pasif || yukleniyor;
  return (
    <Bas
      disabled={kapali}
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={metin}
      accessibilityState={{ disabled: !!kapali, busy: !!yukleniyor }}
      style={[p.dugme, kucuk && p.dugmeKucuk, tur === 'ikinci' && p.dugmeIkinci, tur === 'altin' && p.dugmeAltin, tur === 'tehlike' && p.dugmeTehlike, pasif && p.pasif, style]}>
      {tur === 'ana' ? <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={StyleSheet.absoluteFill} /> : tur === 'kirmizi' ? <LinearGradient colors={[R.kirmizi, R.kirmiziKoyu]} style={StyleSheet.absoluteFill} /> : null}
      {ic}
    </Bas>
  );
}

/** Etiketli yazı kutusu; hata altında kırmızı yazılır. `gizli`: şifre (göz düğmesiyle). */
export function Girdi({
  etiket,
  ikon,
  hata,
  ipucu,
  gizli,
  cokSatir,
  ...rest
}: TextInputProps & { etiket?: string; ikon?: IkonAdi; hata?: string | null; ipucu?: string; gizli?: boolean; cokSatir?: boolean }) {
  const [odak, setOdak] = useState(false);
  const [acik, setAcik] = useState(false);
  return (
    <View style={p.girdiKap}>
      {etiket ? (
        <Yazi boyut={13.5} agirlik="kalin" renk={R.metin}>
          {etiket}
        </Yazi>
      ) : null}
      <View style={[p.girdiKutu, cokSatir && p.girdiCok, odak && p.girdiOdak, !!hata && p.girdiHata]}>
        {ikon ? <MaterialCommunityIcons name={ikon} size={o(20)} color={odak ? R.yesil : R.soluk} /> : null}
        <TextInput
          placeholderTextColor="#8C8676"
          multiline={cokSatir}
          secureTextEntry={gizli && !acik}
          accessibilityLabel={etiket ?? rest.placeholder}
          {...rest}
          onFocus={(e) => {
            setOdak(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setOdak(false);
            rest.onBlur?.(e);
          }}
          style={[p.girdi, { fontSize: o(16) }, cokSatir && p.girdiCokYazi, rest.style]}
        />
        {gizli ? (
          <Pressable onPress={() => setAcik((v) => !v)} hitSlop={12} accessibilityRole="button" accessibilityLabel={acik ? 'Şifreyi gizle' : 'Şifreyi göster'}>
            <MaterialCommunityIcons name={acik ? 'eye-off-outline' : 'eye-outline'} size={o(21)} color={R.soluk} />
          </Pressable>
        ) : null}
      </View>
      {hata || ipucu ? (
        <Yazi boyut={12.5} agirlik={hata ? 'yari' : 'orta'} renk={hata ? R.kirmiziKoyu : R.soluk}>
          {hata || ipucu}
        </Yazi>
      ) : null}
    </View>
  );
}

/** Tek seçimli çip dizisi. `esit`: hepsi aynı genişlikte (bölmeli seçim). */
export function Cipler<T extends string | number>({
  secenekler,
  secili,
  onSec,
  esit,
}: {
  secenekler: readonly { k: T; ad: string }[];
  secili: T;
  onSec: (k: T) => void;
  esit?: boolean;
}) {
  return (
    <View style={esit ? p.bolme : p.cipler}>
      {secenekler.map((x) => {
        const a = x.k === secili;
        return (
          <Bas
            key={String(x.k)}
            onPress={() => {
              hafifDokun();
              onSec(x.k);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: a }}
            accessibilityLabel={x.ad}
            style={[esit ? p.bolmeDugme : p.cip, a && p.cipSecili]}>
            <Yazi boyut={14} agirlik="kalin" renk={a ? R.beyaz : R.metin} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
              {x.ad}
            </Yazi>
          </Bas>
        );
      })}
    </View>
  );
}

/** Liste satırı: ikon + ad (altında açıklama) + sağda değer/parça. */
export function Satir({
  ikon,
  ad,
  alt,
  deger,
  sag,
  onPress,
  son,
  tehlike,
}: {
  ikon?: IkonAdi;
  ad: string;
  alt?: string | null;
  deger?: string | null;
  sag?: ReactNode;
  onPress?: () => void;
  son?: boolean;
  tehlike?: boolean;
}) {
  const renk = tehlike ? R.kirmiziKoyu : R.metin;
  const ic = (
    <>
      {ikon ? <MaterialCommunityIcons name={ikon} size={o(23)} color={tehlike ? R.kirmiziKoyu : R.altinKoyu} /> : null}
      <View style={p.esnek}>
        <Yazi boyut={15} agirlik="kalin" renk={renk} numberOfLines={2}>
          {ad}
        </Yazi>
        {alt ? (
          <Yazi boyut={12.5} renk={R.soluk}>
            {alt}
          </Yazi>
        ) : null}
      </View>
      {deger ? (
        <Yazi boyut={13.5} agirlik="yari" renk={R.soluk} numberOfLines={1} style={p.deger}>
          {deger}
        </Yazi>
      ) : null}
      {sag}
      {onPress && !sag ? <MaterialCommunityIcons name="chevron-right" size={o(21)} color={R.soluk} /> : null}
    </>
  );
  if (!onPress) return <View style={[p.satir, son && p.satirSon]}>{ic}</View>;
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={[ad, deger, alt].filter(Boolean).join(', ')}
      style={[p.satir, son && p.satirSon]}>
      {ic}
    </Bas>
  );
}

/** Bölüm adı (kartların üstündeki küçük başlık). */
export function Bolum({ ad, sag }: { ad: string; sag?: ReactNode }) {
  return (
    <View style={p.bolum}>
      <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={p.esnek} accessibilityRole="header">
        {ad}
      </Yazi>
      {sag}
    </View>
  );
}

/** Boş durum: ikon, ne olduğu, varsa yapılacak iş. */
export function BosDurum({ ikon, baslik, metin, dugme }: { ikon: IkonAdi; baslik: string; metin?: string; dugme?: { metin: string; onPress: () => void } }) {
  return (
    <View style={p.bos}>
      <View style={p.bosDaire}>
        <MaterialCommunityIcons name={ikon} size={o(34)} color={R.altinKoyu} />
      </View>
      <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} style={p.ortaYazi}>
        {baslik}
      </Yazi>
      {metin ? (
        <Yazi boyut={14.5} renk={R.soluk} style={p.ortaYazi}>
          {metin}
        </Yazi>
      ) : null}
      {dugme ? <Dugme metin={dugme.metin} onPress={dugme.onPress} style={p.bosDugme} /> : null}
    </View>
  );
}

/** Pencere: alttan açılan kart (varsayılan) ya da ortada. Boşluğa dokununca kapanır. */
export function Pencere({
  acik,
  onKapat,
  baslik,
  alt,
  orta,
  kapanmaz,
  children,
}: {
  acik: boolean;
  onKapat: () => void;
  baslik?: string;
  alt?: string;
  orta?: boolean;
  /** Dışına dokununca kapanmasın, kapat düğmesi görünmesin. */
  kapanmaz?: boolean;
  children?: ReactNode;
}) {
  return (
    <Modal supportedOrientations={['portrait', 'landscape']} visible={acik} transparent animationType="fade" onRequestClose={kapanmaz ? () => {} : onKapat} statusBarTranslucent>
      <KlavyeKap style={p.esnek}>
        <View style={[p.perde, orta && p.perdeOrta]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={kapanmaz ? undefined : onKapat} accessibilityLabel="Kapat" />
          <View style={[p.pencere, orta ? p.pencereOrta : p.pencereAlt]}>
            {baslik || !kapanmaz ? (
              <View style={p.pencereUst}>
                <View style={p.esnek}>
                  {baslik ? (
                    <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} accessibilityRole="header">
                      {baslik}
                    </Yazi>
                  ) : null}
                  {alt ? (
                    <Yazi boyut={13.5} renk={R.soluk}>
                      {alt}
                    </Yazi>
                  ) : null}
                </View>
                {kapanmaz ? null : <YuvarlakDugme ikon="close" ad="Kapat" onPress={onKapat} />}
              </View>
            ) : null}
            {children}
          </View>
        </View>
      </KlavyeKap>
    </Modal>
  );
}

/** İnce ilerleme çizgisi (0-100). */
export function Cubuk({ yuzde, renk = R.yesil }: { yuzde: number; renk?: string }) {
  return (
    <View style={p.cubuk}>
      <View style={[p.cubukDolu, { width: `${Math.max(0, Math.min(100, yuzde))}%`, backgroundColor: renk }]} />
    </View>
  );
}

const p = StyleSheet.create({
  esnek: { flex: 1 },
  ekran: { flex: 1, backgroundColor: R.krem },
  ust: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
  yuvarlak: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  sabitUst: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: 16, paddingBottom: 10, gap: 10 },
  kaydirIc: { flexGrow: 1, alignItems: 'center', paddingBottom: 28 },
  govde: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: 16, paddingTop: 2, gap: 12 },
  kenarOrta: { alignSelf: 'center' },
  ortala: { flexGrow: 1, justifyContent: 'center' },
  devamKap: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 104, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 18 },
  devamDugme: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: R.altin,
    backgroundColor: '#FFFCF5',
  },
  altSabit: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 8,
    backgroundColor: R.krem,
  },

  kart: { borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, padding: 14, ...golge },
  kartVurgu: { borderColor: R.sariKenar, backgroundColor: R.sari },

  dugme: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 18,
    overflow: 'hidden',
  },
  dugmeKucuk: { minHeight: 44, borderRadius: 14, paddingHorizontal: 14 },
  dugmeIkinci: { backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.altin },
  dugmeAltin: { backgroundColor: '#E9C35A' },
  dugmeTehlike: { backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.pembeKenar },
  dugmeYazi: { flexShrink: 1 },
  pasif: { opacity: 0.45 },

  girdiKap: { gap: 6 },
  girdiKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  girdiCok: { alignItems: 'flex-start', paddingVertical: 12 },
  girdiOdak: { borderColor: R.yesil },
  girdiHata: { borderColor: R.kirmizi },
  girdi: { flex: 1, fontFamily: 'Inter_600SemiBold', color: R.metin, paddingVertical: 10, outlineWidth: 0 },
  girdiCokYazi: { minHeight: 110, textAlignVertical: 'top', paddingVertical: 0 },

  cipler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cip: {
    minHeight: 40,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  cipSecili: { backgroundColor: R.yesilKoyu, borderColor: R.yesilKoyu },
  bolme: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  bolmeDugme: { flex: 1, minHeight: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },

  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: R.kenar },
  satirSon: { borderBottomWidth: 0 },
  deger: { flexShrink: 1, maxWidth: '45%', textAlign: 'right' },
  bolum: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },

  bos: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 36, paddingHorizontal: 20 },
  bosDaire: { width: 74, height: 74, borderRadius: 37, alignItems: 'center', justifyContent: 'center', backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  ortaYazi: { textAlign: 'center' },
  bosDugme: { marginTop: 8, alignSelf: 'stretch' },

  perde: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: 'rgba(20,32,24,0.55)' },
  perdeOrta: { justifyContent: 'center', padding: 22 },
  pencere: { width: '100%', maxWidth: 560, maxHeight: '88%', gap: 14, padding: 18, backgroundColor: R.krem },
  pencereAlt: { borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingBottom: 34 },
  pencereOrta: { borderRadius: 26 },
  pencereUst: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  cubuk: { height: 8, borderRadius: 4, backgroundColor: R.iz, overflow: 'hidden' },
  cubukDolu: { height: '100%', borderRadius: 4 },
});
