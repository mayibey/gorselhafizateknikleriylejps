/**
 * YENİ AÇIK TEMA: uygulama turu ve açıklama ipuçları (16 Ara 2026, gece çalışması).
 * Çizim 09-tur, seçim A (krem zemin, ortada telefon içinde gerçek ekran görüntüsü).
 * Veri ve tamamlanma davranışı eski dosyada kalır; burası yalnız görünümdür.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Modal, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi, golge } from './ortak';
import { Dugme, type IkonAdi } from './parcalar';

export type TurAdim = {
  baslik: string;
  metin: string;
  /** Küçük, ikincil açıklama (ör. resmî bağlantı yok notu). */
  not?: string;
  gorsel: ImageSourcePropType;
  gorselAd: string;
};

const EN_FAZLA_NUMARA = 6;
const EKRAN_ORAN = 402 / 874;

/** Çerçeveli telefon: içinde gerçek ekran görüntüsü. Boyu kabın boyuna göre ayarlanır. */
function Telefon({ gorsel, ad }: { gorsel: ImageSourcePropType; ad: string }) {
  const [kap, setKap] = useState({ w: 0, h: 0 });
  const kenar = 6;
  let h = Math.max(0, kap.h - 8);
  let w = h * EKRAN_ORAN + kenar * 2;
  if (w > kap.w - 8) {
    w = Math.max(0, kap.w - 8);
    h = (w - kenar * 2) / EKRAN_ORAN;
  }
  return (
    <View style={s.telefonKap} onLayout={(e) => setKap({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {kap.h > 0 ? (
        <View style={[s.telefon, { width: w, height: h + kenar * 2 }]} accessible accessibilityRole="image" accessibilityLabel={ad}>
          <Image source={gorsel} style={s.ekranGorsel} resizeMode="cover" />
        </View>
      ) : null}
    </View>
  );
}

/** Adım göstergesi: az adımda numaralı daireler, çok adımda ince çubuk. */
function Adimlar({ adim, toplam }: { adim: number; toplam: number }) {
  const ad = `Adım ${adim + 1} / ${toplam}`;
  if (toplam > EN_FAZLA_NUMARA) {
    return (
      <View style={s.cubukKap} accessible accessibilityRole="progressbar" accessibilityLabel={ad}>
        <View style={s.cubukIz}>
          <View style={[s.cubukDolu, { width: `${((adim + 1) / toplam) * 100}%` }]} />
        </View>
        <Yazi boyut={12.5} agirlik="yari" renk={R.soluk}>
          {adim + 1} / {toplam}
        </Yazi>
      </View>
    );
  }
  return (
    <View style={s.adimlar} accessible accessibilityLabel={ad}>
      {Array.from({ length: toplam }).map((_, i) => {
        const simdi = i === adim;
        const bitti = i < adim;
        return (
          <View key={i} style={s.adimSatir}>
            {i > 0 ? <View style={[s.cizgi, i <= adim && s.cizgiAcik]} /> : null}
            <View style={[s.daire, bitti && s.daireBitti, simdi && s.daireSimdi]}>
              {bitti ? (
                <MaterialCommunityIcons name="check" size={o(15)} color={R.yesil} />
              ) : (
                <Yazi boyut={13.5} agirlik="cokKalin" renk={simdi ? R.altinKoyu : R.soluk}>
                  {i + 1}
                </Yazi>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

export function YeniTur({ adimlar, onTamam }: { adimlar: TurAdim[]; onTamam: () => void }) {
  const [adim, setAdim] = useState(0);
  const toplam = adimlar.length;
  const sonMu = adim >= toplam - 1;
  const a = adimlar[adim];
  return (
    <SafeAreaView style={s.ekran} edges={['top', 'left', 'right', 'bottom']}>
      <View style={s.ust}>
        <Bas onPress={onTamam} hitSlop={8} accessibilityRole="button" accessibilityLabel="Turu geç" style={s.gec}>
          <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
            Geç
          </Yazi>
        </Bas>
      </View>
      <View style={s.govde}>
        <Telefon gorsel={a.gorsel} ad={a.gorselAd} />
        <View style={s.yazilar}>
          <Yazi boyut={22} agirlik="serif" renk={R.yesilKoyu} style={s.orta} adjustsFontSizeToFit numberOfLines={2} minimumFontScale={0.75} accessibilityRole="header">
            {a.baslik}
          </Yazi>
          <Yazi boyut={15} agirlik="orta" renk={R.metin} style={s.orta}>
            {a.metin}
          </Yazi>
          {a.not ? (
            <Yazi boyut={11.5} renk={R.soluk} style={s.orta}>
              {a.not}
            </Yazi>
          ) : null}
        </View>
        <Adimlar adim={adim} toplam={toplam} />
      </View>
      <View style={s.alt}>
        {adim > 0 ? <Dugme tur="ikinci" metin="Geri" onPress={() => setAdim((x) => Math.max(0, x - 1))} style={s.geri} /> : null}
        <Dugme metin={sonMu ? 'Başla' : 'Devam'} onPress={sonMu ? onTamam : () => setAdim((x) => x + 1)} style={s.devam} />
      </View>
    </SafeAreaView>
  );
}

/** Açıklama ipucu penceresi (kart ve sınav ekranlarında ilk açılışta). */
export function YeniIpucu({
  baslik,
  altyazi,
  maddeler,
  onKapat,
}: {
  baslik: string;
  altyazi?: string;
  maddeler: { ikon: IkonAdi; metin: string }[];
  onKapat: () => void;
}) {
  return (
    <Modal supportedOrientations={['portrait', 'landscape']} transparent animationType="fade" onRequestClose={onKapat} statusBarTranslucent>
      <View style={s.perde}>
        <View style={s.ipucuKart}>
          <Yazi boyut={22} agirlik="serif" renk={R.yesilKoyu} accessibilityRole="header">
            {baslik}
          </Yazi>
          {altyazi ? (
            <Yazi boyut={14} renk={R.soluk}>
              {altyazi}
            </Yazi>
          ) : null}
          <View style={s.maddeler}>
            {maddeler.map((m, i) => (
              <View key={i} style={s.madde}>
                <View style={s.maddeIkon}>
                  <MaterialCommunityIcons name={m.ikon} size={o(21)} color={R.altinKoyu} />
                </View>
                <Yazi boyut={14.5} renk={R.metin} style={s.maddeMetin}>
                  {m.metin}
                </Yazi>
              </View>
            ))}
          </View>
          <Dugme metin="Anladım" onPress={onKapat} />
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: R.krem },
  ust: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', alignItems: 'flex-end', paddingHorizontal: 16, paddingTop: 6 },
  gec: { minHeight: 44, minWidth: 64, paddingHorizontal: 18, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1, borderColor: R.sariKenar },
  govde: { flex: 1, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: 20, gap: 10 },
  telefonKap: { flex: 1, minHeight: 120, alignItems: 'center', justifyContent: 'center' },
  telefon: { borderRadius: 26, borderWidth: 6, borderColor: R.metin, overflow: 'hidden', backgroundColor: R.kart, ...golge },
  ekranGorsel: { width: '100%', height: '100%' },
  yazilar: { gap: 6, alignItems: 'center' },
  orta: { textAlign: 'center' },
  adimlar: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingBottom: 4 },
  adimSatir: { flexDirection: 'row', alignItems: 'center' },
  cizgi: { width: 16, height: 2, backgroundColor: R.iz },
  cizgiAcik: { backgroundColor: R.yesilAcikKenar },
  daire: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.kenar },
  daireBitti: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar },
  daireSimdi: { backgroundColor: R.altinZemin, borderColor: R.altin },
  cubukKap: { alignItems: 'center', gap: 4, paddingBottom: 4 },
  cubukIz: { width: '70%', height: 6, borderRadius: 3, backgroundColor: R.iz, overflow: 'hidden' },
  cubukDolu: { height: '100%', borderRadius: 3, backgroundColor: R.altin },
  alt: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  geri: { flex: 1 },
  devam: { flex: 2 },

  perde: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 22, backgroundColor: 'rgba(20,32,24,0.55)' },
  ipucuKart: { width: '100%', maxWidth: 460, gap: 12, padding: 20, borderRadius: 24, backgroundColor: R.krem, borderWidth: 1, borderColor: R.kenar },
  maddeler: { gap: 12, marginVertical: 4 },
  madde: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  maddeIkon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
  maddeMetin: { flex: 1 },
});
