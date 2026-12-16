/**
 * YENİ AÇIK TEMA — Er Meydanı maç ekranı (16 Ara 2026, gece çalışması).
 * Soru anı: üstte iki oyuncu kutusu + ortada geri sayım halkası, ayrı kutulu şıklar (çizim 03a, A).
 * Sonuç: yeşil üst bölümde sonuç ve skorlar, altında bilgiler ve yanlışlar (çizim 03b, B).
 * Maç kuralı, süre, puan, sunucu çağrıları ve durumlar er-meydani-mac.tsx'te kalır; burada yalnız görünüm var.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef, type ReactNode } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { AciklamaMetni } from '@/components/sinav/aciklama-metni';
import { SoruMetni } from '@/components/sinav/soru-metni';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';
import type { DuelloSoru, MacAdim } from '@/lib/er-meydani-mantik';
import type { OdaOyuncu } from '@/lib/er-meydani';

import { Bas, golge, R, Yazi } from './ortak';
import { BosDurum, Bolum, Dugme, Girdi, Kart, Pencere, YeniSayfa } from './parcalar';

const harf = (i: number) => String.fromCharCode(65 + i);

/** Toplam süreyi "3 dk 12 sn" biçimine çevirir. */
function sureYaz(ms: number): string {
  const sn = Math.max(0, Math.round(ms / 1000));
  const dk = Math.floor(sn / 60);
  return dk > 0 ? `${dk} dk ${sn % 60} sn` : `${sn} sn`;
}

/* ------------------------------------------------------------------ SORU ANI */

export type MacTaraf = { ad: string; deger: string };

