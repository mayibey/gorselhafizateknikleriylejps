/**
 * YENİ AÇIK TEMA — Ana Sayfa (15 Ara 2026, başkanın "mevzu yeni tasarım" görselleri).
 * Krem zemin, koyu yeşil + altın. Bölümler: üst kimlik satırı, kapak görseli, Kaldığın Yer
 * (yeni kullanıcıda "JSPS yolculuğun başlasın"), Etüt + Altın Özet, Bugünün Hedefi
 * (yeni kullanıcıda "Mevzu'yu Keşfet"), Duyurular (kaydırmalı).
 *
 * Görseller ChatGPT'de üretildi (15 Ara; saydam, yazısız, terazisiz, lacivert bereli): assets/ui/anasayfa.
 * Kapaktaki slogan görselde değil, yazıyla basılır.
 * İçerik düzeni (15 Ara, başkan "senin önerin nasıl, o hâle getir"): Etüt kartı Bugünün Hedefi
 * listesine girdi (kart + madde + test, yapılan işaretlenir), unutulan kanunlar, Eksik Taraması ve
 * son deneme geldi; eski kullanıcıda kapak kısa, duyuru yalnız yeniyse görünür.
 * TEK EKRAN (15 Ara, başkan: "aşağı kaydırmak istemiyorum"): kapak kalan boşluğa göre esner,
 * alttakiler küçük kutu. Yalnız çok küçük ekranda / büyük yazı ayarında taşarsa kayar.
 * Duyurular bölümü kalktı, zildeki kırmızı nokta haber verir.
 * Veri: zayıf havuz sayıları index.tsx'ten prop; kaldığın yer, kimlik ve duyurular burada okunur.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { DUELLO_KANUNLAR } from '@/lib/er-meydani-mantik';
import { MaxContentWidth } from '@/constants/theme';
import { getAllCards, getBolumKartIds, getBolumler, getCardsByBolum, getLaws, getPerformans, getSinavSonuclari, getStudyCards } from '@/db/database';
import { profilGetir } from '@/lib/auth';
import { useBrans } from '@/lib/brans-context';
import { type DenemeSonuc, sonuclariOku } from '@/lib/deneme-servis';
import { sonCalisilanKanun } from '@/lib/devamet';
import { duyurulariGetir, okunmamisVarMi } from '@/lib/duyuru';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import { useRutbe } from '@/lib/rutbe-context';
import { rutbeGorur } from '@/lib/rutbe-kapsam';
import { RUTBELER } from '@/lib/rutbe-store';
import { soruLawId, testSayisi } from '@/lib/sinav';
import { bugunISO } from '@/lib/srs';
import { useUyelik } from '@/lib/uyelik-context';

import { Bas, Yazi, YeniEkran } from './ortak';

const GORSEL = {
  kapak: require('../../../assets/ui/anasayfa/hero.jpg'),
  kitaplar: require('../../../assets/ui/anasayfa/kitaplar.png'),
  altinKitap: require('../../../assets/ui/anasayfa/altin-kitap.png'),
  takvim: require('../../../assets/ui/anasayfa/takvim.png'),
  pusula: require('../../../assets/ui/anasayfa/pusula.png'),
};
const KAPAK_ORAN = 1200 / 594;
const TCK_ID = 1;
const SON_DENEME_KANUN = 'anasayfa_son_deneme_kanun_kisa';

/** Tasarımın renkleri (yalnız bu ekran). */
const R = {
  krem: '#F8F2E4',
  kart: '#FFFBF2',
  kenar: '#EADFC6',
  yesil: '#1F6B43',
  yesilKoyu: '#173F2A',
  altin: '#C9A227',
  altinKoyu: '#8A5A12',
  altinZemin: '#F6E3A6',
  metin: '#1F2A22',
  soluk: '#5E5A4E',
  iz: '#E6DDCB',
  pembe: '#FBEAE4',
  pembeKenar: '#F1CFC5',
  kirmizi: '#D24B3E',
  sari: '#FCF1D2',
  sariKenar: '#EBCB78',
  yesilAcik: '#EFF3E4',
  yesilAcikKenar: '#D7E0C3',
  beyaz: '#FFFFFF',
} as const;

export type YeniAnaSayfaProps = {
  /** Zayıf havuz boş mu. */
  bos: boolean;
  hicCalisilan: boolean;
  /** Bugünkü dilimde kalan zayıf kart. */
  kalan: number;
  /** Zayıf havuzdaki toplam kart. */
  bekleyen: number;
  /** Bugünkü zayıf kart dilimi ve bugün bitirilen. */
  hedef: number;
  bugunZayif: number;
  /** 7 gündür açılmayan kanunlar (en eski önce). */
  unutulan: { lawId: number; ad: string; gun: number }[];
  masaAcik: boolean;
  /** Zayıf kart çalışmasını başlatır (index.tsx hedefCalis). */
  onCalis: () => void;
  /** Kanunu açar (indirme kapısından geçerek). */
  onKanunAc: (lawId: number, ad: string) => void;
};

