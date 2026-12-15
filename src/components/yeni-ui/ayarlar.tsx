/**
 * YENİ AÇIK TEMA — Ayarlar (16 Ara 2026, seçenek A): üç grup (Çalışma, Hesap, Yardım), düz başlık,
 * beyaz kart. Değerler ve yönlendirmeler `app/ayarlar.tsx`'ten gelir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { R, Yazi } from './ortak';
import { Bolum, Kart, Satir, YeniSayfa, type IkonAdi } from './parcalar';

export type AyarSatiri = {
  ikon: IkonAdi;
  ad: string;
  deger?: string | null;
  /** Değiştirilemez satır: kilit ikonu, dokunulmaz. */
  kilitli?: boolean;
  /** Okunmamış cevap gibi dikkat isteyen durum. */
  yeni?: string | null;
  onPress?: () => void;
};

export function YeniAyarlar({ gruplar, surum, onGeri }: { gruplar: { ad: string; satirlar: AyarSatiri[] }[]; surum: string; onGeri: () => void }) {
  return (
    <YeniSayfa baslik="Ayarlar" onGeri={onGeri}>
      {gruplar.map((g) => (
        <View key={g.ad} style={s.grup}>
          <Bolum ad={g.ad} />
          <Kart style={s.kart}>
            {g.satirlar.map((x, i) => (
              <Satir
                key={x.ad}
                ikon={x.ikon}
                ad={x.ad}
                alt={x.yeni}
                deger={x.deger}
                son={i === g.satirlar.length - 1}
                onPress={x.kilitli ? undefined : x.onPress}
                sag={x.kilitli ? <MaterialCommunityIcons name="lock-outline" size={o(18)} color={R.soluk} accessibilityLabel="Değiştirilemez" /> : undefined}
              />
            ))}
          </Kart>
        </View>
      ))}
      <Yazi boyut={12.5} renk={R.soluk} style={s.surum}>
        Sürüm {surum}
      </Yazi>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  grup: { gap: 8 },
  kart: { paddingVertical: 2 },
  surum: { textAlign: 'center', marginTop: 4 },
});
