/**
 * Bildirim (içtima) altyapısı — GERÇEK lokal bildirim (expo-notifications) + ayar saklama.
 *
 * KALICI MİMARİ:
 *  - LOKAL bildirim (BU dosya): günlük hatırlatmalar (Sabah İçtiması / Gece Eğitimi / Fırsat
 *    Eğitimi). Sunucu GEREKMEZ — cihazın kendi zamanlayıcısı. ŞİMDİ aktif.
 *  - UZAK push (FCM, ileride): `uzakPushTokenAl()` Expo push token üretir → backend gelince
 *    Supabase'e yazılıp sunucudan (Expo Push API / FCM) gönderilir. v2.
 *
 * KURULUM (kalıcı çözüm): Android'de expo-notifications native Firebase ister →
 * `google-services.json` (app.json `android.googleServicesFile`) ZORUNLU. Bkz.
 * `docs/BILDIRIM_KURULUM.md`. Dosya yokken standalone build başlangıçta çöker (eski sorun);
 * google-services.json eklenince kalıcı çözülür. Web'de + dosyasız ortamda tüm çağrılar no-op.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Linking, Platform } from 'react-native';

import { kisiselOzellikAcikMi } from '@/lib/ozellik';

export type BildirimAyar = {
  aktif: boolean;
  /** Sabah İçtiması saati (0-23). */
  sabahSaat: number;
  /** Sabah İçtiması dakikası (0-59). */
  sabahDakika: number;
  /** Gece Eğitimi saati (0-23). */
  geceSaat: number;
  /** Gece Eğitimi dakikası (0-59). */
  geceDakika: number;
  /** Fırsat Eğitimi (gün içi rastgele) açık mı. */
  firsatAktif: boolean;
  /** Oturum başına hedef kart sayısı (günlük kuyruğu sınırlar). */
  gunlukKart: number;
};

export const VARSAYILAN_AYAR: BildirimAyar = {
  aktif: true, // bildirim varsayılan AÇIK (kullanıcı Eğitim Planı'ndan kapatabilir)
  sabahSaat: 8,
  sabahDakika: 0,
  geceSaat: 21,
  geceDakika: 0,
  firsatAktif: true,
  gunlukKart: 15,
};

const KEY = 'jsps.bildirim';

export async function getAyar(): Promise<BildirimAyar> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return VARSAYILAN_AYAR;
    return { ...VARSAYILAN_AYAR, ...(JSON.parse(raw) as Partial<BildirimAyar>) };
  } catch {
    return VARSAYILAN_AYAR;
  }
}

export async function setAyar(a: BildirimAyar): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    // sessiz geç (depolama hatası ayarı bozmasın)
  }
}

export type PlanSonuc = 'ok' | 'izin-yok' | 'web' | 'hata';

const WEB = Platform.OS === 'web';

// Ön planda (uygulama açıkken) bildirim banner'ı göster (ses/badge yok). Modül yüklenince 1 kez.
if (!WEB) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

/** Bildirim izni iste (Android 13+ POST_NOTIFICATIONS / iOS). granted döner. */
export async function izinIste(): Promise<boolean> {
  if (WEB) return false;
  try {
    const mevcut = await Notifications.getPermissionsAsync();
    if (mevcut.granted) return true;
    const istek = await Notifications.requestPermissionsAsync();
    return istek.granted;
  } catch {
    return false;
  }
}

// İçtima tipleri → İSİMLİ Android kanalları. Kullanıcı sistem ayarlarında her birini ayrı
// susturabilir/özelleştirebilir. HIGH önem = sesli + heads-up (çalışma hatırlatması dikkat çeksin).
// NOT: bildirime channelId VERİLMEZSE Android genel "fallback" kanalına düşer (sessiz) — o yüzden
// hem kanal oluşturulur HEM içerikte channelId verilir.
const KANALLAR = {
  sabah: { id: 'ictima_sabah', name: 'Sabah İçtiması' },
  gece: { id: 'ictima_gece', name: 'Gece Eğitimi' },
  firsat: { id: 'ictima_firsat', name: 'Fırsat Eğitimi' },
  test: { id: 'ictima_test', name: 'Test Bildirimi' },
} as const;

