/**
 * YENİ AÇIK TEMA — küçük form ekranları (16 Ara 2026): Hata/Öneri Bildir, Promosyon Kodu,
 * Telegram'a Bağlan. Veri ve gönderim eski ekran dosyalarında kalır; buraya proplarla gelir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { Bas, DurumKart, R, Yazi } from './ortak';
import { BosDurum, Dugme, Girdi, Kart, YeniSayfa, type IkonAdi } from './parcalar';

/** Başarı sayfası: büyük onay ikonu, başlık, açıklama, isteğe bağlı düğme. */
function Basari({ baslik, ad, metin, onGeri, dugme }: { baslik: string; ad: string; metin: string; onGeri: () => void; dugme?: { metin: string; onPress: () => void } }) {
  return (
    <YeniSayfa baslik={baslik} onGeri={onGeri} ortala>
      <View accessible accessibilityLiveRegion="polite" accessibilityLabel={`${ad}. ${metin}`} style={s.basari}>
        <View style={s.basariDaire}>
          <MaterialCommunityIcons name="check" size={o(40)} color={R.yesil} />
        </View>
        <Yazi boyut={22} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
          {ad}
        </Yazi>
        <Yazi boyut={15} renk={R.soluk} style={s.orta}>
          {metin}
        </Yazi>
      </View>
      {dugme ? <Dugme metin={dugme.metin} onPress={dugme.onPress} /> : null}
    </YeniSayfa>
  );
}

/** Hata satırı (kırmızı yazı + ikon). */
function HataSatir({ metin }: { metin: string }) {
  return (
    <View style={s.hata} accessible accessibilityLiveRegion="polite" accessibilityLabel={metin}>
      <MaterialCommunityIcons name="alert-circle-outline" size={o(18)} color={R.kirmiziKoyu} />
      <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} style={s.esnek}>
        {metin}
      </Yazi>
    </View>
  );
}

// ───────────────────────── Hata/Öneri Bildir

export type GeriBildirimTur = 'hata' | 'oneri' | 'diger';

const TURLER: { k: GeriBildirimTur; ad: string; ikon: IkonAdi }[] = [
  { k: 'hata', ad: 'Hata', ikon: 'bug-outline' },
  { k: 'oneri', ad: 'Öneri', ikon: 'lightbulb-outline' },
  { k: 'diger', ad: 'Diğer', ikon: 'message-text-outline' },
];

export function YeniGeriBildirim({
  kartBilgi,
  tur,
  onTur,
  mesaj,
  onMesaj,
  gonderiliyor,
  hata,
  basarili,
  onGonder,
  onGeri,
}: {
  /** Hangi karttan gelindiyse madde adı (yoksa boş). */
  kartBilgi?: string;
  tur: GeriBildirimTur;
  onTur: (t: GeriBildirimTur) => void;
  mesaj: string;
  onMesaj: (m: string) => void;
  gonderiliyor: boolean;
  hata: boolean;
  basarili: boolean;
  onGonder: () => void;
  onGeri: () => void;
}) {
  if (basarili) return <Basari baslik="Hata/Öneri Bildir" ad="Teşekkürler" metin="Değerlendirmen bize ulaştı." onGeri={onGeri} />;
  const pasif = mesaj.trim().length === 0 || gonderiliyor;
  return (
    <YeniSayfa
      baslik="Hata/Öneri Bildir"
      onGeri={onGeri}
      altSabit={
        <>
          {hata ? <HataSatir metin="Gönderilemedi, tekrar dene." /> : null}
          <Dugme metin="Gönder" ikon="send" onPress={onGonder} pasif={pasif} yukleniyor={gonderiliyor} />
        </>
      }>
      {kartBilgi ? (
        <Kart vurgu style={s.kartBilgi}>
          <MaterialCommunityIcons name="file-document-outline" size={o(20)} color={R.altinKoyu} />
          <Yazi boyut={13.5} agirlik="yari" style={s.esnek} numberOfLines={3}>
            {kartBilgi}
          </Yazi>
        </Kart>
      ) : null}
      <View style={s.tipler}>
        {TURLER.map((t) => {
          const a = t.k === tur;
          return (
            <Bas
              key={t.k}
              onPress={() => onTur(t.k)}
              accessibilityRole="button"
              accessibilityLabel={t.ad}
              accessibilityState={{ selected: a }}
              style={[s.tip, a && s.tipSecili]}>
              <MaterialCommunityIcons name={a ? 'check-circle' : t.ikon} size={o(18)} color={a ? R.yesil : R.soluk} />
              <Yazi boyut={14} agirlik="kalin" renk={a ? R.yesilKoyu : R.metin} numberOfLines={1}>
                {t.ad}
              </Yazi>
            </Bas>
          );
        })}
      </View>
      <Girdi etiket="Görüşün" placeholder="Görüşünü yaz…" value={mesaj} onChangeText={onMesaj} editable={!gonderiliyor} cokSatir style={s.webSade} />
    </YeniSayfa>
  );
}

