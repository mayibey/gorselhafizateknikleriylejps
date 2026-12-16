/**
 * YENİ AÇIK TEMA — Oyunlar menüsü (15 Ara 2026, başkan B seçeneğini seçti: Hafıza / Hız / Mantık).
 * Oyunların kendisi web sayfasında ((tabs)/er-meydani.tsx); bu yalnız menü. Günün Maddesi kendi
 * geniş kutusunda: her grupta dört oyun kalır, kutular büyük olur. Sayfa tek ekrana sığar.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import type { OyunKayit } from '@/lib/oyun-kayit';

import { Bas, EkranBaslik, R, Yazi, YeniEkran, golge } from './ortak';

type Oyun = { id: string; ad: string; gorsel: number };

const GRUPLAR: { ad: string; gorsel: number; zemin: string; kenar: string; oyunlar: Oyun[] }[] = [
  {
    ad: 'Hafıza',
    gorsel: require('../../../assets/ui/oyunlar/hafiza.png'),
    zemin: R.yesilAcik,
    kenar: R.yesilAcikKenar,
    oyunlar: [
      { id: 'cengel', ad: 'Çengel Bulmaca', gorsel: require('../../../assets/ui/oyunlar/cengel.png') },
      { id: 'asmaca', ad: 'Adam Asmaca', gorsel: require('../../../assets/ui/oyunlar/asmaca.png') },
      { id: 'bosluk', ad: 'Boşluk Doldurma', gorsel: require('../../../assets/ui/oyunlar/bosluk.png') },
      { id: 'yalan', ad: 'Yalancı Madde', gorsel: require('../../../assets/ui/oyunlar/yalan.png') },
    ],
  },
  {
    ad: 'Hız',
    gorsel: require('../../../assets/ui/oyunlar/hiz.png'),
    zemin: R.sari,
    kenar: R.sariKenar,
    oyunlar: [
      { id: 'dy', ad: 'Doğru mu Yanlış mı', gorsel: require('../../../assets/ui/oyunlar/dy.png') },
      { id: 'milyoner', ad: 'Rütbe Merdiveni', gorsel: require('../../../assets/ui/oyunlar/milyoner.png') },
      { id: 'sure', ad: 'Süre Şeridi', gorsel: require('../../../assets/ui/oyunlar/sure.png') },
      { id: 'sira', ad: 'Sıraya Diz', gorsel: require('../../../assets/ui/oyunlar/sira.png') },
    ],
  },
  {
    ad: 'Mantık',
    gorsel: require('../../../assets/ui/oyunlar/mantik.png'),
    zemin: R.pembe,
    kenar: R.pembeKenar,
    oyunlar: [
      { id: 'hangi', ad: 'Hangi Kanun?', gorsel: require('../../../assets/ui/oyunlar/hangi.png') },
      { id: 'terazi', ad: 'Ceza Terazisi', gorsel: require('../../../assets/ui/oyunlar/terazi.png') },
      { id: 'esles', ad: 'Kim Yapar?', gorsel: require('../../../assets/ui/oyunlar/esles.png') },
      { id: 'ayrim', ad: 'TCK, CMK, Kabahat', gorsel: require('../../../assets/ui/oyunlar/ayrim.png') },
    ],
  },
];

function coz(ham: string | undefined): Record<string, unknown> | null {
  try {
    return ham ? (JSON.parse(ham) as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Oyunun kendi kaydından kısa durum: "3/40 bölüm", "Rekor 14". Oynanmamışsa toplam bölüm. */
function durum(id: string, kayit: OyunKayit | null, sayilar: Record<string, number>): string {
  if (id === 'dy') {
    const r = Number(kayit?.mevzu_dy_rekor ?? 0);
    return r > 0 ? `Rekor ${r}` : '60 saniye';
  }
  if (id === 'milyoner') {
    const r = coz(kayit?.mevzu_oyun_rekor)?.milyoner as { d?: number } | undefined;
    return r?.d ? `Rekor ${r.d}` : '12 soru';
  }
  const biten = Object.keys(coz(kayit?.[`mevzu_${id}_ilerleme`]) ?? {}).length;
  const toplam = sayilar[id];
  if (!toplam) return biten > 0 ? `${biten} bölüm` : ' ';
  return biten > 0 ? `${Math.min(biten, toplam)}/${toplam}` : `${toplam} bölüm`;
}

