/** Bulunamayan sayfa (bozuk ya da eski bağlantı). Bayraksızda expo-router'ın kendi sayfası aynen kalır. */
import { Unmatched, useRouter } from 'expo-router';

import { BosDurum, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { useNewUI } from '@/lib/yeni-ui';

export default function BulunamadiEkrani() {
  const yeniUI = useNewUI();
  const router = useRouter();
  if (!yeniUI) return <Unmatched />;
  return (
    <YeniSayfa baslik="Sayfa bulunamadı" onGeri={() => router.replace('/')} ortala>
      <BosDurum
        ikon="link-off"
        baslik="Bu sayfa açılamadı"
        metin="Bağlantı eski ya da hatalı olabilir. Ana Sayfa'dan devam edebilirsin."
        dugme={{ metin: "Ana Sayfa'ya dön", onPress: () => router.replace('/') }}
      />
    </YeniSayfa>
  );
}
