import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useCallback, useState, useMemo } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { YeniSiralama } from '@/components/yeni-ui/siralama';
import { useNewUI } from '@/lib/yeni-ui';
import { Palette, Radius, Spacing } from '@/constants/theme';
import {
  type LiderlikSatir,
  type Sampiyon,
  type Siram,
  gecenHaftaSampiyon,
  liderlikGetir,
  siramGetir,
  sikayetEt,
} from '@/lib/er-meydani';

/** Dağlı zeminin parlak ufkunda yazı okunmuyordu (17 Ara): boş ekran yazısı koyu panelde durur. */
const GECE_PANEL = { flexGrow: 0, flexShrink: 0, flexBasis: 'auto', marginTop: Spacing.five, paddingHorizontal: Spacing.four, borderRadius: Radius.m, backgroundColor: 'rgba(3,47,69,0.92)' } as const;

/** ER MEYDANI — HAFTALIK SIRALAMA. İlk N + senin sıran + geçen haftanın şampiyonu. Pazartesi sıfırlanır. */
export default function ErMeydaniSiralamaScreen() {
  // GECE TEMASI (bayraklı, 15 Ağu): yalnız başkan + Kemalettin. Bayrak kapalıysa
  // ekran BİREBİR eskisi gibi kalır — orijinal renklere dokunulmadı.
  const yeniUI = useNewUI();
  const gece = useKisiselOzellik('gece-er-meydani');
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  const router = useRouter();
  const [liste, setListe] = useState<LiderlikSatir[] | null>(null);
  const [siram, setSiram] = useState<Siram | null>(null);
  const [sampiyon, setSampiyon] = useState<Sampiyon | null>(null);

  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void (async () => {
        const [l, s, c] = await Promise.all([liderlikGetir(50), siramGetir(), gecenHaftaSampiyon()]);
        if (iptal) return;
        setListe(l);
        setSiram(s);
        setSampiyon(c);
      })();
      return () => {
        iptal = true;
      };
    }, []),
  );

  const bendeListede = (liste ?? []).some((r) => r.ben);

  // Apple UGC şartı: uygunsuz takma adı şikayet et. (Rumuz görünen tek kullanıcı içeriği.)
  function sikayetSor(rumuz: string) {
    Alert.alert(
      'Takma adı şikayet et',
      `"${rumuz}" adını uygunsuz buluyorsan bize bildir; inceleyelim.`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Şikayet Et',
          style: 'destructive',
          onPress: () => {
            void sikayetEt(null, rumuz, 'uygunsuz rumuz')
              .then(() => Alert.alert('Teşekkürler', 'Şikayetin bize ulaştı, inceleyeceğiz.'))
              .catch(() => Alert.alert('Gönderilemedi', 'Lütfen sonra tekrar dene.'));
          },
        },
      ],
    );
  }

  if (yeniUI)
    return (
      <YeniSiralama
        onGeri={() => router.back()}
        liste={liste === null ? null : liste.map((r) => ({ sira: r.sira, rumuz: r.rumuz, puan: r.puan, alt: `${r.mac_sayisi} maç`, ben: r.ben }))}
        siram={siram}
        sampiyon={sampiyon}
        onSikayet={sikayetSor}
      />
    );

  return (
    <Screen koyu={gece} title="Sıralama" onGeri={() => router.back()} headerAltinCizgi>
      <View style={styles.baslikSatir}>
        <MaterialCommunityIcons name="calendar-week" size={20} color={(gece ? Palette.altinParlak : Palette.altinKoyu)} />
        <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>
          Bu haftanın Er Meydanı sıralaması · Pazartesi sıfırlanır
        </AppText>
      </View>

      {sampiyon ? (
        <View style={styles.sampiyonKart}>
          <MaterialCommunityIcons name="crown" size={26} color={Palette.altin} />
          <View style={styles.sampiyonMetin}>
            <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'} bold>GEÇEN HAFTANIN ŞAMPİYONU</AppText>
            <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold numberOfLines={1}>
              {sampiyon.rumuz} · {sampiyon.puan} puan
            </AppText>
          </View>
        </View>
      ) : null}

      {siram ? (
        <View style={styles.siramKart}>
          <AppText variant="etiket" color="beyaz" bold>SENİN SIRAN</AppText>
          <View style={styles.siramSatir}>
            <AppText variant="dev" color="beyaz" bold>{siram.sira}.</AppText>
            <AppText variant="govde" color="beyaz">{siram.puan} puan · {siram.mac_sayisi} maç</AppText>
          </View>
        </View>
      ) : null}

      {liste === null ? (
        <ActivityIndicator color={gece ? Palette.kartMetinAcik : Palette.lacivert} style={styles.yukleniyor} />
      ) : liste.length === 0 ? (
        <View style={[styles.bos, gece && GECE_PANEL]}>
          <MaterialCommunityIcons name="podium" size={44} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
          <AppText variant="govde" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ortala}>
            Bu hafta henüz kimse meydana çıkmadı. İlk sen ol — bir maç kazan, zirveye otur!
          </AppText>
        </View>
      ) : (
        <View style={styles.listeSarma}>
          {liste.map((r) => (
            <SiraSatiri key={`${r.sira}-${r.rumuz}`} satir={r} onSikayet={sikayetSor} />
          ))}
          {!bendeListede && siram === null ? (
            <AppText variant="kucuk" color={gece ? 'kartMetinIkincil' : 'solukMetin'} style={styles.ipucu}>
              Sıralamaya girmek için bir maç oyna ve puan topla.
            </AppText>
          ) : null}
        </View>
      )}
    </Screen>
  );
}

