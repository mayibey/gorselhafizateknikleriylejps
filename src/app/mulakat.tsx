/**
 * MÜLAKAT HAZIRLIK (16 Ara 2026, başkan). Bayrak: `mulakat`.
 * İlk açılışta hangi mülakat + branş sorulur; puan formu, kartlar ve örnekler ona göre gelir.
 * Tek rota: `/mulakat` ana ekran, `?sec=1` seçim, `?nasil=1` mülakat nasıl geçer, `?tur=liderlik`
 * başlık, `?kart=id` tek kart, `?prova=1` prova, `?zarf=1` zarf çekme (`&konu=` ile tek konudan),
 * `?konu=atasozu` soru konusu. İçerik: src/assets/mulakat.ts + mulakat-sohbet.ts (zarf soruları).
 * Ses kaydı YOK: uygulamanın mikrofon izni yok, ancak mağazadan yeni sürümle eklenebilir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { GECISLER, kartlar, MULAKAT_GUNU, OLCUTLER, TURLER, type Gecis, type Kart as MKart, type Tur } from '../assets/mulakat';
import { KONULAR, ZARFLAR, type Konu } from '../assets/mulakat-sohbet';
import { Bas, golge, R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Kart, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { SecimIzgara, SecimKarti, SecimListe } from '@/components/yeni-ui/secim';
import { SEED_BRANCHES } from '@/db/seed';
import { useEkranAcikTut } from '@/hooks/use-ekran-acik-tut';
import { useBrans } from '@/lib/brans-context';
import { hafifDokun } from '@/lib/dokunus';
import { calisildiYaz, calisilanOku, provalarOku, provaYaz, secimOku, secimYaz, type Prova, type Secim } from '@/lib/mulakat-kayit';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useRutbe } from '@/lib/rutbe-context';
import { bugunISO } from '@/lib/srs';

// Yönetmelik süreyi yazmıyor; bunlar bizim alıştırma sürelerimiz.
const DUSUN_SN = 60;
const ANLAT_SN = 120;
const ZARF_SN = 60;

const geriDon = () => (router.canGoBack() ? router.back() : router.replace('/'));
const anaya = () => (router.canGoBack() ? router.back() : router.replace('/mulakat'));
const bransAdi = (slug: string) => SEED_BRANCHES.find((b) => b.slug === slug)?.ad ?? slug;
const gecisOf = (k: Gecis) => GECISLER.find((g) => g.k === k) ?? GECISLER[0];

export default function MulakatEkrani() {
  const acik = useKisiselOzellik('mulakat');
  const p = useLocalSearchParams<{ sec?: string; nasil?: string; tur?: string; kart?: string; prova?: string; zarf?: string; konu?: string }>();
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
  if (secim === undefined)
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
  if (p.zarf) return <ZarfEkrani konu={konu?.k ?? null} />;
  if (konu) return <KonuEkrani konu={konu.k} />;
  const tur = TURLER.find((t) => t.k === p.tur);
  if (tur) return <TurEkrani secim={secim} tur={tur.k} />;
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
  const liste = useMemo(() => kartlar(secim.gecis, secim.brans, bransAdi(secim.brans)), [secim]);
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
      altSabit={<Dugme metin="Provaya başla" ikon="play" onPress={() => router.push('/mulakat?prova=1')} />}>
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
      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/mulakat?zarf=1');
        }}
        accessibilityRole="button"
        accessibilityLabel="Zarf çek. Bütün konulardan karışık bir soru gelir"
        style={s.zarfSerit}>
        <MaterialCommunityIcons name="email" size={40} color={R.altinKoyu} />
        <View style={s.esnek}>
          <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu}>
            Zarf çek
          </Yazi>
          <Yazi boyut={13} renk={R.soluk}>
            Bütün konulardan karışık bir soru gelir, 1 dakikada cevapla
          </Yazi>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={R.altinKoyu} />
      </Bas>
      <Kart style={s.listeKart}>
        {KONULAR.map((x, i) => {
          const bu = ZARFLAR.filter((k) => k.konu === x.k);
          const biten = bu.filter((k) => calisilan.includes(k.id)).length;
          return (
            <Bas
              key={x.k}
              onPress={() => {
                hafifDokun();
                router.push({ pathname: '/mulakat', params: { konu: x.k } });
              }}
              accessibilityRole="button"
              accessibilityLabel={`${x.ad}, ${bu.length} soru, ${biten} tamam`}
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
              {biten === bu.length ? (
                <MaterialCommunityIcons name="check-circle" size={22} color={R.yesil} />
              ) : (
                <Yazi boyut={13.5} agirlik="yari" renk={R.soluk}>
                  {biten}/{bu.length}
                </Yazi>
              )}
              <MaterialCommunityIcons name="chevron-right" size={22} color={R.soluk} />
            </Bas>
          );
        })}
      </Kart>

      <Bolum ad="Puan formuna göre çalış" />
      <Kart style={s.listeKart}>
        {TURLER.map((t, i) => {
          const bu = liste.filter((k) => k.tur === t.k);
          const biten = bu.filter((k) => calisilan.includes(k.id)).length;
          return (
            <Bas
              key={t.k}
              onPress={() => {
                hafifDokun();
                router.push({ pathname: '/mulakat', params: { tur: t.k } });
              }}
              accessibilityRole="button"
              accessibilityLabel={`${t.ad}, ${bu.length} soru, ${biten} tamam`}
              style={[s.satir, i > 0 && s.ustCizgi]}>
              <MaterialCommunityIcons name={t.ikon} size={26} color={R.altinKoyu} />
              <Yazi boyut={15.5} agirlik="kalin" style={s.esnek}>
                {t.ad}
              </Yazi>
              {biten === bu.length ? (
                <MaterialCommunityIcons name="check-circle" size={22} color={R.yesil} />
              ) : (
                <Yazi boyut={13.5} agirlik="yari" renk={R.soluk}>
                  {biten}/{bu.length}
                </Yazi>
              )}
              <MaterialCommunityIcons name="chevron-right" size={22} color={R.soluk} />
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

function TurEkrani({ secim, tur }: { secim: Secim; tur: Tur }) {
  const t = TURLER.find((x) => x.k === tur) ?? TURLER[0];
  const liste = kartlar(secim.gecis, secim.brans, bransAdi(secim.brans)).filter((k) => k.tur === tur);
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
  return (
    <YeniSayfa baslik={t.ad} alt={gecisOf(secim.gecis).kisa} onGeri={anaya}>
      <Kart style={s.aralikli}>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
          Senden istenen
        </Yazi>
        <Yazi boyut={15} style={s.metin}>
          {t.istenen}
        </Yazi>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
          Cevabını şu sırayla kur
        </Yazi>
        {t.yontem.map((x, i) => (
          <Madde key={x} no={i + 1} metin={x} />
        ))}
        <View style={s.hata}>
          <Yazi boyut={14} agirlik="cokKalin" renk={R.kirmiziKoyu}>
            En sık yapılan hata
          </Yazi>
          <Yazi boyut={14.5} style={s.metin}>
            {t.hata}
          </Yazi>
        </View>
      </Kart>
      <Bolum ad="Sorular" />
      <Kart style={s.listeKart}>
        {liste.map((k, i) => (
          <Bas
            key={k.id}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/mulakat', params: { kart: k.id } });
            }}
            accessibilityRole="button"
            accessibilityLabel={`${k.soru}${calisilan.includes(k.id) ? ', çalışıldı' : ''}`}
            style={[s.satir, i > 0 && s.ustCizgi]}>
            <View style={s.esnek}>
              <Yazi boyut={15} agirlik="yari" numberOfLines={3}>
                {k.soru}
              </Yazi>
              {k.parca ? (
                <Yazi boyut={12.5} renk={R.soluk}>
                  {k.parca.kaynak}
                </Yazi>
              ) : null}
            </View>
            <MaterialCommunityIcons name={calisilan.includes(k.id) ? 'check-circle' : 'chevron-right'} size={22} color={calisilan.includes(k.id) ? R.yesil : R.soluk} />
          </Bas>
        ))}
      </Kart>
    </YeniSayfa>
  );
}

function KonuEkrani({ konu }: { konu: Konu }) {
  const b = KONULAR.find((x) => x.k === konu) ?? KONULAR[0];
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
  return (
    <YeniSayfa
      baslik={b.ad}
      alt={b.alt}
      onGeri={anaya}
      altSabit={<Dugme metin="Bu konudan zarf çek" onPress={() => router.push({ pathname: '/mulakat', params: { zarf: '1', konu } })} />}>
      <Kart style={s.aralikli}>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
          Cevabını şu sırayla kur
        </Yazi>
        {b.adimlar.map((x, i) => (
          <Madde key={x} no={i + 1} metin={x} />
        ))}
      </Kart>
      <Kart style={s.listeKart}>
        {ZARFLAR.filter((k) => k.konu === konu).map((k, i) => {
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
      <Yazi boyut={12.5} renk={R.soluk}>
        Soruları ve cevapları biz yazdık. Mülakatta birebir aynısı çıkacak diye bir kural yok.
      </Yazi>
    </YeniSayfa>
  );
}

type Zarf = (typeof ZARFLAR)[number];

/** Dört kapalı zarf: önce hiç çalışılmamış sorular, bitince hepsi yeniden karışır. */
async function zarfDagit(konu: Konu | null, haric: string | null): Promise<Zarf[]> {
  const calisilan = await calisilanOku();
  const havuz = ZARFLAR.filter((k) => (!konu || k.konu === konu) && k.id !== haric);
  const karis = (l: Zarf[]) => l.map((k) => ({ k, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.k);
  return [...karis(havuz.filter((k) => !calisilan.includes(k.id))), ...karis(havuz.filter((k) => calisilan.includes(k.id)))].slice(0, 4);
}

function ZarfEkrani({ konu }: { konu: Konu | null }) {
  const [zarflar, setZarflar] = useState<Zarf[]>([]);
  const [secili, setSecili] = useState<number | null>(null);
  const [acik, setAcik] = useState<Zarf | null>(null);
  const [son, setSon] = useState<string | null>(null);
  useEffect(() => {
    let iptal = false;
    void zarfDagit(konu, son).then((x) => {
      if (!iptal) setZarflar(x);
    });
    return () => {
      iptal = true;
    };
  }, [konu, son]);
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
        konu={acik.konu}
        baslik="Zarf çek"
        alt={KONULAR.find((x) => x.k === acik.konu)?.ad ?? ''}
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
    <YeniSayfa baslik="Zarf çek" alt={konu ? KONULAR.find((x) => x.k === konu)?.ad : 'Bütün konulardan karışık'} onGeri={anaya} geriIkon="close" ortala>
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
        Soru açılınca 1 dakikan başlar. Cevabını yüksek sesle söyle, sonra örnekle karşılaştır.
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

function Sayac({ sn, ad }: { sn: number; ad: string }) {
  const kalan = useSayac(sn, true);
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

const ASAMA_DUGME: Record<Asama, string> = { dusun: 'Hazırım, anlatıyorum', anlat: 'Anlattım, örneğe bak', kontrol: 'Devam' };

/** Cevabı kişinin kendi hayatından gelen konular; ötekilerde örnek doğrudan bilgidir. */
const KISISEL: Konu[] = ['kisi', 'kitap', 'guncel', 'dusun'];

/** Bir kartın üç aşaması: düşün, sesli anlat, örnekle karşılaştır. Zarf sorusunda (konu) düşünme yok, tek süre var. */
function KartAkisi({ kart, konu, baslik, alt, onKapat, sonMetin, onBitti }: { kart: MKart; konu?: Konu; baslik: string; alt: string; onKapat: () => void; sonMetin: string; onBitti: () => void }) {
  const [asama, setAsama] = useState<Asama>(konu ? 'anlat' : 'dusun');
  useEkranAcikTut(true, 'mulakat'); // anlatırken ekrana dokunulmaz, kapanmasın
  return (
    <YeniSayfa
      key={asama}
      baslik={baslik}
      alt={alt}
      onGeri={onKapat}
      geriIkon="close"
      altSabit={
        <Dugme
          metin={asama === 'kontrol' ? sonMetin : konu ? 'Cevapladım, örneğe bak' : ASAMA_DUGME[asama]}
          sagIkon="chevron-right"
          onPress={() => {
            if (asama === 'dusun') setAsama('anlat');
            else if (asama === 'anlat') {
              void calisildiYaz(kart.id);
              setAsama('kontrol');
            } else onBitti();
          }}
        />
      }>
      {asama === 'dusun' ? <Sayac key="d" sn={DUSUN_SN} ad="Düşünme süresi" /> : asama === 'anlat' ? <Sayac key="a" sn={konu ? ZARF_SN : ANLAT_SN} ad={konu ? 'Sesli cevapla' : 'Sesli anlat'} /> : null}
      <Kart style={s.soruKart}>
        <Yazi boyut={asama === 'kontrol' ? 16 : 20} agirlik="cokKalin" renk={R.yesilKoyu} style={asama === 'kontrol' ? undefined : s.soru}>
          {asama === 'dusun' ? kart.soru : kart.soru.replace('Parçayı oku. ', '')}
        </Yazi>
      </Kart>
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
      {asama === 'anlat' ? (
        <Yazi boyut={14.5} renk={R.soluk} style={[s.metin, s.orta]}>
          {kart.parca ? 'Parça kapandı. Aklında kalanı kendi cümlelerinle anlat.' : 'Ayağa kalk ya da dik otur, karşında komisyon varmış gibi yüksek sesle anlat.'}
        </Yazi>
      ) : null}
      {asama === 'kontrol' ? (
        <>
          <Bolum ad={konu ? 'Cevabını böyle kur' : 'Bunları söyledin mi?'} />
          <Kart style={s.aralikli}>
            {kart.adimlar.map((x, i) => (
              <Madde key={x} no={i + 1} metin={x} />
            ))}
          </Kart>
          <Bolum ad="Örnek cevap" />
          <Kart style={s.ornek}>
            <Yazi boyut={15.5} style={s.parca}>
              {kart.ornek}
            </Yazi>
          </Kart>
          <Yazi boyut={13} renk={R.soluk}>
            {!konu || KISISEL.includes(konu)
              ? 'Örneği ezberleme, kendi yaşadığınla değiştir. Ezber, araya giren ilk soruda bozulur.'
              : 'Cümleyi ezberleme, anlamını öğren ve kendi sözlerinle söyle.'}
          </Yazi>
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
  const zarf = ZARFLAR.find((k) => k.id === id);
  if (zarf) return <KartAkisi kart={zarf} konu={zarf.konu} baslik="Soru" alt={KONULAR.find((x) => x.k === zarf.konu)?.ad ?? ''} onKapat={anaya} sonMetin="Bitir" onBitti={anaya} />;
  const kart = kartlar(secim.gecis, secim.brans, bransAdi(secim.brans)).find((k) => k.id === id);
  if (!kart) return <Redirect href="/mulakat" />;
  return <KartAkisi kart={kart} baslik="Soru" alt={TURLER.find((t) => t.k === kart.tur)?.ad ?? ''} onKapat={anaya} sonMetin="Bitir" onBitti={anaya} />;
}

/** Prova kartları: muvazzaf formunda her başlıktan birer soru, kart çekilen mülakatta tek soru. */
function provaSec(secim: Secim): MKart[] {
  const hepsi = kartlar(secim.gecis, secim.brans, bransAdi(secim.brans));
  const cek = (l: MKart[]) => l[Math.floor(Math.random() * l.length)];
  if (gecisOf(secim.gecis).form === 'kart') return [cek([...hepsi, ...ZARFLAR])];
  // "Okuduğunu özetleme" başlığında parça şart, zarf sorusu karışmaz.
  return TURLER.map((t) => cek([...hepsi, ...(t.k === 'metin' ? [] : ZARFLAR)].filter((k) => k.tur === t.k)));
}

function ProvaEkrani({ secim }: { secim: Secim }) {
  const g = gecisOf(secim.gecis);
  const olcutler = OLCUTLER[g.form];
  const [deste, setDeste] = useState<MKart[] | null>(null);
  const [sira, setSira] = useState(0);
  const [not, setNot] = useState<Record<string, number>>({});
  const [bitti, setBitti] = useState(false);
  const toplam = olcutler.reduce((n, o) => n + (not[o.k] ?? 0), 0);
  const eksik = olcutler.filter((o) => not[o.k] === undefined).length;
  const basla = () => {
    setNot({});
    setSira(0);
    setBitti(false);
    setDeste(provaSec(secim));
  };

  if (!deste)
    return (
      <YeniSayfa baslik="Prova" alt={g.kisa} onGeri={anaya} geriIkon="close" ortala altSabit={<Dugme metin={g.form === 'kart' ? 'Kart çek' : 'Başla'} onPress={basla} />}>
        <View style={s.desteKap} accessible={false}>
          <View style={[s.desteKart, s.deste1]} />
          <View style={[s.desteKart, s.deste2]} />
          <View style={[s.desteKart, s.desteUst]}>
            <MaterialCommunityIcons name="comment-question-outline" size={44} color={R.altinKoyu} />
          </View>
        </View>
        <Yazi boyut={20} agirlik="serif" renk={R.yesilKoyu} style={s.orta}>
          {g.form === 'kart' ? 'Bir kart çekeceksin' : 'Beş soru gelecek'}
        </Yazi>
        <Yazi boyut={15} style={[s.orta, s.metin]}>
          {g.form === 'kart'
            ? 'Gerçek mülakattaki gibi tek kart gelir. Önce düşün, sonra yüksek sesle anlat. Sonunda kendini komisyonun başlıklarına göre puanla.'
            : 'Her başlıktan bir soru gelir. Önce düşün, sonra yüksek sesle anlat. Sonunda kendini komisyonun formuyla puanla.'}
        </Yazi>
        <Yazi boyut={13} renk={R.soluk} style={s.orta}>
          Her soruda 1 dakika düşünme, 2 dakika anlatma süresi var. Bu süreleri alıştırma için biz koyduk.
        </Yazi>
      </YeniSayfa>
    );

  const kart = deste[sira];
  if (kart)
    return (
      <KartAkisi
        key={kart.id}
        kart={kart}
        baslik="Prova"
        alt={deste.length > 1 ? `Soru ${sira + 1}/${deste.length}, ${TURLER.find((t) => t.k === kart.tur)?.ad ?? ''}` : 'Çektiğin kart'}
        onKapat={anaya}
        sonMetin={sira + 1 < deste.length ? 'Sonraki soru' : 'Kendini puanla'}
        onBitti={() => setSira(sira + 1)}
      />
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
  zarfSerit: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 76, padding: 14, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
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
  desteKap: { height: 190, alignItems: 'center', justifyContent: 'center' },
  desteKart: { position: 'absolute', width: 120, height: 164, borderRadius: 16, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari },
  deste1: { transform: [{ rotate: '-9deg' }, { translateX: -16 }] },
  deste2: { transform: [{ rotate: '7deg' }, { translateX: 14 }] },
  desteUst: { backgroundColor: R.kart, alignItems: 'center', justifyContent: 'center', ...golge },
  ikili: { flexDirection: 'row', gap: 10 },
  sonuc: { alignItems: 'center', gap: 6, paddingVertical: 22 },
  olcut: { gap: 8 },
  olcutUst: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  puanlar: { flexDirection: 'row', gap: 8 },
  puanDugme: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.beyaz },
  puanSecili: { backgroundColor: R.yesil, borderColor: R.yesil },
});