/** Geri sayım halkası: ortada kalan saniye. Son 5 saniyede kırmızı (sayı da görünür, renk tek başına anlam taşımaz). */
function Halka({ saniye, oran, acil }: { saniye: number; oran: number; acil: boolean }) {
  const boy = 80;
  const kalin = 8;
  const yaricap = (boy - kalin) / 2;
  const cevre = 2 * Math.PI * yaricap;
  const renk = acil ? R.kirmizi : R.altin;
  return (
    <View
      style={[s.halka, { width: o(boy), height: o(boy) }]}
      accessible
      accessibilityRole="timer"
      accessibilityLabel={`${saniye} saniye kaldı`}>
      <Svg width={o(boy)} height={o(boy)} viewBox={`0 0 ${boy} ${boy}`}>
        <Circle cx={boy / 2} cy={boy / 2} r={yaricap} stroke={R.iz} strokeWidth={kalin} fill="none" />
        <Circle
          cx={boy / 2}
          cy={boy / 2}
          r={yaricap}
          stroke={renk}
          strokeWidth={kalin}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${cevre * Math.max(0, Math.min(1, oran))} ${cevre}`}
          transform={`rotate(-90 ${boy / 2} ${boy / 2})`}
        />
      </Svg>
      <View style={s.halkaIc} pointerEvents="none">
        <Yazi boyut={28} agirlik="cokKalin" renk={acil ? R.kirmiziKoyu : R.yesilKoyu}>
          {saniye}
        </Yazi>
      </View>
    </View>
  );
}

function OyuncuKutu({ taraf }: { taraf: MacTaraf }) {
  return (
    <View style={s.oyuncu} accessible accessibilityLabel={`${taraf.ad}: ${taraf.deger}`}>
      <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {taraf.ad}
      </Yazi>
      <View style={s.oyuncuDeger}>
        <Yazi boyut={13} agirlik="kalin" renk={R.yesilKoyu} numberOfLines={2} style={s.ortaYazi}>
          {taraf.deger}
        </Yazi>
      </View>
    </View>
  );
}

export function YeniMacOyun({
  ben,
  rakip,
  index,
  adet,
  saniye,
  sureOran,
  soru,
  secili,
  cevapGoster,
  onSec,
  onGeri,
}: {
  ben: MacTaraf;
  rakip: MacTaraf;
  index: number;
  adet: number;
  saniye: number;
  sureOran: number;
  soru: DuelloSoru;
  /** Seçilen şık; null = süre doldu ya da henüz seçilmedi. */
  secili: number | null;
  /** Doğru/yanlış gösterilen kısa an (cevaptan sonra). */
  cevapGoster: boolean;
  onSec: (i: number) => void;
  onGeri: () => void;
}) {
  const acil = saniye <= 5;
  const yuzde = Math.round(((index + 1) / Math.max(1, adet)) * 100);

  // Cevap gösterilince doğru ve seçilen şık görünür kalsın: yerleri ölçülür, gerekirse kaydırılır.
  const kaydir = useRef<ScrollView>(null);
  const satir = useRef<Record<number, { y: number; h: number }>>({});
  const kutuBoy = useRef(0);
  useEffect(() => {
    satir.current = {};
  }, [index]);
  useEffect(() => {
    if (!cevapGoster) return;
    const a = secili !== null ? satir.current[secili] : undefined;
    const b = satir.current[soru.dogru];
    if (!b) return;
    const ust = Math.min(a ? a.y : b.y, b.y);
    const alt = Math.max(a ? a.y + a.h : b.y + b.h, b.y + b.h);
    const hedef = Math.max(0, Math.min(alt - kutuBoy.current + 12, ust - 12));
    if (hedef > 0) kaydir.current?.scrollTo({ y: hedef, animated: true });
  }, [cevapGoster, secili, soru.dogru]);

  const ust = (
    <View style={s.ustKap}>
      <View style={s.hud}>
        <OyuncuKutu taraf={ben} />
        <Halka saniye={saniye} oran={sureOran} acil={acil} />
        <OyuncuKutu taraf={rakip} />
      </View>
      <View style={s.ilerleme}>
        <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu} accessibilityLabel={`Soru ${index + 1} / ${adet}`}>
          Soru {index + 1}/{adet}
        </Yazi>
        <View style={s.cubuk}>
          <View style={[s.cubukDolu, { width: `${yuzde}%` }]} />
        </View>
      </View>
    </View>
  );

  return (
    <YeniSayfa baslik="Er Meydanı" onGeri={onGeri} sabitUst={ust} kaydir={false}>
      <ScrollView
        key={index}
        ref={kaydir}
        style={s.esnek}
        contentContainerStyle={s.soruIc}
        showsVerticalScrollIndicator={false}
        onLayout={(e) => {
          kutuBoy.current = e.nativeEvent.layout.height;
        }}>
        <Kart style={s.soruKart}>
          <SoruMetni yeni variant="govde" bold metin={soru.soru} />
        </Kart>
        {soru.siklar.map((metin, i) => {
          const d = !cevapGoster ? 'bos' : i === soru.dogru ? 'dogru' : i === secili ? 'yanlis' : 'soluk';
          const renk = d === 'dogru' ? R.yesilKoyu : d === 'yanlis' ? R.kirmiziKoyu : R.metin;
          return (
            <View
              key={`${index}-${i}`}
              onLayout={(e) => {
                const { y, height } = e.nativeEvent.layout;
                satir.current[i] = { y, h: height };
              }}>
              <Bas
                disabled={cevapGoster}
                onPress={() => {
                  hafifDokun();
                  onSec(i);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${harf(i)} şıkkı: ${metin}${d === 'dogru' ? ', doğru cevap' : d === 'yanlis' ? ', senin cevabın, yanlış' : ''}`}
                style={[s.sik, d === 'dogru' && s.sikDogru, d === 'yanlis' && s.sikYanlis, d === 'soluk' && s.sikSoluk]}>
                <View style={[s.sikHarf, d === 'dogru' && s.sikHarfDogru, d === 'yanlis' && s.sikHarfYanlis]}>
                  <Yazi boyut={14} agirlik="cokKalin" renk={d === 'dogru' || d === 'yanlis' ? R.beyaz : R.yesilKoyu}>
                    {harf(i)}
                  </Yazi>
                </View>
                <View style={s.sikMetin}>
                  <Yazi boyut={15} agirlik={d === 'dogru' || d === 'yanlis' ? 'kalin' : 'orta'} renk={renk}>
                    {metin}
                  </Yazi>
                </View>
                {d === 'dogru' || d === 'yanlis' ? (
                  <MaterialCommunityIcons name={d === 'dogru' ? 'check-circle' : 'close-circle'} size={o(23)} color={d === 'dogru' ? R.yesil : R.kirmizi} />
                ) : null}
              </Bas>
            </View>
          );
        })}
        {cevapGoster && secili === null ? (
          <Yazi boyut={14} agirlik="kalin" renk={R.kirmiziKoyu} accessibilityLiveRegion="polite">
            Süre doldu. Doğru cevap {harf(soru.dogru)}.
          </Yazi>
        ) : null}
      </ScrollView>
    </YeniSayfa>
  );
}

