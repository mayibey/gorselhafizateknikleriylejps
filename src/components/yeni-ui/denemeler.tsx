/**
 * YENİ AÇIK TEMA — Denemeler (15 Ara 2026, başkan B seçeneğini seçti: numara kareleri + seçilen
 * denemenin kartı). Yalnız görünüm: liste, kilit, puan ve rekor (tabs)/tatbikat.tsx'ten gelir.
 * Sayfa tek ekrana sığar. Bütün sayılar kullanıcının kendi sonucundan; olmayan sayı yazılmaz.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';

import { puanYaz } from '@/lib/sinav-sonuc';

import { Bas, EkranBaslik, R, Yazi, YeniEkran, golge } from './ortak';

export type DenemeBlok = 'karma' | 'müşterek' | 'brans';

export type DenemeKalemi = {
  anahtar: string;
  no: number;
  baslik: string;
  soruSayisi: number;
  toplamPuan: number;
  premium: boolean;
  kilitli: boolean;
  /** Son çözümün puanı (çözülmediyse yok). */
  puan?: number;
  /** Puanın kaç üzerinden olduğu (soru sayısı sonradan değişmiş olabilir). */
  puanToplam?: number;
  /** Cihazda yarım kalan çözüm var. */
  yarim: boolean;
  /** undefined = yüklenmedi ya da gösterilmez · null = kimse çözmedi */
  rekor?: { ad: string; puan: number; toplam_puan: number } | null;
  onGit: () => void;
};

const AD: Record<DenemeBlok, string> = { karma: 'Karma', 'müşterek': 'Müşterek', brans: 'Branş' };
/** Bir sıradaki kare sayısı. */
const SIRA = 5;

function Kare({ k, secili, onSec }: { k: DenemeKalemi; secili: boolean; onSec: () => void }) {
  const cozuldu = k.puan !== undefined;
  const alt = k.yarim ? 'Yarım' : cozuldu ? `${puanYaz(k.puan ?? 0)} puan` : null;
  const renk = cozuldu ? R.beyaz : R.metin;
  return (
    <Bas
      onPress={onSec}
      accessibilityRole="button"
      accessibilityState={{ selected: secili }}
      accessibilityLabel={`${k.baslik}${cozuldu ? `, son puanın ${puanYaz(k.puan ?? 0)}` : ', henüz çözmedin'}${k.yarim ? ', yarım kaldı' : ''}${k.kilitli ? ', kilitli' : ''}`}
      style={[s.kare, k.premium && s.karePremium, cozuldu && s.kareCozuldu, secili && s.kareSecili]}>
      <Yazi boyut={21} agirlik="kalin" renk={renk}>
        {k.no}
      </Yazi>
      {k.kilitli ? (
        <MaterialCommunityIcons name="lock" size={14} color={cozuldu ? R.altinZemin : R.altinKoyu} />
      ) : alt ? (
        <Yazi boyut={11.5} agirlik="yari" renk={cozuldu ? R.beyaz : R.altinKoyu} numberOfLines={1}>
          {alt}
        </Yazi>
      ) : null}
    </Bas>
  );
}

function Kareler({ liste, secili, onSec }: { liste: DenemeKalemi[]; secili?: string; onSec: (a: string) => void }) {
  const siralar: DenemeKalemi[][] = [];
  for (let i = 0; i < liste.length; i += SIRA) siralar.push(liste.slice(i, i + SIRA));
  return (
    <View style={s.kareler}>
      {siralar.map((sira) => (
        <View key={sira[0].anahtar} style={s.sira}>
          {sira.map((k) => (
            <Kare key={k.anahtar} k={k} secili={k.anahtar === secili} onSec={() => onSec(k.anahtar)} />
          ))}
          {/* Eksik kareler boş durur: kalanlar genişleyip farklı boyda görünmesin. */}
          {Array.from({ length: SIRA - sira.length }, (_, i) => (
            <View key={i} style={s.bosKare} />
          ))}
        </View>
      ))}
    </View>
  );
}

