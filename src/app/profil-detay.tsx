/**
 * PROFİL AYRINTISI (yeni açık tema, 15 Ara 2026) — ?b=ilerleme | hesap | odul.
 * Eski Profil'de ekranın içinde açılan bölümlerin krem sayfası. Kişisel bilgi, üyelik ve sicil
 * parçaları sicil.tsx'teki AYNI bileşenlerdir; burada kural yok. Yalnız yeni temadan açılır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { KisiselBilgiler, SicilBolum, type SicilVeri } from '@/app/(tabs)/sicil';
import { UyelikKarti } from '@/components/premium/uyelik-rozeti';
import { Bas, DurumKart, R, Yazi, YeniEkran, golge } from '@/components/yeni-ui/ortak';
import { SINAV_TARIHI } from '@/constants/sinav-tarihi';
import { getBranches, getGeriBesDurum, getLaws, getSicilKayitlari, getSinavSonuclari } from '@/db/database';
import type { SinavSonuc } from '@/db/schema';
import { useBrans } from '@/lib/brans-context';
import { hafifDokun } from '@/lib/dokunus';
import { darAd } from '@/lib/kanun-adi';
import { type IlerlemeOzet, useKanunIlerleme } from '@/lib/kanun-ilerleme';
import { useRutbe } from '@/lib/rutbe-context';
import { RUTBELER } from '@/lib/rutbe-store';
import { useUyelik } from '@/lib/uyelik-context';

const BASLIK = { ilerleme: 'İlerlemem', hesap: 'Hesabım', odul: 'Ödüllerim' } as const;

export default function ProfilDetayScreen() {
  const router = useRouter();
  const { b } = useLocalSearchParams<{ b?: string }>();
  const bolum: keyof typeof BASLIK = b === 'hesap' || b === 'odul' ? b : 'ilerleme';
  return (
    <YeniEkran>
      <View style={s.ust}>
        <Bas
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/sicil'))}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Geri"
          style={s.geri}>
          <MaterialCommunityIcons name="chevron-left" size={26} color={R.yesilKoyu} />
        </Bas>
        <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} accessibilityRole="header">
          {BASLIK[bolum]}
        </Yazi>
      </View>
      {bolum === 'hesap' ? <Hesap /> : bolum === 'odul' ? <Oduller /> : <Ilerleme />}
    </YeniEkran>
  );
}

function Hesap() {
  const { aktifHaklar } = useUyelik();
  return (
    <>
      <View style={s.kart}>
        <KisiselBilgiler gomulu />
      </View>
      <RutbeBrans />
      {aktifHaklar.length > 0 ? (
        <View style={s.kart}>
          <UyelikKarti gomulu />
        </View>
      ) : null}
    </>
  );
}

/** RÜTBE VE BRANŞ (17 Ara, başkan: "adıma basınca branşın buradan değişeceğini sanıyor"): branş buradan değişir, rütbe kilitli. */
function RutbeBrans() {
  const router = useRouter();
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const [bransAd, setBransAd] = useState<string | null>(null);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void getBranches()
        .then((l) => !iptal && setBransAd(l.find((x) => x.slug === brans)?.ad ?? null))
        .catch(() => {});
      return () => {
        iptal = true;
      };
    }, [brans]),
  );
  const rutbeAd = RUTBELER.find((r) => r.slug === rutbe)?.ad ?? 'Seçilmedi';
  return (
    <View style={s.kart}>
      <Yazi boyut={13} agirlik="cokKalin" renk={R.soluk}>
        RÜTBE VE BRANŞ
      </Yazi>
      <View style={s.rbSatir}>
        <MaterialCommunityIcons name="chevron-triple-up" size={22} color={R.altinKoyu} />
        <Yazi boyut={15.5} style={s.rbEsnek}>
          Rütbe
        </Yazi>
        <Yazi boyut={15} agirlik="kalin">
          {rutbeAd}
        </Yazi>
        <MaterialCommunityIcons name="lock-outline" size={18} color={R.soluk} />
      </View>
      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/brans-sec');
        }}
        accessibilityRole="button"
        accessibilityLabel={`Branş: ${bransAd ?? 'seçilmedi'}. Değiştir`}
        style={s.rbSatir}>
        <MaterialCommunityIcons name="account-group-outline" size={22} color={R.altinKoyu} />
        <Yazi boyut={15.5} style={s.rbEsnek}>
          Branş
        </Yazi>
        <Yazi boyut={15} agirlik="kalin">
          {bransAd ?? 'Seçilmedi'}
        </Yazi>
        <Yazi boyut={14} agirlik="kalin" renk={R.altinKoyu}>
          Değiştir
        </Yazi>
      </Bas>
      <Yazi boyut={12.5} renk={R.soluk}>
        Rütbe bir kez seçilir, sonradan değiştirilemez. Yanlış seçtiysen Destek bölümünden bize yaz.
      </Yazi>
    </View>
  );
}

