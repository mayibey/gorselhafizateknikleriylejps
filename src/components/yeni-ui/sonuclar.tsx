/**
 * YENİ AÇIK TEMA: Sonuçlar (16 Ara 2026, B seçeneği: puan rozetleri; sekmeler ortak Cipler, seçili olan dolu yeşil).
 * Yalnız görünüm; sonuç okuma, sıralama çekme ve kurallar app/sonuclar.tsx içinde.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import type { DenemeSonuc, SiraSatiri } from '@/lib/deneme-servis';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { puanYaz } from '@/lib/sinav-sonuc';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { BosDurum, Cipler, Dugme, YeniSayfa } from './parcalar';

export type SonuclarSekme = 'sonuclarim' | 'siralama';

export type YeniSonuclarProps = {
  onGeri?: () => void;
  sekme: SonuclarSekme;
  onSekme: (s: SonuclarSekme) => void;
  /** null = yükleniyor. */
  liste: DenemeSonuc[] | null;
  baslikOf: (s: DenemeSonuc) => string;
  tarihOf: (iso: string) => string;
  sureOf: (sn: number | null) => string;
  acik: string | null;
  onAc: (yerelId: string) => void;
  onDenemelere: () => void;
  /** Sıralama sekmesinin içeriği (YeniSiralama). */
  siralama: ReactNode;
};

const SEKMELER = [
  { k: 'sonuclarim', ad: 'Sonuçlarım' },
  { k: 'siralama', ad: 'Sıralama' },
] as const;

/** Altın puan rozeti. */
function Rozet({ metin, buyuk }: { metin: string; buyuk?: boolean }) {
  return (
    <View style={[s.rozet, buyuk && s.rozetBuyuk]}>
      <Yazi boyut={buyuk ? 15 : 13.5} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1}>
        {metin}
      </Yazi>
    </View>
  );
}

function Hap({ metin }: { metin: string }) {
  return (
    <View style={s.hap}>
      <Yazi boyut={12.5} agirlik="yari" renk={R.soluk} numberOfLines={1}>
        {metin}
      </Yazi>
    </View>
  );
}

function Yanlis({ y }: { y: DenemeSonuc['yanlislar'][number] }) {
  return (
    <View style={s.yanlis}>
      {y.kaynak ? (
        <Yazi boyut={12} agirlik="cokKalin" renk={R.kirmiziKoyu}>
          {y.kaynak}
        </Yazi>
      ) : null}
      <SoruMetni variant="kucuk" color="anaMetin" yeni metin={y.soru} />
      {/* -2: sunucudan gelen eski kayıtta seçilen şık tutulmamış. */}
      {y.secilen !== -2 ? (
        <Yazi boyut={13} agirlik="yari" renk={R.kirmiziKoyu}>
          Senin cevabın: {y.secilen >= 0 && y.siklar[y.secilen] != null ? `${String.fromCharCode(65 + y.secilen)}) ${y.siklar[y.secilen]}` : 'boş bıraktın'}
        </Yazi>
      ) : null}
      {y.dogru >= 0 && y.siklar[y.dogru] != null ? (
        <Yazi boyut={13} agirlik="kalin" renk={R.yesil}>
          Doğrusu: {String.fromCharCode(65 + y.dogru)}) {y.siklar[y.dogru]}
        </Yazi>
      ) : null}
      {y.aciklama ? <AciklamaMetni variant="etiket" color="solukMetin" metin={y.aciklama} /> : null}
    </View>
  );
}

