/**
 * YENİ AÇIK TEMA: Er Meydanı lobisi (16 Ara 2026, B seçeneği).
 * Yalnız görünüm ve pencere içi formlar. Veri, yönlendirme ve katılım akışı src/app/er-meydani-lobi.tsx'te.
 * RumuzForm ve OdaKurPanel mantığı (rumuzAyarla, odaKur, hata metinleri, varsayılan 10 soru / 30 sn,
 * kapsam hesabı) eski ekrandakiyle aynıdır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { useBrans } from '@/lib/brans-context';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import {
  type AcikOda,
  type LigDurum,
  type Odam,
  type OdaBilgi,
  type OdaOnizle,
  odaKur,
  rumuzAyarla,
} from '@/lib/er-meydani';
import { DUELLO_KANUNLAR, kullaniciKanunlari, type SeciciKanun } from '@/lib/er-meydani-mantik';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useRutbe } from '@/lib/rutbe-context';

import { Bas, R, Yazi, golge } from './ortak';
import { Bolum, Cipler, Dugme, Girdi, Kart, Pencere, Satir, YeniSayfa, YuvarlakDugme, type IkonAdi } from './parcalar';

const SORU_SECENEK = [5, 10, 15, 20].map((n) => ({ k: n, ad: String(n) }));
const SURE_SECENEK = [20, 30, 45, 60].map((n) => ({ k: n, ad: String(n) }));
const TIP_SECENEK = [
  { k: 'acik', ad: 'Herkese açık' },
  { k: 'sifreli', ad: 'Şifreli' },
] as const;
const KANUN_AD = new Map(DUELLO_KANUNLAR.map((k) => [k.id, k.ad] as const));

/** Kanun id listesini okunur metne çevirir ("Karışık" ya da kanun adları). */
function kanunlarMetni(ids: number[]): string {
  if (!ids || ids.length === 0) return 'Karışık (tüm kanunlar)';
  return ids.map((id) => KANUN_AD.get(id) ?? `Kanun ${id}`).join(', ');
}

/* ------------------------------------------------------------------ */
/* Kanun seçici (eski kanun-secici.tsx ile aynı mantık, yeni görünüm)   */
/* ------------------------------------------------------------------ */

function SeciciSatir({ secili, ad, kalin, onPress }: { secili: boolean; ad: string; kalin?: boolean; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: secili }}
      accessibilityLabel={ad}
      style={[s.secSatir, secili && s.secSatirSecili]}>
      <MaterialCommunityIcons name={secili ? 'check-circle' : 'circle-outline'} size={o(22)} color={secili ? R.yesil : R.soluk} />
      <Yazi boyut={14.5} agirlik={kalin || secili ? 'kalin' : 'orta'} style={s.esnek}>
        {ad}
      </Yazi>
    </Bas>
  );
}

