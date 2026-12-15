import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Palette, Spacing } from '@/constants/theme';
import { useNewUI } from '@/lib/yeni-ui';

/** Ortalı, tema renkli yükleme göstergesi (+ opsiyonel metin). Tüm ekranlar bunu kullanır. */
export function Loading({ metin }: { metin?: string }) {
  const yeniUI = useNewUI();
  return (
    <View style={styles.center}>
      <ActivityIndicator color={yeniUI ? '#1F6B43' : Palette.lacivert} />
      {metin ? (
        <AppText variant="kucuk" color="solukMetin">
          {metin}
        </AppText>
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
    minHeight: 200,
  },
});
