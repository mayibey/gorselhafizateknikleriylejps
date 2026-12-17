/**
 * KİŞİYE ÖZEL TANITIM METNİ (17 Ara 2026, premium, başkan onayı). Kişi rütbesini, adını, görev yerini yazar;
 * komisyonun ilk sorusu "Kendini tanıtır mısın?" için ona özel örnek cevap kurulur. Yapay zekâ YOK, uydurma
 * bilgi eklenmez: yalnız kişinin yazdıkları sıralanır. Yalnız cihazda saklanır.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { ozelTanitim } from '../../assets/mulakat-sohbet';
import type { Gecis } from '../../assets/mulakat';
import { R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Girdi, Kart, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { BOS_TANITIM, tanitimOku, tanitimYaz, type Tanitim } from '@/lib/mulakat-kayit';

const ALANLAR: { k: keyof Tanitim; etiket: string; ornek: string; cok?: boolean; sayi?: boolean }[] = [
  { k: 'rutbe', etiket: 'Rütben', ornek: 'Astsubay Kıdemli Çavuş' },
  { k: 'ad', etiket: 'Adın ve soyadın', ornek: 'Ahmet Yılmaz' },
  { k: 'okul', etiket: 'Mezun olduğun okul', ornek: 'Kocaeli Üniversitesi' },
  { k: 'yil', etiket: 'Kaç yıldır görevdesin?', ornek: '6', sayi: true },
  { k: 'yer', etiket: 'Görev yerin (birimin tam adı, sonuna ek koymadan)', ornek: 'Kartepe İlçe Jandarma Komutanlığına bağlı Uzunçiftlik Jandarma Karakol Komutanlığı' },
  { k: 'gorev', etiket: 'Görevin (unvanın)', ornek: 'asayiş tim komutanı' },
  { k: 'ozel', etiket: 'Seni öne çıkaran bir işin (tam cümle)', ornek: 'Geçen yıl ilçemizdeki kayıp çocuk aramasında ekibimle köyleri tek tek taradık ve çocuğu sağ bulduk.', cok: true },
  { k: 'neden', etiket: 'Neden bu geçişi istiyorsun? (boş bırakabilirsin)', ornek: 'Sahada öğrendiklerimi planlama tarafında kullanmak istiyorum.', cok: true },
];

export function TanitimFormu({ gecis, bransAd, brans }: { gecis: Gecis; bransAd: string; brans: string }) {
  const [t, setT] = useState<Tanitim>(BOS_TANITIM);
  const [kayitli, setKayitli] = useState(false);
  useEffect(() => {
    void tanitimOku().then((x) => x && setT(x));
  }, []);
  const metin = ozelTanitim(t, gecis, bransAd, brans);
  const dolu = !!(t.rutbe.trim() && t.ad.trim() && t.yer.trim());
  return (
    <YeniSayfa
      baslik="Tanıtım metnin"
      alt="Komisyona kendini böyle tanıt"
      onGeri={() => router.back()}
      altSabit={
        <Dugme
          metin={kayitli ? 'Kaydedildi' : 'Kaydet'}
          ikon={kayitli ? 'check' : 'content-save-outline'}
          onPress={() => {
            void tanitimYaz(t);
            setKayitli(true);
            setTimeout(() => router.back(), 600);
          }}
          pasif={!dolu}
        />
      }>
      <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
        Bilgilerini yaz, komisyonun ilk sorusu olan &quot;Kendini tanıtır mısın?&quot; için sana özel cevabın hazırlansın. Mülakatta açılış sorusunun örneği bu metin olur. Bilgilerin yalnız telefonunda durur.
      </Yazi>
      <Kart style={s.kart}>
        {ALANLAR.map((a) => (
          <Girdi
            key={a.k}
            etiket={a.etiket}
            placeholder={a.ornek}
            value={t[a.k]}
            cokSatir={a.cok}
            keyboardType={a.sayi ? 'number-pad' : 'default'}
            autoCapitalize={a.k === 'gorev' ? 'none' : 'sentences'}
            autoComplete={a.k === 'ad' ? 'name' : 'off'}
            textContentType={a.k === 'ad' ? 'name' : 'none'}
            maxLength={a.cok ? 300 : 120}
            onChangeText={(v) => {
              setKayitli(false);
              setT((o) => ({ ...o, [a.k]: v }));
            }}
          />
        ))}
      </Kart>
      <Bolum ad="Senin tanıtım metnin" />
      <Kart style={s.ornek}>
        <Yazi boyut={15.5} style={s.parca}>
          {dolu ? metin : 'Rütbeni, adını ve görev yerini yazınca metnin burada belirir.'}
        </Yazi>
      </Kart>
      <Yazi boyut={13} renk={R.soluk}>
        Metni ezberleme, sırasını öğren. Komisyon araya girip soru sorunca ezber bozulur, sıra bozulmaz.
      </Yazi>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  metin: { lineHeight: 22 },
  kart: { gap: 12 },
  ornek: { backgroundColor: R.sari, borderColor: R.sariKenar },
  parca: { lineHeight: 26 },
});
