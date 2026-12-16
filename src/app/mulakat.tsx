/**
 * MÜLAKAT HAZIRLIK (16 Ara 2026, başkan). Bayrak: `mulakat`.
 * İlk açılışta hangi mülakat + branş sorulur; puan formu, kartlar ve örnekler ona göre gelir.
 * Tek rota: `/mulakat` ana ekran, `?sec=1` seçim, `?nasil=1` mülakat nasıl geçer, `?konu=atasozu` konu,
 * `?hepsi=1` bütün sorular, `?kart=id` tek soru, `?zarf=1` zarf çekme (`&konu=` ile tek konudan), `?prova=1` prova.
 * İçerik: src/assets/mulakat.ts + mulakat-sohbet.ts. Puan: lib/mulakat-puan.ts (cihazda, ücretsiz).
 * Soruyu konuşan bir komisyon üyesi sesli sorar (components/mulakat/konusan-uye.tsx, hooks/use-soru-sesi.ts).
 * 1.0.48'den itibaren konuşma yazıya çevrilip puanlanır (hooks/use-konusma-kaydi.ts); eski sürümde yalnız kayıt.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { type Href, Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { GECISLER, MULAKAT_GUNU, OLCUTLER, TURLER, type Gecis } from '../assets/mulakat';
import { butunSorular, KONULAR, type Konu, type MulakatSorusu } from '../assets/mulakat-sohbet';
import { KonusanUye } from '@/components/mulakat/konusan-uye';
import { Bas, golge, R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Girdi, Kart, YeniSayfa, YuvarlakDugme } from '@/components/yeni-ui/parcalar';
import { SecimIzgara, SecimKarti } from '@/components/yeni-ui/secim';
import { SEED_BRANCHES } from '@/db/seed';
import { useEkranAcikTut } from '@/hooks/use-ekran-acik-tut';
import { KAYIT_VAR, useSesKaydi, type SesKaydi } from '@/hooks/use-ses-kaydi';
import { TANIMA_VAR } from '@/hooks/use-konusma-kaydi';
import { useSoruSesi } from '@/hooks/use-soru-sesi';
import { useBrans } from '@/lib/brans-context';
import { hafifDokun } from '@/lib/dokunus';
import { calisildiYaz, calisilanOku, provalarOku, provaYaz, secimOku, secimYaz, type Prova, type Secim } from '@/lib/mulakat-kayit';
import { cevabiPuanla, kelimeSay, type CevapPuani } from '@/lib/mulakat-puan';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useUyelik } from '@/lib/uyelik-context';
import { useRutbe } from '@/lib/rutbe-context';
import { o } from '@/lib/ekran-olcek';
import { bugunISO } from '@/lib/srs';
import { useYatayEkran } from '@/lib/yatay';

// Yönetmelik süreyi yazmıyor; bunlar bizim alıştırma sürelerimiz.
const DUSUN_SN = 60;
const ANLAT_SN = 120;
const KISA_SN = 60;

const KOMISYON = require('../../assets/images/mulakat-komisyon.webp') as number;
const KART_ADIM = [
  { ad: 'Bir kart çekersin', ikon: 'cards-outline' },
  { ad: '1 dakika düşünürsün', ikon: 'timer-sand' },
  { ad: '2 dakika anlatırsın', ikon: 'microphone-outline' },
  { ad: 'Sistem konuşmanı puanlar, örneğe bakarsın', ikon: 'clipboard-check-outline' },
] as const;

const geriDon = () => (router.canGoBack() ? router.back() : router.replace('/'));
const anaya = () => (router.canGoBack() ? router.back() : router.replace('/mulakat'));
const bransAdi = (slug: string) => SEED_BRANCHES.find((b) => b.slug === slug)?.ad ?? slug;
const sorular = (x: Secim) => butunSorular(x.gecis, x.brans, bransAdi(x.brans));
const konuOf = (k: Konu) => KONULAR.find((x) => x.k === k) ?? KONULAR[0];
const gecisOf = (k: Gecis) => GECISLER.find((g) => g.k === k) ?? GECISLER[0];

export default function MulakatEkrani() {
  const acik = useKisiselOzellik('mulakat');
  const { premium, yukleniyor } = useUyelik();
  const p = useLocalSearchParams<{ sec?: string; nasil?: string; hepsi?: string; kart?: string; prova?: string; zarf?: string; konu?: string }>();
  const [secim, setSecim] = useState<Secim | null | undefined>(undefined);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void secimOku().then((x) => {
        if (!iptal) setSecim(x);
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  if (!acik) return <Redirect href="/" />;
  // PREMIUM'A ÖZEL (başkan, 16 Ara 2026): ana sayfa ve "Mülakat nasıl geçer?" herkese açık;
  // sorular, zarf ve prova premium ister. Bağlantıyla doğrudan gelen de buradan geçer.
  const kilitliYol = !premium && !!(p.prova || p.kart || p.zarf || p.konu || p.hepsi);
  if (kilitliYol && !yukleniyor) return <Redirect href="/paywall" />;
  if (secim === undefined || kilitliYol)
    return (
      <YeniSayfa baslik="Mülakat Hazırlık" onGeri={geriDon}>
        <ActivityIndicator color={R.yesil} />
      </YeniSayfa>
    );
  if (secim === null || p.sec)
    return (
      <SecimEkrani
        eski={secim}
        onBitti={(x) => {
          setSecim(x);
          if (p.sec) anaya();
        }}
      />
    );
  if (p.nasil) return <NasilGecer secim={secim} />;
  if (p.prova) return <ProvaEkrani secim={secim} />;
  if (p.kart) return <TekKart key={p.kart} secim={secim} id={p.kart} />;
  const konu = KONULAR.find((x) => x.k === p.konu);
  if (p.zarf) return <ZarfEkrani secim={secim} konu={konu?.k ?? null} />;
  if (konu) return <KonuEkrani secim={secim} konu={konu.k} />;
  if (p.hepsi) return <HepsiEkrani secim={secim} />;
  return <AnaEkran secim={secim} />;
}

function SecimEkrani({ eski, onBitti }: { eski: Secim | null; onBitti: (s: Secim) => void }) {
  const { rutbe } = useRutbe();
  const { brans: kayitliBrans } = useBrans();
  // Astsubayın iki yolu var, o yüzden yalnız tek yolu olanlarda hazır işaretlenir.
  const tahmin: Gecis | null = rutbe === 'sb' ? 'muv-sb' : rutbe === 'uzmerb' || rutbe === 'uzmj' ? 'uzman-asb' : null;
  const [gecisSec, setGecis] = useState<Gecis | null>(null);
  const [bransSec, setBrans] = useState<string | null>(null);
  const gecis = gecisSec ?? eski?.gecis ?? tahmin;
  const brans = bransSec ?? eski?.brans ?? kayitliBrans;
  return (
    <YeniSayfa
      baslik="Mülakat Hazırlık"
      alt="İçerik seçimine göre hazırlanır"
      onGeri={geriDon}
      altSabit={
        <Dugme
          metin={!gecis ? 'Önce mülakatını seç' : !brans ? 'Branşını seç' : 'Hazırlığa başla'}
          pasif={!gecis || !brans}
          onPress={() => {
            if (!gecis || !brans) return;
            const x = { gecis, brans };
            void secimYaz(x).then(() => onBitti(x));
          }}
        />
      }>
      <SecimKarti baslik="Hangi mülakata gireceksin?">
        {GECISLER.map((g) => {
          const secili = g.k === gecis;
          return (
            <Bas
              key={g.k}
              onPress={() => {
                hafifDokun();
                setGecis(g.k);
              }}
              accessibilityRole="radio"
              accessibilityLabel={g.ad}
              accessibilityState={{ selected: secili, checked: secili }}
              style={[s.gecis, secili && s.gecisSecili]}>
              <MaterialCommunityIcons name={secili ? 'check-circle' : 'circle-outline'} size={24} color={secili ? R.yesil : R.soluk} />
              <View style={s.esnek}>
                <Yazi boyut={16} agirlik="cokKalin" renk={secili ? R.yesilKoyu : R.metin}>
                  {g.kisa}
                </Yazi>
                <Yazi boyut={13} renk={R.soluk}>
                  {g.ad}
                </Yazi>
              </View>
            </Bas>
          );
        })}
      </SecimKarti>
      <SecimKarti baslik="Branşın">
        <SecimIzgara secenekler={SEED_BRANCHES.map((b) => ({ k: b.slug, ad: b.ad }))} secili={brans} onSec={setBrans} />
      </SecimKarti>
    </YeniSayfa>
  );
}

function AnaEkran({ secim }: { secim: Secim }) {
  const g = gecisOf(secim.gecis);
  const { premium, yukleniyor } = useUyelik();
  const kilitli = !premium && !yukleniyor;
  const git = (yol: Href) => router.push(kilitli ? '/paywall' : yol);
  const liste = useMemo(() => sorular(secim), [secim]);
  const [calisilan, setCalisilan] = useState<string[]>([]);
  const [son, setSon] = useState<Prova | null>(null);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void Promise.all([calisilanOku(), provalarOku()]).then(([c, pr]) => {
        if (iptal) return;
        setCalisilan(c);
        setSon(pr.find((x) => x.gecis === secim.gecis) ?? null);
      });
      return () => {
        iptal = true;
      };
    }, [secim.gecis]),
  );
  return (
    <YeniSayfa
      baslik="Mülakat Hazırlık"
      onGeri={geriDon}
      altSabit={<Dugme metin={kilitli ? "Premium'a geç" : 'Provaya başla'} ikon={kilitli ? 'lock-open-variant' : 'play'} onPress={() => git('/mulakat?prova=1')} />}>
      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/mulakat?sec=1');
        }}
        accessibilityRole="button"
        accessibilityLabel={`${g.kisa}, ${bransAdi(secim.brans)}. Değiştir`}
        style={s.secimSerit}>
        <View style={s.esnek}>
          <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu}>
            {g.kisa}
          </Yazi>
          <Yazi boyut={13.5} renk={R.soluk}>
            {bransAdi(secim.brans)} branşı
          </Yazi>
        </View>
        <Yazi boyut={14} agirlik="kalin" renk={R.yesil}>
          Değiştir
        </Yazi>
      </Bas>

      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/mulakat?nasil=1');
        }}
        accessibilityRole="button"
        accessibilityLabel={`Mülakat nasıl geçer? Geçme puanı ${g.gecme}`}
        style={s.nasil}>
        <View style={s.gecme}>
          <Yazi boyut={26} agirlik="cokKalin" renk={R.altinKoyu}>
            {g.gecme}
          </Yazi>
          <Yazi boyut={11.5} agirlik="kalin" renk={R.altinKoyu}>
            geçme notu
          </Yazi>
        </View>
        <View style={s.esnek}>
          <Yazi boyut={16} agirlik="cokKalin">
            Mülakat nasıl geçer?
          </Yazi>
          <Yazi boyut={13} renk={R.soluk}>
            Komisyon neye puan veriyor, o gün nelere dikkat edeceksin
          </Yazi>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={R.altinKoyu} />
      </Bas>

      <Bolum ad="Komisyon sana ne sorabilir?" />
      {kilitli ? (
        <View style={s.kilitNot}>
          <MaterialCommunityIcons name="lock" size={20} color={R.altinKoyu} />
          <Yazi boyut={14} style={s.esnek}>
            Sorular, örnek cevaplar ve prova premium üyelere açık.
          </Yazi>
        </View>
      ) : (
        <View style={s.kilitNot}>
          <MaterialCommunityIcons name="microphone-message" size={22} color={R.altinKoyu} />
          <Yazi boyut={14} style={[s.esnek, s.karneNeden]}>
            {PUAN_NOTU}
          </Yazi>
        </View>
      )}
      <View style={s.ikili}>
        <Kutu ikon="email" ad="Zarf çek" alt="Karışık bir soru gelir" onPress={() => git('/mulakat?zarf=1')} />
        <Kutu ikon="format-list-bulleted" ad="Bütün sorular" alt="Hepsini gör, ara" onPress={() => git('/mulakat?hepsi=1')} />
      </View>
      <Kart style={s.listeKart}>
        {KONULAR.map((x, i) => {
          const bu = liste.filter((k) => k.konu === x.k);
          const biten = bu.filter((k) => calisilan.includes(k.id)).length;
          return (
            <Bas
              key={x.k}
              onPress={() => {
                hafifDokun();
                git({ pathname: '/mulakat', params: { konu: x.k } });
              }}
              accessibilityRole="button"
              accessibilityLabel={kilitli ? `${x.ad}, premium'a özel` : `${x.ad}, ${bu.length} soru, ${biten} tamam`}
              style={[s.satir, i > 0 && s.ustCizgi]}>
              <MaterialCommunityIcons name={x.ikon} size={26} color={R.altinKoyu} />
              <View style={s.esnek}>
                <Yazi boyut={15.5} agirlik="kalin">
                  {x.ad}
                </Yazi>
                <Yazi boyut={12.5} renk={R.soluk}>
                  {x.alt}
                </Yazi>
              </View>
              {kilitli ? null : biten === bu.length ? (
                <MaterialCommunityIcons name="check-circle" size={22} color={R.yesil} />
              ) : (
                <Yazi boyut={13.5} agirlik="yari" renk={R.soluk}>
                  {biten}/{bu.length}
                </Yazi>
              )}
              <MaterialCommunityIcons name={kilitli ? 'lock' : 'chevron-right'} size={kilitli ? 19 : 22} color={kilitli ? R.altinKoyu : R.soluk} />
            </Bas>
          );
        })}
      </Kart>

      {son ? (
        <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
          Son provanda kendine {son.puan} puan verdin. Geçme notu {g.gecme}.
        </Yazi>
      ) : null}
    </YeniSayfa>
  );
}

function NasilGecer({ secim }: { secim: Secim }) {
  const g = gecisOf(secim.gecis);
  return (
    <YeniSayfa baslik="Mülakat nasıl geçer?" alt={g.kisa} onGeri={anaya}>
      <Kart style={s.aralikli}>
        {g.usul.map((x) => (
          <Madde key={x} metin={x} />
        ))}
      </Kart>
      <Bolum ad="Puan formu" />
      <Kart style={s.listeKart}>
        {OLCUTLER[g.form].map((o, i) => (
          <View key={o.k} style={[s.puanSatir, i > 0 && s.ustCizgi]}>
            <Yazi boyut={15} agirlik="yari" style={s.esnek}>
              {o.ad}
            </Yazi>
            <Yazi boyut={16} agirlik="cokKalin" renk={R.altinKoyu}>
              {o.puan}
            </Yazi>
          </View>
        ))}
        <View style={[s.puanSatir, s.ustCizgi]}>
          <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
            Toplam 100, geçmek için en az {g.gecme}
          </Yazi>
        </View>
      </Kart>
      <Yazi boyut={14} renk={R.soluk}>
        {g.agirlik}
      </Yazi>
      <Bolum ad="Mülakat günü" />
      <Kart style={s.aralikli}>
        {MULAKAT_GUNU.map((x) => (
          <Madde key={x} metin={x} />
        ))}
      </Kart>
      <Yazi boyut={12.5} renk={R.soluk}>
        Dayanak: {g.dayanak}. Oranlar değişebilir, kendi sınav kılavuzunu da kontrol et.
      </Yazi>
    </YeniSayfa>
  );
}

function Madde({ metin, no }: { metin: string; no?: number }) {
  return (
    <View style={s.madde}>
      {no ? (
        <Yazi boyut={15} agirlik="cokKalin" renk={R.altinKoyu} style={s.maddeNo}>
          {no}
        </Yazi>
      ) : (
        <View style={s.nokta} />
      )}
      <Yazi boyut={15} style={[s.esnek, s.metin]}>
        {metin}
      </Yazi>
    </View>
  );
}

function Kutu({ ikon, ad, alt, onPress }: { ikon: 'email' | 'format-list-bulleted'; ad: string; alt: string; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={`${ad}. ${alt}`}
      style={s.kutu}>
      <MaterialCommunityIcons name={ikon} size={40} color={R.altinKoyu} />
      <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {ad}
      </Yazi>
      <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
        {alt}
      </Yazi>
    </Bas>
  );
}

function useCalisilan(): string[] {
  const [calisilan, setCalisilan] = useState<string[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void calisilanOku().then((x) => {
        if (!iptal) setCalisilan(x);
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  return calisilan;
}

function SoruListesi({ liste, calisilan }: { liste: MulakatSorusu[]; calisilan: string[] }) {
  return (
    <Kart style={s.listeKart}>
      {liste.map((k, i) => {
        const tamam = calisilan.includes(k.id);
        return (
          <Bas
            key={k.id}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/mulakat', params: { kart: k.id } });
            }}
            accessibilityRole="button"
            accessibilityLabel={`${k.soru}${tamam ? ', çalışıldı' : ''}`}
            style={[s.satir, i > 0 && s.ustCizgi]}>
            <Yazi boyut={15} agirlik="yari" style={s.esnek}>
              {k.soru}
            </Yazi>
            <MaterialCommunityIcons name={tamam ? 'check-circle' : 'chevron-right'} size={22} color={tamam ? R.yesil : R.soluk} />
          </Bas>
        );
      })}
    </Kart>
  );
}

const BIZIM_NOT = 'Soruları ve örnek cevapları biz yazdık. Mülakatta aynısı çıkacak diye bir kural yok.';

function KonuEkrani({ secim, konu }: { secim: Secim; konu: Konu }) {
  const b = konuOf(konu);
  const liste = useMemo(() => sorular(secim).filter((k) => k.konu === konu), [secim, konu]);
  const calisilan = useCalisilan();
  const hata = konu === 'kisi' || konu === 'liderlik' || konu === 'ozet' || konu === 'guncel' ? TURLER.find((t) => t.k === b.tur)?.hata : undefined;
  return (
    <YeniSayfa
      baslik={b.ad}
      alt={b.alt}
      onGeri={anaya}
      altSabit={konu === 'ozet' ? undefined : <Dugme metin="Bu konudan zarf çek" onPress={() => router.push({ pathname: '/mulakat', params: { zarf: '1', konu } })} />}>
      <Kart style={s.aralikli}>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
          Cevabını şu sırayla kur
        </Yazi>
        {b.adimlar.map((x, i) => (
          <Madde key={x} no={i + 1} metin={x} />
        ))}
        {hata ? (
          <View style={s.hata}>
            <Yazi boyut={14} agirlik="cokKalin" renk={R.kirmiziKoyu}>
              En sık yapılan hata
            </Yazi>
            <Yazi boyut={14.5} style={s.metin}>
              {hata}
            </Yazi>
          </View>
        ) : null}
      </Kart>
      <SoruListesi liste={liste} calisilan={calisilan} />
      <Yazi boyut={12.5} renk={R.soluk}>
        {BIZIM_NOT}
      </Yazi>
    </YeniSayfa>
  );
}

function HepsiEkrani({ secim }: { secim: Secim }) {
  const hepsi = useMemo(() => sorular(secim), [secim]);
  const calisilan = useCalisilan();
  const [ara, setAra] = useState('');
  const q = ara.trim().toLocaleLowerCase('tr');
  const liste = q ? hepsi.filter((k) => `${k.soru} ${k.ornek}`.toLocaleLowerCase('tr').includes(q)) : hepsi;
  return (
    <YeniSayfa
      baslik="Bütün sorular"
      alt={gecisOf(secim.gecis).kisa}
      onGeri={anaya}
      sabitUst={<Girdi ikon="magnify" placeholder="Soruda ya da cevapta ara" value={ara} onChangeText={setAra} autoCorrect={false} returnKeyType="search" />}>
      {KONULAR.map((b) => {
        const bu = liste.filter((k) => k.konu === b.k);
        return bu.length === 0 ? null : (
          <View key={b.k} style={s.aralikli}>
            <Bolum ad={b.ad} />
            <SoruListesi liste={bu} calisilan={calisilan} />
          </View>
        );
      })}
      <Yazi boyut={13} renk={R.soluk} style={s.orta}>
        {liste.length === 0 ? 'Bu kelimeyle soru bulunamadı. Başka bir kelime dene.' : BIZIM_NOT}
      </Yazi>
    </YeniSayfa>
  );
}

/** Dört kapalı zarf: önce hiç çalışılmamış sorular, bitince hepsi yeniden karışır. Parçalı sorular zarfa girmez. */
async function zarfDagit(secim: Secim, konu: Konu | null, haric: string | null): Promise<MulakatSorusu[]> {
  const calisilan = await calisilanOku();
  const havuz = sorular(secim).filter((k) => !k.parca && (!konu || k.konu === konu) && k.id !== haric);
  const karis = (l: MulakatSorusu[]) => l.map((k) => ({ k, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.k);
  return [...karis(havuz.filter((k) => !calisilan.includes(k.id))), ...karis(havuz.filter((k) => calisilan.includes(k.id)))].slice(0, 4);
}

function ZarfEkrani({ secim, konu }: { secim: Secim; konu: Konu | null }) {
  const [zarflar, setZarflar] = useState<MulakatSorusu[]>([]);
  const [secili, setSecili] = useState<number | null>(null);
  const [acik, setAcik] = useState<MulakatSorusu | null>(null);
  const [son, setSon] = useState<string | null>(null);
  useEffect(() => {
    let iptal = false;
    void zarfDagit(secim, konu, son).then((x) => {
      if (!iptal) setZarflar(x);
    });
    return () => {
      iptal = true;
    };
  }, [secim, konu, son]);
  // Seçilen zarf kısa bir an açık görünür, sonra soru gelir.
  useEffect(() => {
    if (secili === null) return;
    const z = setTimeout(() => setAcik(zarflar[secili] ?? null), 450);
    return () => clearTimeout(z);
  }, [secili, zarflar]);

  if (acik)
    return (
      <KartAkisi
        key={acik.id}
        kart={acik}
        baslik="Zarf çek"
        alt={konuOf(acik.konu).ad}
        onKapat={anaya}
        sonMetin="Yeni zarf çek"
        onBitti={() => {
          setSon(acik.id);
          setSecili(null);
          setAcik(null);
        }}
      />
    );
  return (
    <YeniSayfa baslik="Zarf çek" alt={konu ? konuOf(konu).ad : 'Bütün konulardan karışık'} onGeri={anaya} geriIkon="close" ortala>
      <Yazi boyut={20} agirlik="serif" renk={R.yesilKoyu} style={s.orta}>
        Bir zarf seç
      </Yazi>
      <View style={s.zarflar}>
        {zarflar.map((k, i) => (
          <Bas
            key={k.id}
            disabled={secili !== null}
            onPress={() => {
              hafifDokun();
              setSecili(i);
            }}
            accessibilityRole="button"
            accessibilityLabel={`${i + 1}. zarf`}
            style={[s.zarf, secili !== null && secili !== i && s.zarfSonuk]}>
            <MaterialCommunityIcons name={secili === i ? 'email-open' : 'email'} size={64} color={R.altinKoyu} />
            <Yazi boyut={18} agirlik="cokKalin" renk={R.altinKoyu}>
              {i + 1}
            </Yazi>
          </Bas>
        ))}
      </View>
      <Yazi boyut={14} renk={R.soluk} style={[s.orta, s.metin]}>
        Soru açılınca süren başlar. Cevabını yüksek sesle söyle, sonra örnekle karşılaştır.
      </Yazi>
    </YeniSayfa>
  );
}

type Asama = 'dusun' | 'anlat' | 'kontrol';

/** Geri sayım: bitiş saatinden hesaplanır, uygulama arkada kalsa da doğru gösterir. */
function useSayac(sn: number, calisiyor: boolean): number {
  const [kalan, setKalan] = useState(sn);
  useEffect(() => {
    if (!calisiyor) return;
    const bitis = Date.now() + sn * 1000;
    const tik = () => setKalan(Math.max(0, Math.ceil((bitis - Date.now()) / 1000)));
    tik();
    const z = setInterval(tik, 250);
    return () => clearInterval(z);
  }, [sn, calisiyor]);
  return kalan;
}

/** Büyük halka: düşünme süresi ekranın ortasında durur. */
function BuyukSayac({ sn, calisiyor }: { sn: number; calisiyor: boolean }) {
  const kalan = useSayac(sn, calisiyor);
  const r = 88;
  const cevre = 2 * Math.PI * r;
  return (
    <View style={s.halka} accessible accessibilityRole="timer" accessibilityLabel={`Düşünme süresi, ${kalan} saniye kaldı`}>
      <Svg width={o(200)} height={o(200)} viewBox="0 0 200 200">
        <Circle cx={100} cy={100} r={r} stroke={R.iz} strokeWidth={12} fill={R.kart} />
        <Circle cx={100} cy={100} r={r} stroke={R.altin} strokeWidth={kalan === 0 ? 0 : 12} fill="none" strokeLinecap="round" strokeDasharray={`${(cevre * kalan) / sn} ${cevre}`} transform="rotate(-90 100 100)" />
      </Svg>
      <View style={s.halkaIc} pointerEvents="none">
        <Yazi boyut={46} agirlik="cokKalin" renk={R.yesilKoyu} style={s.rakam}>
          {kalan}
        </Yazi>
        <Yazi boyut={13.5} renk={R.soluk}>
          {kalan === 0 ? 'Süre doldu' : 'saniye düşün'}
        </Yazi>
      </View>
    </View>
  );
}

function Sayac({ sn, ad, calisiyor }: { sn: number; ad: string; calisiyor: boolean }) {
  const kalan = useSayac(sn, calisiyor);
  const bitti = kalan === 0;
  return (
    <View style={s.sayac} accessibilityLabel={`${ad}, ${kalan} saniye kaldı`}>
      <Yazi boyut={14} agirlik="kalin" renk={R.soluk} style={s.esnek}>
        {bitti ? 'Süre doldu, cümleni tamamla' : ad}
      </Yazi>
      <Yazi boyut={26} agirlik="cokKalin" renk={bitti ? R.kirmiziKoyu : R.yesilKoyu} style={s.rakam}>
        {Math.floor(kalan / 60)}:{String(kalan % 60).padStart(2, '0')}
      </Yazi>
    </View>
  );
}

/** Başkan: "sistemin konuşmaları puanlayacağını da söyleyelim". Eski sürümde konuşma yazıya klavyeyle dökülür. */
const PUAN_NOTU = TANIMA_VAR
  ? 'Konuşmanı sistem dinler, yazıya çevirir ve puanlar. Seni anlatan sorularda puan yerine neyi eksik bıraktığını söyler.'
  : 'Cevabını yazıya dökersen sistem puanlar. Seni anlatan sorularda puan yerine neyi eksik bıraktığını söyler.';
const SINIR_NOTU = 'Bu değerlendirmeyi telefonun yapar: sözlerini sayar, beklenen noktalar geçiyor mu diye bakar. Anlamı tam ölçemez, komisyonun puanı yerine geçmez.';

const sure = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function KayitKarti({ kayit, onBasla }: { kayit: SesKaydi; onBasla: () => void }) {
  const suruyor = kayit.durum === 'kayit';
  const ad = suruyor ? 'Kaydı bitir' : kayit.durum === 'hazir' ? (TANIMA_VAR ? 'Yeniden anlat' : 'Yeniden kaydet') : TANIMA_VAR ? 'Konuşmaya başla' : 'Sesini kaydet';
  return (
    <Kart style={s.mikKart}>
      <Bas
        onPress={() => {
          hafifDokun();
          if (suruyor) void kayit.bitir();
          else {
            onBasla();
            void kayit.baslat();
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={ad}
        style={[s.mik, suruyor && s.mikKayit]}>
        <MaterialCommunityIcons name={suruyor ? 'stop' : 'microphone'} size={38} color={R.beyaz} />
      </Bas>
      <Yazi boyut={16} agirlik="cokKalin" renk={suruyor ? R.kirmiziKoyu : R.yesilKoyu} style={s.rakam}>
        {suruyor ? `${TANIMA_VAR ? 'Seni dinliyor' : 'Kaydediyor'} ${sure(kayit.saniye)}` : ad}
      </Yazi>
      {suruyor && kayit.metin ? (
        <Yazi boyut={15} style={[s.orta, s.metin]}>
          {kayit.metin}
        </Yazi>
      ) : null}
      {kayit.dinlenir ? <DinleDugmesi kayit={kayit} /> : null}
      <Yazi boyut={13} renk={kayit.hata ? R.kirmiziKoyu : R.soluk} style={s.orta}>
        {kayit.hata ?? (TANIMA_VAR ? 'Bitirince puanın hemen çıkar. Kaydın telefonunda durur, sorudan çıkınca silinir.' : 'Bu kayıt puanlanmaz, yalnız kendini dinlemen için. Telefonunda durur, sorudan çıkınca silinir.')}
      </Yazi>
    </Kart>
  );
}

function DinleDugmesi({ kayit }: { kayit: SesKaydi }) {
  return <Dugme tur="ikinci" ikon={kayit.caliyor ? 'pause' : 'play'} metin={kayit.caliyor ? 'Durdur' : `Kendini dinle (${sure(kayit.saniye)})`} onPress={kayit.oynat} />;
}

function PuanKarti({ p }: { p: CevapPuani }) {
  return (
    <Kart style={s.aralikli}>
      <View style={s.puanUst}>
        {p.toplam === null ? null : (
          <Yazi boyut={52} agirlik="cokKalin" renk={p.toplam >= 65 ? R.yesil : R.altinKoyu} accessibilityLabel={`100 üzerinden ${p.toplam}`}>
            {p.toplam}
          </Yazi>
        )}
        {p.toplam === null ? null : (
          <View style={s.cubuk}>
            <View style={[s.cubukIc, { width: `${p.toplam}%`, backgroundColor: p.toplam >= 65 ? R.yesil : R.altin }]} />
          </View>
        )}
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
          {p.soz}
        </Yazi>
      </View>
      {p.satirlar.map((x) => (
        <View key={x.ad} style={s.olcum}>
          <View style={s.olcutUst}>
            <MaterialCommunityIcons name={x.iyi ? 'check-circle' : 'alert-circle-outline'} size={20} color={x.iyi ? R.yesil : R.altinKoyu} />
            <Yazi boyut={15} agirlik="cokKalin" style={s.esnek}>
              {x.ad}
            </Yazi>
            {x.kirpma && p.toplam ? (
              <Yazi boyut={14} agirlik="kalin" renk={R.kirmiziKoyu}>
                {x.kirpma} puan düştü
              </Yazi>
            ) : null}
          </View>
          <Yazi boyut={14} style={s.karneNeden}>
            {x.neden}
          </Yazi>
        </View>
      ))}
      <Yazi boyut={12.5} renk={R.soluk}>
        {SINIR_NOTU}
      </Yazi>
    </Kart>
  );
}

/**
 * Bir sorunun aşamaları: düşün (yalnız provada ve okuma parçasında), sesli cevapla, örnekle karşılaştır.
 * Cevap yazıya dökülürse (klavyenin mikrofonu, ücretsiz) telefonda değerlendirilir.
 */
function KartAkisi({ kart, prova, baslik, alt, onKapat, sonMetin, onBitti }: { kart: MulakatSorusu; prova?: boolean; baslik: string; alt: string; onKapat: () => void; sonMetin: string; onBitti: (puan: CevapPuani | null) => void }) {
  const [asama, setAsama] = useState<Asama>(prova || kart.parca ? 'dusun' : 'anlat');
  const kayit = useSesKaydi();
  const [elle, setElle] = useState<string | null>(null); // elle düzeltilen cevap, konuşmanın yazısından önce gelir
  const cevap = elle ?? kayit.metin ?? '';
  const ses = useSoruSesi(kart.soru);
  const yatay = useYatayEkran();
  const kisaEkran = useWindowDimensions().height < 700;
  const uzun = prova || !!kart.parca || kart.konu === 'liderlik' || kart.konu === 'brans';
  const yazdi = kelimeSay(cevap) >= 3;
  // 1.0.48: kayıt biter bitmez puan çıkar (başkan), metin düzeltilirse puan da değişir.
  const aninda = TANIMA_VAR && kayit.durum === 'hazir';
  const puan = useMemo(() => ((asama === 'kontrol' || aninda) && yazdi ? cevabiPuanla(cevap, kart.noktalar) : null), [asama, aninda, yazdi, cevap, kart.noktalar]);
  useEkranAcikTut(true, 'mulakat'); // anlatırken ekrana dokunulmaz, kapanmasın
  return (
    <YeniSayfa
      key={asama}
      baslik={baslik}
      alt={alt}
      onGeri={onKapat}
      geriIkon="close"
      sag={asama === 'kontrol' ? null : <YuvarlakDugme ikon={ses.acik ? 'volume-high' : 'volume-off'} ad={ses.acik ? 'Soru seslendirmesini kapat' : 'Soru seslendirmesini aç'} onPress={ses.acKapa} />}
      altSabit={
        <Dugme
          metin={asama === 'kontrol' ? sonMetin : asama === 'dusun' ? 'Hazırım, anlatıyorum' : aninda ? 'Örnek cevaba bak' : yazdi ? 'Konuşmamı puanla' : 'Anlattım, örneğe bak'}
          sagIkon="chevron-right"
          onPress={() => {
            ses.sus();
            if (asama === 'dusun') setAsama('anlat');
            else if (asama === 'anlat') {
              void kayit.bitir();
              void calisildiYaz(kart.id);
              setAsama('kontrol');
            } else onBitti(puan);
          }}
        />
      }>
      <View style={yatay ? s.yanYana : s.altAlta}>
        {asama === 'kontrol' ? null : <KonusanUye yedek={ses.yedek} konusuyor={ses.konusuyor} kucuk={yatay || kisaEkran || asama === 'anlat' || !!kart.parca} />}
        <Kart style={[s.soruKart, yatay && s.esnek]}>
          <Yazi boyut={asama === 'kontrol' ? 16 : 20} agirlik="cokKalin" renk={R.yesilKoyu} style={asama === 'kontrol' ? undefined : s.soru}>
            {asama === 'dusun' ? kart.soru : kart.soru.replace('Parçayı oku. ', '')}
          </Yazi>
          {asama === 'kontrol' || kayit.durum === 'kayit' ? null : (
            <Dugme tur="sade" kucuk ikon={ses.konusuyor ? 'stop' : 'volume-high'} metin={ses.konusuyor ? 'Sesi durdur' : 'Soruyu dinle'} onPress={ses.konusuyor ? ses.sus : ses.sor} />
          )}
        </Kart>
      </View>
      {asama === 'anlat' ? <Sayac key="a" sn={uzun ? ANLAT_SN : KISA_SN} ad="Sesli cevapla" calisiyor={ses.soruldu} /> : null}
      {kart.parca && asama === 'dusun' ? (
        <Kart style={s.aralikli}>
          <Yazi boyut={16} style={s.parca}>
            {kart.parca.metin}
          </Yazi>
          <Yazi boyut={12.5} renk={R.soluk}>
            {kart.parca.kaynak}
          </Yazi>
        </Kart>
      ) : null}
      {asama === 'dusun' ? <BuyukSayac sn={DUSUN_SN} calisiyor={ses.soruldu} /> : null}
      {asama === 'anlat' ? (
        <>
          {kart.parca ? (
            <Yazi boyut={14.5} renk={R.soluk} style={[s.metin, s.orta]}>
              Parça kapandı. Aklında kalanı kendi cümlelerinle anlat.
            </Yazi>
          ) : null}
          {KAYIT_VAR ? <KayitKarti
              kayit={kayit}
              onBasla={() => {
                ses.sus();
                setElle(null);
              }}
            /> : null}
          {aninda && puan ? <PuanKarti p={puan} /> : null}
          {kayit.durum === 'kayit' || (TANIMA_VAR && kayit.durum === 'bos' && !kayit.hata && elle === null) ? null : (
            <Kart style={s.aralikli}>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
                {TANIMA_VAR ? 'Söylediklerin' : 'Sistem konuşmanı puanlasın'}
              </Yazi>
              <Yazi boyut={14} style={s.metin}>
                {TANIMA_VAR ? (yazdi ? 'Telefonun yanlış anladığı bir yer varsa dokunup düzelt, puanın da değişir.' : 'Ne dediğin anlaşılamadı. Yeniden anlat ya da cevabını buraya yaz.') : 'Kutuya dokun, klavyendeki mikrofon tuşuna bas ve konuş. Sözlerin yazıya dönüşür, sistem de puanlar. İstersen elle de yazabilirsin.'}
              </Yazi>
              <Girdi cokSatir placeholder="Cevabın burada görünecek" value={cevap} onChangeText={setElle} />
            </Kart>
          )}
        </>
      ) : null}
      {asama === 'kontrol' ? (
        <>
          {puan ? <PuanKarti p={puan} /> : null}
          {kayit.dinlenir ? <DinleDugmesi kayit={kayit} /> : null}
          <Bolum ad="Örnek cevap" />
          <Kart style={s.ornek}>
            <Yazi boyut={15.5} style={s.parca}>
              {kart.ornek}
            </Yazi>
          </Kart>
          <Yazi boyut={13} renk={R.soluk}>
            {kart.noktalar.length === 0 ? 'Örneği ezberleme, kendi yaşadığınla değiştir. Ezber, araya giren ilk soruda bozulur.' : 'Cümleyi ezberleme, anlamını öğren ve kendi sözlerinle söyle.'}
          </Yazi>
          <Bolum ad="Cevabını böyle kur" />
          <Kart style={s.aralikli}>
            {kart.adimlar.map((x, i) => (
              <Madde key={x} no={i + 1} metin={x} />
            ))}
          </Kart>
          {kart.takip.length > 0 ? (
            <>
              <Bolum ad={kart.takip.length > 1 ? 'Arkasından bunlar gelebilir' : 'Arkasından bu gelebilir'} />
              <Kart style={s.aralikli}>
                {kart.takip.map((x) => (
                  <Madde key={x} metin={x} />
                ))}
              </Kart>
            </>
          ) : null}
        </>
      ) : null}
    </YeniSayfa>
  );
}

function TekKart({ secim, id }: { secim: Secim; id: string }) {
  const kart = sorular(secim).find((k) => k.id === id);
  if (!kart) return <Redirect href="/mulakat" />;
  return <KartAkisi kart={kart} baslik="Soru" alt={konuOf(kart.konu).ad} onKapat={anaya} sonMetin="Bitir" onBitti={anaya} />;
}

/** Prova soruları: muvazzaf formunda her başlıktan birer soru, kart çekilen mülakatta tek soru. */
function provaSec(secim: Secim): MulakatSorusu[] {
  const hepsi = sorular(secim);
  const cek = (l: MulakatSorusu[]) => l[Math.floor(Math.random() * l.length)];
  if (gecisOf(secim.gecis).form === 'kart') return [cek(hepsi)];
  // "Okuduğunu özetleme" başlığında okunacak parça şart.
  return TURLER.map((t) => cek(hepsi.filter((k) => k.tur === t.k && k.konu !== 'dusun' && (t.k !== 'metin' || !!k.parca))));
}

function ProvaEkrani({ secim }: { secim: Secim }) {
  const g = gecisOf(secim.gecis);
  const olcutler = OLCUTLER[g.form];
  const [deste, setDeste] = useState<MulakatSorusu[] | null>(null);
  const [sira, setSira] = useState(0);
  const [cevaplar, setCevaplar] = useState<(CevapPuani | null)[]>([]);
  const [karneTamam, setKarneTamam] = useState(false);
  const [not, setNot] = useState<Record<string, number>>({});
  const [bitti, setBitti] = useState(false);
  const toplam = olcutler.reduce((n, o) => n + (not[o.k] ?? 0), 0);
  const eksik = olcutler.filter((o) => not[o.k] === undefined).length;
  const basla = () => {
    setNot({});
    setCevaplar([]);
    setKarneTamam(false);
    setSira(0);
    setBitti(false);
    setDeste(provaSec(secim));
  };

  if (!deste)
    return (
      <YeniSayfa baslik="Prova" alt={g.kisa} onGeri={anaya} geriIkon="close" altSabit={<Dugme metin={g.form === 'kart' ? 'Kart çek' : 'Başla'} onPress={basla} />}>
        <Image source={KOMISYON} style={s.resim} contentFit="cover" accessibilityLabel="Masanın arkasında oturan üç kişilik komisyon ve senin için ayrılmış boş sandalye" />
        <Yazi boyut={22} agirlik="serif" renk={R.yesilKoyu} style={s.orta}>
          {g.form === 'kart' ? 'Komisyon seni bekliyor' : 'Komisyon beş soru soracak'}
        </Yazi>
        <View style={s.kilitNot}>
          <MaterialCommunityIcons name="microphone-message" size={26} color={R.altinKoyu} />
          <Yazi boyut={14} style={[s.esnek, s.karneNeden]}>
            Sorular sana sesli sorulur. {PUAN_NOTU}
          </Yazi>
        </View>
        <Kart style={s.listeKart}>
          {(g.form === 'kart' ? KART_ADIM : TURLER).map((x, i) => (
            <View key={x.ad} style={[s.puanSatir, i > 0 && s.ustCizgi]}>
              <Yazi boyut={17} agirlik="cokKalin" renk={R.altinKoyu} style={s.maddeNo}>
                {i + 1}
              </Yazi>
              <Yazi boyut={15.5} agirlik="kalin" style={s.esnek}>
                {x.ad}
              </Yazi>
              <MaterialCommunityIcons name={x.ikon} size={24} color={R.altinKoyu} />
            </View>
          ))}
        </Kart>
        <Yazi boyut={13.5} renk={R.soluk} style={[s.orta, s.metin]}>
          {g.form === 'kart' ? '' : 'Her soruda 1 dakika düşünür, 2 dakika anlatırsın. '}
          Bu süreleri alıştırma için biz koyduk.
        </Yazi>
      </YeniSayfa>
    );

  const kart = deste[sira];
  if (kart)
    return (
      <KartAkisi
        key={kart.id}
        prova
        kart={kart}
        baslik="Prova"
        alt={deste.length > 1 ? `Soru ${sira + 1}/${deste.length}, ${TURLER.find((t) => t.k === kart.tur)?.ad ?? ''}` : 'Çektiğin kart'}
        onKapat={anaya}
        sonMetin={sira + 1 < deste.length ? 'Sonraki soru' : 'Kendini puanla'}
        onBitti={(x) => {
          setCevaplar((l) => [...l, x]);
          setSira(sira + 1);
        }}
      />
    );

  if (!karneTamam && cevaplar.some((x) => x !== null))
    return (
      <YeniSayfa key="karne" baslik="Cevap karnen" alt={g.kisa} onGeri={anaya} geriIkon="close" altSabit={<Dugme metin="Komisyon formuna geç" sagIkon="chevron-right" onPress={() => setKarneTamam(true)} />}>
        {deste.map((k, i) => {
          const c = cevaplar[i];
          const eksik = c?.satirlar.filter((x) => !x.iyi) ?? [];
          return (
            <Kart key={k.id} style={s.karne}>
              <View style={s.esnek}>
                <Yazi boyut={15} agirlik="kalin">
                  {k.soru.replace('Parçayı oku. ', '')}
                </Yazi>
                <Yazi boyut={13.5} renk={R.soluk} style={s.karneNeden}>
                  {!c ? 'Cevabını yazıya dökmedin, değerlendirilmedi.' : eksik.length === 0 ? c.soz : eksik.map((x) => x.neden).join(' ')}
                </Yazi>
              </View>
              {!c ? null : c.toplam === null ? (
                <MaterialCommunityIcons name={eksik.length === 0 ? 'check-circle' : 'progress-check'} size={34} color={eksik.length === 0 ? R.yesil : R.altinKoyu} />
              ) : (
                <Yazi boyut={28} agirlik="cokKalin" renk={c.toplam >= 65 ? R.yesil : R.altinKoyu}>
                  {c.toplam}
                </Yazi>
              )}
            </Kart>
          );
        })}
        <Yazi boyut={13} renk={R.soluk}>
          {SINIR_NOTU}
        </Yazi>
      </YeniSayfa>
    );

  if (bitti) {
    const gecti = toplam >= g.gecme;
    const zayif = [...olcutler].sort((a, b) => not[a.k] / a.puan - not[b.k] / b.puan).filter((o) => not[o.k] / o.puan < 0.8).slice(0, 2);
    return (
      <YeniSayfa
        key="sonuc"
        baslik="Prova sonucu"
        alt={g.kisa}
        onGeri={anaya}
        geriIkon="close"
        altSabit={
          <View style={s.ikili}>
            <Dugme tur="ikinci" metin="Bitir" onPress={anaya} style={s.esnek} />
            <Dugme metin="Yeni prova" onPress={basla} style={s.esnek} />
          </View>
        }>
        <Kart style={s.sonuc}>
          <Yazi boyut={54} agirlik="cokKalin" renk={gecti ? R.yesil : R.altinKoyu}>
            {toplam}
          </Yazi>
          <Yazi boyut={15.5} agirlik="kalin" style={s.orta}>
            {gecti ? `Geçme notu ${g.gecme}. Kendi puanına göre geçiyorsun.` : `Geçme notu ${g.gecme}. ${g.gecme - toplam} puan daha gerekiyor.`}
          </Yazi>
        </Kart>
        {zayif.length > 0 ? (
          <>
            <Bolum ad="Önce bunlara çalış" />
            <Kart style={s.aralikli}>
              {zayif.map((o) => (
                <Madde key={o.k} metin={`${o.ad}: ${not[o.k]}/${o.puan}. Bir dahaki provada kendine şunu sor: ${o.sor}`} />
              ))}
            </Kart>
          </>
        ) : null}
        <Yazi boyut={13.5} renk={R.soluk}>
          Bu puanı sen verdin. Bir arkadaşın karşına geçip aynı formu doldurursa daha gerçekçi olur.
        </Yazi>
      </YeniSayfa>
    );
  }

  return (
    <YeniSayfa
      key="puan"
      baslik="Kendini puanla"
      alt="Komisyonun başlıkları"
      onGeri={anaya}
      geriIkon="close"
      altSabit={
        <Dugme
          metin={eksik > 0 ? `${eksik} başlık kaldı` : `Sonucu gör, ${toplam} puan`}
          pasif={eksik > 0}
          onPress={() => {
            void provaYaz({ tarih: bugunISO(), gecis: secim.gecis, puan: toplam });
            setBitti(true);
          }}
        />
      }>
      {olcutler.map((o) => (
        <Kart key={o.k} style={s.olcut}>
          <View style={s.olcutUst}>
            <Yazi boyut={15.5} agirlik="cokKalin" style={s.esnek}>
              {o.ad}
            </Yazi>
            <Yazi boyut={13} agirlik="yari" renk={R.soluk}>
              en çok {o.puan}
            </Yazi>
          </View>
          <Yazi boyut={13.5} renk={R.soluk}>
            {o.sor}
          </Yazi>
          <View style={s.puanlar} accessibilityRole="radiogroup">
            {[1, 2, 3, 4, 5].map((n) => {
              const v = (o.puan / 5) * n;
              const secili = not[o.k] === v;
              return (
                <Bas
                  key={n}
                  onPress={() => {
                    hafifDokun();
                    setNot((x) => ({ ...x, [o.k]: v }));
                  }}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: secili, checked: secili }}
                  accessibilityLabel={`${o.ad}, ${v} puan`}
                  style={[s.puanDugme, secili && s.puanSecili]}>
                  <Yazi boyut={16} agirlik="cokKalin" renk={secili ? R.beyaz : R.metin}>
                    {v}
                  </Yazi>
                </Bas>
              );
            })}
          </View>
        </Kart>
      ))}
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  altAlta: { gap: 14 },
  yanYana: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  orta: { textAlign: 'center' },
  metin: { lineHeight: 23 },
  parca: { lineHeight: 26 },
  soru: { lineHeight: 29 },
  rakam: { fontVariant: ['tabular-nums'] },
  aralikli: { gap: 12 },
  listeKart: { paddingVertical: 4, gap: 0 },
  ustCizgi: { borderTopWidth: 1, borderTopColor: R.kenar },
  gecis: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
  gecisSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil },
  secimSerit: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 4 },
  nasil: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  gecme: { alignItems: 'center', minWidth: 70 },
  kutu: { flex: 1, minHeight: 124, alignItems: 'center', justifyContent: 'center', gap: 3, padding: 12, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  halka: { alignSelf: 'center', marginTop: 12, width: 200, height: 200 },
  kilitNot: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 },
  halkaIc: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  mikKart: { alignItems: 'center', gap: 8, paddingVertical: 18 },
  mik: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesil },
  mikKayit: { backgroundColor: R.kirmizi },
  puanUst: { alignItems: 'center', gap: 8, paddingBottom: 4 },
  cubuk: { alignSelf: 'stretch', height: 7, borderRadius: 4, backgroundColor: R.iz, overflow: 'hidden' },
  cubukIc: { height: 7, borderRadius: 4 },
  olcum: { gap: 5 },
  resim: { width: '100%', aspectRatio: 1080 / 633, borderRadius: 20 },
  karne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  karneNeden: { lineHeight: 20 },
  zarflar: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14 },
  zarf: { width: '46%', maxWidth: 190, minHeight: 138, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  zarfSonuk: { opacity: 0.35 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 10 },
  puanSatir: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11 },
  madde: { flexDirection: 'row', gap: 10 },
  maddeNo: { width: 16, lineHeight: 23 },
  nokta: { width: 7, height: 7, borderRadius: 4, marginTop: 8, backgroundColor: R.altin },
  hata: { gap: 4, padding: 12, borderRadius: 14, backgroundColor: R.pembe, borderWidth: 1, borderColor: R.pembeKenar },
  sayac: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 4 },
  soruKart: { paddingVertical: 18 },
  ornek: { backgroundColor: R.sari, borderColor: R.sariKenar },
  ikili: { flexDirection: 'row', gap: 10 },
  sonuc: { alignItems: 'center', gap: 6, paddingVertical: 22 },
  olcut: { gap: 8 },
  olcutUst: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  puanlar: { flexDirection: 'row', gap: 8 },
  puanDugme: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.beyaz },
  puanSecili: { backgroundColor: R.yesil, borderColor: R.yesil },
});