export function KanunSeciciYeni({
  musterek,
  brans,
  kanunlar,
  setKanunlar,
}: {
  musterek: SeciciKanun[];
  brans: SeciciKanun[];
  /** Seçili kanun id'leri; boş = karışık (tüm kapsam). */
  kanunlar: number[];
  setKanunlar: (ids: number[]) => void;
}) {
  const set = new Set(kanunlar);
  const toggle = (id: number) => {
    const n = new Set(kanunlar);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    setKanunlar([...n]);
  };
  const grupTumuSecili = (g: SeciciKanun[]) => g.length > 0 && g.every((k) => set.has(k.id));
  const grupToggle = (g: SeciciKanun[]) => {
    const n = new Set(kanunlar);
    if (grupTumuSecili(g)) g.forEach((k) => n.delete(k.id));
    else g.forEach((k) => n.add(k.id));
    setKanunlar([...n]);
  };

  return (
    <View style={s.secKutu}>
      <SeciciSatir secili={kanunlar.length === 0} ad="Karışık (müşterek + branşın)" kalin onPress={() => setKanunlar([])} />

      <View style={s.grupUst}>
        <Yazi boyut={13} agirlik="cokKalin" renk={R.soluk} style={s.esnek}>
          Müşterek
        </Yazi>
        <Bas
          onPress={() => grupToggle(musterek)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={grupTumuSecili(musterek) ? 'Müşterek seçimini kaldır' : 'Müşterek kanunların tümünü seç'}
          style={s.grupDugme}>
          <Yazi boyut={13.5} agirlik="kalin" renk={R.yesilKoyu}>
            {grupTumuSecili(musterek) ? 'Kaldır' : 'Tümünü seç'}
          </Yazi>
        </Bas>
      </View>
      {musterek.map((k) => (
        <SeciciSatir key={k.id} secili={set.has(k.id)} ad={k.ad} onPress={() => toggle(k.id)} />
      ))}

      <View style={s.grupUst}>
        <Yazi boyut={13} agirlik="cokKalin" renk={R.soluk} style={s.esnek}>
          Branş (senin branşın)
        </Yazi>
        {brans.length > 0 ? (
          <Bas
            onPress={() => grupToggle(brans)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={grupTumuSecili(brans) ? 'Branş seçimini kaldır' : 'Branş kanunlarının tümünü seç'}
            style={s.grupDugme}>
            <Yazi boyut={13.5} agirlik="kalin" renk={R.yesilKoyu}>
              {grupTumuSecili(brans) ? 'Kaldır' : 'Tümünü seç'}
            </Yazi>
          </Bas>
        ) : null}
      </View>
      {brans.length > 0 ? (
        brans.map((k) => <SeciciSatir key={k.id} secili={set.has(k.id)} ad={k.ad} onPress={() => toggle(k.id)} />)
      ) : (
        <Yazi boyut={13.5} renk={R.soluk} style={s.bosBrans}>
          Branşın seçili değil. Profil ekranındaki Ayarlar bölümünden branşını seçersen branş kanunların burada çıkar.
        </Yazi>
      )}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Takma ad formu                                                      */
/* ------------------------------------------------------------------ */

function RumuzFormu({
  mevcut,
  onKaydedildi,
  onVazgec,
}: {
  mevcut: string | null;
  onKaydedildi: (yeni: string) => void;
  onVazgec?: () => void;
}) {
  const [deger, setDeger] = useState(mevcut ?? '');
  const [hata, setHata] = useState<string | null>(null);
  const [kaydediliyor, setKaydediliyor] = useState(false);

  async function kaydet() {
    const v = deger.trim();
    if (v.length < 3 || kaydediliyor) return;
    setKaydediliyor(true);
    setHata(null);
    const sonuc = await rumuzAyarla(v);
    setKaydediliyor(false);
    if (sonuc.ok) onKaydedildi(v);
    else setHata(sonuc.hata ?? 'Kaydedilemedi.');
  }

  return (
    <View style={s.formKap}>
      <Girdi
        etiket="Takma ad (sıralamada görünür)"
        ikon="account-outline"
        value={deger}
        onChangeText={setDeger}
        placeholder="Örn. Şahin34"
        maxLength={16}
        autoCapitalize="words"
        editable={!kaydediliyor}
        hata={hata}
        ipucu="3-16 karakter: harf, rakam, boşluk"
      />
      <View style={s.butonSatir}>
        {onVazgec ? <Dugme metin="Vazgeç" tur="ikinci" onPress={onVazgec} style={s.esnek} /> : null}
        <Dugme
          metin="Kaydet"
          onPress={() => void kaydet()}
          pasif={deger.trim().length < 3}
          yukleniyor={kaydediliyor}
          style={onVazgec ? s.esnek2 : s.esnek}
        />
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Oda kur (pencere içi)                                               */
/* ------------------------------------------------------------------ */

function OdaKurIcerik({
  aktif,
  onKapat,
  onKuruldu,
}: {
  aktif: boolean;
  onKapat: () => void;
  onKuruldu: (oda: OdaBilgi) => void;
}) {
  const [soru, setSoru] = useState(10);
  const [sure, setSure] = useState(30);
  const [kanunlar, setKanunlar] = useState<number[]>([]); // boş = karışık (kullanıcının tüm kapsamı)
  const [kanunAcik, setKanunAcik] = useState(false);
  const [gizli, setGizli] = useState(false); // false = herkese açık, true = şifreli (sadece kodla)
  const [kuruluyor, setKuruluyor] = useState(false);
  const [hata, setHata] = useState<string | null>(null);
  const { brans } = useBrans();
  const kapsamAcik = useKisiselOzellik('oyun-brans-kapsam');
  const { rutbe } = useRutbe();
  const { musterek, brans: bransKanunlar } = useMemo(
    () => kullaniciKanunlari(brans, kapsamAcik ? rutbe : null),
    [brans, kapsamAcik, rutbe],
  );

  async function kur() {
    if (!aktif || kuruluyor) return;
    setKuruluyor(true);
    setHata(null);
    // "Karışık" (seçim yok) = kullanıcının TÜM kapsamı (müşterek + branşı); tüm 135 kanun DEĞİL.
    const efektif = kanunlar.length ? kanunlar : [...musterek, ...bransKanunlar].map((k) => k.id);
    const sonuc = await odaKur(soru, sure, efektif, gizli);
    setKuruluyor(false);
    if (sonuc.ok && sonuc.oda) onKuruldu(sonuc.oda);
    else setHata(sonuc.hata ?? 'Oda kurulamadı.');
  }

  return (
    <>
      <ScrollView style={s.pencereListe} contentContainerStyle={s.pencereListeIc} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Yazi boyut={14} agirlik="kalin">
          Soru sayısı
        </Yazi>
        <Cipler secenekler={SORU_SECENEK} secili={soru} onSec={setSoru} esit />

        <Yazi boyut={14} agirlik="kalin" style={s.aralik}>
          Soru başına süre (sn)
        </Yazi>
        <Cipler secenekler={SURE_SECENEK} secili={sure} onSec={setSure} esit />

        <Yazi boyut={14} agirlik="kalin" style={s.aralik}>
          Kanunlar (konu)
        </Yazi>
        <Bas
          onPress={() => setKanunAcik((a) => !a)}
          accessibilityRole="button"
          accessibilityState={{ expanded: kanunAcik }}
          accessibilityLabel={kanunlar.length === 0 ? 'Kanun seç, karışık' : `Kanun seç, ${kanunlar.length} kanun seçili`}
          style={s.acilir}>
          <MaterialCommunityIcons name="format-list-checks" size={o(21)} color={R.altinKoyu} />
          <Yazi boyut={14.5} agirlik="kalin" numberOfLines={1} style={s.esnek}>
            {kanunlar.length === 0 ? 'Karışık (müşterek + branşın)' : `${kanunlar.length} kanun seçili`}
          </Yazi>
          <MaterialCommunityIcons name={kanunAcik ? 'chevron-up' : 'chevron-down'} size={o(22)} color={R.soluk} />
        </Bas>
        {kanunAcik ? <KanunSeciciYeni musterek={musterek} brans={bransKanunlar} kanunlar={kanunlar} setKanunlar={setKanunlar} /> : null}

        <Yazi boyut={14} agirlik="kalin" style={s.aralik}>
          Oda tipi
        </Yazi>
        <Cipler secenekler={TIP_SECENEK} secili={gizli ? 'sifreli' : 'acik'} onSec={(k) => setGizli(k === 'sifreli')} esit />
        <Yazi boyut={13} renk={R.soluk}>
          {gizli
            ? 'Sadece kodu (davet linkini) gönderdiğin kişiler girebilir. Açık listede görünmez.'
            : 'Açık odalar listesinde herkes görür ve katılabilir.'}
        </Yazi>
      </ScrollView>

      <View style={s.pencereAlt}>
        {hata ? (
          <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} accessibilityLiveRegion="polite">
            {hata}
          </Yazi>
        ) : null}
        <View style={s.butonSatir}>
          <Dugme metin="Vazgeç" tur="ikinci" onPress={onKapat} style={s.esnek} />
          <Dugme metin="Oda oluştur" onPress={() => void kur()} pasif={!aktif} yukleniyor={kuruluyor} style={s.esnek2} />
        </View>
      </View>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Kodla katıl (tek satır)                                             */
/* ------------------------------------------------------------------ */

function KodSatiri({ aktif, onKod }: { aktif: boolean; onKod: (kod: string) => void }) {
  const [kod, setKod] = useState('');
  const tam = kod.length === 4;
  function katil() {
    if (!tam) return;
    onKod(kod); // üst ekran önizler, onay penceresini gösterir
    setKod('');
  }
  return (
    <Kart style={[s.kodKart, !aktif && s.pasif]}>
      <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.kodEtiket} numberOfLines={2}>
        Kodla Katıl
      </Yazi>
      <TextInput
        value={kod}
        onChangeText={(t) => setKod(t.replace(/[^0-9]/g, '').slice(0, 4))}
        editable={aktif}
        placeholder="0000"
        placeholderTextColor="#8C8676"
        keyboardType="number-pad"
        maxLength={4}
        autoCorrect={false}
        returnKeyType="go"
        onSubmitEditing={katil}
        accessibilityLabel="Oda kodu, 4 rakam"
        maxFontSizeMultiplier={1.1}
        style={[s.kodGirdi, { fontSize: o(18) }]}
      />
      <Bas
        disabled={!aktif || !tam}
        onPress={() => {
          hafifDokun();
          katil();
        }}
        accessibilityRole="button"
        accessibilityLabel="Kodla katıl"
        accessibilityState={{ disabled: !aktif || !tam }}
        style={[s.kodDugme, (!aktif || !tam) && s.pasif]}>
        <Yazi boyut={14.5} agirlik="cokKalin" renk={R.yesilKoyu}>
          Katıl
        </Yazi>
      </Bas>
    </Kart>
  );
}

/* ------------------------------------------------------------------ */
/* Ana ekran                                                           */
/* ------------------------------------------------------------------ */

export type YeniLobiProps = {
  onGeri: () => void;

  // takma ad
  yuklendi: boolean;
  rumuz: string | null;
  duzenle: boolean;
  setDuzenle: (b: boolean) => void;
  onRumuzKaydedildi: (yeni: string) => void;
  playAktif: boolean;

  // lig
  ligGorunur: boolean;
  ligBilgi: LigDurum | null;
  eslesiyor: boolean;
  onDereceli: () => void;
  onLig: () => void;

  // hızlı eşleş
  onHizli: () => void;
  hizliAcik: boolean;
  setHizliAcik: (b: boolean) => void;
  hizliKanunlar: number[];
  setHizliKanunlar: (ids: number[]) => void;
  hizliScope: { musterek: SeciciKanun[]; brans: SeciciKanun[] };
  onHizliBasla: () => void;

  // oda kur
  odaKurAcik: boolean;
  setOdaKurAcik: (b: boolean) => void;
  onOdaKuruldu: (oda: OdaBilgi) => void;

  // kodla katıl
  onKod: (kod: string) => void;

  // odalar
  benimOdalar: Odam[];
  onBeklemeOdasi: (odaId: string) => void;
  odalar: AcikOda[] | null;
  onYenile: () => void;
  onKatilIste: (odaId: string) => void;

  // alt kısayollar
  onSiralama: () => void;
  onGecmis: () => void;

  // katılım onayı
  onayOda: OdaOnizle | null;
  onOnayKapat: () => void;
  katiliyor: boolean;
  onKatilOnayla: () => void;
};

function Kisayol({ ikon, ad, onPress }: { ikon: IkonAdi; ad: string; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={ad}
      style={s.kisayol}>
      <MaterialCommunityIcons name={ikon} size={o(23)} color={R.altinKoyu} />
      <Yazi boyut={14.5} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek} numberOfLines={2}>
        {ad}
      </Yazi>
      <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.soluk} />
    </Bas>
  );
}

function BilgiKutu({ etiket, deger }: { etiket: string; deger: string }) {
  return (
    <View style={s.bilgiKutu}>
      <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu}>
        {deger}
      </Yazi>
      <Yazi boyut={13} renk={R.soluk}>
        {etiket}
      </Yazi>
    </View>
  );
}

export function YeniErMeydaniLobi(a: YeniLobiProps) {
  const kapali = !a.playAktif;
  const rumuzFormuGoster = a.yuklendi && (!a.rumuz || a.duzenle);

  return (
    <YeniSayfa baslik="Er Meydanı" onGeri={a.onGeri}>
      {/* Takma ad */}
      {!a.yuklendi ? (
        <ActivityIndicator color={R.yesil} style={s.yukleniyor} accessibilityLabel="Yükleniyor" />
      ) : rumuzFormuGoster ? (
        <Kart vurgu={!a.rumuz} style={s.takmaKart}>
          {!a.rumuz ? (
            <View style={s.aciklama}>
              <MaterialCommunityIcons name="account-alert-outline" size={o(24)} color={R.altinKoyu} />
              <View style={s.esnek}>
                <Yazi boyut={15.5} agirlik="cokKalin" renk={R.yesilKoyu}>
                  Önce takma adını gir
                </Yazi>
                <Yazi boyut={13.5} renk={R.soluk}>
                  Oda kurmak, arkadaşını çağırmak ve rakip bulmak için takma ad gerekir. Kaydedince düğmeler açılır.
                </Yazi>
              </View>
            </View>
          ) : null}
          <RumuzFormu mevcut={a.rumuz} onKaydedildi={a.onRumuzKaydedildi} onVazgec={a.rumuz ? () => a.setDuzenle(false) : undefined} />
        </Kart>
      ) : (
        <Kart style={s.rumuzKart}>
          <MaterialCommunityIcons name="account-circle-outline" size={o(26)} color={R.yesilKoyu} />
          <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} style={s.esnek} accessibilityLabel={`Takma adın ${a.rumuz}`}>
            {a.rumuz}
          </Yazi>
          <Bas onPress={() => a.setDuzenle(true)} accessibilityRole="button" accessibilityLabel="Takma adı değiştir" style={s.degistir}>
            <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
              Değiştir
            </Yazi>
          </Bas>
        </Kart>
      )}

      {/* Hızlı Eşleş + Oda Kur yan yana */}
      <View style={s.ikili}>
        <Bas
          disabled={kapali}
          onPress={() => {
            hafifDokun();
            a.onHizli();
          }}
          accessibilityRole="button"
          accessibilityLabel={a.ligGorunur ? 'Hızlı Eşleş, hemen bir rakiple 10 soru, dereceye saymaz' : 'Hızlı Eşleş, hemen bir rakiple 10 soru'}
          accessibilityState={{ disabled: kapali }}
          style={[s.karo, s.karoAna, kapali && s.pasif]}>
          <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={StyleSheet.absoluteFill} />
          <MaterialCommunityIcons name="flash" size={o(26)} color={R.beyaz} />
          <Yazi boyut={18} agirlik="cokKalin" renk={R.beyaz} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
            Hızlı Eşleş
          </Yazi>
          <Yazi boyut={13} renk={R.beyaz}>
            {a.ligGorunur ? 'Hemen bir rakiple 10 soru (dereceye saymaz)' : 'Hemen bir rakiple 10 soru'}
          </Yazi>
        </Bas>
        <Bas
          disabled={kapali}
          onPress={() => {
            hafifDokun();
            a.setOdaKurAcik(true);
          }}
          accessibilityRole="button"
          accessibilityLabel="Oda Kur, soru sayısını ve süreyi sen seç"
          accessibilityState={{ disabled: kapali }}
          style={[s.karo, s.karoSade, kapali && s.pasif]}>
          <MaterialCommunityIcons name="plus-box-outline" size={o(26)} color={R.altinKoyu} />
          <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
            Oda Kur
          </Yazi>
          <Yazi boyut={13} renk={R.soluk}>
            Soru sayısını ve süreyi sen seç
          </Yazi>
        </Bas>
      </View>

      {/* Dereceli maç (yalnız lig görünürken) */}
      {a.ligGorunur ? (
        <Bas
          disabled={kapali || a.eslesiyor}
          onPress={() => {
            hafifDokun();
            a.onDereceli();
          }}
          accessibilityRole="button"
          accessibilityLabel="Dereceli Maç"
          accessibilityState={{ disabled: kapali || a.eslesiyor, busy: a.eslesiyor }}
          style={[s.dereceli, (kapali || a.eslesiyor) && s.pasif]}>
          <MaterialCommunityIcons name="chevron-triple-up" size={o(26)} color={R.altinKoyu} />
          <View style={s.esnek}>
            <Yazi boyut={15.5} agirlik="cokKalin" renk={R.yesilKoyu}>
              Dereceli Maç
            </Yazi>
            <Yazi boyut={13} agirlik="yari" renk={R.altinKoyu}>
              {a.eslesiyor
                ? 'Seviyene uygun rakip aranıyor…'
                : a.ligBilgi
                  ? `${a.ligBilgi.kademe}, ${a.ligBilgi.puan} puan, ${a.ligBilgi.sira}. sıra`
                  : 'Seviyene yakın bir rakiple oyna, puanını yükselt'}
            </Yazi>
          </View>
          {a.eslesiyor ? <ActivityIndicator color={R.altinKoyu} /> : <MaterialCommunityIcons name="chevron-right" size={o(21)} color={R.soluk} />}
        </Bas>
      ) : null}

      <KodSatiri aktif={a.playAktif} onKod={a.onKod} />

      {/* Odalarım */}
      {a.benimOdalar.length > 0 ? (
        <>
          <Bolum ad="Odalarım" />
          <Kart style={s.listeKart}>
            {a.benimOdalar.map((od, i) => (
              <Satir
                key={od.id}
                ikon="door-closed"
                ad={`Kod ${od.kod}, ${Number(od.oyuncu_sayisi)} oyuncu`}
                alt={`${od.soru_sayisi} soru, ${od.sure_sn} sn, ${od.durum === 'oynaniyor' ? 'başladı' : 'bekliyor'}`}
                onPress={() => a.onBeklemeOdasi(od.id)}
                son={i === a.benimOdalar.length - 1}
              />
            ))}
          </Kart>
        </>
      ) : null}

      {/* Açık odalar */}
      <Bolum ad="Açık odalar" sag={<YuvarlakDugme ikon="refresh" ad="Açık odaları yenile" onPress={a.onYenile} />} />
      <Kart style={s.listeKart}>
        {a.odalar === null ? (
          <ActivityIndicator color={R.yesil} style={s.yukleniyor} accessibilityLabel="Odalar yükleniyor" />
        ) : a.odalar.length === 0 ? (
          <Yazi boyut={14} renk={R.soluk} style={s.bosOda}>
            Şu an açık oda yok. “Oda Kur” ile ilk odayı sen aç.
          </Yazi>
        ) : (
          a.odalar.map((od, i) => (
            <View key={od.id} style={[s.odaSatir, i === a.odalar!.length - 1 && s.odaSatirSon]}>
              <View style={s.esnek}>
                <Yazi boyut={15} agirlik="cokKalin" numberOfLines={1}>
                  {od.kuran_rumuz}
                  {od.benimki ? ' (senin odan)' : ''}
                </Yazi>
                <Yazi boyut={12.5} renk={R.soluk} numberOfLines={2}>
                  {od.soru_sayisi} soru, {od.sure_sn} sn, {kanunlarMetni(od.kanunlar)}
                </Yazi>
              </View>
              {!od.benimki ? (
                <Bas
                  disabled={kapali}
                  onPress={() => {
                    hafifDokun();
                    a.onKatilIste(od.id);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${od.kuran_rumuz} odasına katıl`}
                  accessibilityState={{ disabled: kapali }}
                  style={[s.katilDugme, kapali && s.pasif]}>
                  <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
                    Katıl
                  </Yazi>
                </Bas>
              ) : null}
            </View>
          ))
        )}
      </Kart>

      {/* Alt kısayollar */}
      <View style={s.ikili}>
        <Kisayol ikon="podium-gold" ad="Haftalık Sıralama" onPress={a.onSiralama} />
        <Kisayol ikon="history" ad="Geçmiş Maçlar" onPress={a.onGecmis} />
      </View>
      {a.ligGorunur ? (
        <Bas
          onPress={() => {
            hafifDokun();
            a.onLig();
          }}
          accessibilityRole="button"
          accessibilityLabel="Lig Tablosu, dereceli sıralama, her ay sıfırlanır"
          style={s.kisayol}>
          <MaterialCommunityIcons name="chevron-triple-up" size={o(23)} color={R.altinKoyu} />
          <View style={s.esnek}>
            <Yazi boyut={14.5} agirlik="cokKalin" renk={R.yesilKoyu}>
              Lig Tablosu
            </Yazi>
            <Yazi boyut={12.5} renk={R.soluk}>
              Dereceli sıralama, her ay sıfırlanır
            </Yazi>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.soluk} />
        </Bas>
      ) : null}

      {/* Oda kur penceresi */}
      <Pencere acik={a.odaKurAcik} onKapat={() => a.setOdaKurAcik(false)} baslik="Oda Kur" alt="Soru sayısını ve süreyi sen seç, kodu paylaş">
        {a.odaKurAcik ? <OdaKurIcerik aktif={a.playAktif} onKapat={() => a.setOdaKurAcik(false)} onKuruldu={a.onOdaKuruldu} /> : null}
      </Pencere>

      {/* Hızlı eşleş: konu seçimi */}
      <Pencere acik={a.hizliAcik} onKapat={() => a.setHizliAcik(false)} baslik="Hangi konulardan?" alt="Seçmezsen müşterek ve branşından karışık gelir.">
        <ScrollView style={s.pencereListe} contentContainerStyle={s.pencereListeIc} showsVerticalScrollIndicator={false}>
          <KanunSeciciYeni musterek={a.hizliScope.musterek} brans={a.hizliScope.brans} kanunlar={a.hizliKanunlar} setKanunlar={a.setHizliKanunlar} />
        </ScrollView>
        <View style={s.pencereAlt}>
          <View style={s.butonSatir}>
            <Dugme metin="Vazgeç" tur="ikinci" onPress={() => a.setHizliAcik(false)} style={s.esnek} />
            <Dugme metin="Başla" ikon="flash" onPress={a.onHizliBasla} style={s.esnek2} />
          </View>
        </View>
      </Pencere>

      {/* Katılım onayı */}
      <Pencere acik={a.onayOda != null} onKapat={a.onOnayKapat} orta baslik={a.onayOda ? `${a.onayOda.kuran_rumuz} odası` : undefined}>
        {a.onayOda ? (
          <>
            <View style={s.bilgiSatir}>
              <BilgiKutu etiket="Soru" deger={`${a.onayOda.soru_sayisi}`} />
              <BilgiKutu etiket="Süre" deger={`${a.onayOda.sure_sn} sn`} />
              <BilgiKutu etiket="Oyuncu" deger={`${a.onayOda.oyuncu_sayisi}/${a.onayOda.max_oyuncu}`} />
            </View>
            <View style={s.konuKutu}>
              <Yazi boyut={13} agirlik="cokKalin" renk={R.soluk}>
                Konular
              </Yazi>
              <Yazi boyut={14.5}>{kanunlarMetni(a.onayOda.kanunlar)}</Yazi>
            </View>
            <View style={s.butonSatir}>
              <Dugme metin="Vazgeç" tur="ikinci" onPress={a.onOnayKapat} style={s.esnek} />
              <Dugme metin="Katıl ve bekle" onPress={a.onKatilOnayla} yukleniyor={a.katiliyor} style={s.esnek2} />
            </View>
          </>
        ) : null}
      </Pencere>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  esnek2: { flex: 2 },
  pasif: { opacity: 0.45 },
  yukleniyor: { marginVertical: 14 },
  aralik: { marginTop: 8 },

  // takma ad
  takmaKart: { gap: 12 },
  aciklama: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  formKap: { gap: 12 },
  butonSatir: { flexDirection: 'row', gap: 10 },
  rumuzKart: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  degistir: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },

  // ana düğmeler
  ikili: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  karo: { flex: 1, minHeight: 124, borderRadius: 20, padding: 14, gap: 4, overflow: 'hidden', justifyContent: 'center' },
  karoAna: { borderWidth: 1.5, borderColor: R.altin, ...golge },
  karoSade: { borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  dereceli: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },

  // kodla katıl
  kodKart: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  kodEtiket: { flex: 1 },
  kodGirdi: {
    width: 100,
    minHeight: 46,
    textAlign: 'center',
    letterSpacing: 4,
    fontFamily: 'Inter_700Bold',
    color: R.metin,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    outlineWidth: 0,
  },
  kodDugme: {
    minHeight: 46,
    minWidth: 64,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },

  // listeler
  listeKart: { paddingVertical: 4, paddingHorizontal: 14 },
  bosOda: { textAlign: 'center', paddingVertical: 16 },
  odaSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 60,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: R.kenar,
  },
  odaSatirSon: { borderBottomWidth: 0 },
  katilDugme: {
    minHeight: 44,
    minWidth: 68,
    paddingHorizontal: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },

  // alt kısayollar (sıcak beyaz kart)
  kisayol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 64,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    ...golge,
  },

  // pencereler
  pencereListe: { flexShrink: 1 },
  pencereListeIc: { gap: 10, paddingBottom: 4 },
  pencereAlt: { gap: 10 },
  acilir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  bilgiSatir: { flexDirection: 'row', gap: 8 },
  bilgiKutu: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  konuKutu: { gap: 4, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },

  // kanun seçici
  secKutu: { borderRadius: 16, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, paddingVertical: 4 },
  secSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingHorizontal: 12, paddingVertical: 8 },
  secSatirSecili: { backgroundColor: R.yesilAcik },
  grupUst: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: R.kenar,
    minHeight: 46,
  },
  grupDugme: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  bosBrans: { paddingHorizontal: 12, paddingVertical: 10 },
});
