/**
 * YENİ AÇIK TEMA — test/deneme bitince gelen sonuç ekranı (16 Ara 2026). Puan hesabı, yanlış listesi,
 * takdir belgesi kuralı ve gidilecek yerler `app/sinav.tsx`'te; burada yalnız görünüm.
 * Maç sonucuyla aynı düzen: üstte beyaz sonuç kartı, altta yanlışlar, en altta tek dolu yeşil düğme.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import { o } from '@/lib/ekran-olcek';

import { R, Yazi } from './ortak';
import { Bolum, Cubuk, Dugme, Kart } from './parcalar';

const H = ['A', 'B', 'C', 'D', 'E'];

export type YeniYanlis = {
  no: number;
  kaynak?: string;
  soru: string;
  benim: number;
  dogru: number;
  siklar: readonly string[];
  aciklama?: string;
  eylem: string | null;
  onEylem: () => void;
};

export function YeniTestSonuc({
  dogru,
  toplam,
  yuzde,
  puan,
  toplamPuan,
  bos,
  yanlislar,
  tamNot,
  belge,
  sonraki,
  onSonraki,
  onZayif,
  onSonuclar,
  onTekrar,
  onBitir,
}: {
  dogru: number;
  toplam: number;
  yuzde: number;
  puan: number;
  toplamPuan: number;
  bos: number;
  yanlislar: YeniYanlis[];
  /** Hepsi doğruysa gösterilen kısa not. */
  tamNot?: string | null;
  belge?: ReactNode;
  sonraki: string | null;
  onSonraki: () => void;
  onZayif: () => void;
  onSonuclar?: () => void;
  onTekrar: () => void;
  onBitir: () => void;
}) {
  const yanlis = yanlislar.length - bos;
  const varYanlis = yanlislar.length > 0;
  return (
    <View style={s.kap}>
      <ScrollView style={s.esnek} contentContainerStyle={s.ic} showsVerticalScrollIndicator={false}>
        <Kart style={s.ozet}>
          <Yazi boyut={28} agirlik="serif" renk={R.yesilKoyu} style={s.orta} accessibilityRole="header">
            {puan} / {toplamPuan} puan
          </Yazi>
          <Cubuk yuzde={yuzde} renk={R.altin} />
          <View style={s.uclu}>
            <Sayi deger={dogru} ad="doğru" renk={R.yesil} />
            <View style={s.cizgi} />
            <Sayi deger={yanlis} ad="yanlış" renk={R.kirmiziKoyu} />
            <View style={s.cizgi} />
            <Sayi deger={bos} ad="boş" renk={R.soluk} />
          </View>
          {tamNot ? (
            <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
              {tamNot}
            </Yazi>
          ) : null}
        </Kart>
        {belge}
        {varYanlis && sonraki ? <Dugme tur="ikinci" ikon="cards-outline" metin="Yanlış kartları çalış" onPress={onZayif} /> : null}

        {varYanlis ? <Bolum ad={bos > 0 ? 'Yanlış ve boş sorular' : 'Yanlış sorular'} /> : null}
        {yanlislar.map((y) => (
          <Kart key={y.no} style={s.soru}>
            <Yazi boyut={12.5} agirlik="kalin" renk={R.altinKoyu}>
              Soru {y.no}
              {y.kaynak ? `, ${y.kaynak}` : ''}
            </Yazi>
            <SoruMetni variant="kucuk" bold color="anaMetin" metin={y.soru} yeni />
            <Cevap iyi={false} metin={y.benim >= 0 ? `${H[y.benim]}) ${y.siklar[y.benim]}` : 'Boş bıraktın'} ad="Senin cevabın" />
            <Cevap iyi metin={`${H[y.dogru]}) ${y.siklar[y.dogru]}`} ad="Doğru cevap" />
            {y.aciklama ? (
              <View style={s.aciklama}>
                <AciklamaMetni variant="kucuk" color="anaMetin" metin={y.aciklama} />
              </View>
            ) : null}
            {y.eylem ? <Dugme kucuk tur="ikinci" ikon="card-text-outline" metin={y.eylem} onPress={y.onEylem} /> : null}
          </Kart>
        ))}
      </ScrollView>
      <View style={s.alt}>
        {sonraki ? (
          <Dugme metin={sonraki} sagIkon="arrow-right" onPress={onSonraki} />
        ) : varYanlis ? (
          <Dugme metin="Yanlış kartları çalış" ikon="cards-outline" onPress={onZayif} />
        ) : null}
        <View style={s.ikili}>
          <Dugme kucuk tur="ikinci" metin="Tekrar çöz" onPress={onTekrar} style={s.esnek} />
          {onSonuclar ? <Dugme kucuk tur="ikinci" metin="Sonuçlarım" onPress={onSonuclar} style={s.esnek} /> : null}
          <Dugme kucuk tur={sonraki || varYanlis ? 'ikinci' : 'ana'} metin="Bitir" onPress={onBitir} style={s.esnek} />
        </View>
      </View>
    </View>
  );
}

function Sayi({ deger, ad, renk }: { deger: number; ad: string; renk: string }) {
  return (
    <View style={s.sayi}>
      <Yazi boyut={22} agirlik="cokKalin" renk={renk}>
        {deger}
      </Yazi>
      <Yazi boyut={12.5} renk={R.soluk}>
        {ad}
      </Yazi>
    </View>
  );
}

function Cevap({ iyi, ad, metin }: { iyi: boolean; ad: string; metin: string }) {
  const renk = iyi ? R.yesil : R.kirmiziKoyu;
  return (
    <View style={s.cevap}>
      <MaterialCommunityIcons name={iyi ? 'check-circle' : 'close-circle'} size={o(18)} color={renk} />
      <Yazi boyut={13.5} agirlik="yari" renk={renk} style={s.esnek}>
        {ad}: {metin}
      </Yazi>
    </View>
  );
}

const s = StyleSheet.create({
  kap: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  ic: { paddingHorizontal: 16, paddingTop: 6, paddingBottom: 20, gap: 12 },
  ozet: { gap: 12, paddingVertical: 18, borderBottomWidth: 2, borderBottomColor: R.altin },
  uclu: { flexDirection: 'row', alignItems: 'center' },
  cizgi: { width: 1.5, height: 30, backgroundColor: R.kenar },
  sayi: { flex: 1, alignItems: 'center' },
  soru: { gap: 9 },
  cevap: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  aciklama: { backgroundColor: R.sari, borderRadius: 12, padding: 11 },
  alt: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 10, gap: 9, borderTopWidth: 1, borderTopColor: R.kenar },
  ikili: { flexDirection: 'row', gap: 9 },
});
