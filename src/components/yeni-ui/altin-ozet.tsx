/**
 * YENİ AÇIK TEMA: Altın Özet kitapları (16 Ara 2026, A seçeneği: kapak resimli alt alta satırlar; kaldığın yer kutusu kodda olmadığı için yok).
 * Yalnız görünüm; kitap listesi, kilit kararı ve açma app/altin-ozet.tsx içinde.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, View } from 'react-native';

import type { BransKitap } from '@/lib/brans-kitap';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { BosDurum, YeniSayfa } from './parcalar';

export type YeniAltinOzetProps = {
  onGeri?: () => void;
  yukleniyor: boolean;
  liste: BransKitap[];
  kilitli: boolean;
  /** Branş kitabı henüz yüklenmemiş. */
  bransHazirlaniyor: boolean;
  onAc: (k: BransKitap) => void;
  onTekrar: () => void;
};

export function YeniAltinOzet(p: YeniAltinOzetProps) {
  return (
    <YeniSayfa baslik="Altın Özet" alt="Hüküm, sade açıklaması ve sınav tuzağı bir arada" onGeri={p.onGeri}>
      <View style={s.bilgi}>
        <MaterialCommunityIcons name="star-four-points" size={o(20)} color={R.altinKoyu} />
        <Yazi boyut={13.5} renk={R.metin} style={s.esnek}>
          Yıldızlı noktalar çıkmış sınavlarda gerçekten sorulanlardır. Kitap kaldığın sayfadan açılır.
        </Yazi>
      </View>
      {p.yukleniyor ? <DurumKart /> : null}
      {p.liste.map((k) => (
        <Bas
          key={k.id}
          onPress={() => {
            hafifDokun();
            p.onAc(k);
          }}
          accessibilityRole="button"
          accessibilityLabel={p.kilitli ? `${k.baslik}, kilitli, premium üyelere açık` : `${k.baslik}, okumak için aç`}
          style={s.kart}>
          <Image source={require('../../../assets/ui/denemeler/kitapcik.png')} style={s.kapak} resizeMode="contain" />
          <View style={s.ayrac} />
          <View style={s.esnek}>
            <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={3}>
              {k.baslik}
            </Yazi>
          </View>
          {p.kilitli ? (
            <View style={s.kilit}>
              <MaterialCommunityIcons name="lock" size={o(22)} color={R.altinKoyu} />
              <Yazi boyut={11.5} agirlik="cokKalin" renk={R.altinKoyu} style={s.ortaYazi}>
                Premium üyelere açık
              </Yazi>
            </View>
          ) : (
            <MaterialCommunityIcons name="chevron-right" size={o(24)} color={R.yesilKoyu} />
          )}
        </Bas>
      ))}
      {!p.yukleniyor && p.bransHazirlaniyor && p.liste.length > 0 ? (
        <View style={[s.kart, s.pasif]}>
          <View style={s.halka}>
            <MaterialCommunityIcons name="progress-clock" size={o(24)} color={R.soluk} />
          </View>
          <View style={s.esnek}>
            <Yazi boyut={15.5} agirlik="cokKalin" renk={R.soluk} numberOfLines={2}>
              Branş kitabın hazırlanıyor
            </Yazi>
            <Yazi boyut={13} renk={R.soluk}>
              Branş kitapları sırayla yükleniyor. Hazır olunca burada görünür.
            </Yazi>
          </View>
        </View>
      ) : null}
      {!p.yukleniyor && p.liste.length === 0 ? (
        <BosDurum ikon="wifi-off" baslik="Kitap listesi alınamadı" metin="Bağlantını kontrol edip tekrar dene." dugme={{ metin: 'Tekrar dene', onPress: p.onTekrar }} />
      ) : null}
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  bilgi: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 16, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  kart: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 96, padding: 12, borderRadius: 20, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar, ...golge },
  kapak: { width: 54, height: 72 },
  ayrac: { width: 1.5, alignSelf: 'stretch', marginVertical: 6, backgroundColor: R.altin },
  kilit: { alignItems: 'center', gap: 2, maxWidth: 92 },
  ortaYazi: { textAlign: 'center' },
  pasif: { opacity: 0.8 },
  halka: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
});