/* --------------------------------------------------------------------- SONUÇ */

export type MacDurum = 'kazandi' | 'berabere' | 'kaybetti';
export type MacSonucTaraf = { ad: string; skor: number };

const DURUM_BASLIK: Record<MacDurum, string> = { kazandi: 'Kazandın!', berabere: 'Berabere!', kaybetti: 'Kaybettin' };

/** Üst kart: sıcak beyaz zemin, ince altın alt çizgi, koyu yeşil sonuç yazısı. Kazananın skor kutusu altın kenarlı. */
function Ust({ baslik, durum, sol, sag }: { baslik: string; durum?: MacDurum; sol?: MacSonucTaraf; sag?: MacSonucTaraf }) {
  return (
    <View style={s.hero}>
      <Yazi boyut={34} agirlik="serif" renk={R.yesilKoyu} style={s.ortaYazi} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7} accessibilityRole="header">
        {baslik}
      </Yazi>
      {sol && sag ? (
        <View style={s.skorSatir}>
          <SkorKutu t={sol} kazanan={durum === 'kazandi'} />
          <View style={s.ayrac} />
          <SkorKutu t={sag} kazanan={durum === 'kaybetti'} />
        </View>
      ) : null}
    </View>
  );
}

function SkorKutu({ t, kazanan }: { t: MacSonucTaraf; kazanan: boolean }) {
  return (
    <View style={[s.skorKutu, kazanan && s.skorKutuKazanan]} accessible accessibilityLabel={`${t.ad}: ${t.skor} puan${kazanan ? ', kazanan' : ''}`}>
      <Yazi boyut={13} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {t.ad}
      </Yazi>
      <Yazi boyut={32} agirlik="cokKalin" renk={R.yesilKoyu}>
        {t.skor}
      </Yazi>
    </View>
  );
}

/** "8 doğru | 2 yanlış | Süre 3 dk 12 sn". */
function Bilgiler({ adimlar }: { adimlar: readonly MacAdim[] }) {
  if (adimlar.length === 0) return null;
  const dogru = adimlar.filter((a) => a.dogru).length;
  const sure = adimlar.reduce((t, a) => t + a.gecenMs, 0);
  return (
    <Kart style={s.bilgiKart}>
      <View style={s.bilgiSatir}>
        <View style={s.bilgiHucre} accessible accessibilityLabel={`${dogru} doğru`}>
          <Yazi boyut={20} agirlik="cokKalin" renk={R.yesil}>
            {dogru}
          </Yazi>
          <Yazi boyut={13} agirlik="yari" renk={R.soluk}>
            doğru
          </Yazi>
        </View>
        <View style={s.bilgiCizgi} />
        <View style={s.bilgiHucre} accessible accessibilityLabel={`${adimlar.length - dogru} yanlış`}>
          <Yazi boyut={20} agirlik="cokKalin" renk={adimlar.length - dogru > 0 ? R.kirmiziKoyu : R.yesilKoyu}>
            {adimlar.length - dogru}
          </Yazi>
          <Yazi boyut={13} agirlik="yari" renk={R.soluk}>
            yanlış
          </Yazi>
        </View>
        <View style={s.bilgiCizgi} />
        <View style={s.bilgiHucre} accessible accessibilityLabel={`Süre ${sureYaz(sure)}`}>
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            {sureYaz(sure)}
          </Yazi>
          <Yazi boyut={13} agirlik="yari" renk={R.soluk}>
            Süre
          </Yazi>
        </View>
      </View>
    </Kart>
  );
}