// ───────────────────────── Promosyon Kodu

export type PromoBasari = { tip: 'acildi' } | { tip: 'indirim'; yuzde: number };

export function YeniPromoKod({
  girisli,
  kod,
  onKod,
  hata,
  gonderiliyor,
  basari,
  onKullan,
  onGiris,
  onTamam,
  onPaywall,
  onGeri,
}: {
  girisli: boolean;
  kod: string;
  onKod: (k: string) => void;
  hata: string | null;
  gonderiliyor: boolean;
  basari: PromoBasari | null;
  onKullan: () => void;
  onGiris: () => void;
  onTamam: () => void;
  onPaywall: () => void;
  onGeri: () => void;
}) {
  if (!girisli) {
    return (
      <YeniSayfa baslik="Promosyon Kodu" onGeri={onGeri} ortala>
        <BosDurum ikon="account-lock-outline" baslik="Önce giriş yap" metin="Kodu kullanmak için hesabınla giriş yapmalısın." dugme={{ metin: 'Giriş yap', onPress: onGiris }} />
      </YeniSayfa>
    );
  }
  if (basari) {
    const indirim = basari.tip === 'indirim';
    return (
      <Basari
        baslik="Promosyon Kodu"
        onGeri={onGeri}
        ad={indirim ? `%${basari.yuzde} indirim tanımlandı` : 'Kod kabul edildi'}
        metin={indirim ? 'Yıllık ya da ömür boyu üyeliği seçtiğinde indirim fiyatına yansıyacak.' : 'Erişimin açıldı. İyi çalışmalar!'}
        dugme={{ metin: indirim ? 'Yıllık planı gör' : 'Tamam', onPress: indirim ? onPaywall : onTamam }}
      />
    );
  }
  const pasif = kod.trim().length === 0 || gonderiliyor;
  return (
    <YeniSayfa
      baslik="Promosyon Kodu"
      onGeri={onGeri}
      altSabit={<Dugme metin="Kodu kullan" onPress={onKullan} pasif={pasif} yukleniyor={gonderiliyor} />}>
      <Yazi boyut={15} renk={R.soluk}>
        Elindeki promosyon veya indirim kodunu gir. Bedava erişim kodları anında açar; indirim kodları üyelik fiyatına yansır.
      </Yazi>
      <Girdi
        etiket="Kod"
        ikon="ticket-percent-outline"
        placeholder="ÖRN: JSPS2026"
        value={kod}
        onChangeText={onKod}
        hata={hata}
        style={s.webSade}
        autoCapitalize="characters"
        autoCorrect={false}
        autoComplete="off"
        maxLength={40}
        editable={!gonderiliyor}
        returnKeyType="done"
        onSubmitEditing={onKullan}
      />
    </YeniSayfa>
  );
}

// ───────────────────────── Telegram'a Bağlan