type KaldiginYer = {
  lawId: number;
  ad: string;
  calisilan: number;
  toplam: number;
  sonGun: number | null;
  siradaki: string | null;
};

/** "5237 sayılı Türk Ceza Kanunu" → "Türk Ceza Kanunu". */
function kisaAd(ad: string): string {
  return ad.replace(/^\d+\s+sayılı\s+/i, '');
}

/** Dar satırlar için kısa ad: müşterekte "Disiplin (7068)", branşta parantezsiz tam ad. */
const KISA_AD = new Map(DUELLO_KANUNLAR.filter((k) => k.blok === 'müşterek').map((k) => [k.id, k.ad]));
function darAd(lawId: number, ad: string): string {
  return kisaAd(KISA_AD.get(lawId) ?? ad.replace(/\s*\(.*$/, ''));
}

function gunMetni(gun: number | null): string {
  if (gun === null) return 'Henüz yok';
  if (gun <= 0) return 'Bugün';
  if (gun === 1) return 'Dün';
  return `${gun} gün önce`;
}

/** En son çalışılan kanun (Konu & Test'teki aynı hesap) + sıradaki madde + son çalışma günü. */
function useKaldiginYer(): { hazir: boolean; veri: KaldiginYer | null; hepsiBitti: boolean } {
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const [durum, setDurum] = useState<{ hazir: boolean; veri: KaldiginYer | null; hepsiBitti: boolean }>({
    hazir: false,
    veri: null,
    hepsiBitti: false,
  });

  useFocusEffect(
    useCallback(() => {
      if (!brans) return;
      let iptal = false;
      void (async () => {
        try {
          const [laws, studied, allCards, perf, bolumKartIds] = await Promise.all([
            getLaws(brans),
            getStudyCards(),
            getAllCards(),
            getPerformans(),
            getBolumKartIds(),
          ]);
          const gorunen = laws.filter(
            (l) => (l.blok === 'müşterek' ? l.kartSayisi > 0 : true) && rutbeGorur(l.id, rutbe),
          );
          const bagli = new Set(bolumKartIds);
          const toplam = new Map<number, number>();
          for (const c of allCards) if (bagli.has(c.id)) toplam.set(c.law_id, (toplam.get(c.law_id) ?? 0) + 1);
          const calisilan = new Map<number, number>();
          for (const c of studied) if (c.kutu >= 1 && bagli.has(c.id)) calisilan.set(c.law_id, (calisilan.get(c.law_id) ?? 0) + 1);
          const ilerleme = new Map<number, { calisilan: number; toplam: number }>();
          for (const l of gorunen) ilerleme.set(l.id, { calisilan: calisilan.get(l.id) ?? 0, toplam: toplam.get(l.id) ?? 0 });
          const kartKanun = new Map<number, number>();
          for (const c of allCards) kartKanun.set(c.id, c.law_id);

          const sonuc = sonCalisilanKanun(perf, kartKanun, ilerleme);
          if (sonuc.tip === 'yok' || sonuc.tip === 'hepsiBitti') {
            if (!iptal) setDurum({ hazir: true, veri: null, hepsiBitti: sonuc.tip === 'hepsiBitti' });
            return;
          }
          const law = gorunen.find((l) => l.id === sonuc.lawId);
          if (!law) {
            if (!iptal) setDurum({ hazir: true, veri: null, hepsiBitti: false });
            return;
          }
          let sonTarih: string | null = null;
          for (const p of perf) {
            if (p.kaynak !== 'calisma' || kartKanun.get(p.card_id) !== law.id) continue;
            if (!sonTarih || p.tarih > sonTarih) sonTarih = p.tarih;
          }
          const sonGun = sonTarih
            ? Math.round(
                (Date.parse(`${bugunISO()}T00:00:00Z`) - Date.parse(`${sonTarih.slice(0, 10)}T00:00:00Z`)) / 86400000,
              )
            : null;
          // Sıradaki madde: çalışılmamış kartı olan ilk bölüm.
          let siradaki: string | null = null;
          const bolumler = await getBolumler(law.id);
          for (const b of bolumler.slice(0, 250)) {
            const kartlar = await getCardsByBolum(b.id);
            if (kartlar.some((k) => k.kutu < 1)) {
              siradaki = b.ad;
              break;
            }
          }
          if (!iptal) {
            const il = ilerleme.get(law.id) ?? { calisilan: 0, toplam: 0 };
            setDurum({
              hazir: true,
              hepsiBitti: false,
              veri: { lawId: law.id, ad: law.ad, calisilan: il.calisilan, toplam: il.toplam, sonGun, siradaki },
            });
          }
        } catch {
          if (!iptal) setDurum({ hazir: true, veri: null, hepsiBitti: false });
        }
      })();
      return () => {
        iptal = true;
      };
    }, [brans, rutbe]),
  );
  return durum;
}

type Gunluk = { yeniKart: number; test: number; siradakiTest: { lawId: number; ad: string; test: number } | null };

/** Bugün ilk kez çalışılan kart ve biten test sayısı + sıradaki çözülmemiş test. */
function useGunluk(kanun: KaldiginYer | null): Gunluk | null {
  const { brans } = useBrans();
  const [durum, setDurum] = useState<Gunluk | null>(null);
  const lawId = kanun?.lawId ?? TCK_ID;
  const ad = kanun?.ad ?? 'Türk Ceza Kanunu';
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void Promise.all([getPerformans(), getSinavSonuclari()])
        .then(([perf, sonuclar]) => {
          if (iptal) return;
          const bugun = bugunISO();
          const once = new Set<number>();
          const bugunku = new Set<number>();
          for (const x of perf) {
            if (x.kaynak !== 'calisma') continue;
            if (x.tarih === bugun) bugunku.add(x.card_id);
            else once.add(x.card_id);
          }
          const cozulen = new Set(sonuclar.filter((x) => x.law_id === lawId).map((x) => x.test));
          const adet = testSayisi(lawId, brans);
          let no = 0;
          while (no < adet && cozulen.has(no)) no++;
          setDurum({
            yeniKart: [...bugunku].filter((id) => !once.has(id)).length,
            test: sonuclar.filter((x) => x.tarih === bugun).length,
            siradakiTest: no < adet ? { lawId, ad, test: no } : null,
          });
        })
        .catch(() => {
          if (!iptal) setDurum(null);
        });
      return () => {
        iptal = true;
      };
    }, [lawId, ad, brans]),
  );
  return durum;
}

