import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/app-text';
import { PencereBaslik, PencereDugmeler } from '@/components/yeni-ui/pencere';
import { MaxContentWidth, Palette, Radius, Spacing } from '@/constants/theme';
import { useAuth } from '@/lib/auth-context';
import { internetKapisiAcikMi, internetKapisiTazele, kapiKontrol, type KapiSonuc } from '@/lib/internet-kapisi';
import { useUyelik } from '@/lib/uyelik-context';
import { useNewUIGiris } from '@/lib/yeni-ui';

/**
 * İNTERNET KAPISI ekranı. Uygulama ağacı SÖKÜLMEZ, üstü örtülür: bağlantı gelince kullanıcı çözdüğü
 * sorudan devam eder. Bayrak kapalıysa hiçbir şey çizmez (bkz. lib/internet-kapisi.ts).
 */
export function InternetKapisi() {
  const { kullanici } = useAuth();
  const { yenile } = useUyelik();
  const uid = kullanici?.id;
  const yeni = useNewUIGiris() === true;
  const [durum, setDurum] = useState<KapiSonuc | 'kontrol'>('acik');
  const [deniyor, setDeniyor] = useState(false);
  const surer = useRef(false);

  const denetle = useCallback(
    async (ilk: boolean): Promise<KapiSonuc | null> => {
      if (!uid || surer.current) return null;
      surer.current = true;
      try {
        if (await internetKapisiAcikMi(uid)) {
          if (ilk) setDurum('kontrol');
          const s = await kapiKontrol();
          setDurum(s);
          if (s === 'acik') void internetKapisiTazele(uid);
          return s;
        }
        setDurum('acik');
        void internetKapisiTazele(uid);
        return 'acik';
      } finally {
        surer.current = false;
      }
    },
    [uid],
  );

  useEffect(() => {
    if (!uid) {
      setDurum('acik');
      return;
    }
    void denetle(true);
    const sub = AppState.addEventListener('change', (d) => {
      if (d === 'active') void denetle(false);
    });
    return () => sub.remove();
  }, [uid, denetle]);

  // Kapı kapalıyken Android geri tuşu alttaki ekranı oynatmasın.
  useEffect(() => {
    if (durum === 'acik') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, [durum]);

  if (!uid || durum === 'acik') return null;

  const tekrar = async () => {
    if (deniyor) return;
    setDeniyor(true);
    const s = await denetle(false);
    setDeniyor(false);
    if (s === 'acik') void yenile(); // bağlantı geldi: üyelik de sunucudan yeniden okunsun
  };
  const baslik = durum === 'sunucu-yok' ? 'Sunucuya ulaşılamıyor' : 'İnternet bağlantısı yok';
  const metin =
    durum === 'sunucu-yok'
      ? 'İnternetin var ama Mevzu JSPS sunucusuna bağlanamadık. Biraz sonra tekrar dene.'
      : 'Mevzu JSPS internet bağlantısıyla çalışır. Wi-Fi ya da mobil verini açıp tekrar dene. Kaldığın yerden devam edersin.';

  return (
    <View style={styles.kok} accessibilityViewIsModal>
      <StatusBar style="dark" />
      {durum === 'kontrol' ? (
        <ActivityIndicator size="large" color={Palette.altinKoyu} accessibilityLabel="Bağlantı kontrol ediliyor" />
      ) : yeni ? (
        <View style={styles.icerik}>
          <PencereBaslik ikon="wifi-off" baslik={baslik} metin={metin} />
          <PencereDugmeler ana={{ metin: deniyor ? 'Deneniyor…' : 'Tekrar dene', onPress: () => void tekrar(), ikon: 'refresh', yukleniyor: deniyor }} />
        </View>
      ) : (
        <View style={styles.icerik}>
          <MaterialCommunityIcons name="wifi-off" size={48} color={Palette.lacivert} />
          <AppText variant="baslik" bold color="lacivert" style={styles.orta}>
            {baslik}
          </AppText>
          <AppText variant="govde" color="anaMetin" style={styles.orta}>
            {metin}
          </AppText>
          <Pressable accessibilityRole="button" disabled={deniyor} onPress={() => void tekrar()} style={({ pressed }) => [styles.btn, (pressed || deniyor) && styles.basili]}>
            <AppText variant="govde" color="beyaz" bold>
              {deniyor ? 'Deneniyor…' : 'Tekrar dene'}
            </AppText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { ...StyleSheet.absoluteFillObject, zIndex: 100, elevation: 100, backgroundColor: Palette.kremZemin, alignItems: 'center', justifyContent: 'center' },
  icerik: { width: '100%', maxWidth: MaxContentWidth, alignItems: 'center', gap: Spacing.three, padding: Spacing.four },
  orta: { textAlign: 'center' },
  btn: { alignSelf: 'stretch', alignItems: 'center', backgroundColor: Palette.lacivert, borderRadius: Radius.m, paddingVertical: Spacing.three, marginTop: Spacing.two },
  basili: { opacity: 0.8 },
});
