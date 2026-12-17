/**
 * SONUÇLAR — çözülen denemelerin kalıcı kaydı + puan sıralaması.
 *
 * Başkan (23 Ağu 2026): "genel deneme sınavı sonuçlarını düzgünce tut; kullanıcı hangi
 * kanun maddesinde yanlış yapmış, kaç puan almış deneme bitiminde görebilsin, sonuçlar
 * bölümü olsun orada kalsın, istediği zaman bakabilsin. Hatta puan sıralama tablosu yap."
 *
 * İKİ SEKME
 *   SONUÇLARIM — çözdüğün her deneme: puan, yüzde, süre, tarih. Satıra dokununca
 *                YANLIŞLARIN TAMAMI açılır: hangi kanun/madde, senin cevabın, doğrusu,
 *                açıklaması. Kayıt CİHAZDA durur (internet gerekmez) ve ayrıca sunucuya
 *                gönderilir; açılışta sunucudaki sonuçlar da birleştirilir (7 Eki 2026 —
 *                yeniden kurulumda / telefon değişince sonuçlar kaybolmasın).
 *   SIRALAMA    — her deneme için ilk 50 (kişi başına en iyi puan). Sunucudaki
 *                deneme_siralama() yalnız ad + puan döndürür; e-posta/kimlik sızmaz.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { Loading } from '@/components/ui/loading';
import { Screen } from '@/components/ui/screen';
import { Palette, Radius, Spacing } from '@/constants/theme';
import {
  kendiSiram,
  siralamaGetir,
  sonuclariOku,
  type DenemeSonuc,
  type DenemeTakim,
  type SiraSatiri,
} from '@/lib/deneme-servis';
import { useFiligranGizle } from '@/lib/filigran-durum';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useBrans } from '@/lib/brans-context';
import { useRutbe } from '@/lib/rutbe-context';
import { genelDenemeler, karmaAnahtar, karmaSunucuNo, premiumDenemeler } from '@/lib/sinav';
import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import { YeniSiralama, YeniSonuclar } from '@/components/yeni-ui/sonuclar';
import { useNewUI } from '@/lib/yeni-ui';

const TAKIM_AD: Record<DenemeTakim, string> = {
  musterek: 'Müşterek Konular',
  brans: 'Branş',
  karma: 'Genel',
  premium: 'Premium',
};

const tarihYaz = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};
const sureYaz = (sn: number | null) => {
  if (!sn) return '—';
  const dk = Math.floor(sn / 60);
  return dk >= 60 ? `${Math.floor(dk / 60)} sa ${dk % 60} dk` : `${dk} dk ${sn % 60} sn`;
};

export default function SonuclarScreen() {
  const router = useRouter();
  const gece = useKisiselOzellik('talim-mevzuata');
  const yeniUI = useNewUI();
  const { ac, sekme: ilkSekme } = useLocalSearchParams<{ ac?: string; sekme?: string }>();
  const [sekme, setSekme] = useState<'sonuclarim' | 'siralama'>(ilkSekme === 'siralama' ? 'siralama' : 'sonuclarim');
  const [liste, setListe] = useState<DenemeSonuc[] | null>(null);
  const [acik, setAcik] = useState<string | null>(ac ?? null);
  useFiligranGizle(sekme === 'siralama' || acik === null); // yalnız açılan denemenin yanlış soruları filigranlı

  useFocusEffect(
    useCallback(() => {
      void sonuclariOku().then(setListe);
    }, []),
  );

  if (yeniUI)
    return (
      <YeniSonuclar
        onGeri={router.canGoBack() ? () => router.back() : undefined}
        sekme={sekme}
        onSekme={setSekme}
        liste={liste}
        baslikOf={(x) => x.baslik || `${TAKIM_AD[x.takim]} Deneme ${x.denemeNo}`}
        tarihOf={tarihYaz}
        sureOf={sureYaz}
        acik={acik}
        onAc={(id) => setAcik(acik === id ? null : id)}
        onDenemelere={() => router.replace({ pathname: '/tatbikat', params: { mod: 'tatbikat' } })}
        siralama={<Siralama gece={false} sonuclar={liste ?? []} />}
      />
    );

  return (
    <Screen title="Sonuçlar" koyu={gece} kompaktBaslik={gece}>
      <View style={[st.secici, gece && st.seciciGece]}>
        {(['sonuclarim', 'siralama'] as const).map((s) => {
          const aktif = sekme === s;
          return (
            <Pressable
              key={s}
              onPress={() => setSekme(s)}
              style={[st.seg, gece && st.segGece, aktif && (gece ? st.segAktifGece : st.segAktif)]}
              accessibilityRole="button">
              <MaterialCommunityIcons
                name={s === 'sonuclarim' ? 'history' : 'podium'}
                size={16}
                color={aktif ? (gece ? Palette.altinParlak : Palette.beyaz) : gece ? 'rgba(226,236,240,0.75)' : Palette.solukMetin}
              />
              <AppText
                variant="etiket"
                bold
                color={aktif ? (gece ? 'altinParlak' : 'beyaz') : gece ? 'beyaz' : 'anaMetin'}>
                {s === 'sonuclarim' ? 'Sonuçlarım' : 'Sıralama'}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {sekme === 'sonuclarim' ? (
        liste === null ? (
          <Loading metin="Yükleniyor…" />
        ) : liste.length === 0 ? (
          <EmptyState
            ikon="clipboard-text-clock-outline"
            baslik="Henüz hiç deneme çözmedin"
            aciklama="Gerçek sınav gibi süreli bir deneme çöz. Bitirince puanın ve yanlışların burada durur, istediğin zaman dönüp bakarsın."
            buton={{ etiket: 'Hemen deneme çöz', onPress: () => router.replace({ pathname: '/tatbikat', params: { mod: 'tatbikat' } }) }}
          />
        ) : (
          liste.map((s) => (
            <SonucKarti
              key={s.yerelId}
              sonuc={s}
              gece={gece}
              acik={acik === s.yerelId}
              onAc={() => setAcik(acik === s.yerelId ? null : s.yerelId)}
            />
          ))
        )
      ) : (
        <Siralama gece={gece} sonuclar={liste ?? []} />
      )}
    </Screen>
  );
}

// ──────────────────────────────────────────────────────────── SONUÇ KARTI
function SonucKarti({
  sonuc,
  gece,
  acik,
  onAc,
}: {
  sonuc: DenemeSonuc;
  gece: boolean;
  acik: boolean;
  onAc: () => void;
}) {
  const yuzde = sonuc.toplam ? Math.round((100 * sonuc.dogru) / sonuc.toplam) : 0;
  const renk = yuzde >= 70 ? Palette.yesil : yuzde >= 50 ? Palette.amber : Palette.kirmizi;
  return (
    <View style={[st.kart, gece && st.kartGece]}>
      <Pressable onPress={onAc} style={({ pressed }) => [st.kartUst, pressed && st.basili]} accessibilityRole="button">
        <View style={[st.puanHalka, { borderColor: renk }]}>
          <AppText variant="govde" bold color={gece ? 'beyaz' : 'anaMetin'}>
            {sonuc.puan}
          </AppText>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            /{sonuc.toplamPuan}
          </AppText>
        </View>
        <View style={st.kartMetin}>
          <AppText variant="govde" bold color={gece ? 'beyaz' : 'anaMetin'} numberOfLines={1}>
            {sonuc.baslik || `${TAKIM_AD[sonuc.takim]} Deneme ${sonuc.denemeNo}`}
          </AppText>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            {sonuc.dogru}/{sonuc.toplam} doğru · %{yuzde} · {sureYaz(sonuc.sureSn)}
          </AppText>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            {tarihYaz(sonuc.tarih)}
            {sonuc.gonderildi ? '' : ' · cihazda (henüz gönderilmedi)'}
          </AppText>
        </View>
        <MaterialCommunityIcons
          name={acik ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={gece ? Palette.altinParlak : Palette.solukMetin}
        />
      </Pressable>

      {acik ? (
        sonuc.yanlislar.length === 0 ? (
          <AppText variant="kucuk" bold color="yesil" style={st.tamIsabet}>
            🎯 Tam isabet — bu denemede hiç yanlışın yok.
          </AppText>
        ) : (
          <View style={st.yanlisKap}>
            <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'solukMetin'}>
              YANLIŞLARIN ({sonuc.yanlislar.length})
            </AppText>
            {sonuc.yanlislar.map((y, i) => (
              <View key={`${y.id}-${i}`} style={[st.yanlis, gece && st.yanlisGece]}>
                {y.kaynak ? (
                  <AppText variant="etiket" bold color="kirmizi">
                    {y.kaynak}
                  </AppText>
                ) : null}
                <SoruMetni variant="kucuk" color={gece ? 'beyaz' : 'anaMetin'} gece={gece} metin={y.soru} />
                {/* -2: sunucudan gelen eski kayıtta seçilen şık tutulmamış (7 Eki 2026). */}
                {y.secilen !== -2 ? (
                  <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
                    Senin cevabın:{' '}
                    {y.secilen >= 0 && y.siklar[y.secilen] != null
                      ? `${String.fromCharCode(65 + y.secilen)}) ${y.siklar[y.secilen]}`
                      : 'boş bıraktın'}
                  </AppText>
                ) : null}
                {y.dogru >= 0 && y.siklar[y.dogru] != null ? (
                  <AppText variant="etiket" bold color="yesil">
                    Doğrusu: {String.fromCharCode(65 + y.dogru)}) {y.siklar[y.dogru]}
                  </AppText>
                ) : null}
                {y.aciklama ? (
                  <AciklamaMetni variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} gece={gece} metin={y.aciklama} />
                ) : null}
              </View>
            ))}
          </View>
        )
      ) : null}
    </View>
  );
}