/** Son genel deneme + en çok puan kaybedilen kanun (soru kimliğinden bulunur). */
function useSonDeneme(): { sonuc: DenemeSonuc; kanun: string | null } | null {
  const [durum, setDurum] = useState<{ sonuc: DenemeSonuc; kanun: string | null } | null>(null);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void (async () => {
        try {
          const sonuc = (await sonuclariOku(false))[0];
          if (!sonuc) {
            if (!iptal) setDurum(null);
            return;
          }
          // Kanun bulmak bütün soru bankasını açar (ağır): deneme başına BİR KEZ hesaplanıp saklanır.
          const ham = await AsyncStorage.getItem(SON_DENEME_KANUN);
          const kayit = ham ? (JSON.parse(ham) as { id: string; kanun: string | null }) : null;
          if (kayit?.id === sonuc.yerelId) {
            if (!iptal) setDurum({ sonuc, kanun: kayit.kanun });
            return;
          }
          if (!iptal) setDurum({ sonuc, kanun: null });
          await new Promise((c) => setTimeout(c, 1500));
          if (iptal) return;
          const kartlar = await getAllCards();
          const adlar = new Map(kartlar.map((k) => [k.law_id, k.law_ad]));
          const sayi = new Map<number, number>();
          for (const y of sonuc.yanlislar) {
            const id = soruLawId(y.id);
            if (id != null && adlar.has(id)) sayi.set(id, (sayi.get(id) ?? 0) + 1);
          }
          const enCok = [...sayi.entries()].sort((a, b) => b[1] - a[1])[0];
          // Tek yanlışla "en çok" denmez.
          const kanun = enCok && enCok[1] >= 2 ? darAd(enCok[0], adlar.get(enCok[0]) ?? '') : null;
          await AsyncStorage.setItem(SON_DENEME_KANUN, JSON.stringify({ id: sonuc.yerelId, kanun }));
          if (!iptal) setDurum({ sonuc, kanun });
        } catch {
          if (!iptal) setDurum(null);
        }
      })();
      return () => {
        iptal = true;
      };
    }, []),
  );
  return durum;
}

