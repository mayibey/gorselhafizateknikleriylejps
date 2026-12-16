/**
 * YENİ AÇIK TEMA — Gizlilik Politikası / Kullanım Şartları görünümü (16 Ara 2026).
 * Hukuki metin dışarıdan olduğu gibi gelir; burada yalnız okunur biçimde gösterilir.
 */
import { Linking } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { Dugme, Kart, YeniSayfa } from './parcalar';
import { R, Yazi } from './ortak';

/** Metindeki elle konmuş satır sonlarını birleştirir; başlık, madde ve boş satırlar korunur. Söz değişmez. */
export function satirlariBirlestir(metin: string): string {
  const cikti: string[] = [];
  let yeniSatir = true;
  for (const ham of metin.split('\n')) {
    const satir = ham.trim();
    const baslikMi = /^\d+\)/.test(satir) && satir === satir.toLocaleUpperCase('tr').replace(/M\.(?=\d)/g, 'm.');
    if (!satir || yeniSatir || baslikMi || satir.startsWith('•')) cikti.push(satir);
    else cikti[cikti.length - 1] += ` ${satir}`;
    yeniSatir = !satir || baslikMi;
  }
  return cikti.join('\n');
}

export function YeniYasal({
  baslik,
  metin,
  url,
  digerAd,
  onDiger,
  onGeri,
}: {
  baslik: string;
  metin: string;
  url?: string | null;
  digerAd: string;
  onDiger: () => void;
  onGeri: () => void;
}) {
  return (
    <YeniSayfa baslik={baslik} onGeri={onGeri}>
      <Kart>
        <Yazi boyut={14.5} renk={R.metin} style={{ lineHeight: o(21) }} selectable>
          {satirlariBirlestir(metin)}
        </Yazi>
      </Kart>
      {url ? <Dugme metin="Güncel sürümü web'de aç" ikon="open-in-new" tur="ikinci" onPress={() => void Linking.openURL(url)} /> : null}
      <Dugme metin={digerAd} ikon="file-document-outline" tur="sade" onPress={onDiger} />
    </YeniSayfa>
  );
}
