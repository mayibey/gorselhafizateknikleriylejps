/**
 * YENİ AÇIK TEMA — Kanunun içi (15 Ara 2026, başkan A seçeneğini seçti): maddeler kıvrılan bir yol
 * üzerinde, 1. madde en altta. Üstte kanun adı + ilerleme + "Maddeye git", altta sıradaki madde.
 * Maddeler kilitli DEĞİLDİR: çalışılmamış olana da basılabilir, o yüzden kilit simgesi yok.
 * Yol SATIR SATIR çizilir (FlatList): tek büyük çizim Android'in 100 MB sınırını aşıyordu (patika.tsx).
 * Veri, kilit ve indirme kuralları app/patika.tsx'te.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FlatList, Modal, Platform, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { MaxContentWidth } from '@/constants/theme';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import { kisaAd } from '@/lib/kanun-adi';

import { Bas, R, Yazi, golge } from './ortak';
import { KenarGeri } from './kenar-geri';

export type YolMadde = {
  id: number;
  /** "Madde 38", "Madde Ek 1" ya da "Özet". */
  etiket: string;
  /** Dairenin içine yazılan kısa numara; yoksa simge çizilir. */
  no: string | null;
  baslik: string | null;
  calisilan: number;
  toplam: number;
};

const ZEMIN = require('../../../assets/images/patika-arkaplan.png');
/** Dairelerin yatay yeri (genişliğe oran): sağa sola kıvrılır, sağında başlığa yer kalır. */
const DALGA = [0.14, 0.28, 0.42, 0.28];
const xOran = (i: number) => DALGA[i % DALGA.length];

/** İki daire arasındaki S eğrisinin bu satıra düşen yarısı (satır sınırında x ortada birleşir). */
function yarimYol(x0: number, x1: number, H: number, yukari: boolean): string {
  const y = (v: number) => (yukari ? v : H - v);
  return `M ${x0} ${H / 2} C ${x0} ${y(H / 4)}, ${(3 * x0 + x1) / 4} ${y(H / 8)}, ${(x0 + x1) / 2} ${y(0)}`;
}

const Satir = memo(function Satir({
  m,
  i,
  son,
  aktifIndex,
  en,
  boy,
  onBas,
}: {
  m: YolMadde;
  i: number;
  son: boolean;
  aktifIndex: number;
  en: number;
  boy: number;
  onBas: (id: number) => void;
}) {
  const aktif = i === aktifIndex;
  const tamam = m.toplam > 0 && m.calisilan >= m.toplam;
  const x = xOran(i) * en;
  const cap = o(aktif ? 76 : 56);
  const gecildi = (j: number) => aktifIndex === -1 || j <= aktifIndex;
  const cizgi = (d: string, gecti: boolean) => (
    <Path
      d={d}
      fill="none"
      stroke={gecti ? R.altin : '#CDBF9E'}
      strokeWidth={o(gecti ? 3.5 : 2.5)}
      strokeDasharray={`${o(9)} ${o(7)}`}
      strokeLinecap="round"
    />
  );
  return (
    <View style={{ height: boy, width: en }}>
      <Svg width={en} height={boy} style={StyleSheet.absoluteFill} pointerEvents="none">
        {son ? null : cizgi(yarimYol(x, xOran(i + 1) * en, boy, true), gecildi(i + 1))}
        {i === 0 ? null : cizgi(yarimYol(x, xOran(i - 1) * en, boy, false), gecildi(i))}
      </Svg>
      <Bas
        onPress={() => {
          hafifDokun();
          onBas(m.id);
        }}
        accessibilityRole="button"
        accessibilityLabel={`${m.etiket}${m.baslik ? `, ${m.baslik}` : ''}, ${tamam ? 'çalışıldı' : aktif ? 'sıradaki' : 'çalışılmadı'}`}
        style={[s.durak, { left: x - cap / 2, maxWidth: en - x + cap / 2 }]}>
        <View
          style={[
            s.daire,
            { width: cap, height: cap, borderRadius: cap / 2 },
            tamam && s.daireTamam,
            aktif && s.daireAktif,
          ]}>
          {m.no ? (
            <Yazi
              boyut={aktif ? (m.no.length > 3 ? 17 : 24) : m.no.length > 3 ? 12.5 : 17}
              agirlik="cokKalin"
              renk={tamam ? R.beyaz : aktif ? R.yesilKoyu : R.metin}
              numberOfLines={1}>
              {m.no}
            </Yazi>
          ) : (
            <MaterialCommunityIcons name="text-box-outline" size={aktif ? 30 : 23} color={tamam ? R.beyaz : R.metin} />
          )}
          {tamam ? (
            <View style={s.tik}>
              <MaterialCommunityIcons name="check-bold" size={12} color={R.yesilKoyu} />
            </View>
          ) : null}
        </View>
        <View style={[s.etiket, aktif && s.etiketAktif]}>
          <Yazi boyut={aktif ? 15 : 13.5} agirlik={aktif ? 'cokKalin' : 'yari'} numberOfLines={aktif ? 3 : 2}>
            {m.baslik ?? m.etiket}
          </Yazi>
          {!tamam && m.calisilan > 0 ? (
            <Yazi boyut={11.5} renk={R.soluk}>
              {m.calisilan}/{m.toplam} kart
            </Yazi>
          ) : null}
        </View>
      </Bas>
    </View>
  );
});