/** Üst satırdaki ad ("Emre K.") ve rütbe etiketi. */
function useKimlik(): { ad: string | null; harf: string; rutbeAd: string | null } {
  const { rutbe } = useRutbe();
  const [ad, setAd] = useState<string | null>(null);
  useEffect(() => {
    let iptal = false;
    void profilGetir().then((p) => {
      if (iptal || !p?.ad) return;
      const soyHarf = p.soyad ? ` ${p.soyad.trim().charAt(0).toLocaleUpperCase('tr')}.` : '';
      setAd(`${p.ad.trim()}${soyHarf}`);
    });
    return () => {
      iptal = true;
    };
  }, []);
  const harf = ad ? ad.charAt(0).toLocaleUpperCase('tr') : 'M';
  return { ad, harf, rutbeAd: RUTBELER.find((r) => r.slug === rutbe)?.ad ?? null };
}

export function YeniAnaSayfa(p: YeniAnaSayfaProps) {
  const router = useRouter();
  const kaldigin = useKaldiginYer();
  const { width } = useWindowDimensions();
  const ekranGen = Math.min(width, MaxContentWidth);
  // Kaldığı konu yoksa (yalnız test çözmüş olsa da) başlangıç kartı görünür; boş kart kalmaz.
  const konuYok = kaldigin.hazir && !kaldigin.veri && !kaldigin.hepsiBitti;
  const yeniKullanici = konuYok && p.hicCalisilan;

  const gunluk = useGunluk(kaldigin.veri);
  const sonDeneme = useSonDeneme();
  const [unutAcik, setUnutAcik] = useState(false);
  const enEski = p.unutulan[0];

  const isler: Is[] = [];
  if (p.hedef > 0) {
    isler.push({
      ad: `Zorlandığın ${p.hedef} kartı tekrar et`,
      alt: p.kalan > 0 ? `${p.bugunZayif} / ${p.hedef} tamam` : 'Bugünkü tekrar tamam',
      tamam: p.kalan === 0,
      git: p.onCalis,
    });
  }
  if (gunluk && kaldigin.hazir && !kaldigin.hepsiBitti) {
    const v = kaldigin.veri;
    isler.push({
      ad: 'Yeni bir madde çalış',
      alt:
        gunluk.yeniKart > 0
          ? `Bugün ${gunluk.yeniKart} yeni kart çalıştın`
          : v
            ? `${darAd(v.lawId, v.ad)}${v.siradaki ? `, ${v.siradaki}` : ''}`
            : 'Bir kanun seç ve başla',
      tamam: gunluk.yeniKart > 0,
      git: () => (v ? p.onKanunAc(v.lawId, v.ad) : router.push('/mevzuat')),
    });
  }
  if (gunluk) {
    const t = gunluk.siradakiTest;
    isler.push({
      ad: 'Bir test çöz',
      alt: gunluk.test > 0 ? `Bugün ${gunluk.test} test bitirdin` : t ? `${darAd(t.lawId, t.ad)}, Test ${t.test + 1}` : 'Konu seçip test çöz',
      tamam: gunluk.test > 0,
      git: () =>
        t ? router.push({ pathname: '/sinav', params: { lawId: String(t.lawId), test: String(t.test) } }) : router.push('/mevzuat'),
    });
  }

  return (
    <YeniEkran zemin="krem" sigdir>
      <UstSatir />
      <Kapak gen={ekranGen} />

      {konuYok ? (
        <View style={[s.kart, s.anaKart]}>
          <Image source={GORSEL.kitaplar} style={s.kitapGorsel} resizeMode="contain" />
          <View style={s.anaMetin}>
            <Yazi boyut={22} agirlik="cokKalin" renk={R.yesilKoyu}>
              JSPS yolculuğun başlasın!
            </Yazi>
            <Yazi boyut={14} renk={R.soluk} style={s.ara6}>
              Branşına ve rütbene özel konularla hemen çalışmaya başla.
            </Yazi>
          </View>
          <YesilButon metin="İlk Konunu Seç" onPress={() => router.push('/mevzuat')} style={s.ara14} />
        </View>
      ) : kaldigin.veri ? (
        <KaldiginYerKarti v={kaldigin.veri} onDevam={() => p.onKanunAc(kaldigin.veri!.lawId, kaldigin.veri!.ad)} />
      ) : kaldigin.hepsiBitti ? (
        <View style={[s.kart, s.anaKart]}>
          <Image source={GORSEL.kitaplar} style={s.kitapGorsel} resizeMode="contain" />
          <View style={s.anaMetin}>
            <Yazi boyut={22} agirlik="cokKalin" renk={R.yesilKoyu}>
              Bütün konular bitti
            </Yazi>
            <Yazi boyut={14} renk={R.soluk} style={s.ara6}>
              Unutmamak için kartları tekrar et, test çöz.
            </Yazi>
          </View>
          <YesilButon metin="Konulara Git" onPress={() => router.push('/mevzuat')} style={s.ara14} />
        </View>
      ) : (
        <View style={[s.kart, s.anaKart, s.yukleniyor]} />
      )}

      {yeniKullanici ? (
        <GenisKart
          gorsel={GORSEL.pusula}
          baslik="Mevzu'yu Keşfet"
          metin="Uygulamanın bölümlerini ve sana sağladığı avantajları kısa turla tanı."
          onPress={() => router.push('/tanitim')}
        />
      ) : (
        <GununHedefi isler={isler} bekleyen={p.bekleyen} onHepsi={() => router.push('/zayif-mevziler')} />
      )}

      <View style={s.ikili}>
        {p.masaAcik ? (
          <Kutu ikon="radar" renk={R.kirmizi} baslik="Eksik Taraması" alt="Zayıf maddelerini bul" zemin={R.pembe} kenar={R.pembeKenar} onPress={() => router.push('/masa')} />
        ) : null}
        <Kutu gorsel={GORSEL.altinKitap} baslik="Altın Özet" alt="Özet kitaplar" zemin={R.sari} kenar={R.sariKenar} onPress={() => router.push('/altin-ozet')} />
      </View>

      {yeniKullanici ? null : (
        <View style={s.ikili}>
          <Kutu
            ikon="clock-alert-outline"
            renk={R.altinKoyu}
            baslik="Unuttukların"
            alt={enEski ? `${p.unutulan.length} kanun, en eskisi ${enEski.gun} gün` : 'Uzun süre açılmayan yok'}
            onPress={() => (enEski ? setUnutAcik(true) : router.push('/mevzuat'))}
          />
          <Kutu
            ikon="clipboard-check-outline"
            renk={R.yesil}
            baslik="Son deneme"
            alt={sonDeneme ? `${sonDeneme.sonuc.dogru}/${sonDeneme.sonuc.toplam} doğru${sonDeneme.kanun ? `, en zayıf ${sonDeneme.kanun}` : ''}` : 'Henüz deneme çözmedin'}
            onPress={() => router.push(sonDeneme ? '/sonuclar' : '/tatbikat')}
          />
        </View>
      )}

      <Modal visible={unutAcik} transparent animationType="fade" onRequestClose={() => setUnutAcik(false)}>
        <Pressable style={s.perde} onPress={() => setUnutAcik(false)} accessibilityRole="button" accessibilityLabel="Kapat">
          <Pressable style={s.pencere}>
            <Unutulanlar
              liste={p.unutulan}
              onKapat={() => setUnutAcik(false)}
              onAc={(lawId, ad) => {
                setUnutAcik(false);
                p.onKanunAc(lawId, ad);
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </YeniEkran>
  );
}

function KaldiginYerKarti({ v, onDevam }: { v: KaldiginYer; onDevam: () => void }) {
  const yuzde = v.toplam > 0 ? Math.min(100, Math.round((v.calisilan / v.toplam) * 100)) : 0;
  return (
    <View style={[s.kart, s.anaKart, s.kaldigin]}>
      <View style={s.esnek}>
        <View style={s.cip}>
          <MaterialCommunityIcons name="bookmark" size={o(14)} color={R.yesilKoyu} />
          <Yazi boyut={12} agirlik="cokKalin" renk={R.yesilKoyu}>
            Kaldığın Yer
          </Yazi>
        </View>
        <Yazi boyut={19} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={2} style={s.ara6}>
          {darAd(v.lawId, v.ad)}
        </Yazi>
        <Yazi boyut={12.5} renk={R.metin} numberOfLines={1}>
          {v.siradaki ? `Sıradaki: ${v.siradaki}` : 'Bütün maddeler çalışıldı'}
        </Yazi>
        <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
          Son çalışma: {gunMetni(v.sonGun)}
        </Yazi>
        <View style={s.iz}>
          <View style={[s.dolu, { width: `${yuzde}%` }]} />
        </View>
        <Yazi boyut={12} agirlik="kalin" renk={R.metin} numberOfLines={1}>
          {v.calisilan} / {v.toplam} kart, %{yuzde}
        </Yazi>
      </View>
      <View style={s.kaldiginSag}>
        <Image source={GORSEL.kitaplar} style={s.kitapKucuk} resizeMode="contain" />
        <YesilButon metin={yuzde >= 100 ? 'Tekrar Et' : 'Devam Et'} onPress={onDevam} dar />
      </View>
    </View>
  );
}

function YesilButon({ metin, onPress, style, dar }: { metin: string; onPress: () => void; style?: object; dar?: boolean }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={metin}
      style={[s.yesilBtn, style]}>
      <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={[s.yesilBtnIc, dar && s.yesilBtnDar]}>
        <MaterialCommunityIcons name="play" size={o(22)} color={R.beyaz} />
        <Yazi boyut={dar ? 15 : 17} agirlik="cokKalin" renk={R.beyaz} numberOfLines={1}>
          {metin}
        </Yazi>
        {dar ? null : <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.beyaz} />}
      </LinearGradient>
    </Bas>
  );
}

