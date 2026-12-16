/**
 * YENİ AÇIK TEMA — Giriş / kayıt ekranı (16 Ara 2026, A seçeneği: ortada anka, altında marka adı,
 * Giriş yap / Kayıt ol bölmesi). Yalnız görünüm; kimlik doğrulama, rıza kuralı ve hata metinleri
 * `components/auth/auth-ekrani.tsx` içinde kalır.
 * Öncelik sırası bugünküyle aynı: Google ana yol, e-posta ikincil.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Image as ExpoImage } from 'expo-image';
import { Image, Platform, StyleSheet, View } from 'react-native';

import { GOOGLE_LOGO } from '../../assets/auth-gorselleri';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi } from './ortak';
import { Dugme, Girdi, Kart, YeniSayfa } from './parcalar';

const ANKA = require('../../../assets/ui/anasayfa/anka.png');

export type YeniAuthProps = {
  kayitMi: boolean;
  onMod: (kayit: boolean) => void;
  eposta: string;
  onEposta: (t: string) => void;
  sifre: string;
  onSifre: (t: string) => void;
  sifreTekrar: string;
  onSifreTekrar: (t: string) => void;
  sartlar: boolean;
  onSartlar: () => void;
  onSartlarAc: () => void;
  mesgul: boolean;
  mesaj: { tip: 'hata' | 'bilgi'; metin: string } | null;
  oturumDustu: boolean;
  telefonAcik: boolean;
  /** Android'de Apple düğmesi (uzaktan ayarla açılır). */
  appleAndroid?: boolean;
  onGoogle: () => void;
  onApple: () => void;
  onGonder: () => void;
  onUnuttum: () => void;
  onTelefon: () => void;
  resmiNot: string;
  teshisAdres?: string;
};

