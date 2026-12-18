/**
 * MÜLAKAT SORU SESLERİ ÖNDEN HAZIR (16 Ara 2026, başkan: "ekran açılır açılmaz soru sesli başlasın").
 * Zarflar dağıtılınca, prova kurulunca ya da liste açılınca sesler telefona iner (soru başına 40 KB kadar);
 * soru gelince ağ beklenmez. Video adresi de önden istenir. Web'de indirme yok, adres kullanılır.
 */
import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

import { MULAKAT_SESLERI } from '../assets/mulakat-sesleri';
import { MULAKAT_SESLERI_ZOR } from '../assets/mulakat-sesleri-zor';
import { MULAKAT_FLOW } from '../assets/mulakat-flow';
import { MULAKAT_VIDEOLARI } from '../assets/mulakat-videolari';
import { imzaliDinle, imzaliUnut } from '@/lib/imzali-cache';
import { ozellikBellekte } from '@/lib/ozellik';
import { kovaSesKaynak } from '@/lib/ses-kaynak';

const KLASOR = `${FileSystem.cacheDirectory ?? ''}mulakat/`;
const inen = new Map<string, Promise<string | null>>();
const hazir = new Map<string, string>();

/**
 * ZOR KOMİSYON (17 Ara, premium): soruları masadaki kadın üye kendi sesiyle sorar, videosu yoktur.
 * Mülakat akışı açılırken açılır, çıkınca kapanır; ses ve yüz seçimi buna bakar.
 */
let zor = false;
export const zorKomisyon = { acik: () => zor, ayarla: (v: boolean) => void (zor = v) };

// Branşa göre değişen soruların sonundaki "(Jandarma)" okunmaz, ses ortaktır.
export const soruDosyasi = (soru: string): string | undefined => {
  const k = soru.replace(/ \([^)]*\)$/, '');
  const d = (zor ? MULAKAT_SESLERI_ZOR[k] : undefined) ?? MULAKAT_SESLERI[k];
  if (!d || !flowAcik()) return d;
  // FLOW (18 Ara): ses ve video aynı kayıttan; albay a→f, yarbay z→g. Hazır değilse eski ses kalır.
  const f = (d[0] === 'z' ? 'g' : 'f') + d.slice(1);
  return MULAKAT_FLOW.has(f) ? f : d;
};

/** Flow videoları bayrağı (önce başkan ve ekip). Mülakat ekranı açılırken bayrak çözülür. */
export const flowAcik = () => ozellikBellekte('mulakat-flow');

/** Bu dosyanın konuşan videosu var mı? */
export const videoVarMi = (d: string) => MULAKAT_VIDEOLARI.has(d) || MULAKAT_FLOW.has(d);

/** Kovadaki yolun adresi; gelmezse null. */
function adres(yol: string, ms: number): Promise<string | null> {
  const bak = () => {
    const k = kovaSesKaynak(yol);
    return k && typeof k !== 'number' ? k.uri : null;
  };
  const simdi = bak();
  if (simdi) return Promise.resolve(simdi);
  return new Promise((r) => {
    const bitir = (u: string | null) => {
      birak();
      clearTimeout(z);
      r(u);
    };
    const birak = imzaliDinle(() => {
      const u = bak();
      if (u) bitir(u);
    });
    const z = setTimeout(() => bitir(null), ms);
  });
}

async function indir(dosya: string): Promise<string | null> {
  const yol = `mulakat/${dosya}.mp3`;
  if (Platform.OS === 'web') return adres(yol, 8000);
  const yerel = `${KLASOR}${dosya}.mp3`;
  try {
    const var_ = await FileSystem.getInfoAsync(yerel);
    if (var_.exists && var_.size > 2000) return yerel;
    await FileSystem.makeDirectoryAsync(KLASOR, { intermediates: true }).catch(() => {});
    // Elde kalmış eski adresin süresi dolmuş olabilir; ikinci denemede yenisi istenir.
    for (let i = 0; i < 2; i++) {
      const u = await adres(yol, 8000);
      if (!u) return null;
      const gecici = `${yerel}.part`;
      const x = await FileSystem.downloadAsync(u, gecici).catch(() => null);
      if (x?.status === 200) {
        await FileSystem.moveAsync({ from: gecici, to: yerel });
        return yerel;
      }
      imzaliUnut(yol);
    }
  } catch {
    // telefonun sesi okur
  }
  return null;
}

/** Hazırsa sesin yeri hemen döner, yoksa null. */
export const soruSesiHazirMi = (dosya: string): string | null => hazir.get(dosya) ?? null;

export function soruSesiGetir(dosya: string): Promise<string | null> {
  const eski = inen.get(dosya);
  if (eski) return eski;
  const yeni = indir(dosya).then((u) => {
    if (u) hazir.set(dosya, u);
    else inen.delete(dosya); // sonraki soruşta yeniden dene
    return u;
  });
  inen.set(dosya, yeni);
  return yeni;
}

/** Birazdan sorulacak sorular. */
export function sorulariHazirla(sorular: string[]): void {
  for (const s of sorular) {
    const d = soruDosyasi(s);
    if (!d) continue;
    void soruSesiGetir(d);
    if (videoVarMi(d)) kovaSesKaynak(`mulakat/${d}.mp4`);
  }
}