function GenisKart({ gorsel, baslik, metin, onPress }: { gorsel: number; baslik: string; metin: string; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={baslik}
      style={[s.genis, { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar }]}>
      <Image source={gorsel} style={s.genisGorsel} resizeMode="contain" />
      <View style={s.esnek}>
        <Yazi boyut={18} agirlik="cokKalin" renk={R.metin}>
          {baslik}
        </Yazi>
        <Yazi boyut={13} renk={R.metin} numberOfLines={3}>
          {metin}
        </Yazi>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={o(22)} color={R.metin} />
    </Bas>
  );
}

type Is = { ad: string; alt: string; tamam: boolean; git: () => void };

/** Günün iş listesi: her satır gerçek kayda bakar, yapılan yeşil işaretlenir. */
export function GununHedefi({ isler, bekleyen, onHepsi }: { isler: Is[]; bekleyen: number; onHepsi: () => void }) {
  const biten = isler.filter((x) => x.tamam).length;
  return (
    <View style={[s.kart, s.hedef]}>
      <View style={s.satir}>
        <Image source={GORSEL.takvim} style={s.hedefGorsel} resizeMode="contain" />
        <Yazi boyut={16} agirlik="cokKalin" renk={R.metin} style={s.esnek} numberOfLines={1}>
          Bugünün Hedefi{isler.length > 0 ? `  ${biten}/${isler.length}` : ''}
        </Yazi>
        {bekleyen > 0 ? (
          <Bas onPress={onHepsi} hitSlop={10} accessibilityRole="button" accessibilityLabel={`Zorlandığın bütün kartlar, ${bekleyen}`} style={s.hepsiSag}>
            <Yazi boyut={12.5} agirlik="kalin" renk={R.yesil}>
              Zor kartlar ({bekleyen})
            </Yazi>
            <MaterialCommunityIcons name="chevron-right" size={o(16)} color={R.yesil} />
          </Bas>
        ) : null}
      </View>
      {isler.map((x) => (
        <Bas
          key={x.ad}
          onPress={() => {
            hafifDokun();
            x.git();
          }}
          accessibilityRole="button"
          accessibilityLabel={`${x.ad}, ${x.tamam ? 'tamam' : x.alt}`}
          style={s.is}>
          <MaterialCommunityIcons
            name={x.tamam ? 'check-circle' : 'circle-outline'}
            size={o(26)}
            color={x.tamam ? R.yesil : R.altin}
          />
          <View style={s.esnek}>
            <Yazi boyut={14.5} agirlik="kalin" renk={x.tamam ? R.soluk : R.metin} numberOfLines={1}>
              {x.ad}
            </Yazi>
            <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
              {x.alt}
            </Yazi>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.metin} />
        </Bas>
      ))}
    </View>
  );
}