/** Yanlış ya da boş bırakılan sorular; dokununca incelemeye gider. */
function Yanlislar({ sorular, adimlar, onIncele }: { sorular: DuelloSoru[]; adimlar: readonly MacAdim[]; onIncele: () => void }) {
  if (adimlar.length === 0) return null;
  const liste = adimlar.map((a, i) => ({ a, i })).filter((x) => !x.a.dogru && sorular[x.i]);
  return (
    <Kart>
      <Bolum ad="Yanlışlarına bak" />
      {liste.length === 0 ? (
        <View style={s.yanlisYok}>
          <MaterialCommunityIcons name="check-circle" size={o(22)} color={R.yesil} />
          <Yazi boyut={14.5} agirlik="yari" renk={R.metin} style={s.esnek}>
            Bu maçta yanlışın yok.
          </Yazi>
        </View>
      ) : (
        liste.map(({ i }, k) => (
          <Bas
            key={i}
            onPress={() => {
              hafifDokun();
              onIncele();
            }}
            accessibilityRole="button"
            accessibilityLabel={`Soru ${i + 1}: ${sorular[i].soru}. İncele`}
            style={[s.yanlisSatir, k === liste.length - 1 && s.yanlisSon]}>
            <Yazi boyut={14} agirlik="cokKalin" renk={R.kirmiziKoyu}>
              Soru {i + 1}:
            </Yazi>
            <Yazi boyut={14} renk={R.metin} numberOfLines={2} style={s.esnek}>
              {sorular[i].soru}
            </Yazi>
            <MaterialCommunityIcons name="chevron-right" size={o(21)} color={R.soluk} />
          </Bas>
        ))
      )}
    </Kart>
  );
}

function SonucSayfa({ onGeri, altSabit, children }: { onGeri: () => void; altSabit?: ReactNode; children?: ReactNode }) {
  return (
    <YeniSayfa baslik="Er Meydanı" onGeri={onGeri} geriOzel altSabit={altSabit}>
      {children}
    </YeniSayfa>
  );
}

/** Hızlı, arkadaş ve lig (gölge rakip) maçının sonucu. */
export function YeniMacSonuc({
  durum,
  ben,
  rakip,
  sorular,
  adimlar,
  mesgul,
  mesgulYazi,
  elo,
  puanYazi,
  anaMetin,
  siralamaMetin,
  paylasGoster,
  onAna,
  onIncele,
  onPaylas,
  onSiralama,
  onCik,
}: {
  durum: MacDurum;
  ben: MacSonucTaraf;
  rakip: MacSonucTaraf;
  sorular: DuelloSoru[];
  adimlar: readonly MacAdim[];
  mesgul: boolean;
  mesgulYazi: string;
  elo: { delta: number; rating: number; kademe: string } | null;
  puanYazi: string | null;
  anaMetin: string;
  siralamaMetin: string;
  paylasGoster: boolean;
  onAna: () => void;
  onIncele: () => void;
  onPaylas: () => void;
  onSiralama: () => void;
  onCik: () => void;
}) {
  return (
    <SonucSayfa
      onGeri={onCik}
      altSabit={
        <>
          <Dugme metin={anaMetin} ikon="sword-cross" onPress={onAna} />
          <View style={s.altSatir}>
            {paylasGoster ? <Dugme metin="Paylaş" ikon="share-variant" tur="ikinci" kucuk onPress={onPaylas} style={s.esnek} /> : null}
            <Dugme metin={siralamaMetin} ikon="podium-gold" tur="ikinci" kucuk onPress={onSiralama} style={s.esnek} />
          </View>
        </>
      }>
      <Ust baslik={DURUM_BASLIK[durum]} durum={durum} sol={ben} sag={rakip} />
      {mesgul ? (
        <View style={s.durumSatir} accessibilityLiveRegion="polite">
          <ActivityIndicator color={R.yesil} />
          <Yazi boyut={14} renk={R.soluk}>
            {mesgulYazi}
          </Yazi>
        </View>
      ) : elo ? (
        <EloKutu delta={elo.delta} rating={elo.rating} kademe={elo.kademe} />
      ) : puanYazi ? (
        <Kart vurgu style={s.puanKart}>
          <MaterialCommunityIcons name="star-four-points" size={o(20)} color={R.altinKoyu} />
          <Yazi boyut={14} agirlik="yari" renk={R.metin} style={s.esnek}>
            {puanYazi}
          </Yazi>
        </Kart>
      ) : null}
      <Bilgiler adimlar={adimlar} />
      <Yanlislar sorular={sorular} adimlar={adimlar} onIncele={onIncele} />
      <Dugme metin="İncele / Hata Bildir" ikon="book-open-page-variant" tur="ikinci" onPress={onIncele} />
    </SonucSayfa>
  );
}

