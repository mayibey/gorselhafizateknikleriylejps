/**
 * YENİ AÇIK TEMA — Arama (16 Ara 2026, B seçeneği: tek satır süzgeç + tek parça sonuç listesi).
 * Yalnız görünüm; arama, kilit ve indirme kapısı (tabs)/ara.tsx'te.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, FlatList, StyleSheet, TextInput, View } from 'react-native';

import type { LawWithCount } from '@/db/schema';
import { trKucuk, type AramaSonuc } from '@/lib/ara';
import { o } from '@/lib/ekran-olcek';
import { maddeEtiket } from '@/lib/madde-etiket';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { Bolum, BosDurum, YeniSayfa, type IkonAdi } from './parcalar';

export type YeniAramaProps = {
  onGeri?: () => void;
  sorgu: string;
  onSorgu: (t: string) => void;
  suzgecler: { k: string | null; ad: string }[];
  suzgec: string | null;
  onSuzgec: (k: string | null) => void;
  durum: 'hata' | 'yukleniyor' | 'oneri' | 'sonuc';
  onTekrar: () => void;
  sonAramalar: string[];
  onTemizle: () => void;
  ornekler: string[];
  kanunlar: { id: number; kisa: string; ad: string }[];
  kanunEs: LawWithCount[];
  onKanun: (id: number) => void;
  sonuclar: AramaSonuc[];
  kilitliMi: (s: AramaSonuc) => boolean;
  onAc: (s: AramaSonuc) => void;
};

export function YeniArama(a: YeniAramaProps) {
  return (
    <YeniSayfa
      baslik="Ara"
      onGeri={a.onGeri}
      kaydir={false}
      sabitUst={
        <>
          <View style={s.kutu}>
            <MaterialCommunityIcons name="magnify" size={o(23)} color={R.yesilKoyu} />
            <TextInput
              value={a.sorgu}
              onChangeText={a.onSorgu}
              placeholder="Kanun, madde veya kelime"
              placeholderTextColor="#8C8676"
              accessibilityLabel="Arama kutusu"
              style={[s.girdi, { fontSize: o(17) }]}
              autoFocus={!a.sorgu}
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
            />
            {a.sorgu.length > 0 ? (
              <Pressable onPress={() => a.onSorgu('')} hitSlop={12} accessibilityRole="button" accessibilityLabel="Yazıyı sil">
                <MaterialCommunityIcons name="close-circle" size={o(21)} color={R.soluk} />
              </Pressable>
            ) : null}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.suzgecKap} contentContainerStyle={s.suzgecler}>
            {a.suzgecler.map((x) => {
              const secili = a.suzgec === x.k;
              return (
                <Bas
                  key={x.ad}
                  onPress={() => a.onSuzgec(x.k)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: secili }}
                  accessibilityLabel={x.ad}
                  style={[s.suzgec, secili && s.suzgecSecili]}>
                  <Yazi boyut={13.5} agirlik="kalin" renk={secili ? R.beyaz : R.yesilKoyu}>
                    {x.ad}
                  </Yazi>
                </Bas>
              );
            })}
          </ScrollView>
        </>
      }>
      {a.durum === 'hata' ? (
        <DurumKart hata onTekrar={a.onTekrar} />
      ) : a.durum === 'yukleniyor' ? (
        <DurumKart />
      ) : a.durum === 'oneri' ? (
        <Oneriler {...a} />
      ) : a.sonuclar.length === 0 && a.kanunEs.length === 0 ? (
        <BosDurum
          ikon="magnify-close"
          baslik="Sonuç yok"
          metin={`"${a.sorgu.trim()}" bulunamadı. Daha kısa yazmayı dene.`}
          dugme={a.suzgec ? { metin: 'Her yerde ara', onPress: () => a.onSuzgec(null) } : undefined}
        />
      ) : (
        <FlatList
          data={a.sonuclar}
          keyExtractor={(x) => `${x.lawId}-${x.maddeNo}`}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          style={s.tasma}
          contentContainerStyle={s.liste}
          ListHeaderComponent={
            <View style={s.listeUst}>
              {a.kanunEs.map((l) => (
                <Bas key={l.id} onPress={() => a.onKanun(l.id)} accessibilityRole="button" accessibilityLabel={`${l.ad}, kanunun sayfasını aç`} style={s.kanun}>
                  <View style={s.esnek}>
                    <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={2}>
                      {l.ad}
                    </Yazi>
                    <Yazi boyut={12.5} renk={R.soluk}>
                      Kanunun sayfasını aç
                    </Yazi>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={o(23)} color={R.yesilKoyu} />
                </Bas>
              ))}
              <Yazi boyut={14} agirlik="kalin" renk={R.yesilKoyu}>
                {a.sonuclar.length > 0 ? `${a.sonuclar.length} madde bulundu` : 'Maddelerde sonuç yok'}
              </Yazi>
            </View>
          }
          renderItem={({ item, index }) => (
            <SonucSatiri
              x={item}
              q={a.sorgu.trim()}
              kilitli={a.kilitliMi(item)}
              ilk={index === 0}
              son={index === a.sonuclar.length - 1}
              onPress={() => a.onAc(item)}
            />
          )}
        />
      )}
    </YeniSayfa>
  );
}

function Oneriler(a: YeniAramaProps) {
  return (
    <ScrollView style={s.tasma} contentContainerStyle={s.oneri} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      {a.sonAramalar.length > 0 ? (
        <>
          <Bolum
            ad="Son aramaların"
            sag={
              <Pressable onPress={a.onTemizle} hitSlop={12} accessibilityRole="button" accessibilityLabel="Son aramaları temizle">
                <Yazi boyut={13.5} agirlik="kalin" renk={R.kirmiziKoyu}>
                  Temizle
                </Yazi>
              </Pressable>
            }
          />
          <Kelimeler liste={a.sonAramalar} onSec={a.onSorgu} ikon="history" />
        </>
      ) : null}
      <Bolum ad="Örnek aramalar" />
      <Kelimeler liste={a.ornekler} onSec={a.onSorgu} />
      <Bolum ad="Doğrudan kanuna git" />
      <View style={s.kanunlar}>
        {a.kanunlar.map((l, i) => (
          <Bas key={l.id} onPress={() => a.onKanun(l.id)} accessibilityRole="button" accessibilityLabel={l.ad} style={[s.kanunSatir, i === a.kanunlar.length - 1 && s.sonSatir]}>
            <View style={s.esnek}>
              <Yazi boyut={15} agirlik="kalin" renk={R.yesilKoyu}>
                {l.kisa}
              </Yazi>
              <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1}>
                {l.ad}
              </Yazi>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={o(22)} color={R.soluk} />
          </Bas>
        ))}
      </View>
    </ScrollView>
  );
}

function Kelimeler({ liste, onSec, ikon }: { liste: string[]; onSec: (t: string) => void; ikon?: IkonAdi }) {
  return (
    <View style={s.kelimeler}>
      {liste.map((k) => (
        <Bas key={k} onPress={() => onSec(k)} accessibilityRole="button" accessibilityLabel={`${k} ara`} style={s.kelime}>
          {ikon ? <MaterialCommunityIcons name={ikon} size={o(16)} color={R.soluk} /> : null}
          <Yazi boyut={14} agirlik="yari" renk={R.metin}>
            {k}
          </Yazi>
        </Bas>
      ))}
    </View>
  );
}

/** Kilitli kanunda madde metni GÖSTERİLMEZ (ücretli içerik); yalnız başlık ve kilit. */
function SonucSatiri({ x, q, kilitli, ilk, son, onPress }: { x: AramaSonuc; q: string; kilitli: boolean; ilk: boolean; son: boolean; onPress: () => void }) {
  const ad = maddeEtiket(x.maddeNo, x.baslik).replace(' — ', ', ');
  return (
    <Bas
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${ad}, ${x.kanun}${kilitli ? ', Tam Erişim ile açılır' : ''}`}
      style={[s.sonuc, ilk && s.ilk, son && s.son]}>
      <View style={s.esnek}>
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
          {ad}
        </Yazi>
        <Yazi boyut={12.5} agirlik="yari" renk={R.soluk} numberOfLines={1}>
          {x.kanun}
        </Yazi>
        {kilitli ? (
          <Yazi boyut={13.5} agirlik="yari" renk={R.altinKoyu} style={s.parca}>
            Tam Erişim ile açılır
          </Yazi>
        ) : (
          <Parca metin={x.snippet} q={q} />
        )}
      </View>
      {kilitli ? <MaterialCommunityIcons name="lock" size={o(19)} color={R.altin} /> : null}
    </Bas>
  );
}

/** Metin parçası; aranan kelime altın zeminle işaretlenir (Türkçe harf duyarlı). */
function Parca({ metin, q }: { metin: string; q: string }) {
  const aranan = trKucuk(q);
  const kucuk = trKucuk(metin);
  const parcalar: { t: string; v: boolean }[] = [];
  let i = 0;
  while (aranan && i < metin.length) {
    const n = kucuk.indexOf(aranan, i);
    if (n === -1) break;
    if (n > i) parcalar.push({ t: metin.slice(i, n), v: false });
    parcalar.push({ t: metin.slice(n, n + q.length), v: true });
    i = n + q.length;
  }
  if (i < metin.length) parcalar.push({ t: metin.slice(i), v: false });
  return (
    <Yazi boyut={14} renk={R.metin} style={s.parca}>
      {parcalar.map((x, k) =>
        x.v ? (
          <Yazi key={k} boyut={14} agirlik="kalin" renk={R.yesilKoyu} style={s.isaret}>
            {x.t}
          </Yazi>
        ) : (
          x.t
        ),
      )}
    </Yazi>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  kutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 54,
    paddingHorizontal: 15,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: R.yesilKoyu,
    backgroundColor: R.kart,
  },
  girdi: { flex: 1, fontFamily: 'Inter_700Bold', color: R.metin, paddingVertical: 10, outlineWidth: 0 },
  suzgecKap: { flexGrow: 0, marginHorizontal: -16 },
  suzgecler: { gap: 7, paddingHorizontal: 16 },
  suzgec: { minHeight: 40, paddingHorizontal: 13, borderRadius: 20, justifyContent: 'center', borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
  suzgecSecili: { backgroundColor: R.yesilKoyu, borderColor: R.yesilKoyu },

  tasma: { flex: 1, marginHorizontal: -16 },
  liste: { paddingHorizontal: 16, paddingBottom: 30 },
  listeUst: { gap: 10, paddingBottom: 10 },
  kanun: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: R.sariKenar,
    backgroundColor: R.sari,
  },
  sonuc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: R.kart,
    borderColor: R.kenar,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  ilk: { borderTopWidth: 1, borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  son: { borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  parca: { marginTop: 4 },
  isaret: { backgroundColor: R.altinZemin },

  oneri: { gap: 10, paddingHorizontal: 16, paddingBottom: 30 },
  kelimeler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  kelime: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 42, paddingHorizontal: 15, borderRadius: 21, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
  kanunlar: { paddingHorizontal: 15, borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  kanunSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 58, borderBottomWidth: 1, borderBottomColor: R.kenar },
  sonSatir: { borderBottomWidth: 0 },
});