/** "Maddeye git": numara ya da kelimeyle ara, dokununca kart açılır. */
function MaddeListesi({ acik, maddeler, onSec, onKapat }: { acik: boolean; maddeler: YolMadde[]; onSec: (id: number) => void; onKapat: () => void }) {
  const [ara, setAra] = useState('');
  const liste = useMemo(() => {
    const q = ara.trim().toLocaleLowerCase('tr');
    if (!q) return maddeler;
    if (/^\d+$/.test(q)) return maddeler.filter((m) => m.no?.split(/[ /]/).some((p) => p.startsWith(q)));
    return maddeler.filter((m) => `${m.etiket} ${m.baslik ?? ''}`.toLocaleLowerCase('tr').includes(q));
  }, [ara, maddeler]);
  const kapat = () => {
    setAra('');
    onKapat();
  };
  return (
    <Modal supportedOrientations={['portrait', 'landscape']} visible={acik} animationType="slide" onRequestClose={kapat}>
      <SafeAreaProvider>
        <KenarGeri onGeri={kapat}>
        <SafeAreaView style={s.ekran}>
          <View style={s.govde}>
            <View style={s.ust}>
              <Bas onPress={kapat} hitSlop={8} accessibilityRole="button" accessibilityLabel="Geri" style={s.yuvarlak}>
                <MaterialCommunityIcons name="chevron-left" size={26} color={R.yesilKoyu} />
              </Bas>
              <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} style={s.esnek} accessibilityRole="header">
                Maddeye git
              </Yazi>
            </View>
            <View style={s.aramaKap}>
              <MaterialCommunityIcons name="magnify" size={20} color={R.soluk} />
              <TextInput
                value={ara}
                onChangeText={setAra}
                placeholder="Madde numarası ya da konu yaz"
                placeholderTextColor={R.soluk}
                style={s.arama}
                returnKeyType="search"
                autoCorrect={false}
              />
            </View>
            <FlatList
              data={liste}
              keyExtractor={(m) => String(m.id)}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={s.listeIc}
              ListEmptyComponent={
                <Yazi boyut={14} renk={R.soluk} style={s.bos}>
                  Bu aramaya uyan madde yok.
                </Yazi>
              }
              renderItem={({ item: m }) => {
                const tamam = m.toplam > 0 && m.calisilan >= m.toplam;
                return (
                  <Bas
                    onPress={() => {
                      hafifDokun();
                      kapat();
                      onSec(m.id);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={`${m.etiket}${m.baslik ? `, ${m.baslik}` : ''}`}
                    style={s.listeSatir}>
                    <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu} style={s.listeNo} numberOfLines={1}>
                      {m.etiket}
                    </Yazi>
                    <Yazi boyut={14} style={s.esnek} numberOfLines={2}>
                      {m.baslik ?? ''}
                    </Yazi>
                    <MaterialCommunityIcons
                      name={tamam ? 'check-circle' : 'chevron-right'}
                      size={20}
                      color={tamam ? R.yesil : R.metin}
                    />
                  </Bas>
                );
              }}
            />
          </View>
        </SafeAreaView>
        </KenarGeri>
      </SafeAreaProvider>
    </Modal>
  );
}

