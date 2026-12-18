/**
 * KİŞİYE ÖZEL TANITIM METNİ (17 Ara 2026, premium, başkan onayı). Kişi rütbesini, adını, görev yerini yazar;
 * komisyonun ilk sorusu "Kendini tanıtır mısın?" için ona özel örnek cevap kurulur. Yapay zekâ YOK, uydurma
 * bilgi eklenmez: yalnız kişinin yazdıkları sıralanır. Yalnız cihazda saklanır.
 */
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { ozelTanitim, tanitimAlan } from "../../assets/mulakat-sohbet";
import type { Gecis } from "../../assets/mulakat";
import { R, Yazi } from "@/components/yeni-ui/ortak";
import {
  Cipler,
  Dugme,
  Girdi,
  Kart,
  YeniSayfa,
} from "@/components/yeni-ui/parcalar";
import {
  BOS_TANITIM,
  tanitimOku,
  tanitimYaz,
  type Tanitim,
} from "@/lib/mulakat-kayit";

/** Rütbe seçenekleri: yazmak yerine dokunarak seçilir (karalama ve kısaltma derdi kalmaz). */
const RUTBE_SECENEK: Record<"astsubay" | "uzman", string[]> = {
  astsubay: [
    "Astsubay Çavuş",
    "Astsubay Kıdemli Çavuş",
    "Astsubay Üstçavuş",
    "Astsubay Kıdemli Üstçavuş",
    "Astsubay Başçavuş",
    "Astsubay Kıdemli Başçavuş",
  ],
  uzman: [
    "Uzman Jandarma",
    "Uzman Jandarma Çavuş",
    "Uzman Jandarma Kıdemli Çavuş",
    "Uzman Çavuş",
    "Uzman Kıdemli Çavuş",
    "Uzman Onbaşı",
  ],
};
const ADLAR: Record<keyof Tanitim, string> = {
  rutbe: "rütben",
  ad: "adın",
  okul: "okulun",
  yil: "görev yılın",
  yer: "görev yerin",
  gorev: "görevin",
  ozel: "öne çıkan işin",
  neden: "geçiş sebebin",
};

const ALANLAR: {
  k: keyof Tanitim;
  etiket: string;
  ornek: string;
  cok?: boolean;
  sayi?: boolean;
}[] = [
  { k: "rutbe", etiket: "Rütben", ornek: "Astsubay Kıdemli Çavuş" },
  { k: "ad", etiket: "Adın ve soyadın", ornek: "Ahmet Yılmaz" },
  { k: "okul", etiket: "Mezun olduğun okul", ornek: "Kocaeli Üniversitesi" },
  { k: "yil", etiket: "Kaç yıldır görevdesin?", ornek: "6", sayi: true },
  {
    k: "yer",
    etiket: "Görev yerin (birimin tam adı, sonuna ek koymadan)",
    ornek:
      "Kartepe İlçe Jandarma Komutanlığına bağlı Uzunçiftlik Jandarma Karakol Komutanlığı",
  },
  { k: "gorev", etiket: "Görevin (unvanın)", ornek: "asayiş tim komutanı" },
  {
    k: "ozel",
    etiket: "Seni öne çıkaran bir işin (tam cümle)",
    ornek:
      "Geçen yıl ilçemizdeki kayıp çocuk aramasında ekibimle köyleri tek tek taradık ve çocuğu sağ bulduk.",
    cok: true,
  },
  {
    k: "neden",
    etiket: "Neden bu geçişi istiyorsun? (boş bırakabilirsin)",
    ornek: "Sahada öğrendiklerimi planlama tarafında kullanmak istiyorum.",
    cok: true,
  },
];