function Oduller() {
  const router = useRouter();
  const [sicil, setSicil] = useState<SicilVeri | null>(null);
  useFocusEffect(
    useCallback(() => {
      void Promise.all([getSicilKayitlari(), getGeriBesDurum()])
        .then(([kayitlar, durum]) => setSicil({ kayitlar, durum }))
        .catch(() => undefined);
    }, []),
  );
  return (
    <View style={s.kart}>
      {/* Yeni temada ceza gösterilmez, telafi damgası da yok → zayıf sayısı gerekmez. */}
      <SicilBolum sicil={sicil} zayifSayisi={0} onGeriBes={() => router.push('/zayif-mevziler')} />
    </View>
  );
}

/** Çalışma hızı: son 14 günde ilk kez çalışılan kartlardan. Sınav tarihi geçmişse tarih hesabı yapılmaz. */
function hizMetni(o: IlerlemeOzet): string {
  const kalan = o.toplam - o.calisilan;
  if (kalan <= 0) return 'Bütün kartları çalıştın. Unutmamak için tekrar et.';
  const sinavGun = Math.ceil((SINAV_TARIHI.getTime() - Date.now()) / 86400000);
  const sinav = sinavGun > 0 ? ` Sınava ${sinavGun} gün var, yetiştirmek için günde ${Math.ceil(kalan / sinavGun)} kart çalışmalısın.` : '';
  // Kalan kart sayısı ve aylar süren tahmin yazılmaz (başkan, 15 Ara: "göz korkutur").
  if (o.yeniKart14 === 0) return `${o.calisilan > 0 ? 'Son 14 günde yeni kart çalışmadın. ' : ''}Bugün 5 yeni kartla başla.${sinav}`;
  const gun = Math.ceil((kalan * 14) / o.yeniKart14);
  return `Son 14 günde ${o.yeniKart14} yeni kart çalıştın.${gun <= 90 ? ` Bu hızla yaklaşık ${gun} günde bütün konuları bitirirsin.` : ''}${sinav}`;
}