/** Uzun süredir açılmayan kanunların listesi (pencerede açılır, en eski üstte). */
function Unutulanlar({ liste, onAc, onKapat }: { liste: YeniAnaSayfaProps['unutulan']; onAc: YeniAnaSayfaProps['onKanunAc']; onKapat: () => void }) {
  return (
    <>
      <View style={s.satir}>
        <MaterialCommunityIcons name="clock-alert-outline" size={o(24)} color={R.altinKoyu} />
        <Yazi boyut={18} agirlik="cokKalin" renk={R.metin} style={s.esnek}>
          Unutmadan tekrar et
        </Yazi>
        <Bas onPress={onKapat} accessibilityRole="button" accessibilityLabel="Kapat" style={s.kapat}>
          <MaterialCommunityIcons name="close" size={o(22)} color={R.metin} />
        </Bas>
      </View>
      <ScrollView>
        {liste.map((u) => (
          <Bas
            key={u.lawId}
            onPress={() => {
              hafifDokun();
              onAc(u.lawId, u.ad);
            }}
            accessibilityRole="button"
            accessibilityLabel={`${u.ad}, ${u.gun} gündür açmadın`}
            style={s.is}>
            <View style={s.esnek}>
              <Yazi boyut={15} agirlik="kalin" renk={R.metin} numberOfLines={2}>
                {kisaAd(u.ad)}
              </Yazi>
              <Yazi boyut={12.5} renk={R.soluk}>
                {u.gun} gündür açmadın
              </Yazi>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.metin} />
          </Bas>
        ))}
      </ScrollView>
    </>
  );
}