/** Günün Maddesi bugün oynandı mı (sayfadaki gün hesabının aynısı). */
function gununMaddesi(kayit: OyunKayit | null): { metin: string; tamam: boolean } {
  const k = coz(kayit?.mevzu_gunun_maddesi) as { gun?: number; ok?: boolean } | null;
  const d = new Date();
  const bugun = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  if (k?.gun !== bugun) return { metin: 'Bugünün terimini altı denemede bul', tamam: false };
  return k.ok ? { metin: 'Bugün bildin, yarın yeni terim var', tamam: true } : { metin: 'Bugün oynadın, yarın yeni terim var', tamam: true };
}

export function YeniOyunlar({
  kayit,
  bolumSayilari,
  onOyun,
  onErMeydani,
}: {
  kayit: OyunKayit | null;
  bolumSayilari: Record<string, number>;
  onOyun: (id: string) => void;
  onErMeydani: () => void;
}) {
  const gun = gununMaddesi(kayit);
  const bas = (f: () => void) => () => {
    hafifDokun();
    f();
  };
  return (
    <YeniEkran sigdir>
      <EkranBaslik baslik="Oyunlar" />

      <Bas onPress={bas(onErMeydani)} accessibilityRole="button" accessibilityLabel="Er Meydanı, canlı rakiple yarış" style={s.meydan}>
        <Image source={require('../../../assets/ui/oyunlar/er-meydani.jpg')} style={s.meydanResim} resizeMode="cover" accessibilityIgnoresInvertColors />
        <View style={s.meydanOrta}>
          <Yazi boyut={25} agirlik="serif" renk={R.yesilKoyu}>
            Er Meydanı
          </Yazi>
          <Yazi boyut={14} agirlik="yari" renk={R.yesilKoyu}>
            Canlı rakiple yarış
          </Yazi>
          <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={s.meydanBtn}>
            <MaterialCommunityIcons name="play" size={18} color={R.beyaz} />
            <Yazi boyut={15} agirlik="kalin" renk={R.beyaz}>
              Meydana Gir
            </Yazi>
          </LinearGradient>
        </View>
      </Bas>

      <Bas onPress={bas(() => onOyun('kelime'))} accessibilityRole="button" accessibilityLabel={`Günün Maddesi, ${gun.metin}`} style={s.gun}>
        <Image source={require('../../../assets/ui/oyunlar/kelime.png')} style={s.gunResim} resizeMode="contain" />
        <View style={s.esnek}>
          <Yazi boyut={16} agirlik="kalin" renk={R.metin}>
            Günün Maddesi
          </Yazi>
          <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1}>
            {gun.metin}
          </Yazi>
        </View>
        <MaterialCommunityIcons name={gun.tamam ? 'check-circle' : 'chevron-right'} size={22} color={gun.tamam ? R.yesil : R.metin} />
      </Bas>

      {GRUPLAR.map((g) => (
        <View key={g.ad} style={[s.grup, { backgroundColor: g.zemin, borderColor: g.kenar }]}>
          <View style={s.grupBas}>
            <Image source={g.gorsel} style={s.grupResim} resizeMode="contain" />
            <Yazi boyut={18} agirlik="serif" renk={R.yesilKoyu} accessibilityRole="header">
              {g.ad}
            </Yazi>
          </View>
          <View style={s.sira}>
            {g.oyunlar.map((x) => {
              const d = durum(x.id, kayit, bolumSayilari);
              return (
                <Bas key={x.id} onPress={bas(() => onOyun(x.id))} accessibilityRole="button" accessibilityLabel={`${x.ad}, ${d}`} style={s.oyun}>
                  <Image source={x.gorsel} style={s.oyunResim} resizeMode="contain" />
                  <View style={s.oyunAd}>
                    <Yazi boyut={12.5} agirlik="kalin" renk={R.metin} numberOfLines={2} style={s.ortali}>
                      {x.ad}
                    </Yazi>
                  </View>
                  <Yazi boyut={11} renk={R.soluk} numberOfLines={1}>
                    {d}
                  </Yazi>
                </Bas>
              );
            })}
          </View>
        </View>
      ))}
    </YeniEkran>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  ortali: { textAlign: 'center' },
  meydan: { height: 148, borderRadius: 20, overflow: 'hidden', backgroundColor: R.sari, ...golge },
  meydanResim: { position: 'absolute', width: '100%', height: '100%' },
  meydanOrta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  meydanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginTop: 6,
  },
  gun: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 60,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    ...golge,
  },
  gunResim: { width: 40, height: 40 },
  grup: { borderRadius: 20, borderWidth: 1, padding: 8, gap: 6 },
  grupBas: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
  grupResim: { width: 28, height: 28 },
  sira: { flexDirection: 'row', gap: 6 },
  oyun: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
    paddingHorizontal: 3,
    borderRadius: 14,
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  oyunResim: { width: 46, height: 42 },
  oyunAd: { minHeight: 34, justifyContent: 'center', marginTop: 2 },
});
