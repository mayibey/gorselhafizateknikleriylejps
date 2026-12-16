/**
 * YENİ AÇIK TEMA: Zorlandıkların (16 Ara 2026, B seçeneği: açıklama ve ana düğme tek kartta, altında kanun satırları; sekmeler ortak Cipler).
 * Yalnız görünüm; veri (zayifVeriYukle), çalışma ve yönlendirme app/zayif-mevziler.tsx ve sicil.tsx içinde.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import { maddeEtiket } from '@/lib/madde-etiket';
import { bugunISO } from '@/lib/srs';
import type { ZayifVeri } from '@/lib/zayif-veri';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { Bolum, BosDurum, Cipler, Dugme, YeniSayfa, type IkonAdi } from './parcalar';

export type ZayifSekme = 'denemeler' | 'oyunlar';

export type YeniZayifProps = {
  onGeri?: () => void;
  sekme: ZayifSekme;
  onSekme: (s: ZayifSekme) => void;
  /** null = yükleniyor. */
  veri: ZayifVeri | null;
  hata?: boolean;
  onTekrar?: () => void;
  onCalis: () => void;
  karttanCalis: (lawId: number, cardId: number) => void;
  onDenemelere: () => void;
  /** Oyunlar sekmesinin içeriği (YeniOyunZayif). */
  oyunlar: ReactNode;
};

const SEKMELER = [
  { k: 'denemeler', ad: 'Denemeler' },
  { k: 'oyunlar', ad: 'Oyunlar' },
] as const;

/** "Çalış" yazılı altın çerçeveli küçük görünüm (dokunma satırın kendisinde). */
function CalisHap() {
  return (
    <View style={s.calis}>
      <Yazi boyut={13.5} agirlik="cokKalin" renk={R.yesilKoyu}>
        Çalış
      </Yazi>
    </View>
  );
}

