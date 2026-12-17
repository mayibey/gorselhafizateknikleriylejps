import { cevabiPuanla } from '../src/lib/mulakat-puan';
const ornek='Sözleşmeli subay olarak görev yaparken hem personel hem plan sorumluluğu aldım. Bu süre bana mesleği gerçekten tanıma fırsatı verdi ve kararım netleşti. Kısa süreli değil, uzun vadeli düşünerek çalışmak istiyorum. Başlattığım işin sonucunu görmek ve birlikte çalıştığım personeli yetiştirmek benim için önemli.';
const D=['Açmam. Açmam gerekiyorsa başta açardım. Açmadığıma göre Açmam gerekmiyormuş diye düşündüm. Açmadım. Yeterli mi',
'Ne denir ben de bilmiyorum meslek ne oldu herkes giriyor diye ben de girmeye kararı verdim bilmiyorum işte arasam ne iş yapacağım ki sanki',
ornek,
'Karakolda üç yıldır görev yapıyorum ve geçen yıl bir kayıp çocuk aramasında ekibimi yönettim. O gün planlamanın ne kadar önemli olduğunu gördüm çünkü dağınık arama vakit kaybettiriyordu. Bu yüzden subay olup daha büyük ekipleri planlayarak yönetmek istiyorum. Personelimi yetiştirmek de benim için önemli.'];
for (const d of D){const p=cevabiPuanla(d,[],null,ornek)!;console.log(p.toplam,'|',p.eksik.join(' / '));}
