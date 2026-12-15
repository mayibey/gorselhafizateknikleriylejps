/**
 * YENİ AÇIK TEMA — Destek (16 Ara 2026, seçenek B): karşılıklı balonlar (kullanıcı sağda açık altın,
 * destek solda beyaz), balonda tarih, altta cevap kutusu. Veri ve gönderim `app/destek.tsx`'ten gelir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';
import type { DestekDurum, DestekMesaj, DestekTalebi } from '@/lib/destek';

import { Bas, DurumKart, R, Yazi } from './ortak';
import { BosDurum, Dugme, Girdi, Kart, YeniSayfa, type IkonAdi } from './parcalar';

export type DestekGoruntu = 'liste' | 'thread' | 'yeni';

const DURUM_AD: Record<DestekDurum, string> = { acik: 'Açık', cevaplandi: 'Cevaplandı', kapandi: 'Kapandı' };
const DURUM_IKON: Record<DestekDurum, IkonAdi> = { acik: 'clock-outline', cevaplandi: 'check', kapandi: 'lock-outline' };

/** ISO → "12 Aralık 14:30" (bu yıl) ya da "12 Aralık 2025 14:30". Hata olursa boş. */
function tarihKisa(iso: string): string {
  try {
    const d = new Date(iso);
    const buYil = d.getFullYear() === new Date().getFullYear();
    return d.toLocaleString('tr-TR', {
      day: 'numeric',
      month: 'long',
      ...(buYil ? {} : { year: 'numeric' as const }),
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function DurumCip({ durum }: { durum: DestekDurum }) {
  const acik = durum === 'acik';
  const bitti = durum === 'cevaplandi';
  const renk = acik ? R.altinKoyu : bitti ? R.yesil : R.soluk;
  return (
    <View
      style={[s.cip, acik && s.cipAcik, bitti && s.cipBitti]}
      accessible
      accessibilityLabel={`Durum: ${DURUM_AD[durum]}`}>
      <MaterialCommunityIcons name={DURUM_IKON[durum]} size={o(14)} color={renk} />
      <Yazi boyut={13} agirlik="kalin" renk={renk} numberOfLines={1}>
        {DURUM_AD[durum]}
      </Yazi>
    </View>
  );
}

type Props = {
  goruntu: DestekGoruntu;
  talepler: DestekTalebi[] | null;
  seciliTalep: DestekTalebi | null;
  mesajlar: DestekMesaj[] | null;
  onGeri: () => void;
  onYeni: () => void;
  onSec: (t: DestekTalebi) => void;
  /** Cevap gönder; hata olursa fırlatır. */
  onCevap: (metin: string) => Promise<void>;
  /** Yeni talep gönder; hata olursa fırlatır. */
  onTalep: (konu: string, mesaj: string) => Promise<void>;
};

export function YeniDestek(p: Props) {
  if (p.goruntu === 'yeni') return <YeniTalepSayfa onGeri={p.onGeri} onTalep={p.onTalep} />;
  if (p.goruntu === 'thread' && p.seciliTalep)
    return <YazismaSayfa talep={p.seciliTalep} mesajlar={p.mesajlar} onGeri={p.onGeri} onCevap={p.onCevap} />;
  return <ListeSayfa talepler={p.talepler} onGeri={p.onGeri} onYeni={p.onYeni} onSec={p.onSec} />;
}

function ListeSayfa({
  talepler,
  onGeri,
  onYeni,
  onSec,
}: {
  talepler: DestekTalebi[] | null;
  onGeri: () => void;
  onYeni: () => void;
  onSec: (t: DestekTalebi) => void;
}) {
  return (
    <YeniSayfa baslik="Destek" alt="Taleplerin" onGeri={onGeri}>
      <Dugme metin="Yeni talep" ikon="plus" onPress={onYeni} />
      {talepler === null ? (
        <DurumKart />
      ) : talepler.length === 0 ? (
        <BosDurum ikon="lifebuoy" baslik="Henüz talebin yok" metin="Bir sorun yaşarsan ya da önerin olursa Yeni talep ile bize yazabilirsin." />
      ) : (
        talepler.map((t) => (
          <Bas
            key={t.id}
            onPress={() => onSec(t)}
            accessibilityRole="button"
            accessibilityLabel={`${t.konu}. Durum: ${DURUM_AD[t.durum]}. Son güncelleme ${tarihKisa(t.guncelleme_at)}`}
            style={s.talep}>
            <View style={s.talepUst}>
              <Yazi boyut={15.5} agirlik="kalin" numberOfLines={2} style={s.esnek}>
                {t.konu}
              </Yazi>
              <MaterialCommunityIcons name="chevron-right" size={o(21)} color={R.soluk} />
            </View>
            <View style={s.talepAlt}>
              <DurumCip durum={t.durum} />
              <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1} style={s.esnek}>
                {tarihKisa(t.guncelleme_at)}
              </Yazi>
            </View>
          </Bas>
        ))
      )}
    </YeniSayfa>
  );
}

function YazismaSayfa({
  talep,
  mesajlar,
  onGeri,
  onCevap,
}: {
  talep: DestekTalebi;
  mesajlar: DestekMesaj[] | null;
  onGeri: () => void;
  onCevap: (metin: string) => Promise<void>;
}) {
  const [metin, setMetin] = useState('');
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [hata, setHata] = useState(false);
  const kapali = talep.durum === 'kapandi';
  const pasif = metin.trim().length === 0 || gonderiliyor;

  async function gonder() {
    const temiz = metin.trim();
    if (!temiz || gonderiliyor) return;
    setGonderiliyor(true);
    setHata(false);
    try {
      await onCevap(temiz);
      setMetin('');
    } catch {
      setHata(true);
    } finally {
      setGonderiliyor(false);
    }
  }

  const alt = kapali ? (
    <Kart style={s.kapali}>
      <MaterialCommunityIcons name="lock-check-outline" size={o(22)} color={R.soluk} />
      <Yazi boyut={13.5} renk={R.soluk} style={s.esnek}>
        Bu talep kapatıldı. Yeni bir sorunun olursa yeni talep açabilirsin.
      </Yazi>
    </Kart>
  ) : (
    <>
      {hata ? (
        <Yazi boyut={13} agirlik="yari" renk={R.kirmiziKoyu} accessibilityLiveRegion="polite">
          Gönderilemedi, tekrar dene.
        </Yazi>
      ) : null}
      <View style={s.cevapSatir}>
        <View style={s.cevapKutu}>
          <TextInput
            value={metin}
            onChangeText={setMetin}
            placeholder="Cevap yaz…"
            placeholderTextColor="#8C8676"
            multiline
            editable={!gonderiliyor}
            accessibilityLabel="Cevap yaz"
            style={[s.cevapGirdi, { fontSize: o(16) }]}
          />
        </View>
        <Bas
          disabled={pasif}
          onPress={() => void gonder()}
          accessibilityRole="button"
          accessibilityLabel="Gönder"
          accessibilityState={{ disabled: pasif, busy: gonderiliyor }}
          style={[s.gonder, pasif && s.gonderPasif]}>
          {gonderiliyor ? <ActivityIndicator color={R.beyaz} /> : <MaterialCommunityIcons name="send" size={o(22)} color={R.beyaz} />}
        </Bas>
      </View>
    </>
  );

  return (
    <YeniSayfa baslik={talep.konu} onGeri={onGeri} altSabit={alt}>
      <View style={s.durumSatir}>
        <DurumCip durum={talep.durum} />
      </View>
      {mesajlar === null ? (
        <DurumKart />
      ) : (
        mesajlar.map((m) => <Balon key={m.id} mesaj={m} />)
      )}
    </YeniSayfa>
  );
}

function Balon({ mesaj }: { mesaj: DestekMesaj }) {
  const ben = mesaj.gonderen === 'kullanici';
  const tarih = tarihKisa(mesaj.created_at);
  return (
    <View
      accessible
      accessibilityLabel={`${ben ? 'Sen yazdın' : 'Destek yazdı'}: ${mesaj.metin}. ${tarih}`}
      style={[s.balon, ben ? s.balonBen : s.balonDestek]}>
      <Yazi boyut={15} agirlik="yari">
        {mesaj.metin}
      </Yazi>
      <Yazi boyut={12} renk={ben ? R.altinKoyu : R.soluk} style={s.balonTarih}>
        {tarih}
      </Yazi>
    </View>
  );
}

function YeniTalepSayfa({ onGeri, onTalep }: { onGeri: () => void; onTalep: (konu: string, mesaj: string) => Promise<void> }) {
  const [konu, setKonu] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [hata, setHata] = useState(false);
  const pasif = konu.trim().length === 0 || mesaj.trim().length === 0 || gonderiliyor;

  async function gonder() {
    const k = konu.trim();
    const m = mesaj.trim();
    if (!k || !m || gonderiliyor) return;
    setGonderiliyor(true);
    setHata(false);
    try {
      await onTalep(k, m);
    } catch {
      setHata(true);
    } finally {
      setGonderiliyor(false);
    }
  }

  return (
    <YeniSayfa
      baslik="Yeni talep"
      onGeri={onGeri}
      altSabit={
        <>
          {hata ? (
            <Yazi boyut={13} agirlik="yari" renk={R.kirmiziKoyu} accessibilityLiveRegion="polite">
              Gönderilemedi, tekrar dene.
            </Yazi>
          ) : null}
          <Dugme metin="Talebi gönder" ikon="send" onPress={() => void gonder()} pasif={pasif} yukleniyor={gonderiliyor} />
        </>
      }>
      <Girdi etiket="Konu" placeholder="Kısa bir başlık" value={konu} onChangeText={setKonu} editable={!gonderiliyor} maxLength={120} />
      <Girdi
        etiket="Mesaj"
        placeholder="Sorununu veya önerini yaz…"
        value={mesaj}
        onChangeText={setMesaj}
        editable={!gonderiliyor}
        cokSatir
        style={s.webSade}
      />
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  webSade: { outlineStyle: 'none', borderWidth: 0 } as object,
  durumSatir: { alignItems: 'flex-start' },
  cip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  cipAcik: { backgroundColor: R.sari, borderColor: R.sariKenar },
  cipBitti: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar },

  talep: { gap: 10, padding: 14, borderRadius: 18, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, minHeight: 44 },
  talepUst: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  talepAlt: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  balon: { maxWidth: '84%', paddingHorizontal: 14, paddingTop: 10, paddingBottom: 8, gap: 4, borderRadius: 20 },
  balonBen: { alignSelf: 'flex-end', backgroundColor: R.altinZemin, borderBottomRightRadius: 6 },
  balonDestek: { alignSelf: 'flex-start', backgroundColor: R.beyaz, borderWidth: 1, borderColor: R.kenar, borderBottomLeftRadius: 6 },
  balonTarih: { alignSelf: 'flex-end' },

  kapali: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cevapSatir: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  cevapKutu: {
    flex: 1,
    minHeight: 52,
    maxHeight: 130,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },
  cevapGirdi: { fontFamily: 'Inter_600SemiBold', color: R.metin, paddingVertical: 10, maxHeight: 120, outlineWidth: 0 },
  gonder: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesilKoyu },
  gonderPasif: { opacity: 0.45 },
});
