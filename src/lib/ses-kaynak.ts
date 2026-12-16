/**
 * Kart sesi kaynak çözümleyici (görsel resolver'ın sesli analoğu). Öncelik:
 *  (1) İNDİRİLMİŞ yerel mp3 (file://) — anında + offline.
 *  (2) ICERIK_TABANI doluysa uzak {uri} (expo-audio stream eder; offline için indir gerekir).
 *  (3) pakete GÖMÜLÜ require (number).
 * NOT: ses ŞİFRELENMEZ (anlatım içeriği; asıl IP görsel kartlar). Ses koruması serving fazında
 * imzalı-URL + Play Integrity ile (erişim katmanı). At-rest AES-ses = decrypt-to-temp, marjinal.
 */
import { KART_SES_YOLLARI, KART_SESLERI } from '../assets/kart-sesleri';
import { ICERIK_TABANI } from '@/constants/config';
import { imzaliAktif, imzaliUriSync } from './imzali-cache';
import { kanunIndirilmisMi, yerelDosyaUri } from './indirme';

export type SesKaynak = number | { uri: string };

const klasorOf = (yol: string) => yol.slice(0, yol.indexOf('/'));

/** Anahtar → expo-audio kaynağı (yerel file:// / uzak {uri} / gömülü require). Yoksa null. */
export function sesKaynak(key?: string | null): SesKaynak | null {
  if (!key) return null;
  const yol = KART_SES_YOLLARI[key];
  if (yol) {
    if (kanunIndirilmisMi(klasorOf(yol))) return { uri: yerelDosyaUri(yol) };
    if (ICERIK_TABANI) {
      // Private bucket → public URL 400 verir; imzalı URL (WEB + NATIVE). İndirilmemiş/akış
      // senaryosu: eskiden native'de public URL dönüp 400 alıyordu (ses gelmiyordu). Hazır
      // değilse null → imzalı URL gelince useImzaliTazele render'ı tazeler, player kaynağı dolar.
      if (imzaliAktif()) {
        const imzali = imzaliUriSync(yol);
        return imzali ? { uri: imzali } : null;
      }
      return { uri: `${ICERIK_TABANI}/${yol}` };
    }
  }
  return KART_SESLERI[key] ?? null;
}

/** Kanun kartı olmayan içerik (Genel Kültür konuları): kovadaki yol doğrudan verilir, kayıt listesine girmez. */
export function kovaSesKaynak(yol: string): SesKaynak | null {
  if (!imzaliAktif()) return { uri: `${ICERIK_TABANI}/${yol}` };
  const imzali = imzaliUriSync(yol);
  return imzali ? { uri: imzali } : null;
}

/** Bu kart için ses var mı? (indirilmiş / uzak manifest / gömülü) */
export function sesVarMi(key?: string | null): boolean {
  if (!key) return false;
  if (key in KART_SESLERI) return true;
  return ICERIK_TABANI ? key in KART_SES_YOLLARI : false;
}
