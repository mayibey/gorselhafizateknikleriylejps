/**
 * İNDİRME KAPISI — "çalışmaya başlamadan önce bu kanun inmiş mi?" (başkan, 23 Ağu 2026).
 *
 * NEDEN: içerik gömülü değil; kanun indirilmemişse kart görselleri ve sesleri TEK TEK
 * sunucudan akıtılıyor. Bu hem sesin kesilmesine hem (hızlı kart geçişinde) donmaya yol
 * açıyordu. Günün Maddesi ve Arama'da bu kapı ZATEN vardı; Mevzuat'ın "Çalış" düğmesinde
 * ve Patika'da YOKTU — asıl giriş noktaları onlar. Burada ortak hâle getirildi.
 *
 * Kullanım:
 *   const { kapidanGec, IndirModal } = useIndirKapisi();
 *   <Pressable onPress={() => kapidanGec(law.id, lawAdi, () => router.push(...))} />
 *   ...
 *   <IndirModal />
 *
 * Davranış: inmişse doğrudan açar. İnmemişse boyutu söyleyip sorar —
 * "İndir ve aç" (yüzdeli modal, bitince açar) · "Vazgeç". Akıtarak çalışma seçeneği
 * KALDIRILDI (23 Ağu): donmaya ve seslerin kesilmesine yol açıyordu.
 * İndirme desteklenmiyorsa/uzak içerik kapalıysa hiç sormaz, doğrudan açar.
 */
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { LAW_KLASOR } from '@/db/seed';
import { IndirIniyorPenceresi, IndirSorPenceresi } from '@/components/yeni-ui/pencereler';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useNewUI } from '@/lib/yeni-ui';
import { Palette, Radius, Spacing } from '@/constants/theme';
import { ICERIK_TABANI } from '@/constants/config';
import {
  boyutMetni,
  indirmeDestekli,
  indirmeDurumuAl,
  indirmeDinle,
  kanunIndirBaslat,
  kanunIndirilmisMi,
  kanunTahminiBoyut,
} from '@/lib/indirme';

type Durum = 'kapali' | 'sor' | 'iniyor' | 'hata';