function EloKutu({ delta, rating, kademe }: { delta: number; rating: number | undefined; kademe: string | undefined }) {
  const artti = delta >= 0;
  return (
    <Kart style={s.eloKart}>
      <View style={s.eloSatir} accessible accessibilityLabel={`Derece değişimi ${artti ? 'artı' : 'eksi'} ${Math.abs(delta)}`}>
        <MaterialCommunityIcons name={artti ? 'trending-up' : 'trending-down'} size={o(26)} color={artti ? R.yesil : R.kirmiziKoyu} />
        <Yazi boyut={24} agirlik="cokKalin" renk={artti ? R.yesil : R.kirmiziKoyu}>
          {artti ? '+' : ''}
          {delta}
        </Yazi>
      </View>
      <Yazi boyut={14.5} agirlik="kalin" renk={R.metin} style={s.ortaYazi}>
        Yeni derecen: {rating} · {kademe}
      </Yazi>
    </Kart>
  );
}

/** Dereceli maç sonucu (rakip bitirmiş) ya da bekleme ekranı (rakip henüz bitirmedi). */
export function YeniMacDereceli({
  bitti,
  durum,
  ben,
  rakip,
  delta,
  rating,
  kademe,
  sorular,
  adimlar,
  onIncele,
  onYeni,
  onLig,
  onCik,
}: {
  bitti: boolean;
  durum: MacDurum;
  ben: MacSonucTaraf;
  rakip: MacSonucTaraf;
  delta: number;
  rating: number | undefined;
  kademe: string | undefined;
  sorular: DuelloSoru[];
  adimlar: readonly MacAdim[];
  onIncele: () => void;
  onYeni: () => void;
  onLig: () => void;
  onCik: () => void;
}) {
  if (!bitti) {
    return (
      <YeniSayfa baslik="Dereceli Maç" onGeri={onCik} geriOzel ortala>
        <Bekleme
          skor={ben.skor}
          metin="Maçını tamamladın. Rakibin sınavı bitince sonuç hesaplanır ve derecen bildirimle gelir. Beklemen gerekmez, çıkabilirsin."
          onIncele={onIncele}
          onCik={onCik}
        />
      </YeniSayfa>
    );
  }
  return (
    <SonucSayfa
      onGeri={onCik}
      altSabit={
        <>
          <Dugme metin="Yeni Dereceli Maç" ikon="sword-cross" onPress={onYeni} />
          <Dugme metin="Lig Tablosu" ikon="podium-gold" tur="ikinci" kucuk onPress={onLig} />
        </>
      }>
      <Ust baslik={DURUM_BASLIK[durum]} durum={durum} sol={ben} sag={rakip} />
      <EloKutu delta={delta} rating={rating} kademe={kademe} />
      <Bilgiler adimlar={adimlar} />
      <Yanlislar sorular={sorular} adimlar={adimlar} onIncele={onIncele} />
      <Dugme metin="İncele / Hata Bildir" ikon="book-open-page-variant" tur="ikinci" onPress={onIncele} />
    </SonucSayfa>
  );
}

function Bekleme({ skor, metin, onIncele, onCik }: { skor: number; metin: string; onIncele: () => void; onCik: () => void }) {
  return (
    <Kart style={s.bekleKart}>
      <ActivityIndicator size="large" color={R.yesil} />
      <Yazi boyut={22} agirlik="cokKalin" renk={R.yesilKoyu} style={s.ortaYazi} accessibilityLiveRegion="polite">
        Skorun: {skor}
      </Yazi>
      <Yazi boyut={14.5} renk={R.soluk} style={s.ortaYazi}>
        {metin}
      </Yazi>
      <Dugme metin="İncele / Hata Bildir" ikon="book-open-page-variant" tur="ikinci" onPress={onIncele} style={s.tam} />
      <Dugme metin="Çıkış" tur="sade" onPress={onCik} style={s.tam} />
    </Kart>
  );
}