function Kutu(k: {
  gorsel?: number;
  ikon?: 'radar' | 'clock-alert-outline' | 'clipboard-check-outline';
  renk?: string;
  baslik: string;
  alt: string;
  zemin?: string;
  kenar?: string;
  onPress: () => void;
}) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        k.onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={`${k.baslik}, ${k.alt}`}
      style={[s.kutu, { backgroundColor: k.zemin ?? R.kart, borderColor: k.kenar ?? R.kenar }]}>
      {k.gorsel ? (
        <Image source={k.gorsel} style={s.kutuGorsel} resizeMode="contain" />
      ) : k.ikon ? (
        <MaterialCommunityIcons name={k.ikon} size={o(26)} color={k.renk} />
      ) : null}
      <View style={s.esnek}>
        <Yazi boyut={14} agirlik="cokKalin" renk={R.metin} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
          {k.baslik}
        </Yazi>
        <Yazi boyut={11} renk={R.soluk} numberOfLines={2}>
          {k.alt}
        </Yazi>
      </View>
    </Bas>
  );
}

/** Kapak: ekranda kalan boşluğu doldurur; kısa kalınca askerin beresi kesilmeyecek şekilde kayar. */
function Kapak({ gen }: { gen: number }) {
  const [boy, setBoy] = useState(0);
  const tam = Math.max(gen / KAPAK_ORAN, boy);
  return (
    <View style={s.kapakKap} onLayout={(e) => setBoy(e.nativeEvent.layout.height)}>
      <Image
        source={GORSEL.kapak}
        style={[s.kapak, { width: gen, height: tam, top: -Math.min(tam - boy, tam * 0.13) }]}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <LinearGradient colors={['rgba(248,242,228,0)', R.krem]} style={s.kapakSolma} pointerEvents="none" />
      <View style={s.slogan} pointerEvents="none">
        <Yazi boyut={19} agirlik="cokKalin" renk={R.yesilKoyu} style={s.sloganYazi}>
          Bilgiyi öğren.
        </Yazi>
        <Yazi boyut={19} agirlik="cokKalin" renk={R.yesilKoyu} style={s.sloganYazi}>
          Hafızana kazı.
        </Yazi>
        <View style={s.sloganCizgi} />
      </View>
    </View>
  );
}

/** Üst satır: marka solda; zil, rütbe + ad ve harf rozeti sağda. */
function UstSatir() {
  const router = useRouter();
  const kimlik = useKimlik();
  return (
    <View style={s.ust}>
      <View style={s.marka}>
        <View style={s.markaSatir}>
          <Yazi boyut={34} agirlik="serif" renk={R.yesilKoyu} style={{ lineHeight: o(40) }}>
            mevzu
          </Yazi>
          <Yazi boyut={34} agirlik="serif" renk={R.altin} style={{ lineHeight: o(40) }}>
            .
          </Yazi>
          <View style={s.jsps}>
            <Yazi boyut={12} agirlik="cokKalin" renk={R.yesilKoyu}>
              JSPS
            </Yazi>
          </View>
        </View>
        <Yazi boyut={8.5} agirlik="kalin" renk={R.metin} style={s.markaAlt} numberOfLines={1}>
          JANDARMA & SAHİL GÜVENLİK
        </Yazi>
        <Yazi boyut={7.5} agirlik="kalin" renk={R.metin} style={s.markaAlt2} numberOfLines={1}>
          SINAV HAZIRLIK PLATFORMU
        </Yazi>
      </View>
      <View style={s.ustSag}>
        <Zil />
        <View style={s.dikAyrac} />
        <Bas onPress={() => router.push('/sicil')} accessibilityRole="button" accessibilityLabel="Profil" style={s.kimlik}>
          <View style={s.kimlikYazi}>
            {kimlik.rutbeAd ? (
              <Yazi boyut={11} renk={R.soluk} numberOfLines={1}>
                {kimlik.rutbeAd}
              </Yazi>
            ) : null}
            {kimlik.ad ? (
              <Yazi boyut={14} agirlik="cokKalin" renk={R.metin} numberOfLines={1}>
                {kimlik.ad}
              </Yazi>
            ) : null}
          </View>
          <View style={s.harfHalka}>
            <View style={s.harf}>
              <Yazi boyut={18} agirlik="serif" renk={R.altinZemin}>
                {kimlik.harf}
              </Yazi>
            </View>
          </View>
        </Bas>
      </View>
    </View>
  );
}

