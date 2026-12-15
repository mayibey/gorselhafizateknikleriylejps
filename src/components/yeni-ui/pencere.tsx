/**
 * YENİ AÇIK TEMA: açılır pencerelerin ORTAK kabı (16 Ara 2026).
 *
 * Tek dil: yarı saydam koyu örtü (rgba(27,42,32,0.45)), alttan açılan ya da ortada sıcak beyaz kart,
 * köşe 22, koyu yeşil serif başlık, kısa metin, TEK dolu yeşil ana düğme, ikinci düğme beyaz + altın kenar.
 * Yalnız yeni temada kullanılır; eski pencereler kendi dosyalarında aynen durur.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { R, Yazi, golge } from './ortak';
import { Cubuk, Dugme, type IkonAdi } from './parcalar';

export const PERDE = 'rgba(27,42,32,0.45)';

/** Pencere kartı (Modal'sız): ön izleme ve gövde yerleşimi için ayrı dışa verilir. */
export function PencereKart({
  children,
  alt,
  style,
}: {
  children?: ReactNode;
  /** Alttan açılan hâl: üst köşeler 22, alt köşe düz. */
  alt?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[s.kart, alt && s.kartAlt, style]}>{children}</View>;
}

/**
 * Pencere: Modal + örtü + kart. `orta`: ortada (varsayılan alttan). `kapanmaz`: dışına dokununca
 * ve geri tuşuyla kapanmaz. `tamEkran`: örtü yerine krem zemin (zorunlu güncelleme gibi).
 */
export function YeniPencere({
  acik = true,
  onKapat,
  orta,
  kapanmaz,
  tamEkran,
  ad = 'Pencere',
  children,
  sabitAlt,
  kaydirmaz,
  onizleme,
  animasyonsuz,
}: {
  acik?: boolean;
  onKapat?: () => void;
  orta?: boolean;
  kapanmaz?: boolean;
  tamEkran?: boolean;
  /** Ekran okuyucu için pencere adı. */
  ad?: string;
  children?: ReactNode;
  /** Kaydırılan gövdenin altında hep görünen düğme alanı. */
  sabitAlt?: ReactNode;
  /** İçerik kendi kaydırmasını taşıyorsa (iç içe kaydırma olmasın). */
  kaydirmaz?: boolean;
  /** Modal olmadan yalnız kartı çizer (deneme sayfası için). */
  onizleme?: boolean;
  /** Sık yenilenen pencerede (yüzde sayacı) açılış animasyonu tekrarlanmasın. */
  animasyonsuz?: boolean;
}) {
  const kapat = kapanmaz || !onKapat ? undefined : onKapat;
  const govde = (
    <PencereKart alt={!orta && !tamEkran} style={s.kartSinir}>
      <View accessibilityViewIsModal accessibilityLabel={ad} style={s.kartIc}>
        {!orta && !tamEkran ? <View style={s.tutamac} /> : null}
        {kaydirmaz ? (
          <View style={s.kaydirIc}>{children}</View>
        ) : (
          <ScrollView style={s.kaydir} contentContainerStyle={s.kaydirIc} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} bounces={false}>
            {children}
          </ScrollView>
        )}
        {sabitAlt ? <View style={s.sabitAlt}>{sabitAlt}</View> : null}
      </View>
    </PencereKart>
  );
  if (onizleme) return govde;
  return (
    <Modal visible={acik} transparent animationType={animasyonsuz ? 'none' : orta ? 'fade' : 'slide'} onRequestClose={kapat ?? (() => {})} statusBarTranslucent>
      <KeyboardAvoidingView style={s.esnek} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[s.perde, orta || tamEkran ? s.perdeOrta : s.perdeAlt, tamEkran && s.perdeTam]}>
          {tamEkran ? null : <Pressable style={StyleSheet.absoluteFill} onPress={kapat} accessibilityElementsHidden importantForAccessibility="no" />}
          {govde}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** Başlık bloğu: isteğe bağlı yumuşak ikon, serif başlık (rakam varsa Inter), kısa metin. */
export function PencereBaslik({
  baslik,
  metin,
  ikon,
  ikonRenk = R.altinKoyu,
  ikonZemin = R.kart,
  ikonKenar = R.altin,
  sol,
}: {
  baslik: string;
  metin?: string;
  ikon?: IkonAdi;
  ikonRenk?: string;
  ikonZemin?: string;
  ikonKenar?: string;
  /** Sola yaslı (form pencereleri); varsayılan ortalı. */
  sol?: boolean;
}) {
  const rakamli = /\d/.test(baslik);
  return (
    <View style={[s.baslikKap, sol && s.baslikSol]}>
      {ikon ? (
        <View style={[s.ikonDaire, { backgroundColor: ikonZemin, borderColor: ikonKenar }]}>
          <MaterialCommunityIcons name={ikon} size={o(30)} color={ikonRenk} />
        </View>
      ) : null}
      <Yazi boyut={22} agirlik={rakamli ? 'cokKalin' : 'serif'} renk={R.yesilKoyu} accessibilityRole="header" style={sol ? undefined : s.orta}>
        {baslik}
      </Yazi>
      {metin ? (
        <Yazi boyut={14.5} renk={R.soluk} style={sol ? undefined : s.orta}>
          {metin}
        </Yazi>
      ) : null}
    </View>
  );
}

