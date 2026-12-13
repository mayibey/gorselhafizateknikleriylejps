/**
 * YENİ AÇIK TEMA — Oyunlar menüsü (13 Ara 2026).
 *
 * Liste, oyun sayfasındaki OYUNLAR dizisinin (src/assets/oyun-merkezi-html.ts) aynısıdır:
 * kimlik, ad, açıklama ve grup oradan birebir alındı. Oyun sayfasına yeni oyun eklenirse
 * BURAYA DA eklenmeli. Yıldız işareti sayfadaki "Öne Çıkanlar" grubunu gösterir.
 * Er Meydanı uygulamanın kendi ekranında (lobi) açılır; diğerleri oyun sayfasında.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';

import { Bas, CamKart, EkranBaslik, KARO_RENKLERI, YR, Yazi, YeniEkran, koyulas } from './ortak';

type IkonAdi = keyof typeof MaterialCommunityIcons.glyphMap;

type Oyun = { id: string; ad: string; ac: string; ikon: IkonAdi; one?: boolean };

const OYUNLAR: Oyun[] = [
  { id: 'ermeydani', ad: 'Er Meydanı', ikon: 'sword-cross', ac: 'Canlı rakiple 10 soruluk düello. Oda kur, arkadaşını çağır, ligde yüksel.' },
  { id: 'cengel', ad: 'Çengel Bulmaca', ikon: 'grid', one: true, ac: 'Soruyu oku, cevabı harf harf kutulara yaz.' },
  { id: 'dy', ad: 'Doğru mu Yanlış mı', ikon: 'check-decagram-outline', one: true, ac: 'İfade doğru mu yanlış mı? 60 saniyen var.' },
  { id: 'milyoner', ad: 'Rütbe Merdiveni', ikon: 'stairs-up', one: true, ac: '12 soruda er’den generale. Üç joker hakkın var.' },
  { id: 'asmaca', ad: 'Adam Asmaca', ikon: 'alphabetical-variant', ac: 'Soruyu oku, cevabı harf harf bul.' },
  { id: 'ayrim', ad: 'TCK-CMK-Kabahat Üçlüsü', ikon: 'scale-balance', ac: 'Kural hangisinde: Ceza Kanunu, Ceza Muhakemesi, Kabahatler?' },
  { id: 'bosluk', ad: 'Boşluk Doldurma', ikon: 'form-textbox', ac: 'Madde metninden silinen kelimeyi bul.' },
  { id: 'terazi', ad: 'Ceza Terazisi', ikon: 'scale-unbalanced', ac: 'Suçun cezasının alt ve üst sınırını tahmin et.' },
  { id: 'esles', ad: 'Kim Yapar?', ikon: 'account-switch-outline', ac: 'Hangi işlemi hangi makam yapar, eşleştir.' },
  { id: 'sure', ad: 'Süre Şeridi', ikon: 'timer-sand', ac: 'Kanundaki süreleri kısadan uzuna diz.' },
  { id: 'sira', ad: 'Sıraya Diz', ikon: 'sort-numeric-ascending', ac: 'Bir işlemin adımlarını doğru sıraya koy.' },
  { id: 'hangi', ad: 'Hangi Kanun?', ikon: 'book-search-outline', ac: 'Verilen kural hangi mevzuatta geçiyor?' },
  { id: 'yalan', ad: 'Yalancı Madde', ikon: 'card-search-outline', ac: 'Dört metinden yalnızca biri gerçek. Hangisi?' },
  { id: 'kelime', ad: 'Günün Maddesi', ikon: 'calendar-star', ac: 'Günde bir mevzuat terimi, altı hakta bul.' },
];

export function YeniOyunlar({ onSec }: { onSec: (id: string) => void }) {
  const router = useRouter();
  return (
    <YeniEkran>
      <EkranBaslik baslik="Oyunlar" />
      <Yazi boyut={14} renk={YR.metinSoluk}>
        {OYUNLAR.length} oyun
      </Yazi>
      <CamKart style={s.bant}>
        <MaterialCommunityIcons name="file-certificate-outline" size={20} color={YR.zumrut} />
        <Yazi boyut={13} agirlik="kalin" style={s.esnek}>
          Çıkmış sınav sorularından türetilmiştir
        </Yazi>
      </CamKart>
      <View style={s.izgara}>
        {OYUNLAR.map((o, i) => {
          const renk = KARO_RENKLERI[i % KARO_RENKLERI.length];
          return (
            <Bas
              key={o.id}
              onPress={() => {
                hafifDokun();
                if (o.id === 'ermeydani') router.push('/er-meydani-lobi');
                else onSec(o.id);
              }}
              accessibilityRole="button"
              accessibilityLabel={`${o.ad}: ${o.ac}`}
              style={s.kart}>
              <LinearGradient colors={[renk, koyulas(renk)]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
              <View style={s.kartUst}>
                <View style={s.ikon}>
                  <MaterialCommunityIcons name={o.ikon} size={22} color={YR.beyaz} />
                </View>
                {o.one ? <MaterialCommunityIcons name="star" size={18} color={YR.altinEtiket} accessibilityLabel="Öne çıkan" /> : null}
              </View>
              <Yazi boyut={15} agirlik="cokKalin" renk={YR.beyaz} numberOfLines={2}>
                {o.ad}
              </Yazi>
              <Yazi boyut={12} agirlik="yari" renk="rgba(255,255,255,0.82)" numberOfLines={3} style={s.esnek}>
                {o.ac}
              </Yazi>
              <View style={s.basla}>
                <MaterialCommunityIcons name="play" size={14} color={YR.heroAlt} />
                <Yazi boyut={13} agirlik="cokKalin" renk={YR.heroAlt}>
                  Başla
                </Yazi>
              </View>
            </Bas>
          );
        })}
      </View>
    </YeniEkran>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  bant: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kart: { width: '47%', flexGrow: 1, minHeight: 190, borderRadius: 22, overflow: 'hidden', padding: 14, gap: 6 },
  kartUst: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  ikon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  basla: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F6D98A',
  },
});