// Günlük hatırlatma içerikleri (sınav-odaklı, kısa, motive edici).
const SABAH = { title: 'Günaydın 🎖️', body: 'Bugünün tekrarı seni bekliyor — bugün de birkaç kart çalış.' };
const GECE = { title: 'Gece eğitimi vakti', body: 'Bugün çalıştın mı? 5 dakika ayır, zorlandığın kartları tekrar et.' };
// sade-adlar bayrağı kapalıyken (herkes) eski metinler.
const SABAH_ESKI = { title: 'Günaydın 🎖️', body: 'Bugünün etüdü seni bekliyor — bir mevzi de bugün düşsün.' };
const GECE_ESKI = { title: 'Gece eğitimi vakti', body: 'Bugün çalıştın mı? 5 dakika ayır, zayıf mevzilerini tekrar et.' };
const FIRSAT = { title: 'Fırsat eğitimi', body: 'Boş bir anın mı var? Bir madde tekrar et, sınava bir adım daha.' };

/** Android'de isimli kanalı (HIGH önem = sesli/heads-up) oluşturur. Web/iOS'ta no-op. */
async function kanalKur(kanal: { id: string; name: string }): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(kanal.id, {
    name: kanal.name,
    importance: Notifications.AndroidImportance.HIGH,
  });
}

async function gunlukKur(
  saat: number,
  dakika: number,
  icerik: { title: string; body: string },
  kanal: { id: string; name: string },
) {
  await Notifications.scheduleNotificationAsync({
    content: { title: icerik.title, body: icerik.body, ...(Platform.OS === 'android' && { channelId: kanal.id }) },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: saat,
      minute: dakika,
    },
  });
}

/**
 * Ayara göre günlük bildirimleri (yeniden) planlar. Önce HEPSİNİ iptal eder (temiz sayfa),
 * sonra aktifse izin alıp Sabah/Gece/Fırsat'ı kurar. Ayar değişince + uygulama açılışında çağrılır.
 */
export async function planla(ayar: BildirimAyar): Promise<PlanSonuc> {
  if (WEB) return 'web';
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!ayar.aktif) return 'ok'; // kapalı: hepsi iptal edildi, başarı (ekran "kapatıldı" der)

    const izin = await izinIste();
    if (!izin) return 'izin-yok';

    await kanalKur(KANALLAR.sabah);
    await kanalKur(KANALLAR.gece);
    if (ayar.firsatAktif) await kanalKur(KANALLAR.firsat);

    const yeniAd = await kisiselOzellikAcikMi('sade-adlar');
    await gunlukKur(ayar.sabahSaat, ayar.sabahDakika, yeniAd ? SABAH : SABAH_ESKI, KANALLAR.sabah);
    await gunlukKur(ayar.geceSaat, ayar.geceDakika, yeniAd ? GECE : GECE_ESKI, KANALLAR.gece);

    if (ayar.firsatAktif) {
      // Sabah+1 ile Gece-1 arası rastgele bir saat; her planlamada tazelenir.
      const alt = Math.min(ayar.sabahSaat + 1, 23);
      const ust = Math.max(ayar.geceSaat - 1, alt);
      const saat = ust > alt ? alt + Math.floor(Math.random() * (ust - alt)) : alt;
      await gunlukKur(saat, 30, FIRSAT, KANALLAR.firsat);
    }
    return 'ok';
  } catch {
    return 'hata';
  }
}

/**
 * TEST: 5 saniye sonra bir bildirim düşürür → kurulumun çalıştığını anında doğrulamak için.
 * (Eğitim Planı'ndaki "Test bildirimi" butonu çağırır.)
 */
export async function testBildirimi(): Promise<PlanSonuc> {
  if (WEB) return 'web';
  try {
    if (!(await izinIste())) return 'izin-yok';
    await kanalKur(KANALLAR.test);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Test bildirimi 🎖️',
        body: 'Bildirimler çalışıyor — içtimalar zamanında düşecek.',
        ...(Platform.OS === 'android' && { channelId: KANALLAR.test.id }),
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, repeats: false },
    });
    return 'ok';
  } catch {
    return 'hata';
  }
}

