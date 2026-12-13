/**
 * YENİ AÇIK TEMA — Ana Sayfa (13 Ara 2026). Veri ve eylemler (app)/(tabs)/index.tsx'ten
 * prop olarak gelir; burada hesap/sorgu YOK, yalnız çizim.
 */
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { TELEGRAM_GRUP } from '@/components/ui/telegram-katil';
import { duyurulariGetir, okunmamisVarMi } from '@/lib/duyuru';
import { hafifDokun } from '@/lib/dokunus';
import { useUyelik } from '@/lib/uyelik-context';

import {
  AltinButon,
  Bas,
  CamKart,
  EkranBaslik,
  Hap,
  HeroKart,
  IlerlemeHalka,
  Karo,
  YR,
  Yazi,
  YeniEkran,
} from './ortak';

export type YeniAnaSayfaProps = {
  baslik: string;
  duyuru: { baslik: string; metin: string } | null;
  /** Zayıf havuz boş mu (hedef kartı "çalışılacak kart yok" hâline geçer). */
  bos: boolean;
  hicCalisilan: boolean;
  bugunZayif: number;
  hedef: number;
  kalan: number;
  bekleyen: number;
  sonKonu: string | null;
  ctaMetin: string;
  onCalis: () => void;
  unutulan: { lawId: number; ad: string; gun: number }[];
  masaAcik: boolean;
};

export function YeniAnaSayfa(p: YeniAnaSayfaProps) {
  const router = useRouter();
  const [duyuruAcik, setDuyuruAcik] = useState(false);
  const [listeAcik, setListeAcik] = useState(false);
  const [hepsi, setHepsi] = useState(false);

  const karolar = [
    { ad: 'Konu Anlatımı & Test', alt: 'Kanun kanun çalış, test çöz', ikon: 'book-open-variant' as const, renk: YR.lacivert, git: () => router.push('/mevzuat') },
    { ad: 'Deneme Merkezi', alt: 'Karma deneme sınavları', ikon: 'clipboard-check-outline' as const, renk: YR.zumrut, git: () => router.push('/tatbikat') },
    { ad: 'Oyun Merkezi', alt: 'Oynayarak öğren', ikon: 'gamepad-variant' as const, renk: YR.petrol, git: () => router.push('/er-meydani') },
    { ad: 'Altın Özet', alt: 'Özet kitaplar', ikon: 'book-open-page-variant' as const, renk: YR.kehribar, git: () => router.push('/altin-ozet') },
    ...(p.masaAcik
      ? [{ ad: 'Eksik Taraması', alt: 'Röntgen · Check-up', ikon: 'radar' as const, renk: YR.indigo, git: () => router.push('/masa') }]
      : []),
    {
      ad: 'Zorlandığın Kartlar',
      alt: p.bekleyen > 0 ? `${p.bekleyen} kart bekliyor` : 'Şu an kart yok',
      ikon: 'target' as const,
      renk: YR.kirmizi,
      git: () => router.push('/zayif-mevziler'),
    },
  ];

  const gorunenUnutulan = p.unutulan.slice(0, hepsi ? p.unutulan.length : 5);

  return (
    <YeniEkran>
      <EkranBaslik
        baslik={p.baslik}
        sag={
          <View style={s.ustSag}>
            <Zil />
            <Bas
              onPress={() => {
                Linking.openURL(TELEGRAM_GRUP).catch(() => {});
              }}
              accessibilityRole="link"
              accessibilityLabel="Telegram grubuna katıl"
              style={s.katil}>
              <FontAwesome name="telegram" size={16} color={YR.petrol} />
              <Yazi boyut={13} agirlik="cokKalin" renk={YR.petrol}>
                Katıl
              </Yazi>
            </Bas>
          </View>
        }
      />

      {p.duyuru ? (
        <Bas onPress={() => setDuyuruAcik((a) => !a)} accessibilityRole="button" accessibilityLabel={`Duyuru: ${p.duyuru.baslik}`}>
          <CamKart style={s.duyuru}>
            <View style={s.duyuruUst}>
              <MaterialCommunityIcons name="bullhorn-outline" size={18} color={YR.lacivert} />
              <Yazi boyut={14} agirlik="kalin" style={s.esnek} numberOfLines={duyuruAcik ? undefined : 1}>
                {p.duyuru.baslik}
              </Yazi>
              <MaterialCommunityIcons name={duyuruAcik ? 'chevron-up' : 'chevron-down'} size={18} color={YR.metinSoluk} />
            </View>
            {duyuruAcik ? (
              <Yazi boyut={13} renk={YR.metinSoluk}>
                {p.duyuru.metin}
              </Yazi>
            ) : null}
          </CamKart>
        </Bas>
      ) : null}

      <HeroKart>
        <View style={s.heroUst}>
          <Hap metin="BUGÜNÜN HEDEFİ" ikon="star-four-points" zemin="rgba(231,192,99,0.16)" renk={YR.altinEtiket} kenar="rgba(231,192,99,0.45)" />
          {!p.bos ? <Hap metin="Zayıf mevziler" ikon="alert-circle" zemin={YR.kirmizi} renk={YR.beyaz} /> : null}
        </View>
        <View style={s.heroOrta}>
          <View style={s.esnek}>
            <Yazi boyut={22} agirlik="serif" renk={YR.beyaz}>
              {p.bos
                ? p.hicCalisilan
                  ? 'Buradan başla'
                  : 'Bugünkü kartlar tamam'
                : 'Zorlandığın kartları güçlendir'}
            </Yazi>
            {p.bos ? (
              <Yazi boyut={13} renk="rgba(255,255,255,0.72)" style={s.heroAlt}>
                {p.hicCalisilan ? "Çalışma ücretsiz Türk Ceza Kanunu'nda başlar." : 'Tekrar edilecek kart kalmadı, yeni konu çalış.'}
              </Yazi>
            ) : null}
          </View>
          {!p.bos ? <IlerlemeHalka deger={p.bugunZayif} toplam={p.hedef} etiket="kart" /> : null}
        </View>
        {!p.bos ? (
          <View style={s.hapSatir}>
            <Hap metin={`${p.kalan > 0 ? `${p.kalan} kart kaldı` : 'Bugünkü dilim tamam'} · havuz ${p.bekleyen}`} ikon="clock-outline" />
            {p.sonKonu ? <Hap metin={p.sonKonu.replace(' m.', ' · Madde ')} ikon="file-document-outline" /> : null}
          </View>
        ) : null}
        <AltinButon metin={p.ctaMetin} onPress={p.onCalis} />
      </HeroKart>

      {p.unutulan.length > 0 ? (
        <CamKart style={s.pasKart}>
          <Bas
            onPress={() => {
              hafifDokun();
              setListeAcik((a) => !a);
            }}
            accessibilityRole="button"
            accessibilityLabel="Paslanan kanunlar"
            style={s.pasSatir}>
            <View style={s.pasIkon}>
              <MaterialCommunityIcons name="alert-circle-outline" size={20} color={YR.kirmizi} />
            </View>
            <Yazi boyut={14} agirlik="kalin" style={s.esnek}>
              <Yazi boyut={14} agirlik="cokKalin" renk={YR.kirmizi}>
                {p.unutulan.length} kanun
              </Yazi>{' '}
              paslanmaya başladı
            </Yazi>
            <Yazi boyut={13} agirlik="cokKalin" renk={YR.kirmizi}>
              Tekrar et
            </Yazi>
            <MaterialCommunityIcons name={listeAcik ? 'chevron-up' : 'arrow-right'} size={16} color={YR.kirmizi} />
          </Bas>
          {listeAcik ? (
            <View style={s.pasListe}>
              {gorunenUnutulan.map((u) => (
                <Bas
                  key={u.lawId}
                  onPress={() => router.push({ pathname: '/patika', params: { lawId: String(u.lawId) } })}
                  accessibilityRole="button"
                  accessibilityLabel={u.ad}
                  style={s.pasKanun}>
                  <MaterialCommunityIcons name="history" size={16} color={YR.kehribar} />
                  <Yazi boyut={13} agirlik="yari" style={s.esnek} numberOfLines={1}>
                    {u.ad}
                  </Yazi>
                  <Yazi boyut={13} agirlik="kalin" renk={YR.kehribar}>
                    {u.gun} gün
                  </Yazi>
                </Bas>
              ))}
              {p.unutulan.length > 5 ? (
                <Bas onPress={() => setHepsi((h) => !h)} accessibilityRole="button" style={s.dahaSatir}>
                  <Yazi boyut={13} agirlik="kalin" renk={YR.lacivert}>
                    {hepsi ? 'Daha az göster' : `+${p.unutulan.length - 5} kanun daha, hepsini gör`}
                  </Yazi>
                </Bas>
              ) : null}
            </View>
          ) : null}
        </CamKart>
      ) : null}

      <View style={s.izgara}>
        {karolar.map((k) => (
          <Karo
            key={k.ad}
            renk={k.renk}
            ikon={k.ikon}
            baslik={k.ad}
            alt={k.alt}
            style={s.karo}
            onPress={() => {
              hafifDokun();
              k.git();
            }}
          />
        ))}
      </View>
    </YeniEkran>
  );
}