export function YeniAuth(a: YeniAuthProps) {
  const eylem = a.kayitMi ? 'kaydol' : 'giriş yap';
  return (
    <YeniSayfa>
      <View style={s.marka}>
        <Image source={ANKA} style={s.anka} resizeMode="contain" accessibilityLabel="Mevzu JSPS logosu" />
        <Yazi boyut={30} agirlik="serif" renk={R.yesilKoyu} accessibilityRole="header" style={s.orta}>
          Mevzu JSPS
        </Yazi>
      </View>

      {a.oturumDustu ? (
        <View style={s.dusus} accessibilityRole="alert">
          <MaterialCommunityIcons name="cellphone-lock" size={o(22)} color={R.altinKoyu} />
          <Yazi boyut={13.5} agirlik="yari" style={s.esnek}>
            Hesabına başka bir cihazdan giriş yapıldı; güvenlik gereği bu cihazdaki oturum kapatıldı. Devam etmek
            için tekrar giriş yap.
          </Yazi>
        </View>
      ) : null}

      <View style={s.bolme} accessibilityRole="tablist">
        {[
          { k: false, ad: 'Giriş yap' },
          { k: true, ad: 'Kayıt ol' },
        ].map((x) => {
          const sec = x.k === a.kayitMi;
          return (
            <Bas
              key={x.ad}
              onPress={() => a.onMod(x.k)}
              accessibilityRole="tab"
              accessibilityLabel={x.ad}
              accessibilityState={{ selected: sec }}
              style={[s.bolmeDugme, sec && s.bolmeSecili]}>
              <Yazi boyut={15} agirlik={sec ? 'cokKalin' : 'yari'} renk={sec ? R.beyaz : R.soluk} numberOfLines={1}>
                {x.ad}
              </Yazi>
            </Bas>
          );
        })}
      </View>

      {/* Şartlar onayı: HER İKİ modda zorunlu (Google ve Apple girişten de hesap açılabilir). */}
      <Bas
        onPress={a.onSartlar}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: a.sartlar }}
        accessibilityLabel="Kullanım Şartları ve Gizlilik Politikası'nı kabul ediyorum"
        style={s.sart}>
        <View style={[s.kutu, a.sartlar && s.kutuDolu]}>
          {a.sartlar ? <MaterialCommunityIcons name="check" size={o(16)} color={R.beyaz} /> : null}
        </View>
        <Yazi boyut={13} renk={R.soluk} style={s.esnek}>
          <Yazi boyut={13} agirlik="kalin" renk={R.yesilKoyu} onPress={a.onSartlarAc} accessibilityRole="link">
            Kullanım Şartları ve Gizlilik Politikası
          </Yazi>
          {"'nı okudum, kabul ediyorum."}
        </Yazi>
      </Bas>

      {/* Ana yol: Google. Apple yalnız iOS'ta, Apple'ın kendi düğmesiyle. */}
      <View style={s.saglayici}>
        <Bas
          disabled={a.mesgul}
          onPress={a.onGoogle}
          accessibilityRole="button"
          accessibilityLabel={`Google ile ${eylem}`}
          accessibilityState={{ disabled: a.mesgul }}
          style={[s.google, a.mesgul && s.pasif]}>
          <ExpoImage source={GOOGLE_LOGO} style={s.googleLogo} contentFit="contain" />
          <Yazi boyut={16} agirlik="cokKalin" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
            Google ile {eylem}
          </Yazi>
        </Bas>
        {Platform.OS === 'ios' ? (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={
              a.kayitMi
                ? AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP
                : AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
            }
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
            cornerRadius={18}
            style={[s.apple, a.mesgul && s.pasif]}
            onPress={() => {
              if (!a.mesgul) a.onApple();
            }}
          />
        ) : a.appleAndroid ? (
          <Bas
            disabled={a.mesgul}
            onPress={a.onApple}
            accessibilityRole="button"
            accessibilityLabel={`Apple ile ${eylem}`}
            accessibilityState={{ disabled: a.mesgul }}
            style={[s.google, a.mesgul && s.pasif]}>
            <MaterialCommunityIcons name="apple" size={28} color="#000000" />
            <Yazi boyut={16} agirlik="cokKalin" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
              Apple ile {eylem}
            </Yazi>
          </Bas>
        ) : null}
      </View>

      <View style={s.ayrac}>
        <View style={s.cizgi} />
        <Yazi boyut={13} renk={R.soluk} agirlik="yari">
          ya da e-posta ile {eylem}
        </Yazi>
        <View style={s.cizgi} />
      </View>

      <View style={s.form}>
        <Girdi
          ikon="email-outline"
          placeholder="E-posta adresi"
          value={a.eposta}
          onChangeText={a.onEposta}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          inputMode="email"
          textContentType="emailAddress"
          autoComplete="email"
        />
        <Girdi
          ikon="lock-outline"
          placeholder="Şifre"
          value={a.sifre}
          onChangeText={a.onSifre}
          gizli
          autoCapitalize="none"
          autoCorrect={false}
          textContentType={a.kayitMi ? 'newPassword' : 'password'}
          autoComplete={a.kayitMi ? 'new-password' : 'current-password'}
        />
        {a.kayitMi ? (
          <Girdi
            ikon="lock-check-outline"
            placeholder="Şifre (tekrar)"
            value={a.sifreTekrar}
            onChangeText={a.onSifreTekrar}
            gizli
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="newPassword"
            autoComplete="new-password"
          />
        ) : (
          <Bas
            onPress={a.onUnuttum}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Şifremi unuttum"
            style={s.unuttum}>
            <Yazi boyut={14} agirlik="kalin" renk={R.yesilKoyu}>
              Şifremi unuttum
            </Yazi>
          </Bas>
        )}

        {a.mesaj ? (
          <View
            style={[s.mesaj, a.mesaj.tip === 'hata' ? s.mesajHata : s.mesajBilgi]}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite">
            <MaterialCommunityIcons
              name={a.mesaj.tip === 'hata' ? 'alert-circle-outline' : 'information-outline'}
              size={o(20)}
              color={a.mesaj.tip === 'hata' ? R.kirmiziKoyu : R.yesil}
            />
            <Yazi boyut={13.5} agirlik="yari" renk={a.mesaj.tip === 'hata' ? R.kirmiziKoyu : R.yesilKoyu} style={s.esnek}>
              {a.mesaj.metin}
            </Yazi>
          </View>
        ) : null}

        <Dugme
          metin={a.kayitMi ? 'E-posta ile kaydol' : 'E-posta ile giriş yap'}
          onPress={a.onGonder}
          yukleniyor={a.mesgul}
        />

        {a.telefonAcik ? (
          <Dugme
            metin={`Telefon ile ${eylem}`}
            ikon="cellphone-message"
            tur="ikinci"
            onPress={a.onTelefon}
            pasif={a.mesgul}
          />
        ) : null}
      </View>

      <Bas
        onPress={() => a.onMod(!a.kayitMi)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={a.kayitMi ? 'Giriş yap' : 'Hesap oluştur'}
        style={s.altLink}>
        <Yazi boyut={14} renk={R.soluk} style={s.orta}>
          {a.kayitMi ? 'Zaten hesabın var mı? ' : 'Hesabın yok mu? '}
          <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
            {a.kayitMi ? 'Giriş yap' : 'Hesap oluştur'}
          </Yazi>
        </Yazi>
      </Bas>

      <Yazi boyut={12} renk={R.soluk} style={s.orta}>
        {a.resmiNot}
      </Yazi>

      {a.teshisAdres ? (
        <View style={s.teshis}>
          <Yazi boyut={12} agirlik="kalin" renk={R.soluk}>
            TEŞHİS: dönüş adresi (Supabase Redirect URLs listesinde OLMALI):
          </Yazi>
          <Yazi boyut={12} agirlik="kalin" renk={R.yesilKoyu} selectable>
            {a.teshisAdres}
          </Yazi>
        </View>
      ) : null}
    </YeniSayfa>
  );
}

