/**
 * YENİ AÇIK TEMA — Profil (15 Ara 2026, başkan B seçeneğini seçti): kimlik, ilerleme halkası,
 * zorlandığın kartlar + son deneme, ödüller, üyelik / ayarlar / destek listesi. Tek ekrana sığar.
 * Ayrıntılar app/profil-detay.tsx'te açılır. Sayılar kullanıcının kendi kaydından.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { SinavSonucSatiri } from '@/components/profil/sinav-sonuc-satiri';
import { urunBilgi } from '@/constants/urunler';
import { RESMI_BAGLANTI_YOK } from '@/constants/yasal-metin';
import { getBranches, getSicilKayitlari, getStudyDays } from '@/db/database';
import { type Profil, profilGetir } from '@/lib/auth';
import { useAuth } from '@/lib/auth-context';
import { useBrans } from '@/lib/brans-context';
import { type DenemeSonuc, sonuclariOku } from '@/lib/deneme-servis';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import { useKanunIlerleme } from '@/lib/kanun-ilerleme';
import { useRutbe } from '@/lib/rutbe-context';
import { RUTBELER } from '@/lib/rutbe-store';
import { degerlendirSicil } from '@/lib/sicil-servis';
import { puanYaz } from '@/lib/sinav-sonuc';
import { bugunISO } from '@/lib/srs';
import { hesaplaStreak } from '@/lib/stats';
import { useUyelik } from '@/lib/uyelik-context';
import { zayifVeriYukle } from '@/lib/zayif-veri';

import { Bas, EkranBaslik, R, Yazi, YeniEkran, golge } from './ortak';

type Ikon = keyof typeof MaterialCommunityIcons.glyphMap;

/** İlerleme halkası. */
export function Halka({ yuzde, cap = 104 }: { yuzde: number; cap?: number }) {
  const d = o(cap);
  const kalin = d * 0.1;
  const r = (d - kalin) / 2;
  const cevre = 2 * Math.PI * r;
  return (
    <View style={{ width: d, height: d, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={d} height={d} style={StyleSheet.absoluteFill}>
        <Circle cx={d / 2} cy={d / 2} r={r} stroke="rgba(255,255,255,0.22)" strokeWidth={kalin} fill="none" />
        {yuzde > 0 ? (
          <Circle
            cx={d / 2}
            cy={d / 2}
            r={r}
            stroke="#E9C35A"
            strokeWidth={kalin}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${(cevre * yuzde) / 100} ${cevre}`}
            transform={`rotate(-90 ${d / 2} ${d / 2})`}
          />
        ) : null}
      </Svg>
      <Yazi boyut={cap * 0.23} agirlik="cokKalin" renk={R.beyaz}>
        %{yuzde}
      </Yazi>
    </View>
  );
}

function Satir({ ikon, ad, deger, son, vurgu, onPress }: { ikon: Ikon; ad: string; deger?: string; son?: boolean; vurgu?: boolean; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={deger ? `${ad}, ${deger}` : ad}
      style={[s.satir, son && s.satirSon]}>
      <MaterialCommunityIcons name={ikon} size={21} color={R.altinKoyu} />
      <Yazi boyut={14.5} agirlik="kalin" numberOfLines={1} style={s.esnek}>
        {ad}
      </Yazi>
      {deger ? (
        <Yazi boyut={12.5} agirlik={vurgu ? 'kalin' : 'orta'} renk={vurgu ? R.altinKoyu : R.soluk} numberOfLines={1} style={s.deger}>
          {deger}
        </Yazi>
      ) : null}
      <MaterialCommunityIcons name="chevron-right" size={20} color={R.metin} />
    </Bas>
  );
}

function Kutu({ ikon, baslik, alt, onPress }: { ikon: Ikon; baslik: string; alt: string; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={`${baslik}, ${alt}`}
      style={s.kutu}>
      <View style={s.kutuUst}>
        <MaterialCommunityIcons name={ikon} size={25} color={R.altinKoyu} />
        <Ok />
      </View>
      <Yazi boyut={15} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1}>
        {baslik}
      </Yazi>
      <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1}>
        {alt}
      </Yazi>
    </Bas>
  );
}

function Ok() {
  return (
    <View style={s.ok}>
      <MaterialCommunityIcons name="chevron-right" size={17} color={R.yesilKoyu} />
    </View>
  );
}

export function YeniProfil() {
  const router = useRouter();
  const { kullanici } = useAuth();
  const { aktifHaklar, premium, kanunErisilebilir } = useUyelik();
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const ilerleme = useKanunIlerleme();
  const [profil, setProfil] = useState<Profil | null>(null); // null = gelmedi ya da bağlantı yok
  const [bransAd, setBransAd] = useState<string | null>(null);
  const [odul, setOdul] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bekleyen, setBekleyen] = useState(0);
  const [son, setSon] = useState<DenemeSonuc | null>(null);

  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      const yaz =
        <T,>(f: (v: T) => void) =>
        (v: T) => {
          if (!iptal) f(v);
        };
      if (kullanici) void profilGetir().then(yaz(setProfil)).catch(() => undefined);
      else setProfil(null);
      void getBranches()
        .then(yaz((bs: { slug: string; ad: string }[]) => setBransAd(bs.find((b) => b.slug === brans)?.ad ?? null)))
        .catch(() => undefined);
      void getStudyDays()
        .then(yaz((g: string[]) => setStreak(hesaplaStreak(g, bugunISO()))))
        .catch(() => undefined);
      // Dokununca açılan "Zorlandığın Kartlar" sayfasıyla AYNI liste.
      void zayifVeriYukle(kanunErisilebilir)
        .then(yaz((z: { liste: unknown[] }) => setBekleyen(z.liste.length)))
        .catch(() => undefined);
      // Eski ekrandaki gibi: önce yeni ödüller işlenir, sonra sayılır.
      void degerlendirSicil()
        .then(() => getSicilKayitlari())
        .then(yaz((k: { tip: string }[]) => setOdul(k.filter((x) => x.tip === 'odul').length)))
        .catch(() => undefined);
      void sonuclariOku(false)
        .then(yaz((l: DenemeSonuc[]) => setSon(l[0] ?? null)))
        .catch(() => undefined);
      return () => {
        iptal = true;
      };
    }, [kullanici, brans, kanunErisilebilir]),
  );

  const adSoyad = `${profil?.ad ?? ''} ${profil?.soyad ?? ''}`.trim();
  const gorev = [RUTBELER.find((r) => r.slug === rutbe)?.ad, bransAd].filter(Boolean).join(', ');
  const uyelik = aktifHaklar.length > 0 ? (urunBilgi(aktifHaklar[0].urun)?.ad ?? 'Tam Erişim') : premium ? 'Tam Erişim' : null;
  const detay = (b: 'hesap' | 'ilerleme' | 'odul') => router.push({ pathname: '/profil-detay', params: { b } });

  return (
    <YeniEkran sigdir>
      <EkranBaslik baslik="Profil" />

      <Bas
        onPress={() => {
          hafifDokun();
          detay('hesap');
        }}
        accessibilityRole="button"
        accessibilityLabel="Kişisel bilgilerim ve üyeliğim"
        style={[s.kart, s.kimlik]}>
        <View style={s.halka}>
          <View style={s.harf}>
            <Yazi boyut={22} agirlik="serif" renk={R.altinZemin}>
              {(adSoyad || 'M').charAt(0).toLocaleUpperCase('tr')}
            </Yazi>
          </View>
        </View>
        <View style={s.dikey} />
        <View style={s.esnek}>
          <Yazi boyut={19} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1}>
            {adSoyad || 'Hesabım'}
          </Yazi>
          <Yazi boyut={13} renk={R.soluk} numberOfLines={1}>
            {!profil || adSoyad ? gorev : `${gorev ? `${gorev}. ` : ''}Adını ekle`}
          </Yazi>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={22} color={R.metin} />
      </Bas>

      <Bas
        onPress={() => {
          hafifDokun();
          detay('ilerleme');
        }}
        accessibilityRole="button"
        accessibilityLabel={`İlerlemem, yüzde ${ilerleme?.yuzde ?? 0}. Ayrıntıya git`}
        style={s.yesilKap}>
        <LinearGradient colors={['#2A7A50', R.yesilKoyu]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.yesil}>
          <View style={s.esnek}>
            <Yazi boyut={21} agirlik="serif" renk={R.beyaz}>
              İlerlemem
            </Yazi>
            <Yazi boyut={13.5} renk={R.beyaz}>
              {!ilerleme ? 'Hesaplanıyor' : ilerleme.calisilan > 0 ? `${ilerleme.toplam} kartın ${ilerleme.calisilan} tanesini çalıştın` : `${ilerleme.toplam} kart seni bekliyor`}
            </Yazi>
            <Yazi boyut={13.5} renk={R.altinZemin} agirlik="yari">
              {streak ? `${streak} gündür aralıksız çalışıyorsun` : 'Bugün çalışarak seriye başla'}
            </Yazi>
            <View style={s.detayBtn}>
              <Yazi boyut={13.5} agirlik="kalin" renk={R.yesilKoyu}>
                Ayrıntıya git
              </Yazi>
              <MaterialCommunityIcons name="chevron-right" size={18} color={R.yesilKoyu} />
            </View>
          </View>
          <Halka yuzde={ilerleme?.yuzde ?? 0} />
        </LinearGradient>
      </Bas>

      <View style={s.ikili}>
        <Kutu
          ikon="target"
          baslik="Zorlandıkların"
          alt={bekleyen > 0 ? `${bekleyen} kart tekrar bekliyor` : 'Bekleyen kart yok'}
          onPress={() => router.push('/zayif-mevziler')}
        />
        <Kutu
          ikon="clipboard-check-outline"
          baslik="Son deneme"
          alt={son ? `${puanYaz(son.puan)}/${son.toplamPuan} puan` : 'Henüz çözmedin'}
          onPress={() => router.push(son ? '/sonuclar' : '/tatbikat')}
        />
      </View>

      <Bas
        onPress={() => {
          hafifDokun();
          detay('odul');
        }}
        accessibilityRole="button"
        accessibilityLabel={`Ödüllerim, ${odul} ödül`}
        style={[s.kart, s.odul]}>
        <MaterialCommunityIcons name="medal-outline" size={28} color={R.altinKoyu} />
        <View style={s.esnek}>
          <Yazi boyut={15} agirlik="serif" renk={R.yesilKoyu}>
            Ödüllerim
          </Yazi>
          <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1}>
            {odul > 0 ? `${odul} ödül kazandın` : 'Testi tam puanla bitir, ilk takdirini kazan'}
          </Yazi>
        </View>
        <Ok />
      </Bas>

      <View style={[s.kart, s.liste]}>
        <Satir
          ikon="shield-star-outline"
          ad="Üyeliğim"
          deger={uyelik ?? "Premium'a geç"}
          vurgu={!uyelik}
          onPress={() => (uyelik ? detay('hesap') : router.push('/paywall'))}
        />
        <SinavSonucSatiri yeni />
        <Satir ikon="cog-outline" ad="Ayarlar" deger="Branş, rütbe, bildirim" onPress={() => router.push('/ayarlar')} />
        <Satir ikon="lifebuoy" ad="Destek" deger="Taleplerim" onPress={() => router.push('/destek')} />
        <Satir ikon="message-alert-outline" ad="Hata ya da öneri bildir" son onPress={() => router.push('/geri-bildirim')} />
      </View>

      <Bas
        onPress={() => Alert.alert('Yasal bilgilendirme', RESMI_BAGLANTI_YOK, [{ text: 'Tamam' }])}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Yasal bilgilendirme"
        style={s.yasal}>
        <Yazi boyut={12} agirlik="yari" renk={R.soluk}>
          İlerlemen hesabına yedeklenir. Yasal bilgilendirme
        </Yazi>
      </Bas>
    </YeniEkran>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  kart: { borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  kimlik: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 11 },
  halka: { width: 54, height: 54, borderRadius: 27, backgroundColor: R.altin, alignItems: 'center', justifyContent: 'center' },
  harf: { width: 47, height: 47, borderRadius: 24, backgroundColor: R.yesilKoyu, alignItems: 'center', justifyContent: 'center' },
  dikey: { width: 1, height: 38, backgroundColor: R.altin },
  yesilKap: { borderRadius: 20, overflow: 'hidden' },
  yesil: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16 },
  detayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 2,
    height: 34,
    paddingLeft: 14,
    paddingRight: 8,
    marginTop: 8,
    borderRadius: 17,
    backgroundColor: '#E9C35A',
  },
  ikili: { flexDirection: 'row', gap: 10 },
  kutu: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  kutuUst: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  ok: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
  odul: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 11 },
  liste: { paddingHorizontal: 14 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 46, borderBottomWidth: 1, borderBottomColor: R.kenar },
  satirSon: { borderBottomWidth: 0 },
  deger: { flexShrink: 1, textAlign: 'right' },
  yasal: { alignItems: 'center', paddingVertical: 4 },
});