function Ilerleme() {
  const router = useRouter();
  const { brans } = useBrans();
  const ozet = useKanunIlerleme();
  const [sekme, setSekme] = useState<'musterek' | 'brans' | 'test'>('musterek');
  const [testler, setTestler] = useState<SinavSonuc[]>([]);
  const [adlar, setAdlar] = useState<Map<number, string>>(new Map());
  useFocusEffect(
    useCallback(() => {
      // Eksi kimlikli kayıtlar denemedir; onlar Sonuçlarım ekranında.
      void getSinavSonuclari()
        .then((l) => setTestler(l.filter((x) => x.law_id > 0).reverse().slice(0, 30)))
        .catch(() => undefined);
      if (brans) void getLaws(brans).then((l) => setAdlar(new Map(l.map((x) => [x.id, x.ad])))).catch(() => undefined);
    }, [brans]),
  );
  if (!ozet) return <DurumKart />;
  const liste = ozet.liste
    .filter((l) => l.musterek === (sekme === 'musterek'))
    .sort((a, x) => x.calisilan / x.toplam - a.calisilan / a.toplam);
  const baslanan = ozet.liste.filter((l) => l.calisilan > 0).length;
  return (
    <>
      <View style={[s.kart, s.ozet]}>
        <Yazi boyut={30} agirlik="cokKalin" renk={R.yesil}>
          %{ozet.yuzde}
        </Yazi>
        <View style={s.esnek}>
          <Yazi boyut={14.5} agirlik="kalin">
            {ozet.calisilan} kart çalıştın, {baslanan}/{ozet.liste.length} konu başladı
          </Yazi>
          <Yazi boyut={13} renk={R.soluk}>
            {hizMetni(ozet)}
          </Yazi>
        </View>
      </View>

      <View style={s.segment}>
        {(
          [
            ['musterek', 'Müşterek'],
            ['brans', 'Branş'],
            ['test', 'Testlerim'],
          ] as const
        ).map(([k, ad]) => (
          <Bas
            key={k}
            onPress={() => {
              hafifDokun();
              setSekme(k);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: sekme === k }}
            accessibilityLabel={ad}
            style={[s.segmentDugme, sekme === k && s.segmentAktif]}>
            <Yazi boyut={14} agirlik="kalin" renk={sekme === k ? R.beyaz : R.metin}>
              {ad}
            </Yazi>
          </Bas>
        ))}
      </View>

      <View style={s.kart}>
        {sekme === 'test' ? (
          testler.length === 0 ? (
            <Yazi boyut={14} renk={R.soluk}>
              Henüz test bitirmedin. Konu & Test bölümünden bir test çözünce sonucu burada görünür.
            </Yazi>
          ) : (
            testler.map((t, i) => {
              const y = t.toplam > 0 ? Math.round((t.dogru / t.toplam) * 100) : 0;
              return (
                <View key={t.id} style={[s.satir, i === testler.length - 1 && s.satirSon]}>
                  <View style={s.esnek}>
                    <Yazi boyut={14} agirlik="yari" numberOfLines={1}>
                      {darAd(t.law_id, adlar.get(t.law_id) ?? 'Konu testi')}
                    </Yazi>
                    <Yazi boyut={12} renk={R.soluk}>
                      Test {t.test + 1}, {t.tarih.slice(0, 10).split('-').reverse().join('.')}
                    </Yazi>
                  </View>
                  <Yazi boyut={14} agirlik="kalin" renk={y >= 70 ? R.yesil : R.kirmiziKoyu}>
                    {t.dogru}/{t.toplam}
                  </Yazi>
                </View>
              );
            })
          )
        ) : liste.length === 0 ? (
          <Yazi boyut={14} renk={R.soluk}>
            Bu bölümde kart yok.
          </Yazi>
        ) : (
          liste.map((l, i) => {
            const y = Math.floor((l.calisilan / l.toplam) * 100);
            return (
              <Bas
                key={l.id}
                onPress={() => {
                  hafifDokun();
                  router.push({ pathname: '/patika', params: { lawId: String(l.id) } });
                }}
                accessibilityRole="button"
                accessibilityLabel={`${l.ad}, yüzde ${y}`}
                style={[s.satir, i === liste.length - 1 && s.satirSon]}>
                <View style={s.esnek}>
                  <Yazi boyut={14} agirlik="yari" numberOfLines={1}>
                    {darAd(l.id, l.ad)}
                  </Yazi>
                  <View style={s.iz}>
                    <View style={[s.dolu, { width: `${y}%` }]} />
                  </View>
                </View>
                <View style={s.sag}>
                  <Yazi boyut={14} agirlik="kalin" renk={y > 0 ? R.yesil : R.soluk}>
                    %{y}
                  </Yazi>
                  <Yazi boyut={11.5} renk={R.soluk}>
                    {l.calisilan}/{l.toplam}
                  </Yazi>
                </View>
              </Bas>
            );
          })
        )}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  ust: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  geri: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  rbSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  rbEsnek: { flex: 1 },
  kart: { padding: 14, gap: 8, borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  ozet: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  segment: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  segmentDugme: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segmentAktif: { backgroundColor: R.yesilKoyu },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: R.kenar },
  satirSon: { borderBottomWidth: 0, paddingBottom: 0 },
  iz: { height: 6, borderRadius: 3, backgroundColor: R.iz, overflow: 'hidden', marginTop: 5 },
  dolu: { height: '100%', borderRadius: 3, backgroundColor: R.yesil },
  sag: { alignItems: 'flex-end', minWidth: 46 },
});
