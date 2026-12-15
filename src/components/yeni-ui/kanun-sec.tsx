/**
 * YENİ AÇIK TEMA — kanun seçim ekranı (16 Ara 2026): kanuna dokununca iki çalışma yolu.
 * Yönlendirme ve kilit kararı eski dosyada kalır; burada yalnız görünüm var.
 */
import { Kart, Satir, YeniSayfa } from './parcalar';
import { R, Yazi } from './ortak';

export function YeniKanunSec({
  ad,
  onGeri,
  onKonu,
  onZorDetay,
}: {
  ad: string;
  onGeri: () => void;
  onKonu: () => void;
  onZorDetay: () => void;
}) {
  return (
    <YeniSayfa baslik={ad} onGeri={onGeri}>
      <Yazi boyut={15} renk={R.soluk}>
        Nasıl çalışmak istersin?
      </Yazi>
      <Kart>
        <Satir ikon="book-open-page-variant-outline" ad="Görsel Konu Anlatımı" alt="Maddeleri hafıza teknikleriyle baştan öğren" onPress={onKonu} />
        <Satir ikon="lightbulb-on-outline" ad="Zor Detay Kartları" alt="Kritik ayrıntıları kodla" onPress={onZorDetay} son />
      </Kart>
    </YeniSayfa>
  );
}
