/** Bulunamayan sayfa (bozuk ya da eski bağlantı). Eskiden expo-router'ın İngilizce siyah sayfası çıkıyordu. */
import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/screen';
import { EmptyState } from '@/components/ui/empty-state';
import { BosDurum, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { useNewUI } from '@/lib/yeni-ui';

const METIN = "Bağlantı eski ya da hatalı olabilir. Ana sayfadan devam edebilirsin.";

export default function BulunamadiEkrani() {
  const yeniUI = useNewUI();
  const router = useRouter();
  const don = () => router.replace('/');
  if (yeniUI)
    return (
      <YeniSayfa baslik="Sayfa bulunamadı" onGeri={don} ortala>
        <BosDurum ikon="link-off" baslik="Bu sayfa açılamadı" metin={METIN} dugme={{ metin: "Ana Sayfa'ya dön", onPress: don }} />
      </YeniSayfa>
    );
  return (
    <Screen title="Sayfa bulunamadı" onGeri={don}>
      <EmptyState ikon="link-off" baslik="Bu sayfa açılamadı" aciklama={METIN} buton={{ etiket: "Karargâh'a dön", onPress: don }} />
    </Screen>
  );
}