export type YeniHesapProps = {
  hazir: boolean;
  girisli: boolean;
  reaktiveEdildi: boolean;
  onReaktiveKapat: () => void;
  ad: string;
  eposta: string;
  telefon?: string | null;
  hesapIslemi: 'cikis' | 'sil' | null;
  mesgul: boolean;
  hata: string | null;
  onGiris: () => void;
  onCikis: () => void;
  onSil: () => void;
  onGeri: () => void;
  onYasal: () => void;
  teshisAdres?: string;
};

/** Girişten sonraki hesap ekranı: bilgi, çıkış, en altta hesap silme. */
export function YeniHesap(a: YeniHesapProps) {
  return (
    <YeniSayfa baslik="Hesap" onGeri={a.onGeri}>
      <View style={s.marka}>
        <Image source={ANKA} style={s.anka} resizeMode="contain" accessibilityLabel="Mevzu JSPS logosu" />
        <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
          Hesabınla ilerlemen güvende olur; cihaz değiştirsen de kaybolmaz ve ileride satın alımların hesabına bağlanır.
        </Yazi>
      </View>

      {a.reaktiveEdildi ? (
        <View style={[s.mesaj, s.mesajBilgi]} accessibilityRole="alert">
          <MaterialCommunityIcons name="restore" size={o(22)} color={R.yesil} />
          <Yazi boyut={13.5} agirlik="yari" style={s.esnek}>
            Hoş geldin! Hesabın silinmek üzereydi. Tekrar giriş yaptığın için geri getirildi.
          </Yazi>
          <Bas onPress={a.onReaktiveKapat} hitSlop={8} accessibilityRole="button" accessibilityLabel="Kapat" style={s.kapat}>
            <MaterialCommunityIcons name="close" size={o(20)} color={R.soluk} />
          </Bas>
        </View>
      ) : null}

      {!a.hazir ? (
        <Kart style={s.hesapKart}>
          <MaterialCommunityIcons name="clock-outline" size={o(24)} color={R.altinKoyu} />
          <Yazi boyut={14} renk={R.soluk} style={s.esnek}>
            Üyelik yakında açılacak. Şu an tüm özellikler girişsiz de kullanılabilir.
          </Yazi>
        </Kart>
      ) : a.girisli ? (
        <Kart style={s.hesapKart}>
          <MaterialCommunityIcons name="check-circle-outline" size={o(26)} color={R.yesil} />
          <View style={s.esnek}>
            {a.ad ? (
              <Yazi boyut={16} agirlik="cokKalin" numberOfLines={1}>
                {a.ad}
              </Yazi>
            ) : null}
            <Yazi boyut={14} numberOfLines={1}>
              {a.eposta}
            </Yazi>
            {a.telefon ? (
              <Yazi boyut={13} renk={R.soluk}>
                {a.telefon}
              </Yazi>
            ) : null}
          </View>
          <Dugme
            metin="Çıkış"
            ikon="logout"
            tur="ikinci"
            kucuk
            onPress={a.onCikis}
            pasif={!!a.hesapIslemi}
            yukleniyor={a.hesapIslemi === 'cikis'}
            style={s.cikis}
          />
        </Kart>
      ) : (
        <>
          <Dugme metin="Google ile giriş yap" tur="ikinci" ikon="google" onPress={a.onGiris} yukleniyor={a.mesgul} />
          {a.hata ? (
            <View style={[s.mesaj, s.mesajHata]} accessibilityRole="alert">
              <MaterialCommunityIcons name="alert-circle-outline" size={o(20)} color={R.kirmiziKoyu} />
              <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} style={s.esnek}>
                {a.hata}
              </Yazi>
            </View>
          ) : null}
          <Yazi boyut={13} renk={R.soluk} style={s.orta}>
            Giriş yaparak{' '}
            <Yazi boyut={13} agirlik="kalin" renk={R.yesilKoyu} onPress={a.onYasal} accessibilityRole="link">
              Gizlilik Politikası ve Kullanım Şartları
            </Yazi>
            {"'nı kabul etmiş olursun."}
          </Yazi>
        </>
      )}

      {a.teshisAdres ? (
        <View style={s.teshis}>
          <Yazi boyut={12} agirlik="kalin" renk={R.soluk}>
            TEŞHİS: dönüş adresi (Supabase Redirect URLs listesinde OLMALI):
          </Yazi>
          <Yazi boyut={12} agirlik="kalin" renk={R.yesilKoyu} selectable>
            {a.teshisAdres}
          </Yazi>
        </View>
      ) : null}

      <Bas onPress={a.onGeri} accessibilityRole="button" accessibilityLabel={a.girisli ? 'Kapat' : 'Şimdilik girişsiz devam et'} style={s.altLink}>
        <Yazi boyut={14} agirlik="kalin" renk={R.soluk}>
          {a.girisli ? 'Kapat' : 'Şimdilik girişsiz devam et'}
        </Yazi>
      </Bas>

      {a.hazir && a.girisli ? (
        <View style={s.tehlike}>
          <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
            Hesabın ve verilerin 30 gün içinde kalıcı olarak silinir.
          </Yazi>
          <Dugme
            metin="Hesabı Sil"
            ikon="account-remove-outline"
            tur="tehlike"
            onPress={a.onSil}
            pasif={!!a.hesapIslemi}
            yukleniyor={a.hesapIslemi === 'sil'}
          />
        </View>
      ) : null}
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  hesapKart: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cikis: { minWidth: 92 },
  kapat: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  tehlike: { gap: 8, marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: R.kenar },
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  marka: { alignItems: 'center', gap: 4, paddingTop: 4 },
  anka: { width: 104, height: 80 },
  dusus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: R.sariKenar,
    backgroundColor: R.sari,
  },
  bolme: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: R.iz },
  bolmeDugme: { flex: 1, minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, borderWidth: 1.5, borderColor: 'transparent' },
  bolmeSecili: { backgroundColor: R.yesilKoyu, borderColor: R.altin },
  sart: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  kutu: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: R.soluk,
    backgroundColor: R.kart,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kutuDolu: { backgroundColor: R.yesilKoyu, borderColor: R.yesilKoyu },
  saglayici: { gap: 10 },
  google: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 54,
    paddingHorizontal: 18,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.beyaz,
  },
  googleLogo: { width: 28, height: 28 },
  apple: { height: 54, width: '100%' },
  pasif: { opacity: 0.5 },
  ayrac: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 2 },
  cizgi: { flex: 1, height: 1, backgroundColor: R.kenar },
  form: { gap: 12 },
  unuttum: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center' },
  mesaj: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 14, borderWidth: 1 },
  mesajHata: { backgroundColor: R.pembe, borderColor: R.pembeKenar },
  mesajBilgi: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar },
  altLink: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  teshis: { gap: 4, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
});