function SeciliKart({ k }: { k: DenemeKalemi }) {
  const cozuldu = k.puan !== undefined;
  const dugme = k.kilitli ? 'Premium ile aç' : k.yarim ? 'Devam et' : cozuldu ? 'Yeniden çöz' : 'Sınava başla';
  return (
    <View style={s.kart}>
      <View style={s.kapak}>
        <Image source={require('../../../assets/ui/denemeler/kitapcik.png')} style={s.kapakResim} resizeMode="contain" />
        <View style={s.kapakNo}>
          <Yazi boyut={11} agirlik="kalin" renk={R.yesilKoyu}>
            DENEME
          </Yazi>
          <Yazi boyut={32} agirlik="cokKalin" renk={R.yesilKoyu}>
            {k.no}
          </Yazi>
        </View>
      </View>
      <View style={s.kartSag}>
        <Yazi boyut={19} agirlik="serif" renk={R.yesilKoyu} numberOfLines={2}>
          {k.baslik}
        </Yazi>
        <Yazi boyut={13.5} renk={R.soluk}>
          {k.soruSayisi} soru, {k.toplamPuan} puan
        </Yazi>
        <Yazi boyut={13.5} agirlik="yari" renk={cozuldu ? R.yesil : R.soluk}>
          {cozuldu ? `Son puanın ${puanYaz(k.puan ?? 0)}/${k.puanToplam}` : k.yarim ? 'Yarım kaldı' : 'Henüz çözmedin'}
        </Yazi>
        {k.rekor !== undefined ? (
          <Yazi boyut={12.5} agirlik="yari" renk={R.altinKoyu} numberOfLines={1}>
            {k.rekor ? `Rekor ${puanYaz(k.rekor.puan)}/${k.rekor.toplam_puan}, ${k.rekor.ad}` : 'Rekor henüz yok'}
          </Yazi>
        ) : null}
        <Bas
          onPress={() => {
            hafifDokun();
            k.onGit();
          }}
          accessibilityRole="button"
          accessibilityLabel={`${dugme}, ${k.baslik}`}
          style={s.basla}>
          <LinearGradient colors={['#2A7A50', R.yesilKoyu]} style={s.baslaIc}>
            <MaterialCommunityIcons name={k.kilitli ? 'lock' : cozuldu && !k.yarim ? 'refresh' : 'play'} size={19} color={R.beyaz} />
            <Yazi boyut={15.5} agirlik="kalin" renk={R.beyaz}>
              {dugme}
            </Yazi>
          </LinearGradient>
        </Bas>
      </View>
    </View>
  );
}