function SiraSatiri({ satir, onSikayet }: { satir: LiderlikSatir; onSikayet: (rumuz: string) => void }) {
  const gece = useKisiselOzellik('gece-er-meydani');
  const styles = useMemo(() => stilOlustur(gece), [gece]);
  const madalya = satir.sira <= 3;
  const madalyaRenk = satir.sira === 1 ? Palette.altin : satir.sira === 2 ? '#B8B8C0' : '#C08A5E';
  return (
    <View style={[styles.satir, satir.ben && styles.satirBen]}>
      <View style={[styles.siraNo, madalya && { backgroundColor: madalyaRenk }]}>
        {madalya ? (
          <MaterialCommunityIcons name="trophy" size={16} color={Palette.beyaz} />
        ) : (
          <AppText variant="kucuk" color={gece ? 'kartMetinAcik' : 'lacivert'} bold>{satir.sira}</AppText>
        )}
      </View>
      <View style={styles.satirOrta}>
        <AppText variant="govde" color={gece ? 'kartMetinAcik' : 'anaMetin'} bold numberOfLines={1}>
          {satir.rumuz}{satir.ben ? ' (sen)' : ''}
        </AppText>
        <AppText variant="etiket" color={gece ? 'kartMetinIkincil' : 'solukMetin'}>{satir.mac_sayisi} maç</AppText>
      </View>
      <AppText variant="altBaslik" color={gece ? 'altinParlak' : 'altinMetin'} bold>{satir.puan}</AppText>
      {!satir.ben ? (
        <Pressable
          hitSlop={10}
          onPress={() => onSikayet(satir.rumuz)}
          accessibilityRole="button"
          accessibilityLabel={`${satir.rumuz} takma adını şikayet et`}>
          <MaterialCommunityIcons name="dots-vertical" size={20} color={gece ? Palette.kartMetinIkincil : Palette.solukMetin} />
        </Pressable>
      ) : null}
    </View>
  );
}

const stilOlustur = (gece: boolean) => StyleSheet.create({
  ortala: { textAlign: 'center' },
  baslikSatir: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  sampiyonKart: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.three,
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey, borderRadius: Radius.l, padding: Spacing.three,
  },
  sampiyonMetin: { flex: 1, gap: 2 },
  siramKart: {
    backgroundColor: Palette.lacivert, borderRadius: Radius.l, padding: Spacing.three, gap: Spacing.one,
  },
  siramSatir: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.two },
  yukleniyor: { marginVertical: Spacing.five },
  bos: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.two, paddingVertical: Spacing.six },
  listeSarma: { gap: Spacing.two },
  satir: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.three,
    backgroundColor: gece ? '#0B283A' : Palette.kartKremi, borderWidth: 1, borderColor: gece ? 'rgba(126,205,218,0.28)' : Palette.kenarlik,
    borderRadius: Radius.m, padding: Spacing.three,
  },
  satirBen: { borderColor: Palette.altin, backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey },
  siraNo: {
    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
    backgroundColor: gece ? 'rgba(201,162,39,0.16)' : Palette.altinSolukYuzey,
  },
  satirOrta: { flex: 1, gap: 2 },
  ipucu: { textAlign: 'center', marginTop: Spacing.two },
});