/**
 * Bildirime TIKLANINCA çalışacak geri çağırım (uygulama açıkken + kapalıyken açılışta).
 * v1'de tüm içtimalar Karargah'a götürür (deep-link veri taşımıyor). Web'de no-op.
 * Dönen fonksiyon dinleyiciyi kaldırır (useEffect cleanup).
 */
export function bildirimTiklamaDinle(onTikla: (rota?: string) => void): () => void {
  if (WEB) return () => {};
  // 22 Ağu 2026: bildirim artık HEDEF taşıyabiliyor. Gönderirken `data: { rota: '/paywall' }`
  // konursa tıklayan doğrudan oraya gider; yoksa eskisi gibi Karargah'a döner.
  // Güvenlik: yalnız '/' ile başlayan uygulama-içi yollar kabul edilir (dış bağlantı YOK).
  const rotaCoz = (yanit: Notifications.NotificationResponse | null): string | undefined => {
    const ham = yanit?.notification?.request?.content?.data as { rota?: unknown } | undefined;
    const r = typeof ham?.rota === 'string' ? ham.rota : undefined;
    return r && r.startsWith('/') && !r.startsWith('//') ? r : undefined;
  };
  // 6 Eki 2026: bildirim bir WEB SAYFASI da açabilir: `data: { url: 'https://mevzujsps.com/...' }`.
  // Güvenlik: YALNIZ kendi alan adımız (mevzujsps.com) kabul edilir; başka adres yok sayılır.
  const urlCoz = (yanit: Notifications.NotificationResponse | null): string | undefined => {
    const ham = yanit?.notification?.request?.content?.data as { url?: unknown } | undefined;
    const u = typeof ham?.url === 'string' ? ham.url.trim() : '';
    return /^https:\/\/(www\.)?mevzujsps\.com(\/|$)/i.test(u) ? u : undefined;
  };
  const isle = (yanit: Notifications.NotificationResponse) => {
    onTikla(rotaCoz(yanit));
    const u = urlCoz(yanit);
    if (u) setTimeout(() => void Linking.openURL(u).catch(() => {}), 600);
  };
  // Uygulama TAMAMEN kapalıyken bildirime tıklanıp açıldıysa: son yanıtı bir kez işle.
  Notifications.getLastNotificationResponseAsync()
    .then((yanit) => {
      if (yanit) isle(yanit);
    })
    .catch(() => {});
  const sub = Notifications.addNotificationResponseReceivedListener(isle);
  return () => sub.remove();
}

/**
 * İLERİDE (v2 backend): Uzak push için Expo push token. Backend gelince Supabase'e yazılıp
 * sunucudan gönderilir. Şimdilik yalnız token üretir; gönderim YOK. Gerçek cihaz + izin gerek.
 */
export async function uzakPushTokenAl(): Promise<string | null> {
  if (WEB || !Device.isDevice) return (pushTani = { asama: WEB ? 'web' : 'gercek-cihaz-degil' }), null;
  try {
    if (!(await izinIste())) return (pushTani = { asama: 'izin-verilmedi' }), null;
    const projectId =
      Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    if (!projectId) return (pushTani = { asama: 'proje-kimligi-yok' }), null;
    const token = await Notifications.getExpoPushTokenAsync({ projectId });
    pushTani = { asama: 'tamam', token: token.data };
    return token.data;
  } catch (e) {
    pushTani = { asama: 'token-alinamadi', hata: e instanceof Error ? e.message : String(e) };
    return null;
  }
}

/**
 * Push token alınırken NEREDE takıldığının kaydı.
 *
 * ⚠️ NEDEN VAR: yukarıdaki catch hatayı sessizce yutuyordu; iPhone'larda push token'ı hiç
 * oluşmadığı halde (169 kayıtlı cihazın 140'ı Android, 29'u eski kayıt, iOS **0**) kimse
 * sebebini göremiyordu — binary'de `aps-environment` izni VAR olduğu halde. Sessiz yutma
 * yüzünden aylarca teşhis edilemedi. Artık sebep Eğitim Planı ekranında gösteriliyor.
 */
export type PushTani = { asama: string; token?: string; hata?: string };
let pushTani: PushTani = { asama: 'henuz-denenmedi' };
export function pushTaniOku(): PushTani {
  return pushTani;
}