export function useIndirKapisi() {
  const [durum, setDurum] = useState<Durum>('kapali');
  const [yuzde, setYuzde] = useState(0);
  const [ad, setAd] = useState('');
  // Kullanıcı "arka planda indir" derse niyet düşer; indirme bitince ekran AÇILMAZ.
  const niyetRef = useRef<(() => void) | null>(null);
  const klasorRef = useRef<string>('');
  const arka = useKisiselOzellik('indirme-arka');
  // YENİ AÇIK TEMA: soru da uygulamanın kendi penceresiyle sorulur (eski temada sistem uyarısı aynen).
  const yeni = useNewUI();
  const sorRef = useRef<{ klasor: string; lawAdi: string; boyut: string; ac: () => void } | null>(null);

  const indirVeAc = useCallback((klasor: string, lawAdi: string, ac: () => void) => {
    niyetRef.current = ac;
    klasorRef.current = klasor;
    setAd(lawAdi);
    setYuzde(indirmeDurumuAl(klasor)?.yuzde ?? 0);
    setDurum('iniyor');
    const birak = indirmeDinle(klasor, () => setYuzde(indirmeDurumuAl(klasor)?.yuzde ?? 0));
    kanunIndirBaslat(klasor).then(
      () => {
        birak();
        const devam = niyetRef.current;
        niyetRef.current = null;
        setDurum('kapali');
        devam?.();
      },
      () => {
        birak();
        if (niyetRef.current) setDurum('hata');
      },
    );
  }, []);

  /** Kanun inmemişse sor; inmişse (ya da indirme desteklenmiyorsa) doğrudan aç. */
  const kapidanGec = useCallback(
    (lawId: number, lawAdi: string, ac: () => void) => {
      const klasor = LAW_KLASOR[lawId];
      if (!klasor || !indirmeDestekli || !ICERIK_TABANI || kanunIndirilmisMi(klasor)) {
        ac();
        return;
      }
      const boyut = boyutMetni(kanunTahminiBoyut(klasor));
      if (yeni) {
        sorRef.current = { klasor, lawAdi, boyut, ac };
        setAd(lawAdi);
        setDurum('sor');
        return;
      }
      // Başkan (23 Ağu): "'indirmeden devam' ne alaka, indirsin." Akıtarak çalışmak
      // donmaya ve seslerin kesilmesine yol açıyordu (Bünyamin vakası) — o seçenek
      // kaldırıldı: ya indirilir ya vazgeçilir.
      Alert.alert(
        'Bu kanun henüz inmedi',
        `${lawAdi} içeriği (görseller + sesli anlatım, ${boyut}) telefonunda yok.\n\n`
          + 'İndirince kartlar anında açılır ve sesler kesilmez.',
        [
          { text: 'Vazgeç', style: 'cancel' },
          { text: `İndir (${boyut})`, onPress: () => indirVeAc(klasor, lawAdi, ac) },
        ],
      );
    },
    [indirVeAc, yeni],
  );

  const kapat = useCallback(() => {
    niyetRef.current = null; // indirme arka planda sürer, ekran açılmaz
    setDurum('kapali');
  }, []);

  const IndirModal = useCallback(
    () =>
      yeni ? (
        durum === 'sor' && sorRef.current ? (
          <IndirSorPenceresi
            ad={sorRef.current.lawAdi}
            boyut={sorRef.current.boyut}
            onVazgec={() => {
              sorRef.current = null;
              setDurum('kapali');
            }}
            onIndir={() => {
              const b = sorRef.current;
              sorRef.current = null;
              if (b) indirVeAc(b.klasor, b.lawAdi, b.ac);
            }}
          />
        ) : (
          <IndirIniyorPenceresi
            acik={durum === 'iniyor' || durum === 'hata'}
            hata={durum === 'hata'}
            ad={ad}
            yuzde={yuzde}
            arka={!!arka}
            onArka={kapat}
            onKapat={kapat}
            onTekrar={() => indirVeAc(klasorRef.current, ad, niyetRef.current ?? (() => {}))}
          />
        )
      ) : (
      <Modal supportedOrientations={['portrait', 'landscape']} visible={durum !== 'kapali'} transparent animationType="fade" onRequestClose={kapat}>
        <View style={st.perde}>
          <View style={st.kutu}>
            {durum === 'hata' ? (
              <>
                <AppText variant="govde" bold color="kirmizi" style={st.ortali}>
                  İndirme tamamlanamadı
                </AppText>
                <AppText variant="kucuk" color="solukMetin" style={st.ortali}>
                  Bağlantını kontrol edip tekrar dene.
                </AppText>
                <Pressable
                  style={({ pressed }) => [st.btn, pressed && st.basili]}
                  onPress={() => indirVeAc(klasorRef.current, ad, niyetRef.current ?? (() => {}))}>
                  <AppText variant="kucuk" bold color="beyaz">Tekrar dene</AppText>
                </Pressable>
                <Pressable style={({ pressed }) => [st.btnIkincil, pressed && st.basili]} onPress={kapat}>
                  <AppText variant="kucuk" bold color="lacivert">Kapat</AppText>
                </Pressable>
              </>
            ) : (
              <>
                <ActivityIndicator size="large" color={Palette.lacivert} />
                <AppText variant="govde" bold color="lacivert" style={st.ortali}>
                  İndiriliyor… %{yuzde}
                </AppText>
                <AppText variant="kucuk" color="solukMetin" numberOfLines={2} style={st.ortali}>
                  {ad} indiriliyor. Bitince çalışma ekranı otomatik açılacak.
                </AppText>
                <View style={st.bar}>
                  <View style={[st.barDolu, { width: `${yuzde}%` }]} />
                </View>
                <AppText variant="kucuk" color="solukMetin" style={st.ortali}>
                  {arka
                    ? 'Başka uygulamaya geçebilirsin, indirme arka planda sürer.'
                    : 'Uygulamadan çıkarsan indirme durur, geri dönünce kaldığı yerden devam eder.'}
                </AppText>
                <Pressable style={({ pressed }) => [st.btnIkincil, pressed && st.basili]} onPress={kapat}>
                  <AppText variant="kucuk" bold color="lacivert">Arka planda indir</AppText>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
      ),
    [durum, yuzde, ad, kapat, indirVeAc, arka, yeni],
  );

  return { kapidanGec, IndirModal };
}

const st = StyleSheet.create({
  perde: { flex: 1, backgroundColor: 'rgba(11,31,58,0.55)', alignItems: 'center', justifyContent: 'center', padding: Spacing.three },
  kutu: { width: '100%', maxWidth: 360, backgroundColor: Palette.kartKremi, borderRadius: Radius.l, padding: Spacing.three, gap: Spacing.two },
  ortali: { textAlign: 'center' },
  bar: { height: 8, borderRadius: 4, backgroundColor: Palette.ilerlemeTrack, overflow: 'hidden' },
  barDolu: { height: '100%', backgroundColor: Palette.altin },
  btn: { backgroundColor: Palette.lacivert, borderRadius: Radius.m, paddingVertical: 12, alignItems: 'center' },
  btnIkincil: { paddingVertical: 10, alignItems: 'center' },
  basili: { opacity: 0.75 },
});