// ──────────────────────────────────────────────────────────── SIRALAMA
function Siralama({ gece, sonuclar }: { gece: boolean; sonuclar: DenemeSonuc[] }) {
  // SIRALAMA SEÇENEKLERİ (başkan, 27 Eyl 2026: "yeni denemelerin sıralaması yok"): eskiden yalnız
  // kullanıcının ÇÖZDÜĞÜ denemeler listeleniyordu ("Karma 101" gibi ham numarayla). Artık kişinin
  // görebildiği tüm denemeler: kendi branşının karmaları, kendi premium'ları, müşterekler (+ Jandarma
  // branş denemeleri; diğer branşlarda sunucu numarası branşları karıştırdığı için gösterilmez).
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const secenekler = useMemo(() => {
    const out: { takim: DenemeTakim; denemeNo: number; etiket: string }[] = [];
    const kk = karmaAnahtar(brans, rutbe);
    if (kk) for (const d of genelDenemeler('karmab', kk)) out.push({ takim: 'karma', denemeNo: karmaSunucuNo(kk, d.no), etiket: `Karma ${d.no}` });
    premiumDenemeler()
      .filter((d) => d.brans === brans && d.rutbe === rutbe)
      .forEach((d, i) => out.push({ takim: 'premium', denemeNo: d.no, etiket: `Premium ${i + 1}` }));
    for (const d of genelDenemeler(undefined)) out.push({ takim: 'musterek', denemeNo: d.no, etiket: `Müşterek ${d.no}` });
    if (!brans || brans === 'jandarma')
      for (const d of genelDenemeler('brans', 'jandarma')) out.push({ takim: 'brans', denemeNo: d.no, etiket: `Branş ${d.no}` });
    // Önce çözdükleri (kendi yeri görünsün), sıra korunarak.
    const cozulen = new Set(sonuclar.map((s) => `${s.takim}-${s.denemeNo}`));
    return [...out.filter((o) => cozulen.has(`${o.takim}-${o.denemeNo}`)), ...out.filter((o) => !cozulen.has(`${o.takim}-${o.denemeNo}`))];
  }, [brans, rutbe, sonuclar]);
  const [secili, setSecili] = useState(0);
  const [acik, setAcik] = useState(false);
  // Önce başkanda ('on-izleme'); onaydan sonra herkese.
  const acilirDuzen = useKisiselOzellik('on-izleme');
  const [satirlar, setSatirlar] = useState<SiraSatiri[] | null>(null);
  const [benim, setBenim] = useState<{ sira: number; toplam_kisi: number; puan: number } | null>(null);
  const hedef = secenekler[Math.min(secili, secenekler.length - 1)];
  const yeniUI = useNewUI();

  useFocusEffect(
    useCallback(() => {
      let yasiyor = true;
      setSatirlar(null);
      void siralamaGetir(hedef.takim, hedef.denemeNo).then((r) => yasiyor && setSatirlar(r));
      void kendiSiram(hedef.takim, hedef.denemeNo).then((r) => yasiyor && setBenim(r));
      return () => {
        yasiyor = false;
      };
    }, [hedef.takim, hedef.denemeNo]),
  );

  if (yeniUI)
    return <YeniSiralama secenekler={secenekler} secili={secili} onSec={setSecili} benim={benim} satirlar={satirlar} />;

  return (
    <>
      {!acilirDuzen ? (
        <View style={st.denemeSecici}>
          {secenekler.map((s, i) => (
            <Pressable
              key={`${s.takim}-${s.denemeNo}`}
              onPress={() => setSecili(i)}
              style={[st.denemeHap, gece && st.denemeHapGece, i === secili && (gece ? st.segAktifGece : st.segAktif)]}>
              <AppText
                variant="etiket"
                bold
                color={i === secili ? (gece ? 'altinParlak' : 'beyaz') : gece ? 'beyaz' : 'anaMetin'}>
                {s.etiket}
              </AppText>
            </Pressable>
          ))}
        </View>
      ) : null}
      {/* AÇILIR SEÇİM (başkan, 27 Eyl 2026): 18 hap yan yana ekranı dolduruyordu → tek kutu, dokununca liste. */}
      <Pressable
        onPress={() => setAcik((a) => !a)}
        style={[st.acilirKutu, gece && st.kartGece, !acilirDuzen && { display: 'none' }]}
        accessibilityRole="button"
        accessibilityLabel="Deneme seç">
        <AppText variant="govde" bold color={gece ? 'beyaz' : 'anaMetin'} style={st.acilirYazi}>
          {hedef?.etiket ?? 'Deneme seç'}
        </AppText>
        <MaterialCommunityIcons
          name={acik ? 'chevron-up' : 'chevron-down'}
          size={24}
          color={gece ? Palette.altinParlak : Palette.lacivert}
        />
      </Pressable>
      {acilirDuzen && acik ? (
        <View style={[st.acilirListe, gece && st.kartGece]}>
          {secenekler.map((s, i) => (
            <Pressable
              key={`${s.takim}-${s.denemeNo}`}
              onPress={() => {
                setSecili(i);
                setAcik(false);
              }}
              style={({ pressed }) => [st.acilirSatir, i === secili && st.acilirSatirSecili, pressed && { opacity: 0.6 }]}>
              <AppText
                variant="kucuk"
                bold={i === secili}
                color={i === secili ? (gece ? 'altinParlak' : 'lacivert') : gece ? 'beyaz' : 'anaMetin'}>
                {s.etiket}
              </AppText>
              {i === secili ? (
                <MaterialCommunityIcons name="check" size={18} color={gece ? Palette.altinParlak : Palette.lacivert} />
              ) : null}
            </Pressable>
          ))}
        </View>
      ) : null}

      {benim ? (
        <View style={[st.benimKutu, gece && st.kartGece]}>
          <AppText variant="etiket" bold color={gece ? 'altinParlak' : 'solukMetin'}>
            SENİN SIRAN
          </AppText>
          <AppText variant="govde" bold color={gece ? 'beyaz' : 'anaMetin'}>
            {benim.sira}. sıra · {benim.puan} puan
          </AppText>
          <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>
            {benim.toplam_kisi} kişi arasında
          </AppText>
        </View>
      ) : null}

      {satirlar === null ? (
        <Loading metin="Sıralama alınıyor…" />
      ) : satirlar.length === 0 ? (
        <EmptyState
          ikon="podium"
          baslik="Sıralama henüz boş"
          aciklama="Bu denemeyi çözen ilk kişi sen olabilirsin. Sonuçlar kaydedildikçe tablo dolar."
        />
      ) : (
        <>
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={st.siraBaslik}>
          {satirlar.length} kişi · en yüksek puana göre
        </AppText>
        {satirlar.map((r) => (
          <View key={`${r.sira}-${r.ad}`} style={[st.siraSatir, gece && st.kartGece, r.benim && st.siraBenim]}>
            <AppText
              variant="govde"
              bold
              color={r.sira <= 3 ? 'altinMetin' : gece ? 'beyaz' : 'anaMetin'}
              style={st.siraNo}>
              {r.sira}
            </AppText>
            <AppText variant="kucuk" bold={r.benim} color={gece ? 'beyaz' : 'anaMetin'} numberOfLines={1} style={st.siraAd}>
              {r.ad}
              {r.benim ? ' (sen)' : ''}
            </AppText>
            <AppText variant="kucuk" bold color={gece ? 'altinParlak' : 'altinMetin'}>
              {r.puan}
            </AppText>
          </View>
        ))}
        </>
      )}
    </>
  );
}

