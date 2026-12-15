/**
 * YENİ AÇIK TEMA: seçim bileşenleri (16 Ara 2026). İlk kurulum (rütbe + branş), branş değiştirme,
 * rütbe ve ad soyad kapısı bu dosyadaki parçaları kullanır. Yalnız veriyi çizer; seçim mantığı,
 * kayıt ve yönlendirme çağıran ekranda kalır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi, golge } from './ortak';
import { Dugme, YeniSayfa } from './parcalar';

export type SecimOge = { k: string; ad: string };

/** Yuvarlak işaretli tek seçenek (radyo). Seçiliyken koyu yeşil dolgu, işaret ve kalın yazı. */
export function SecimSatiri({
  ad,
  secili,
  onSec,
  kutu,
}: {
  ad: string;
  secili: boolean;
  onSec: () => void;
  /** Izgara karosu: yazı iki satıra sarabilir. */
  kutu?: boolean;
}) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onSec();
      }}
      accessibilityRole="radio"
      accessibilityLabel={ad}
      accessibilityState={{ selected: secili, checked: secili }}
      style={[s.satir, kutu && s.kutu, secili && s.satirSecili]}>
      <View style={[s.halka, secili && s.halkaSecili]}>
        {secili ? <MaterialCommunityIcons name="check" size={o(14)} color={R.beyaz} /> : null}
      </View>
      <Yazi
        boyut={15.5}
        agirlik={secili ? 'cokKalin' : 'kalin'}
        renk={secili ? R.yesilKoyu : R.metin}
        numberOfLines={kutu ? 2 : 1}
        style={s.satirYazi}>
        {ad}
      </Yazi>
    </Bas>
  );
}

/** Başlıklı beyaz kart; içine seçenekler konur. */
export function SecimKarti({ baslik, children }: { baslik?: string; children?: React.ReactNode }) {
  return (
    <View style={s.kart} accessibilityRole="radiogroup">
      {baslik ? (
        <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} accessibilityRole="header">
          {baslik}
        </Yazi>
      ) : null}
      {children}
    </View>
  );
}

/** Seçenekleri iki sütunlu ızgara olarak dizer (rütbe). */
export function SecimIzgara({
  secenekler,
  secili,
  onSec,
}: {
  secenekler: readonly SecimOge[];
  secili: string | null | undefined;
  onSec: (k: string) => void;
}) {
  return (
    <View style={s.izgara}>
      {secenekler.map((x) => (
        <View key={x.k} style={s.izgaraHucre}>
          <SecimSatiri kutu ad={x.ad} secili={x.k === secili} onSec={() => onSec(x.k)} />
        </View>
      ))}
    </View>
  );
}

/** Seçenekleri alt alta dizer (branş). */
export function SecimListe({
  secenekler,
  secili,
  onSec,
}: {
  secenekler: readonly SecimOge[];
  secili: string | null | undefined;
  onSec: (k: string) => void;
}) {
  return (
    <View style={s.liste}>
      {secenekler.map((x) => (
        <SecimSatiri key={x.k} ad={x.ad} secili={x.k === secili} onSec={() => onSec(x.k)} />
      ))}
    </View>
  );
}

/**
 * Tek liste sayfası (branş değiştir, rütbe): geri oklu sayfa, seçim kartı. Seçince çağıran ekran
 * kendi kuralını işletir (kaydet, geri dön ya da uyarı ver).
 */
export function SecimSayfasi({
  baslik,
  alt,
  onGeri,
  secenekler,
  secili,
  onSec,
  izgara,
}: {
  baslik: string;
  alt?: string;
  onGeri: () => void;
  secenekler: readonly SecimOge[];
  secili: string | null | undefined;
  onSec: (k: string) => void;
  izgara?: boolean;
}) {
  return (
    <YeniSayfa baslik={baslik} alt={alt} onGeri={onGeri}>
      <SecimKarti>
        {izgara ? (
          <SecimIzgara secenekler={secenekler} secili={secili} onSec={onSec} />
        ) : (
          <SecimListe secenekler={secenekler} secili={secili} onSec={onSec} />
        )}
      </SecimKarti>
    </YeniSayfa>
  );
}

/** İlk kurulum: rütbe (2x2) + branş (alt alta), altta sabit "Devam et". */
export function KurulumEkrani({
  baslik,
  alt,
  rutbeler,
  rutbe,
  onRutbe,
  branslar,
  brans,
  onBrans,
  hata,
  mesgul,
  onDevam,
}: {
  baslik: string;
  alt: string;
  rutbeler: readonly SecimOge[];
  rutbe: string | null;
  onRutbe: (k: string) => void;
  branslar: readonly SecimOge[];
  brans: string | null;
  onBrans: (k: string) => void;
  hata: string | null;
  mesgul: boolean;
  onDevam: () => void;
}) {
  return (
    <YeniSayfa
      altSabit={
        <>
          {hata ? (
            <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} style={s.ortala} accessibilityRole="alert">
              {hata}
            </Yazi>
          ) : null}
          <Dugme metin="Devam et" onPress={onDevam} yukleniyor={mesgul} />
        </>
      }>
      <View style={s.baslikKap}>
        <Yazi boyut={26} agirlik="serif" renk={R.yesilKoyu} style={s.ortala} accessibilityRole="header">
          {baslik}
        </Yazi>
        <Yazi boyut={14} renk={R.soluk} style={s.ortala}>
          {alt}
        </Yazi>
      </View>
      <SecimKarti baslik="Rütbe">
        <SecimIzgara secenekler={rutbeler} secili={rutbe} onSec={onRutbe} />
      </SecimKarti>
      <SecimKarti baslik="Branş">
        <SecimListe secenekler={branslar} secili={brans} onSec={onBrans} />
      </SecimKarti>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  kutu: { minHeight: 56, flex: 1 },
  satirSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil, borderWidth: 1.5 },
  satirYazi: { flex: 1, flexShrink: 1 },
  halka: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: R.soluk,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.beyaz,
  },
  halkaSecili: { borderColor: R.yesil, backgroundColor: R.yesil },
  kart: {
    gap: 10,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    ...golge,
  },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  izgaraHucre: { width: '48.5%', flexGrow: 1, flexBasis: '45%', flexDirection: 'row' },
  liste: { gap: 8 },
  baslikKap: { gap: 4, alignItems: 'center', paddingVertical: 4 },
  ortala: { textAlign: 'center' },
});