/** Zil: okunmamış duyuru varsa kırmızı nokta. */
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
      <MaterialCommunityIcons name="bell-outline" size={o(26)} color={R.metin} />
      {okunmamis ? <View style={s.zilNokta} /> : null}
    </Bas>
  );
}


const golge = {
  shadowColor: '#5A4A20',
  shadowOpacity: 0.1,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
} as const;

const s = StyleSheet.create({
  esnek: { flex: 1 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ara6: { marginTop: 6 },
  ara14: { marginTop: 14 },

  ust: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  marka: { flexShrink: 1 },
  markaSatir: { flexDirection: 'row', alignItems: 'center' },
  jsps: {
    marginLeft: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: R.altinZemin,
    transform: [{ rotate: '-3deg' }],
  },
  markaAlt: { letterSpacing: 1.6, marginTop: -2 },
  markaAlt2: { letterSpacing: 1.6, marginTop: 2, paddingLeft: 14 },
  ustSag: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  zil: { width: o(38), height: o(38), alignItems: 'center', justifyContent: 'center' },
  zilNokta: {
    position: 'absolute',
    top: o(4),
    right: o(5),
    width: o(10),
    height: o(10),
    borderRadius: o(5),
    backgroundColor: R.kirmizi,
  },
  dikAyrac: { width: 1, height: o(30), backgroundColor: R.kenar },
  kimlik: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  kimlikYazi: { alignItems: 'flex-end', flexShrink: 1, maxWidth: o(96) },
  harfHalka: { width: o(48), height: o(48), borderRadius: o(24), padding: 2, backgroundColor: R.altin },
  harf: { flex: 1, borderRadius: o(22), backgroundColor: R.yesilKoyu, alignItems: 'center', justifyContent: 'center' },

  kapakKap: { marginHorizontal: -16, overflow: 'hidden', flexGrow: 1, flexShrink: 1, flexBasis: o(96), minHeight: o(96), maxHeight: o(300) },
  kapak: { position: 'absolute', left: 0 },
  kapakSolma: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '28%' },
  slogan: { position: 'absolute', right: 18, top: 8, alignItems: 'flex-end' },
  sloganYazi: { textShadowColor: 'rgba(255,248,230,0.85)', textShadowRadius: 8, lineHeight: o(23) },
  sloganCizgi: { marginTop: 4, width: o(110), height: 3, borderRadius: 2, backgroundColor: R.altin },

  kart: {
    backgroundColor: R.kart,
    borderColor: R.kenar,
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    ...golge,
  },
  anaKart: { marginTop: -o(32), overflow: 'hidden' },
  kaldigin: { flexDirection: 'row', gap: 12, paddingVertical: 12 },
  kaldiginSag: { width: '38%', justifyContent: 'space-between', gap: 8 },
  kitapKucuk: { width: '100%', height: o(78) },
  yukleniyor: { height: o(170) },
  anaMetin: { maxWidth: '64%' },
  kitapGorsel: { position: 'absolute', right: 6, top: o(14), width: '36%', height: o(132) },
  cip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: R.altinZemin,
  },
  iz: { height: o(8), borderRadius: o(4), backgroundColor: R.iz, marginVertical: 5, overflow: 'hidden' },
  dolu: { height: '100%', borderRadius: o(5), backgroundColor: R.yesil },
  yesilBtn: { borderRadius: 999, overflow: 'hidden', ...golge },
  yesilBtnIc: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    height: o(50),
  },
  yesilBtnDar: { height: Math.max(44, o(44)), paddingHorizontal: 10, gap: 4 },

  ikili: { flexDirection: 'row', gap: 10 },
  hedef: { paddingTop: 10, paddingBottom: 6, minHeight: o(184) },
  hedefGorsel: { width: o(30), height: o(26) },
  is: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: Math.max(44, o(46)),
    paddingVertical: 5,
    borderTopWidth: 1,
    borderTopColor: R.kenar,
  },
  hepsiSag: { flexDirection: 'row', alignItems: 'center', minHeight: o(32) },
  kutu: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 7,
    paddingHorizontal: 10,
    minHeight: Math.max(48, o(56)),
    ...golge,
  },
  kutuGorsel: { width: o(40), height: o(30) },
  perde: { flex: 1, backgroundColor: 'rgba(20,30,24,0.5)', justifyContent: 'center', padding: 20 },
  pencere: { backgroundColor: R.kart, borderRadius: 22, padding: 16, maxHeight: '75%', width: '100%', maxWidth: 520, alignSelf: 'center' },
  kapat: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },

  genis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 14,
    overflow: 'hidden',
    ...golge,
  },
  genisGorsel: { width: o(62), height: o(62) },

});