function SonucKarti({ sonuc, p, acik }: { sonuc: DenemeSonuc; p: YeniSonuclarProps; acik: boolean }) {
  const yuzde = sonuc.toplam ? Math.round((100 * sonuc.dogru) / sonuc.toplam) : 0;
  const baslik = p.baslikOf(sonuc);
  const ozet = `${puanYaz(sonuc.puan)}/${sonuc.toplamPuan} puan, ${sonuc.dogru}/${sonuc.toplam} doğru, yüzde ${yuzde}`;
  return (
    <View style={[s.kart, acik && s.kartAcik]}>
      <Bas
        onPress={() => {
          hafifDokun();
          p.onAc(sonuc.yerelId);
        }}
        accessibilityRole="button"
        accessibilityState={{ expanded: acik }}
        accessibilityLabel={`${baslik}, ${ozet}, ${acik ? 'yanlışları gizle' : 'yanlışları göster'}`}
        style={s.kartUst}>
        <View style={s.esnek}>
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={acik ? 2 : 1}>
            {baslik}
          </Yazi>
          {acik ? null : (
            <Yazi boyut={12.5} renk={R.soluk} numberOfLines={1}>
              {sonuc.dogru}/{sonuc.toplam} doğru · {p.tarihOf(sonuc.tarih)}
            </Yazi>
          )}
        </View>
        <Rozet metin={`${puanYaz(sonuc.puan)} puan`} />
        <MaterialCommunityIcons name={acik ? 'chevron-up' : 'chevron-down'} size={o(22)} color={R.soluk} />
      </Bas>

      {acik ? (
        <View style={s.detay}>
          <View style={s.haplar}>
            <Rozet metin={`${puanYaz(sonuc.puan)}/${sonuc.toplamPuan} puan`} buyuk />
            <Hap metin={`${sonuc.dogru}/${sonuc.toplam} doğru`} />
            <Hap metin={`%${yuzde}`} />
            <Hap metin={p.sureOf(sonuc.sureSn)} />
          </View>
          <View style={s.haplar}>
            <Hap metin={p.tarihOf(sonuc.tarih)} />
            {sonuc.gonderildi ? null : (
              <View style={s.cihazda}>
                <MaterialCommunityIcons name="cellphone" size={o(14)} color={R.altinKoyu} />
                <Yazi boyut={12} agirlik="yari" renk={R.altinKoyu} numberOfLines={1}>
                  Cihazda, henüz gönderilmedi
                </Yazi>
              </View>
            )}
          </View>
          <View style={s.cizgi} />
          {sonuc.yanlislar.length === 0 ? (
            <View style={s.tam}>
              <MaterialCommunityIcons name="check-circle-outline" size={o(22)} color={R.yesil} />
              <Yazi boyut={14} agirlik="kalin" renk={R.yesil} style={s.esnek}>
                Tam isabet. Bu denemede hiç yanlışın yok.
              </Yazi>
            </View>
          ) : (
            <>
              <Yazi boyut={14.5} agirlik="cokKalin" renk={R.altinKoyu} accessibilityRole="header">
                {sonuc.yanlislar.length} yanlış
              </Yazi>
              {sonuc.yanlislar.map((y, i) => (
                <Yanlis key={`${y.id}-${i}`} y={y} />
              ))}
            </>
          )}
        </View>
      ) : null}
    </View>
  );
}

export function YeniSonuclar(p: YeniSonuclarProps) {
  return (
    <YeniSayfa baslik="Sonuçlar" onGeri={p.onGeri} sabitUst={<Cipler esit secenekler={SEKMELER} secili={p.sekme} onSec={p.onSekme} />}>
      {p.sekme === 'siralama' ? (
        p.siralama
      ) : p.liste === null ? (
        <DurumKart />
      ) : p.liste.length === 0 ? (
        <BosDurum
          ikon="clipboard-text-clock-outline"
          baslik="Henüz hiç deneme çözmedin"
          metin="Gerçek sınav gibi süreli bir deneme çöz. Bitirince puanın ve yanlışların burada durur, istediğin zaman dönüp bakarsın."
          dugme={{ metin: 'Hemen deneme çöz', onPress: p.onDenemelere }}
        />
      ) : (
        <>
          <Dugme tur="ikinci" ikon="clipboard-text-outline" metin="Yeni deneme çöz" onPress={p.onDenemelere} />
          {p.liste.map((x) => (
            <SonucKarti key={x.yerelId} sonuc={x} p={p} acik={p.acik === x.yerelId} />
          ))}
        </>
      )}
    </YeniSayfa>
  );
}

// ───────────────────────────────────────────────────────────── SIRALAMA

export type YeniSiralamaProps = {
  secenekler: { etiket: string }[];
  secili: number;
  onSec: (i: number) => void;
  benim: { sira: number; toplam_kisi: number; puan: number } | null;
  /** null = yükleniyor. */
  satirlar: SiraSatiri[] | null;
};