export function TanitimFormu({
  gecis,
  bransAd,
  brans,
}: {
  gecis: Gecis;
  bransAd: string;
  brans: string;
}) {
  const [t, setT] = useState<Tanitim>(BOS_TANITIM);
  // KAYDEDİNCE METİN ÖNE GELİR (17 Ara, başkan: "kaydete basınca attı, metni arayıp bulmak zorunda kaldım").
  // Kayıtlı metin varsa ekran metinle açılır; "Bilgilerini düzenle" formu açar, "Kaydet" yeniden metne döner.
  const [mod, setMod] = useState<"yukleniyor" | "metin" | "form">("yukleniyor");
  useEffect(() => {
    void tanitimOku().then((x) => {
      if (x) setT(x);
      setMod(
        x &&
          tanitimAlan("rutbe", x.rutbe).kullan &&
          tanitimAlan("ad", x.ad).kullan &&
          tanitimAlan("yer", x.yer).kullan
          ? "metin"
          : "form",
      );
    });
  }, []);
  const metin = ozelTanitim(t, gecis, bransAd, brans);
  const gecerli = (k: keyof Tanitim) => tanitimAlan(k, t[k]).kullan;
  const dolu = gecerli("rutbe") && gecerli("ad") && gecerli("yer");
  // Yazılmış ama metne alınmamış alanlar: metin ekranında "şunlar metne girmedi" diye söylenir.
  const atilan = (Object.keys(ADLAR) as (keyof Tanitim)[]).filter(
    (k) => t[k].trim() && !gecerli(k),
  );
  const rutbeler =
    gecis === "uzman-asb"
      ? RUTBE_SECENEK.uzman
      : gecis === "muv-asb"
        ? [...RUTBE_SECENEK.uzman, ...RUTBE_SECENEK.astsubay]
        : RUTBE_SECENEK.astsubay;
  if (mod === "yukleniyor")
    return (
      <YeniSayfa devam="Devamı aşağıda" baslik="Kendini tanıtma metnin" onGeri={() => router.back()}>
        {null}
      </YeniSayfa>
    );
  if (mod === "metin")
    return (
      <YeniSayfa devam="Devamı aşağıda"
        key="metin"
        baslik="Kendini tanıtma metnin"
        alt="Komisyona kendini böyle tanıt"
        onGeri={() => router.back()}
        altSabit={
          <Dugme
            tur="ikinci"
            ikon="pencil-outline"
            metin="Bilgilerini düzenle"
            onPress={() => setMod("form")}
          />
        }
      >
        <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
          Komisyon ilk olarak &quot;Kendini tanıtır mısın?&quot; diye sorar. Bu
          metni yazdığın bilgilerle hazırladık. Mülakat provasında bu sorunun
          örnek cevabı da bu metin olur.
        </Yazi>
        <Kart style={s.ornek}>
          <Yazi boyut={17} style={s.buyukParca}>
            {metin}
          </Yazi>
        </Kart>
        <Yazi boyut={13} renk={R.soluk}>
          Metni kelimesi kelimesine ezberleme, sırasını öğren. Komisyon araya
          girip soru sorarsa ezber bozulur, sıra bozulmaz.
        </Yazi>
        {atilan.length ? (
          <Kart style={s.uyari}>
            <Yazi boyut={14} agirlik="kalin" renk={R.kirmiziKoyu}>
              Şu bilgiler anlaşılmadığı için metne girmedi:{" "}
              {atilan.map((k) => ADLAR[k]).join(", ")}.
            </Yazi>
            <Yazi boyut={13} renk={R.soluk}>
              Bilgilerini düzenle düğmesine bas, sebebi her alanın altında
              yazıyor.
            </Yazi>
          </Kart>
        ) : null}
      </YeniSayfa>
    );
  return (
    <YeniSayfa devam="Devamı aşağıda"
      key="form"
      baslik="Kendini tanıtma metnin"
      alt="Bilgilerini yaz"
      onGeri={() => router.back()}
      altSabit={
        <Dugme
          metin="Kaydet ve metni gör"
          ikon="content-save-outline"
          onPress={() => {
            void tanitimYaz(t);
            setMod("metin");
          }}
          pasif={!dolu}
        />
      }
    >
      <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
        Komisyonun ilk sorusu &quot;Kendini tanıtır mısın?&quot; olur.
        Bilgilerini yaz, bu soruya sana özel bir cevap hazırlayalım. Bilmediğin
        alanı boş bırak. Anlaşılmayan bir şey yazarsan alanın altında uyarı
        çıkar ve o bilgi metne girmez. Bilgilerin yalnız telefonunda durur.
      </Yazi>
      <Kart style={s.kart}>
        {ALANLAR.map((a) => (
          <View key={a.k} style={s.alan}>
            <Girdi
              etiket={a.etiket}
              placeholder={a.ornek}
              value={t[a.k]}
              cokSatir={a.cok}
              hata={tanitimAlan(a.k, t[a.k]).uyari}
              keyboardType={a.sayi ? "number-pad" : "default"}
              autoCapitalize={a.k === "gorev" ? "none" : "sentences"}
              autoComplete={a.k === "ad" ? "name" : "off"}
              textContentType={a.k === "ad" ? "name" : "none"}
              maxLength={a.cok ? 300 : 120}
              onChangeText={(v) => setT((o) => ({ ...o, [a.k]: v }))}
            />
            {a.k === "rutbe" ? (
              <Cipler
                secenekler={rutbeler.map((r) => ({ k: r, ad: r }))}
                secili={t.rutbe}
                onSec={(r) => setT((o) => ({ ...o, rutbe: r }))}
              />
            ) : null}
          </View>
        ))}
      </Kart>
      {!dolu ? (
        <Yazi boyut={13} renk={R.soluk}>
          Rütben, adın ve görev yerin doğru yazılınca kaydedebilirsin.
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
  alan: { gap: 8 },
  uyari: { gap: 6, borderColor: "#E8B4AE" },
});