function Denemeler({ p }: { p: YeniZayifProps }) {
  const zayif = p.veri;
  // Kanun grupları katlanır; ilk grup açık başlar.
  const [acikKanunlar, setAcikKanunlar] = useState<Set<number> | null>(null);
  if (zayif === null) return <DurumKart hata={p.hata} onTekrar={p.onTekrar} />;
  if (zayif.ozet.toplamDeneme === 0)
    return <BosDurum ikon="chart-line" baslik="Henüz yeterli veri yok" metin="Kart çalış ya da deneme çöz. Zorlandığın kartlar burada toplanır." />;

  if (zayif.liste.length === 0) {
    // Çalışılabilir kart yok; ama kilitli ya da indirilmemiş kartlar varsa doğru yöne ayır.
    if (zayif.kilitli > 0 || zayif.inebilir > 0)
      return (
        <>
          {zayif.kilitli > 0 ? (
            <Not ikon="lock-outline" metin={`${zayif.kilitli} zorlandığın kart, üyelik gerektiren kanunlarda. Üyeliğini aldığında bu kartlar açılır ve burada çalışabilirsin.`} />
          ) : null}
          {zayif.inebilir > 0 ? (
            <Not ikon="download-outline" metin={`Zorlandığın ${zayif.inebilir} kart, henüz indirmediğin kanunlarda. O kanunları Konu & Test bölümünden indirince burada çalışabilirsin.`} />
          ) : null}
        </>
      );
    return (
      <BosDurum
        ikon="check-circle-outline"
        baslik="Zorlandığın kart kalmadı"
        metin="Denemelerde kendini sına."
        dugme={{ metin: 'Denemelere git', onPress: p.onDenemelere }}
      />
    );
  }

  const bugunMs = Date.parse(`${bugunISO()}T00:00:00Z`);
  const gunFarki = (t: string) => Math.max(0, Math.round((bugunMs - Date.parse(`${t}T00:00:00Z`)) / 86400000));
  const m = new Map<number, { ad: string; liste: typeof zayif.liste }>();
  for (const z of zayif.liste) {
    const g = m.get(z.card.law_id);
    if (g) g.liste.push(z);
    else m.set(z.card.law_id, { ad: z.card.law_ad, liste: [z] });
  }
  const gruplar = [...m.entries()].sort((a, b) => b[1].liste.length - a[1].liste.length);
  const acik = acikKanunlar ?? new Set(gruplar.length > 0 ? [gruplar[0][0]] : []);
  const kapat = zayif.simdiki < zayif.haftaOnce;

  return (
    <>
      <View style={s.bilgi}>
        <Yazi boyut={14} agirlik="yari" renk={R.soluk} style={s.ortaYazi}>
          Son iki denemede doğru yapınca kart listeden çıkar.
        </Yazi>
        {kapat ? (
          <Yazi boyut={13.5} agirlik="cokKalin" renk={R.altinKoyu} style={s.ortaYazi}>
            Geçen hafta {zayif.haftaOnce} kartın vardı, bugün {zayif.simdiki} kaldı. {zayif.haftaOnce - zayif.simdiki} kartı listeden çıkardın.
          </Yazi>
        ) : zayif.ozet.enZayifKanun ? (
          <Yazi boyut={13.5} renk={R.soluk} style={s.ortaYazi}>
            En çok zorlandığın kanun: {zayif.ozet.enZayifKanun}
          </Yazi>
        ) : null}
        <Dugme metin="Zorlandıklarını çalış" ikon="target" onPress={p.onCalis} style={s.bilgiDugme} />
      </View>
      {gruplar.map(([lawId, g]) => {
        const a = acik.has(lawId);
        return (
          <View key={lawId} style={s.grup}>
            <Bas
              onPress={() => {
                hafifDokun();
                const yeni = new Set(acik);
                if (yeni.has(lawId)) yeni.delete(lawId);
                else yeni.add(lawId);
                setAcikKanunlar(yeni);
              }}
              accessibilityRole="button"
              accessibilityState={{ expanded: a }}
              accessibilityLabel={`${g.ad}, ${g.liste.length} kart, ${a ? 'kapat' : 'aç'}`}
              style={s.grupUst}>
              <View style={s.esnek}>
                <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={2}>
                  {g.ad}
                </Yazi>
                <Yazi boyut={13.5} agirlik="yari" renk={R.soluk}>
                  {g.liste.length} kart
                </Yazi>
              </View>
              <MaterialCommunityIcons name={a ? 'chevron-up' : 'chevron-down'} size={o(24)} color={R.soluk} />
            </Bas>
            {a
              ? g.liste.map((z) => {
                  const gun = gunFarki(z.sonTarih);
                  return (
                    <Bas
                      key={z.card.id}
                      onPress={() => {
                        hafifDokun();
                        p.karttanCalis(z.card.law_id, z.card.id);
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`Bu maddeyi çalış, ${maddeEtiket(z.card.madde_no, z.card.baslik).replace(' — ', ', ')}`}
                      style={s.madde}>
                      <View style={s.esnek}>
                        <Yazi boyut={14.5} agirlik="kalin" renk={R.metin} numberOfLines={2}>
                          {maddeEtiket(z.card.madde_no, z.card.baslik).replace(' — ', ', ')}
                        </Yazi>
                        <Yazi boyut={12.5} renk={R.soluk}>
                          {z.yanlisSayisi} yanlış · {gun === 0 ? 'bugün denendi' : gun === 1 ? 'dün denendi' : `${gun} gündür bekliyor`}
                        </Yazi>
                        <Yazi boyut={12.5} agirlik={z.ardisikIyi > 0 ? 'cokKalin' : 'yari'} renk={z.ardisikIyi > 0 ? R.altinKoyu : R.soluk}>
                          {z.ardisikIyi === 1 ? 'Bir doğru daha yaparsan listeden çıkar' : `Doğru sayısı ${z.ardisikIyi}/2`}
                        </Yazi>
                      </View>
                      <CalisHap />
                    </Bas>
                  );
                })
              : null}
          </View>
        );
      })}
    </>
  );
}

function Not({ ikon, metin }: { ikon: IkonAdi; metin: string }) {
  return (
    <View style={s.not}>
      <MaterialCommunityIcons name={ikon} size={o(22)} color={R.altinKoyu} />
      <Yazi boyut={14} renk={R.metin} style={s.esnek}>
        {metin}
      </Yazi>
    </View>
  );
}

export function YeniZayif(p: YeniZayifProps) {
  return (
    <YeniSayfa baslik="Zorlandıkların" onGeri={p.onGeri} sabitUst={<Cipler esit secenekler={SEKMELER} secili={p.sekme} onSec={p.onSekme} />}>
      {p.sekme === 'denemeler' ? <Denemeler p={p} /> : p.oyunlar}
    </YeniSayfa>
  );
}

// ───────────────────────────────────────────────────────────── OYUNLAR SEKMESİ

export type OyunSatir = { anahtar: string; ad: string; yanlis: number; onPress?: () => void };

export type YeniOyunZayifProps = {
  /** null = yükleniyor. */
  yukleniyor: boolean;
  merkez: OyunSatir[];
  kanunlar: (OyunSatir & { id: number })[];
  hepsi: boolean;
  onHepsi: () => void;
  /** Maddeleri satır içinde açan mod: açık kanun + madde listesi (null = yükleniyor). */
  acikKanun: number | null;
  acikMaddeler: OyunSatir[] | null;
  /** Madde listesi bu modda mı açılıyor (değilse kanuna dokununca bilgi penceresi çıkar). */
  satirIciAcilir: boolean;
  onKanun: (id: number) => void;
  /** Gösterilmeyen (örn. 6'dan sonraki) kanun sayısını kısaltmak için sınır. */
  sinir: number;
};

function OyunSatiri({ x, ikon, ac }: { x: OyunSatir; ikon: IkonAdi; ac?: boolean }) {
  const dokunur = !!x.onPress;
  const ic = (
    <>
      <MaterialCommunityIcons name={ikon} size={o(21)} color={R.altinKoyu} />
      <Yazi boyut={14.5} agirlik="kalin" renk={R.metin} numberOfLines={2} style={s.esnek}>
        {x.ad}
      </Yazi>
      <View style={s.yanlisHap}>
        <Yazi boyut={12.5} agirlik="cokKalin" renk={R.kirmiziKoyu}>
          {x.yanlis} yanlış
        </Yazi>
      </View>
      {dokunur ? <MaterialCommunityIcons name={ac ? 'chevron-down' : 'chevron-right'} size={o(21)} color={R.soluk} /> : null}
    </>
  );
  if (!dokunur) return <View style={s.oyunSatir}>{ic}</View>;
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        x.onPress?.();
      }}
      accessibilityRole="button"
      accessibilityLabel={`${x.ad}, ${x.yanlis} yanlış`}
      style={s.oyunSatir}>
      {ic}
    </Bas>
  );
}