export function YeniTelegramBaglan({
  hazir,
  girisli,
  kod,
  yukleniyor,
  hata,
  onUret,
  onAc,
  onGiris,
  onGeri,
}: {
  hazir: boolean;
  girisli: boolean;
  kod: string | null;
  yukleniyor: boolean;
  hata: boolean;
  onUret: () => void;
  onAc: () => void;
  onGiris: () => void;
  onGeri: () => void;
}) {
  return (
    <YeniSayfa baslik="Telegram'a Bağlan" onGeri={onGeri}>
      <Yazi boyut={15} renk={R.soluk}>
        Telegram topluluğumuzdaki botta hesabını doğrula: premium isen Soru-Cevap'ta sınırsız soru sorabilir, rütbene özel gruba katılabilirsin.
      </Yazi>

      {!hazir ? (
        <DurumKart />
      ) : !girisli ? (
        <BosDurum ikon="account-lock-outline" baslik="Önce giriş yap" metin="Bağlanma kodu hesabına özel üretilir." dugme={{ metin: 'Giriş yap', onPress: onGiris }} />
      ) : (
        <>
          <Kart style={s.kodKart}>
            <Yazi boyut={13} agirlik="kalin" renk={R.soluk}>
              Bağlanma kodun
            </Yazi>
            {yukleniyor ? (
              <DurumKart />
            ) : hata ? (
              <HataSatir metin="Kod üretilemedi. İnternetini kontrol edip tekrar dene." />
            ) : (
              <Yazi
                boyut={38}
                agirlik="cokKalin"
                renk={R.yesilKoyu}
                selectable
                accessibilityLabel={kod ? `Bağlanma kodun: ${kod.split('').join(' ')}` : 'Kod yok'}
                style={s.kod}>
                {kod ?? '······'}
              </Yazi>
            )}
            <View style={s.adimlar}>
              <Adim no="1" metin="Aşağıdaki düğmeyle Telegram'da botu aç. Kod otomatik gider." />
              <Adim no="2" metin={`Açılmazsa botta şunu yaz: /baglan ${kod ?? 'KOD'}`} />
            </View>
          </Kart>
          <Dugme metin="Telegram'da bağlan" ikon="send" onPress={onAc} pasif={yukleniyor} />
          <Dugme metin="Yeni kod üret" ikon="refresh" tur="ikinci" onPress={onUret} pasif={yukleniyor} />
        </>
      )}

      <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
        Kod tek kullanımlıktır ve 1 saat geçerlidir. Rütbeni uygulamadan değiştiremezsin; gruplar rütbene göre ayrılır.
      </Yazi>
    </YeniSayfa>
  );
}

function Adim({ no, metin }: { no: string; metin: string }) {
  return (
    <View style={s.adim} accessible accessibilityLabel={`Adım ${no}: ${metin}`}>
      <View style={s.adimNo}>
        <Yazi boyut={13} agirlik="cokKalin" renk={R.altinKoyu}>
          {no}
        </Yazi>
      </View>
      <Yazi boyut={14} style={s.esnek} selectable>
        {metin}
      </Yazi>
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  webSade: { outlineStyle: 'none', borderWidth: 0 } as object,
  orta: { textAlign: 'center' },
  basari: { alignItems: 'center', gap: 10, paddingVertical: 24, paddingHorizontal: 12 },
  basariDaire: { width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesilAcik, borderWidth: 1, borderColor: R.yesilAcikKenar },
  hata: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  kartBilgi: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  tipler: { flexDirection: 'row', gap: 8 },
  tip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 46,
    paddingHorizontal: 6,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  tipSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil },

  kodKart: { alignItems: 'center', gap: 8, paddingVertical: 18 },
  kod: { letterSpacing: 6, textAlign: 'center', marginVertical: 4 },
  adimlar: { alignSelf: 'stretch', gap: 10, marginTop: 6 },
  adim: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  adimNo: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
});