/** Zil: okunmamış duyuru varsa kırmızı nokta (mevcut duyuru mantığı). */
function Zil() {
  const router = useRouter();
  const { premium } = useUyelik();
  const [okunmamis, setOkunmamis] = useState(false);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void (async () => {
        const liste = await duyurulariGetir(premium);
        const v = await okunmamisVarMi(liste);
        if (!iptal) setOkunmamis(v);
      })();
      return () => {
        iptal = true;
      };
    }, [premium]),
  );
  return (
    <Bas onPress={() => router.push('/duyurular')} accessibilityRole="button" accessibilityLabel="Duyurular" style={s.zil}>
      <MaterialCommunityIcons name="bell-outline" size={22} color={YR.metin} />
      {okunmamis ? <View style={s.zilNokta} /> : null}
    </Bas>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  ustSag: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  zil: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: YR.cam,
    borderWidth: 1,
    borderColor: YR.camKenar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zilNokta: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: YR.kirmizi,
  },
  katil: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: YR.cam,
    borderWidth: 1,
    borderColor: YR.camKenar,
  },
  duyuru: { paddingVertical: 12, gap: 6 },
  duyuruUst: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroUst: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  heroOrta: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroAlt: { marginTop: 4 },
  hapSatir: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pasKart: { paddingVertical: 10 },
  pasSatir: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pasIkon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: 'rgba(217,83,79,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pasListe: { marginTop: 10, gap: 2 },
  pasKanun: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  dahaSatir: { paddingVertical: 8 },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  karo: { width: '47%', flexGrow: 1 },
});