export function YeniOyunZayif(a: YeniOyunZayifProps) {
  if (a.yukleniyor) return <DurumKart />;
  if (a.kanunlar.length === 0 && a.merkez.length === 0)
    return <BosDurum ikon="gamepad-variant-outline" baslik="Oyunlarda zorlandığın konu yok" metin="Oynadıkça yanlışların burada toplanır." />;
  const gorunen = a.hepsi ? a.kanunlar : a.kanunlar.slice(0, a.sinir);
  return (
    <>
      {a.merkez.length > 0 ? (
        <>
          <Bolum ad="Oyun Merkezi" />
          <Yazi boyut={13.5} renk={R.soluk}>
            Oyunlarda yanlış yaptığın konular. Dokunursan o maddeyi çalışırsın.
          </Yazi>
          <View style={s.oyunKart}>
            {a.merkez.map((x) => (
              <OyunSatiri key={x.anahtar} x={x} ikon="gamepad-variant-outline" />
            ))}
          </View>
        </>
      ) : null}
      {a.kanunlar.length > 0 ? (
        <>
          <Bolum ad="Er Meydanı" />
          <Yazi boyut={13.5} renk={R.soluk}>
            Maçlarda en çok yanlış yaptığın konular. Dokunursan maddelerini görürsün.
          </Yazi>
          <View style={s.oyunKart}>
            {gorunen.map((x) => (
              <View key={x.id}>
                <OyunSatiri x={{ ...x, onPress: () => a.onKanun(x.id) }} ikon="book-alert-outline" ac={a.satirIciAcilir && a.acikKanun === x.id} />
                {a.satirIciAcilir && a.acikKanun === x.id ? (
                  <View style={s.maddeler}>
                    {a.acikMaddeler === null ? (
                      <Yazi boyut={13.5} renk={R.soluk}>
                        Yükleniyor…
                      </Yazi>
                    ) : a.acikMaddeler.length === 0 ? (
                      <Yazi boyut={13.5} renk={R.soluk}>
                        Bu maçın madde bilgisi kayıtlı değil.
                      </Yazi>
                    ) : (
                      a.acikMaddeler.map((m) => <OyunSatiri key={m.anahtar} x={m} ikon="file-document-outline" />)
                    )}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
          {a.kanunlar.length > a.sinir ? (
            <Dugme
              tur="ikinci"
              kucuk
              metin={a.hepsi ? 'Daha az göster' : `${a.kanunlar.length - a.sinir} konu daha göster`}
              onPress={a.onHepsi}
            />
          ) : null}
        </>
      ) : null}
    </>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  ortaYazi: { textAlign: 'center' },
  bilgi: { gap: 4, padding: 12, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  bilgiDugme: { marginTop: 6 },
  grup: { borderRadius: 18, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, paddingHorizontal: 14, ...golge },
  grupUst: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 64, paddingVertical: 10 },
  madde: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingVertical: 10, borderTopWidth: 1, borderTopColor: R.kenar },
  calis: { minHeight: 40, minWidth: 64, paddingHorizontal: 14, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: R.beyaz, borderWidth: 1.5, borderColor: R.altin },
  not: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 14, borderRadius: 16, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },

  oyunKart: { borderRadius: 18, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, paddingHorizontal: 12, ...golge },
  oyunSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingVertical: 8 },
  yanlisHap: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12, backgroundColor: R.pembe, borderWidth: 1, borderColor: R.pembeKenar },
  maddeler: { paddingLeft: 14, paddingBottom: 6, borderLeftWidth: 2, borderLeftColor: R.sariKenar, marginLeft: 8 },
});