export function YeniDenemeler({
  bloklar,
  blok,
  onBlok,
  liste,
  aciklama,
  bosMetin,
  onSonuclar,
  onSiralama,
}: {
  bloklar: readonly DenemeBlok[];
  blok: DenemeBlok;
  onBlok: (b: DenemeBlok) => void;
  liste: DenemeKalemi[];
  aciklama: string;
  /** Liste boşsa gösterilir. */
  bosMetin: string;
  onSonuclar: () => void;
  onSiralama: () => void;
}) {
  const [secim, setSecim] = useState<string | null>(null);
  // Seçim yoksa: önce yarım kalan, sonra çözülmemiş ilk açık deneme.
  const secili =
    liste.find((k) => k.anahtar === secim) ??
    liste.find((k) => k.yarim && !k.kilitli) ??
    liste.find((k) => k.puan === undefined && !k.kilitli) ??
    liste[0];
  const normal = liste.filter((k) => !k.premium);
  const premium = liste.filter((k) => k.premium);
  const cozulen = liste.filter((k) => k.puan !== undefined);
  const yuzdeler = cozulen.filter((k) => k.puanToplam).map((k) => ((k.puan ?? 0) / (k.puanToplam ?? 1)) * 100);
  const ortalama = yuzdeler.length ? Math.round(yuzdeler.reduce((a, b) => a + b, 0) / yuzdeler.length) : null;
  const sec = (a: string) => {
    hafifDokun();
    setSecim(a);
  };
  return (
    <YeniEkran sigdir>
      <EkranBaslik baslik="Denemeler" />

      <View style={s.segment}>
        {bloklar.map((b) => {
          const aktif = b === blok;
          return (
            <Bas
              key={b}
              onPress={() => {
                hafifDokun();
                setSecim(null);
                onBlok(b);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: aktif }}
              accessibilityLabel={`${AD[b]} denemeler`}
              style={[s.segmentDugme, aktif && s.segmentAktif]}>
              <Yazi boyut={14.5} agirlik="kalin" renk={aktif ? R.beyaz : R.metin}>
                {AD[b]}
              </Yazi>
            </Bas>
          );
        })}
      </View>

      {secili ? (
        <>
          <View style={s.ozet}>
            <Yazi boyut={14.5} agirlik="kalin" renk={R.yesilKoyu}>
              {cozulen.length > 0
                ? `${liste.length} denemenin ${cozulen.length} tanesini çözdün`
                : `${liste.length} deneme var, henüz çözmedin`}
            </Yazi>
            {ortalama !== null ? (
              <Yazi boyut={13.5} agirlik="yari" renk={R.altinKoyu}>
                Ortalama %{ortalama}
              </Yazi>
            ) : null}
          </View>
          <Kareler liste={normal} secili={secili.anahtar} onSec={sec} />
          {premium.length > 0 ? (
            <View style={s.premium}>
              <Yazi boyut={16} agirlik="serif" renk={R.altinKoyu} accessibilityRole="header">
                Premium denemeler
              </Yazi>
              <Kareler liste={premium} secili={secili.anahtar} onSec={sec} />
            </View>
          ) : null}
          <SeciliKart k={secili} />
          <Yazi boyut={12.5} renk={R.soluk} style={s.aciklama}>
            {aciklama}
          </Yazi>
        </>
      ) : (
        <View style={s.bos}>
          <MaterialCommunityIcons name="clipboard-text-clock-outline" size={36} color={R.altinKoyu} />
          <Yazi boyut={18} agirlik="serif" renk={R.yesilKoyu}>
            Yakında
          </Yazi>
          <Yazi boyut={14} renk={R.soluk} style={s.ortali}>
            {bosMetin}
          </Yazi>
        </View>
      )}

      <View style={s.sira}>
        {(
          [
            ['chart-bar', 'Sonuçlarım', onSonuclar],
            ['podium', 'Sıralama', onSiralama],
          ] as const
        ).map(([ikon, ad, git]) => (
          <Bas
            key={ad}
            onPress={() => {
              hafifDokun();
              git();
            }}
            accessibilityRole="button"
            accessibilityLabel={ad}
            style={s.alt}>
            <MaterialCommunityIcons name={ikon} size={20} color={R.yesilKoyu} />
            <Yazi boyut={14} agirlik="kalin" numberOfLines={1} style={s.esnek}>
              {ad}
            </Yazi>
            <MaterialCommunityIcons name="chevron-right" size={20} color={R.metin} />
          </Bas>
        ))}
      </View>
    </YeniEkran>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  ortali: { textAlign: 'center' },
  segment: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  segmentDugme: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segmentAktif: { backgroundColor: R.yesilKoyu },
  ozet: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 8 },
  kareler: { gap: 8 },
  sira: { flexDirection: 'row', gap: 8 },
  kare: {
    flex: 1,
    height: 70,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    alignItems: 'center',
    justifyContent: 'center',
  },
  karePremium: { borderColor: R.sariKenar, backgroundColor: R.sari },
  kareCozuldu: { borderColor: R.yesil, backgroundColor: R.yesil },
  kareSecili: { borderColor: R.altin, borderWidth: 3.5 },
  bosKare: { flex: 1 },
  premium: { gap: 6 },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: R.sariKenar,
    backgroundColor: R.kart,
    ...golge,
  },
  kapak: { width: 116, height: 154 },
  kapakResim: { width: '100%', height: '100%' },
  kapakNo: { position: 'absolute', left: 0, right: 0, top: '18%', alignItems: 'center' },
  kartSag: { flex: 1, gap: 3 },
  basla: { marginTop: 7, borderRadius: 14, overflow: 'hidden' },
  baslaIc: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 48 },
  aciklama: { textAlign: 'center' },
  bos: {
    alignItems: 'center',
    gap: 8,
    padding: 28,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  alt: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 52,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
});