/** Kısa gövde metni. */
export function PencereMetin({ children, orta = true, renk = R.soluk, boyut = 14.5 }: { children?: ReactNode; orta?: boolean; renk?: string; boyut?: number }) {
  return (
    <Yazi boyut={boyut} renk={renk} style={orta ? s.orta : undefined}>
      {children}
    </Yazi>
  );
}

/** İnce altın ilerleme çubuğu (dolu kısım altın; yeşil yalnız ana düğmede). */
export function PencereIlerleme({ yuzde }: { yuzde: number }) {
  return (
    <View accessible accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(yuzde) }} accessibilityLabel={`Yüzde ${Math.round(yuzde)}`}>
      <Cubuk yuzde={yuzde} renk={R.altin} />
    </View>
  );
}

type DugmeVeri = { metin: string; onPress: () => void; ikon?: IkonAdi; yukleniyor?: boolean; pasif?: boolean };

/**
 * Düğme grubu: tek dolu yeşil ana düğme; ikinci düğme beyaz + altın kenar; üçüncü düz yazı.
 * `yanyana`: ikinci ile ana aynı satırda (kısa metinli çiftler).
 */
export function PencereDugmeler({ ana, ikinci, sade, yanyana }: { ana?: DugmeVeri; ikinci?: DugmeVeri; sade?: DugmeVeri; yanyana?: boolean }) {
  const anaD = ana ? <Dugme metin={ana.metin} ikon={ana.ikon} onPress={ana.onPress} yukleniyor={ana.yukleniyor} pasif={ana.pasif} style={yanyana ? s.esnek : undefined} /> : null;
  const ikiD = ikinci ? <Dugme metin={ikinci.metin} ikon={ikinci.ikon} tur="ikinci" onPress={ikinci.onPress} yukleniyor={ikinci.yukleniyor} pasif={ikinci.pasif} style={yanyana ? s.esnek : undefined} /> : null;
  return (
    <View style={s.dugmeler}>
      {yanyana ? (
        <View style={s.yanyana}>
          {ikiD}
          {anaD}
        </View>
      ) : (
        <>
          {anaD}
          {ikiD}
        </>
      )}
      {sade ? <Dugme metin={sade.metin} tur="sade" kucuk onPress={sade.onPress} pasif={sade.pasif} /> : null}
    </View>
  );
}

/**
 * Seçim satırı (tek seçimli liste): seçili = açık yeşil zemin + yeşil kenar + onay ikonu.
 * Renk tek başına anlam taşımasın diye seçili satırda ikon da vardır.
 */
export function PencereSecenek({ ad, secili, onPress }: { ad: string; secili: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: secili }}
      accessibilityLabel={ad}
      style={({ pressed }) => [s.secenek, secili && s.secenekSecili, pressed && s.basili]}>
      <MaterialCommunityIcons name={secili ? 'check-circle' : 'circle-outline'} size={o(22)} color={secili ? R.yesil : R.soluk} />
      <Yazi boyut={15} agirlik={secili ? 'kalin' : 'orta'} style={s.esnek}>
        {ad}
      </Yazi>
    </Pressable>
  );
}

/** Pencere içi hata satırı (kırmızı yazı + ikon). */
export function PencereHata({ metin }: { metin: string }) {
  return (
    <View style={s.hata} accessible accessibilityLiveRegion="polite" accessibilityLabel={metin}>
      <MaterialCommunityIcons name="alert-circle-outline" size={o(18)} color={R.kirmiziKoyu} />
      <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} style={s.esnek}>
        {metin}
      </Yazi>
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  perde: { flex: 1, alignItems: 'center', backgroundColor: PERDE },
  perdeAlt: { justifyContent: 'flex-end' },
  perdeOrta: { justifyContent: 'center', padding: 20 },
  perdeTam: { backgroundColor: R.krem },
  kart: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    ...golge,
  },
  kartAlt: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottomWidth: 0 },
  kartSinir: { maxHeight: '90%' },
  kartIc: { flexShrink: 1, padding: 20, paddingBottom: 22 },
  tutamac: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: R.altin, marginTop: -8, marginBottom: 12 },
  kaydir: { flexGrow: 0, flexShrink: 1 },
  kaydirIc: { gap: 14 },
  sabitAlt: { paddingTop: 14, gap: 10 },
  baslikKap: { alignItems: 'center', gap: 8 },
  baslikSol: { alignItems: 'stretch' },
  ikonDaire: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  orta: { textAlign: 'center' },
  dugmeler: { gap: 10 },
  yanyana: { flexDirection: 'row', gap: 10 },
  secenek: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.beyaz,
  },
  secenekSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil },
  basili: { opacity: 0.85 },
  hata: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
