import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { R, Yazi } from '@/components/yeni-ui/ortak';
import { Dugme } from '@/components/yeni-ui/parcalar';
import { Palette, type PaletteColor, Radius, Spacing } from '@/constants/theme';
import { useNewUI } from '@/lib/yeni-ui';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type Aksiyon = { etiket: string; onPress: () => void };

type EmptyStateProps = {
  ikon?: IconName;
  ikonRenk?: PaletteColor;
  baslik: string;
  aciklama?: string;
  /** Opsiyonel birincil aksiyon butonu (dolu, lacivert). */
  buton?: Aksiyon;
  /** Opsiyonel ikincil aksiyon (metin/çerçeve buton). */
  ikincilButon?: Aksiyon;
};

/** Boş / hata / bitiş durumları için ortak, ortalı bilgi ekranı. */
export function EmptyState({
  ikon = 'inbox-outline',
  ikonRenk = 'solukMetin',
  baslik,
  aciklama,
  buton,
  ikincilButon,
}: EmptyStateProps) {
  const yeniUI = useNewUI();
  if (yeniUI) {
    return (
      <View style={styles.center}>
        <View style={styles.yeniDaire}>
          <MaterialCommunityIcons name={ikon} size={36} color={ikonRenk === 'kirmizi' ? R.kirmiziKoyu : R.altinKoyu} />
        </View>
        <Yazi boyut={19} agirlik="cokKalin" renk={R.yesilKoyu} style={styles.ortala}>
          {baslik}
        </Yazi>
        {aciklama ? (
          <Yazi boyut={14.5} renk={R.soluk} style={styles.ortala}>
            {aciklama}
          </Yazi>
        ) : null}
        {buton ? <Dugme metin={buton.etiket} onPress={buton.onPress} style={styles.yeniDugme} /> : null}
        {ikincilButon ? <Dugme tur="ikinci" metin={ikincilButon.etiket} onPress={ikincilButon.onPress} style={styles.yeniDugme} /> : null}
      </View>
    );
  }
  return (
    <View style={[styles.center, styles.kremPanel]}>
      <MaterialCommunityIcons name={ikon} size={64} color={Palette[ikonRenk]} />
      <AppText variant="baslik" bold style={styles.ortala}>
        {baslik}
      </AppText>
      {aciklama ? (
        <AppText variant="govde" color="solukMetin" style={styles.ortala}>
          {aciklama}
        </AppText>
      ) : null}
      {buton ? (
        <Pressable
          style={({ pressed }) => [styles.buton, pressed && styles.pressed]}
          onPress={buton.onPress}>
          <AppText variant="govde" color="beyaz" bold>
            {buton.etiket}
          </AppText>
        </Pressable>
      ) : null}
      {ikincilButon ? (
        <Pressable
          style={({ pressed }) => [styles.ikincil, pressed && styles.pressed]}
          onPress={ikincilButon.onPress}>
          <AppText variant="govde" color="lacivert" bold>
            {ikincilButon.etiket}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
    minHeight: 240,
  },
  // Koyu dağlı zeminde yazı okunmuyordu (17 Ara): yazılar krem kartta durur.
  kremPanel: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    backgroundColor: Palette.kartKremi,
    borderRadius: Radius.m,
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  yeniDaire: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.sari,
    borderWidth: 1,
    borderColor: R.sariKenar,
  },
  yeniDugme: { minWidth: 220 },
  ortala: {
    textAlign: 'center',
  },
  buton: {
    backgroundColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.three,
    marginTop: Spacing.one,
  },
  ikincil: {
    borderWidth: 1,
    borderColor: Palette.lacivert,
    borderRadius: Radius.m,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.three,
  },
  pressed: {
    opacity: 0.85,
  },
});