export function YeniKanunYolu({
  kanunAd,
  maddeler,
  aktifIndex,
  onGeri,
  onMadde,
  children,
}: {
  kanunAd: string | null;
  /** null = liste yerine `children` gösterilir (kilitli, yükleniyor, hata). */
  maddeler: YolMadde[] | null;
  /** Sıradaki (bitmemiş ilk) madde; -1 = hepsi çalışıldı. */
  aktifIndex: number;
  onGeri: () => void;
  onMadde: (id: number) => void;
  children?: ReactNode;
}) {
  const [kap, setKap] = useState({ en: 0, boy: 0 });
  const [listeAcik, setListeAcik] = useState(false);
  const yol = useRef<FlatList<YolMadde>>(null);
  const n = maddeler?.length ?? 0;
  const satirBoy = o(98);
  const ters = useMemo(() => (maddeler ? [...maddeler].reverse() : []), [maddeler]);
  // Sıradaki madde ekranın biraz altında dursun: üstünde gidilecek yol görünsün.
  const hedef = Math.max(0, (n - 1 - (aktifIndex >= 0 ? aktifIndex : n - 1)) * satirBoy + satirBoy / 2 - kap.boy * 0.58);
  // Geçişli kaydırma yalnız ekrana dönüldüğünde sıradaki madde değiştiyse; ilk yerleşim hazır gelir.
  const onceki = useRef<number | null>(null);
  // İlk konum dondurulur: contentOffset sonradan değişirse iPhone geçişsiz sıçrıyor.
  const ilkHedef = useRef<number | null>(null);
  if (ilkHedef.current === null && kap.boy > 0 && n > 0) ilkHedef.current = hedef;
  useEffect(() => {
    if (kap.boy === 0 || n === 0) return;
    if (onceki.current !== null && onceki.current !== aktifIndex) yol.current?.scrollToOffset({ offset: hedef, animated: true });
    onceki.current = aktifIndex;
  }, [aktifIndex, hedef, kap.boy, n]);

  const basRef = useRef(onMadde);
  basRef.current = onMadde;
  const bas = useCallback((id: number) => basRef.current(id), []);

  const calisilan = maddeler?.reduce((a, m) => a + m.calisilan, 0) ?? 0;
  const toplam = maddeler?.reduce((a, m) => a + m.toplam, 0) ?? 0;
  const yuzde = toplam > 0 ? Math.floor((calisilan / toplam) * 100) : 0;
  const kanunNo = kanunAd?.match(/^(\d+)\s+sayılı/i)?.[1];
  const siradaki = maddeler && n > 0 ? maddeler[aktifIndex >= 0 ? aktifIndex : 0] : null;

  return (
    <SafeAreaView style={s.ekran} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="dark" />
      <Image source={ZEMIN} style={StyleSheet.absoluteFill} contentFit="cover" pointerEvents="none" />
      <View style={s.govde}>
        <View style={s.ust}>
          <Bas onPress={onGeri} hitSlop={8} accessibilityRole="button" accessibilityLabel="Geri" style={s.yuvarlak}>
            <MaterialCommunityIcons name="chevron-left" size={26} color={R.yesilKoyu} />
          </Bas>
          <View style={s.esnek}>
            <Yazi boyut={19} agirlik="serif" renk={R.yesilKoyu} numberOfLines={2} accessibilityRole="header">
              {kisaAd(kanunAd ?? '')}
            </Yazi>
            {maddeler ? (
              <Yazi boyut={13} renk={R.soluk} numberOfLines={1}>
                {kanunNo ? `${kanunNo} sayılı, ` : ''}
                {calisilan}/{toplam} kart
              </Yazi>
            ) : null}
          </View>
          {n > 1 ? (
            <Bas
              onPress={() => {
                hafifDokun();
                setListeAcik(true);
              }}
              accessibilityRole="button"
              accessibilityLabel="Maddeye git"
              style={s.git}>
              <MaterialCommunityIcons name="magnify" size={17} color={R.yesilKoyu} />
              <Yazi boyut={13} agirlik="kalin" renk={R.yesilKoyu}>
                Maddeye git
              </Yazi>
            </Bas>
          ) : null}
        </View>
        {maddeler ? (
          <View style={s.iz}>
            <View style={[s.dolu, { width: `${yuzde}%` }]} />
          </View>
        ) : null}

        <View
          style={s.esnek}
          onLayout={(e) => {
            const { width, height } = e.nativeEvent.layout;
            if (Math.abs(width - kap.en) > 1 || Math.abs(height - kap.boy) > 1) setKap({ en: width, boy: height });
          }}>
          {!maddeler ? (
            <View style={s.ara}>{children}</View>
          ) : kap.boy > 0 ? (
            <FlatList
              key={Math.round(kap.en)}
              ref={yol}
              data={ters}
              keyExtractor={(m) => String(m.id)}
              getItemLayout={(_, i) => ({ length: satirBoy, offset: satirBoy * i, index: i })}
              contentOffset={{ x: 0, y: ilkHedef.current ?? 0 }}
              onLayout={Platform.OS === 'ios' ? undefined : () => yol.current?.scrollToOffset({ offset: hedef, animated: false })}
              initialNumToRender={12}
              windowSize={7}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={n * satirBoy < kap.boy ? s.kisaYol : undefined}
              renderItem={({ item, index }) => {
                const i = n - 1 - index;
                return <Satir m={item} i={i} son={i === n - 1} aktifIndex={aktifIndex} en={kap.en} boy={satirBoy} onBas={bas} />;
              }}
            />
          ) : null}
        </View>

        {siradaki ? (
          <Bas
            onPress={() => {
              hafifDokun();
              onMadde(siradaki.id);
            }}
            accessibilityRole="button"
            style={s.devam}>
            <MaterialCommunityIcons name={aktifIndex >= 0 ? 'play' : 'restart'} size={22} color={R.beyaz} />
            <Yazi boyut={16.5} agirlik="kalin" renk={R.beyaz} numberOfLines={1}>
              {aktifIndex < 0
                ? 'Hepsi bitti, baştan tekrar et'
                : `${siradaki.etiket} ile ${calisilan > 0 ? 'devam et' : 'başla'}`}
            </Yazi>
          </Bas>
        ) : null}
      </View>
      {maddeler ? <MaddeListesi acik={listeAcik} maddeler={maddeler} onSec={onMadde} onKapat={() => setListeAcik(false)} /> : null}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: R.krem, alignItems: 'center' },
  govde: { flex: 1, width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: 16, paddingTop: 8 },
  esnek: { flex: 1 },
  ust: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  yuvarlak: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  git: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.altin,
  },
  iz: { height: 7, borderRadius: 4, backgroundColor: R.iz, overflow: 'hidden', marginTop: 10 },
  dolu: { height: '100%', borderRadius: 4, backgroundColor: R.yesil },
  ara: { paddingTop: 16 },
  kisaYol: { flexGrow: 1, justifyContent: 'flex-end' },
  durak: { position: 'absolute', top: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', gap: 8 },
  daire: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFE6D2',
    borderWidth: 2,
    borderColor: '#D3C6A6',
    ...golge,
  },
  daireTamam: { backgroundColor: R.yesilKoyu, borderColor: R.yesil },
  daireAktif: { backgroundColor: '#F3D57A', borderWidth: 4, borderColor: R.altin },
  tik: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E9C35A',
    borderWidth: 1.5,
    borderColor: R.kart,
  },
  etiket: {
    flexShrink: 1,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  etiketAktif: { borderColor: R.altin, borderWidth: 1.5, paddingVertical: 9 },
  devam: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 54,
    marginTop: 8,
    marginBottom: 10,
    borderRadius: 18,
    backgroundColor: R.yesilKoyu,
  },
  aramaKap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 48,
    paddingHorizontal: 14,
    marginVertical: 10,
    borderRadius: 16,
    backgroundColor: R.kart,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  arama: { flex: 1, fontSize: 15, color: R.metin, fontFamily: 'Inter_500Medium', height: '100%' },
  listeIc: { paddingBottom: 24 },
  bos: { paddingVertical: 20, textAlign: 'center' },
  listeSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: R.kenar,
  },
  listeNo: { width: 96 },
});