export function YeniSiralama(a: YeniSiralamaProps) {
  const [acik, setAcik] = useState(false);
  const hedef = a.secenekler[Math.min(a.secili, a.secenekler.length - 1)];
  return (
    <>
      <View>
        <Bas
          onPress={() => {
            hafifDokun();
            setAcik((v) => !v);
          }}
          accessibilityRole="button"
          accessibilityState={{ expanded: acik }}
          accessibilityLabel={`Deneme seç, şu an ${hedef?.etiket ?? 'seçilmedi'}`}
          style={s.acilir}>
          <MaterialCommunityIcons name="format-list-bulleted" size={o(21)} color={R.altinKoyu} />
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek} numberOfLines={1}>
            {hedef?.etiket ?? 'Deneme seç'}
          </Yazi>
          <MaterialCommunityIcons name={acik ? 'chevron-up' : 'chevron-down'} size={o(24)} color={R.soluk} />
        </Bas>
        {acik ? (
          <View style={s.acilirListe}>
            {a.secenekler.map((x, i) => {
              const sec = i === a.secili;
              return (
                <Bas
                  key={`${x.etiket}-${i}`}
                  onPress={() => {
                    hafifDokun();
                    a.onSec(i);
                    setAcik(false);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: sec }}
                  accessibilityLabel={x.etiket}
                  style={[s.acilirSatir, sec && s.acilirSecili]}>
                  <Yazi boyut={15} agirlik={sec ? 'cokKalin' : 'yari'} renk={sec ? R.yesilKoyu : R.metin} style={s.esnek}>
                    {x.etiket}
                  </Yazi>
                  {sec ? <MaterialCommunityIcons name="check" size={o(19)} color={R.yesil} /> : null}
                </Bas>
              );
            })}
          </View>
        ) : null}
      </View>

      {a.benim ? (
        <View style={s.benim}>
          <MaterialCommunityIcons name="podium" size={o(26)} color={R.altinKoyu} />
          <View style={s.esnek}>
            <Yazi boyut={12} agirlik="cokKalin" renk={R.altinKoyu}>
              Senin sıran
            </Yazi>
            <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu}>
              {a.benim.sira}. sıra, {puanYaz(a.benim.puan)} puan
            </Yazi>
            <Yazi boyut={12.5} renk={R.soluk}>
              {a.benim.toplam_kisi} kişi arasında
            </Yazi>
          </View>
        </View>
      ) : null}

      {a.satirlar === null ? (
        <DurumKart />
      ) : a.satirlar.length === 0 ? (
        <BosDurum ikon="podium" baslik="Sıralama henüz boş" metin="Bu denemeyi çözen ilk kişi sen olabilirsin. Sonuçlar kaydedildikçe tablo dolar." />
      ) : (
        <>
          <Yazi boyut={12.5} renk={R.soluk}>
            {a.satirlar.length} kişi, en yüksek puana göre
          </Yazi>
          {a.satirlar.map((r) => (
            <View key={`${r.sira}-${r.ad}`} style={[s.siraSatir, r.benim && s.siraBenim]} accessible accessibilityLabel={`${r.sira}. sıra, ${r.ad}${r.benim ? ', sen' : ''}, ${puanYaz(r.puan)} puan`}>
              <View style={[s.siraNo, r.sira <= 3 && s.siraNoAltin]}>
                <Yazi boyut={14} agirlik="cokKalin" renk={r.sira <= 3 ? R.yesilKoyu : R.soluk}>
                  {r.sira}
                </Yazi>
              </View>
              <Yazi boyut={14.5} agirlik={r.benim ? 'cokKalin' : 'yari'} renk={R.metin} numberOfLines={1} style={s.esnek}>
                {r.ad}
                {r.benim ? ' (sen)' : ''}
              </Yazi>
              <Rozet metin={`${puanYaz(r.puan)}`} />
            </View>
          ))}
        </>
      )}
    </>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  rozet: { paddingHorizontal: 11, paddingVertical: 5, borderRadius: 14, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  rozetBuyuk: { paddingHorizontal: 13, paddingVertical: 7 },
  hap: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: 14, backgroundColor: R.beyaz, borderWidth: 1, borderColor: R.kenar },
  haplar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  cihazda: { flexDirection: 'row', alignItems: 'center', gap: 4, flexShrink: 1 },

  kart: { borderRadius: 18, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, paddingHorizontal: 14, ...golge },
  kartAcik: { borderColor: R.altin },
  kartUst: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingVertical: 10 },
  detay: { gap: 10, paddingBottom: 14 },
  cizgi: { height: 1, backgroundColor: R.sariKenar },
  tam: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  yanlis: { gap: 4, padding: 11, borderRadius: 14, backgroundColor: R.beyaz, borderWidth: 1, borderColor: R.kenar },

  acilir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: R.beyaz,
    borderWidth: 1,
    borderColor: R.kenar,
  },
  acilirListe: { marginTop: 6, paddingVertical: 4, borderRadius: 16, backgroundColor: R.beyaz, borderWidth: 1, borderColor: R.kenar },
  acilirSatir: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46, paddingHorizontal: 14 },
  acilirSecili: { backgroundColor: R.yesilAcik },
  benim: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 18, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  siraSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  siraBenim: { borderColor: R.altin, borderWidth: 2 },
  siraNo: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: R.iz },
  siraNoAltin: { backgroundColor: R.altinZemin },
});