/** Oda maçı: herkes bitmeden bekleme, bitince sıralama. */
export function YeniMacOda({
  oyuncular,
  benSkor,
  sorular,
  adimlar,
  onIncele,
  onCik,
}: {
  /** null = diğer oyuncular hâlâ oynuyor. */
  oyuncular: OdaOyuncu[] | null;
  benSkor: number;
  sorular: DuelloSoru[];
  adimlar: readonly MacAdim[];
  onIncele: () => void;
  onCik: () => void;
}) {
  if (oyuncular == null) {
    return (
      <YeniSayfa baslik="Oda Sonucu" onGeri={onCik} geriOzel ortala>
        <Bekleme skor={benSkor} metin="Diğer oyuncular hâlâ oynuyor. Hepsi bitince sıralama burada çıkacak." onIncele={onIncele} onCik={onCik} />
      </YeniSayfa>
    );
  }
  return (
    <SonucSayfa
      onGeri={onCik}
      altSabit={
        <>
          <Dugme metin="Er Meydanı'na Dön" ikon="sword-cross" onPress={onCik} />
          <Dugme metin="İncele / Hata Bildir" ikon="book-open-page-variant" tur="ikinci" kucuk onPress={onIncele} />
        </>
      }>
      <Ust baslik="Oda Sıralaması" />
      <Kart>
        {oyuncular.map((p, i) => {
          const kazanan = i === 0;
          return (
            <View
              key={i}
              style={[s.odaSatir, i === oyuncular.length - 1 && s.yanlisSon, p.ben && s.odaBen]}
              accessible
              accessibilityLabel={`${i + 1}. sıra, ${p.rumuz}${p.ben ? ', sen' : ''}, ${p.skor ?? 0} puan${kazanan ? ', kazanan' : ''}${p.ayrildi ? ', ayrıldı' : ''}`}>
              <View style={[s.odaNo, kazanan && s.odaNoKazanan]}>
                {kazanan ? (
                  <MaterialCommunityIcons name="trophy" size={o(18)} color={R.beyaz} />
                ) : (
                  <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
                    {i + 1}
                  </Yazi>
                )}
              </View>
              <View style={s.esnek}>
                <Yazi boyut={15} agirlik="kalin" numberOfLines={1}>
                  {p.rumuz}
                  {p.ben ? ' (sen)' : ''}
                </Yazi>
                {p.ayrildi ? (
                  <Yazi boyut={12.5} agirlik="yari" renk={R.soluk}>
                    Ayrıldı
                  </Yazi>
                ) : kazanan ? (
                  <Yazi boyut={12.5} agirlik="yari" renk={R.altinKoyu}>
                    Kazanan
                  </Yazi>
                ) : null}
              </View>
              <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu}>
                {p.skor ?? 0}
              </Yazi>
            </View>
          );
        })}
      </Kart>
      <Bilgiler adimlar={adimlar} />
      <Yanlislar sorular={sorular} adimlar={adimlar} onIncele={onIncele} />
    </SonucSayfa>
  );
}

/** Soru havuzu boş ya da yüklenemedi. */
export function YeniMacHata({ onGeri }: { onGeri: () => void }) {
  return (
    <YeniSayfa baslik="Er Meydanı" onGeri={onGeri} ortala>
      <BosDurum ikon="alert-circle-outline" baslik="Sorular yüklenemedi" metin="Soru havuzu açılamadı. Lütfen tekrar dene." dugme={{ metin: 'Geri dön', onPress: onGeri }} />
    </YeniSayfa>
  );
}

/* ------------------------------------------------------------------- İNCELEME */

