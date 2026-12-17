/**
 * KİŞİYE ÖZEL TANITIM METNİ (17 Ara 2026, premium, başkan onayı). Kişi rütbesini, adını, görev yerini yazar;
 * komisyonun ilk sorusu "Kendini tanıtır mısın?" için ona özel örnek cevap kurulur. Yapay zekâ YOK, uydurma
 * bilgi eklenmez: yalnız kişinin yazdıkları sıralanır. Yalnız cihazda saklanır.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { ozelTanitim, tanitimUyari } from '../../assets/mulakat-sohbet';
import type { Gecis } from '../../assets/mulakat';
import { R, Yazi } from '@/components/yeni-ui/ortak';
import { Dugme, Girdi, Kart, YeniSayfa } from '@/components/yeni-ui/parcalar';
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
  // KAYDEDİNCE METİN ÖNE GELİR (17 Ara, başkan: "kaydete basınca attı, metni arayıp bulmak zorunda kaldım").
  // Kayıtlı metin varsa ekran metinle açılır; "Bilgilerini düzenle" formu açar, "Kaydet" yeniden metne döner.
  const [mod, setMod] = useState<'yukleniyor' | 'metin' | 'form'>('yukleniyor');
  useEffect(() => {
    void tanitimOku().then((x) => {
      if (x) setT(x);
      setMod(x && x.rutbe.trim() && x.ad.trim() && x.yer.trim() ? 'metin' : 'form');
    });
  }, []);
  const metin = ozelTanitim(t, gecis, bransAd, brans);
  const dolu = !!(t.rutbe.trim() && t.ad.trim() && t.yer.trim());
  if (mod === 'yukleniyor') return <YeniSayfa baslik="Tanıtım metnin" onGeri={() => router.back()}>{null}</YeniSayfa>;
  if (mod === 'metin')
    return (
      <YeniSayfa
        key="metin"
        baslik="Tanıtım metnin"
        alt="Komisyona kendini böyle tanıt"
        onGeri={() => router.back()}
        altSabit={<Dugme tur="ikinci" ikon="pencil-outline" metin="Bilgilerini düzenle" onPress={() => setMod('form')} />}>
        <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
          Komisyon &quot;Kendini tanıtır mısın?&quot; dediğinde bu sırayla anlat. Mülakatta açılış sorusunun örnek cevabı da bu metin olur.
        </Yazi>
        <Kart style={s.ornek}>
          <Yazi boyut={17} style={s.buyukParca}>
            {metin}
          </Yazi>
        </Kart>
        <Yazi boyut={13} renk={R.soluk}>
          Metni ezberleme, sırasını öğren. Komisyon araya girip soru sorunca ezber bozulur, sıra bozulmaz.
        </Yazi>
      </YeniSayfa>
    );
  return (
    <YeniSayfa
      key="form"
      baslik="Tanıtım metnin"
      alt="Bilgilerini yaz"
      onGeri={() => router.back()}
      altSabit={
        <Dugme
          metin="Kaydet ve metni gör"
          ikon="content-save-outline"
          onPress={() => {
            void tanitimYaz(t);
            setMod('metin');
          }}
          pasif={!dolu}
        />
      }>
      <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
        Bilgilerini yaz, komisyonun ilk sorusu olan &quot;Kendini tanıtır mısın?&quot; için sana özel cevabın hazırlansın. Bilmediğin alanı boş bırak. Bilgilerin yalnız telefonunda durur.
      </Yazi>
      <Kart style={s.kart}>
        {ALANLAR.map((a) => (
          <Girdi
            key={a.k}
            etiket={a.etiket}
            placeholder={a.ornek}
            value={t[a.k]}
            cokSatir={a.cok}
            hata={tanitimUyari(a.k, t[a.k])}
            keyboardType={a.sayi ? 'number-pad' : 'default'}
            autoCapitalize={a.k === 'gorev' ? 'none' : 'sentences'}
            autoComplete={a.k === 'ad' ? 'name' : 'off'}
            textContentType={a.k === 'ad' ? 'name' : 'none'}
            maxLength={a.cok ? 300 : 120}
            onChangeText={(v) => setT((o) => ({ ...o, [a.k]: v }))}
          />
        ))}
      </Kart>
      {!dolu ? (
        <Yazi boyut={13} renk={R.soluk}>
          Rütbeni, adını ve görev yerini yazınca kaydedebilirsin.
        </Yazi>
      ) : null}
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  metin: { lineHeight: 22 },
  kart: { gap: 12 },
  ornek: { backgroundColor: R.sari, borderColor: R.sariKenar },
  buyukParca: { lineHeight: 29 },
});