const st = StyleSheet.create({
  secici: { flexDirection: 'row', gap: Spacing.one },
  seciciGece: { gap: Spacing.one },
  seg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.two,
    borderRadius: Radius.m,
    backgroundColor: Palette.kartKremi,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  segGece: {
    backgroundColor: 'rgba(3,40,56,0.55)',
    borderColor: 'rgba(126,205,218,0.3)',
    borderRadius: 999,
  },
  segAktif: { backgroundColor: Palette.lacivert, borderColor: Palette.lacivert },
  segAktifGece: { backgroundColor: 'rgba(3,47,69,0.9)', borderColor: '#F3C24A' },

  kart: {
    backgroundColor: Palette.kartKremi,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  kartGece: { backgroundColor: 'rgba(3,40,56,0.55)', borderColor: 'rgba(126,205,218,0.3)' },
  kartUst: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  kartMetin: { flex: 1, gap: 2 },
  basili: { opacity: 0.75 },
  puanHalka: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tamIsabet: { textAlign: 'center', paddingVertical: Spacing.two },
  yanlisKap: { gap: Spacing.two },
  yanlis: {
    backgroundColor: Palette.kremZemin,
    borderRadius: Radius.m,
    padding: Spacing.two,
    gap: 3,
  },
  yanlisGece: { backgroundColor: 'rgba(3,32,46,0.6)' },

  denemeSecici: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.one },
  acilirKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  acilirYazi: { flex: 1 },
  acilirListe: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
    borderWidth: 1,
    borderRadius: Radius.m,
    paddingVertical: Spacing.one,
  },
  acilirSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  acilirSatirSecili: { backgroundColor: 'rgba(201,162,39,0.14)' },
  denemeHap: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: Palette.kartKremi,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  denemeHapGece: { backgroundColor: 'rgba(3,40,56,0.55)', borderColor: 'rgba(126,205,218,0.3)' },
  benimKutu: {
    backgroundColor: Palette.altinSolukYuzey,
    borderRadius: Radius.m,
    padding: Spacing.three,
    gap: 2,
  },
  siraBaslik: { marginBottom: Spacing.one, marginTop: Spacing.one },
  siraSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: Palette.kartKremi,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
    borderRadius: Radius.m,
    paddingVertical: 10,
    paddingHorizontal: Spacing.three,
  },
  siraBenim: { borderColor: Palette.altin, borderWidth: 2 },
  siraNo: { minWidth: 28, textAlign: 'center' },
  siraAd: { flex: 1 },
});