export function YeniMacIncele({
  sorular,
  adimlar,
  hataSoru,
  hataMetin,
  durum,
  onHataAc,
  onHataMetin,
  onBildir,
  onKapat,
  onGeri,
}: {
  sorular: DuelloSoru[];
  adimlar: readonly MacAdim[];
  hataSoru: DuelloSoru | null;
  hataMetin: string;
  durum: 'yaz' | 'gonderiliyor' | 'ok' | 'hata';
  onHataAc: (s: DuelloSoru) => void;
  onHataMetin: (t: string) => void;
  onBildir: () => void;
  onKapat: () => void;
  onGeri: () => void;
}) {
  return (
    <YeniSayfa baslik="İncele / Hata Bildir" onGeri={onGeri} geriOzel>
      {adimlar.map((a, i) => {
        const soru = sorular[i];
        if (!soru) return null;
        const etiket = a.dogru ? 'Doğru' : a.secilen == null ? 'Boş' : 'Yanlış';
        return (
          <Kart key={i} style={s.inceleKart}>
            <View style={s.inceleUst}>
              <View style={[s.rozet, a.dogru ? s.rozetDogru : s.rozetYanlis]}>
                <MaterialCommunityIcons name={a.dogru ? 'check' : 'close'} size={o(14)} color={R.beyaz} />
                <Yazi boyut={12.5} agirlik="cokKalin" renk={R.beyaz}>
                  {etiket}
                </Yazi>
              </View>
              <Yazi boyut={12.5} agirlik="yari" renk={R.soluk} numberOfLines={1} style={s.inceleKaynak}>
                {i + 1}/{adimlar.length}
                {soru.kaynak ? ` · ${soru.kaynak}` : ''}
              </Yazi>
            </View>
            <SoruMetni yeni variant="kucuk" bold metin={soru.soru} />
            {soru.siklar.map((metin, j) => {
              const dogruSik = j === soru.dogru;
              const benimYanlis = j === a.secilen && !dogruSik;
              const renk = dogruSik ? R.yesilKoyu : benimYanlis ? R.kirmiziKoyu : R.metin;
              return (
                <View
                  key={j}
                  style={[s.inceleSik, dogruSik && s.sikDogru, benimYanlis && s.sikYanlis]}
                  accessible
                  accessibilityLabel={`${harf(j)} şıkkı: ${metin}${dogruSik ? ', doğru cevap' : benimYanlis ? ', senin cevabın, yanlış' : ''}`}>
                  <Yazi boyut={14} agirlik="cokKalin" renk={renk} style={s.inceleHarf}>
                    {harf(j)}
                  </Yazi>
                  <Yazi boyut={14} agirlik={dogruSik || benimYanlis ? 'kalin' : 'orta'} renk={renk} style={s.esnek}>
                    {metin}
                  </Yazi>
                  {dogruSik || benimYanlis ? (
                    <MaterialCommunityIcons name={dogruSik ? 'check-circle' : 'close-circle'} size={o(20)} color={dogruSik ? R.yesil : R.kirmizi} />
                  ) : null}
                </View>
              );
            })}
            {soru.aciklama ? (
              <View style={s.aciklama}>
                <Yazi boyut={12.5} agirlik="cokKalin" renk={R.altinKoyu}>
                  Açıklama
                </Yazi>
                <AciklamaMetni variant="kucuk" color="anaMetin" metin={soru.aciklama} />
                {soru.celdirici ? (
                  <Yazi boyut={13} renk={R.soluk}>
                    Neden diğerleri yanlış: {soru.celdirici}
                  </Yazi>
                ) : null}
              </View>
            ) : null}
            <Dugme metin="Bu soruda hata var, bildir" ikon="flag-outline" tur="tehlike" kucuk onPress={() => onHataAc(soru)} />
          </Kart>
        );
      })}

      <Pencere acik={hataSoru != null} onKapat={onKapat} baslik={durum === 'ok' ? undefined : 'Hata bildir'} orta>
        {durum === 'ok' ? (
          <View style={s.tesekkur}>
            <MaterialCommunityIcons name="check-circle" size={o(44)} color={R.yesil} />
            <Yazi boyut={16} agirlik="kalin" style={s.ortaYazi} accessibilityLiveRegion="polite">
              Teşekkürler. Bildirimin bize ulaştı.
            </Yazi>
            <Dugme metin="Tamam" onPress={onKapat} style={s.tam} />
          </View>
        ) : (
          <>
            <Yazi boyut={12.5} renk={R.soluk}>
              Seçilen soru: {hataSoru?.id} · {hataSoru?.kaynak}
            </Yazi>
            <Yazi boyut={14} agirlik="yari" numberOfLines={3}>
              {hataSoru?.soru}
            </Yazi>
            <Girdi
              etiket="Hata nedir?"
              cokSatir
              value={hataMetin}
              onChangeText={onHataMetin}
              placeholder="Yanlış cevap, yazım hatası, madde no. Kısaca anlat."
              hata={durum === 'hata' ? 'Gönderilemedi, tekrar dene.' : null}
            />
            <View style={s.altSatir}>
              <Dugme metin="Vazgeç" tur="ikinci" onPress={onKapat} style={s.esnek} />
              <Dugme
                metin="Gönder"
                onPress={onBildir}
                pasif={!hataMetin.trim()}
                yukleniyor={durum === 'gonderiliyor'}
                style={s.esnek}
              />
            </View>
          </>
        )}
      </Pencere>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  tam: { alignSelf: 'stretch' },
  ortaYazi: { textAlign: 'center' },

  // Soru anı
  ustKap: { gap: 8 },
  hud: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  halka: { alignItems: 'center', justifyContent: 'center' },
  halkaIc: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  oyuncu: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
  },
  oyuncuDeger: { alignSelf: 'stretch', minHeight: 26, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 10, backgroundColor: R.yesilAcik },
  ilerleme: { gap: 5 },
  cubuk: { height: 8, borderRadius: 4, backgroundColor: R.iz, overflow: 'hidden' },
  cubukDolu: { height: '100%', borderRadius: 4, backgroundColor: R.yesilKoyu },
  soruIc: { gap: 10, paddingBottom: 20 },
  soruKart: { paddingVertical: 12 },
  sik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 54,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    ...golge,
  },
  sikDogru: { backgroundColor: '#E6F1E0', borderColor: R.yesil },
  sikYanlis: { backgroundColor: R.pembe, borderColor: R.kirmizi },
  sikSoluk: { opacity: 0.6 },
  sikHarf: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesilAcik },
  sikHarfDogru: { backgroundColor: R.yesil },
  sikHarfYanlis: { backgroundColor: R.kirmizi },
  sikMetin: { flex: 1, minWidth: 0 },

  // Sonuç
  hero: {
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: R.kenar,
    borderBottomWidth: 2.5,
    borderBottomColor: R.altin,
    backgroundColor: R.kart,
    ...golge,
  },
  skorSatir: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch', gap: 8 },
  ayrac: { width: 1.5, alignSelf: 'stretch', marginVertical: 14, backgroundColor: R.altin },
  skorKutu: { flex: 1, alignItems: 'center', gap: 0, paddingVertical: 8, paddingHorizontal: 8, borderRadius: 18, borderWidth: 1.5, borderColor: R.kenar, backgroundColor: R.kart },
  skorKutuKazanan: { borderWidth: 2.5, borderColor: R.altin, backgroundColor: R.sari },
  durumSatir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 44 },
  puanKart: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  eloKart: { alignItems: 'center', gap: 4 },
  eloSatir: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bilgiKart: { paddingVertical: 10 },
  bilgiSatir: { flexDirection: 'row', alignItems: 'center' },
  bilgiHucre: { flex: 1, alignItems: 'center', gap: 1, paddingHorizontal: 4 },
  bilgiCizgi: { width: 1.5, height: 36, backgroundColor: R.altin },
  yanlisYok: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  yanlisSatir: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: R.kenar },
  yanlisSon: { borderBottomWidth: 0 },
  altSatir: { flexDirection: 'row', gap: 10 },
  bekleKart: { alignItems: 'center', gap: 12, paddingVertical: 24 },

  odaSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingVertical: 8, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: R.kenar },
  odaBen: { backgroundColor: R.altinZemin, borderRadius: 12, borderBottomWidth: 0 },
  odaNo: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesilAcik },
  odaNoKazanan: { backgroundColor: R.altinKoyu },

  // İnceleme
  inceleKart: { gap: 8 },
  inceleUst: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rozet: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 10 },
  rozetDogru: { backgroundColor: R.yesil },
  rozetYanlis: { backgroundColor: R.kirmiziKoyu },
  inceleKaynak: { flex: 1, textAlign: 'right' },
  inceleSik: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 10, paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: R.kenar, backgroundColor: R.kart },
  inceleHarf: { minWidth: 18 },
  aciklama: { gap: 4, padding: 12, borderRadius: 14, backgroundColor: R.sari },
  tesekkur: { alignItems: 'center', gap: 12 },
});
