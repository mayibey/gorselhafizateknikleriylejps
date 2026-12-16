import fs from 'node:fs';
import { GECISLER } from '../../src/assets/mulakat';
import { butunSorular } from '../../src/assets/mulakat-sohbet';
const SEED_BRANCHES = [{"slug": "jandarma", "ad": "Jandarma"}, {"slug": "mebs", "ad": "MEBS"}, {"slug": "havacilik", "ad": "Havacılık"}, {"slug": "personel", "ad": "Personel"}, {"slug": "maliye", "ad": "Maliye"}, {"slug": "istihkam", "ad": "İstihkam"}, {"slug": "ikmal", "ad": "İkmal"}, {"slug": "bakim", "ad": "Bakım"}, {"slug": "bando", "ad": "Bando"}, {"slug": "tabip", "ad": "Tabip"}, {"slug": "dis_tabibi", "ad": "Diş Tabibi"}, {"slug": "eczaci", "ad": "Eczacı"}, {"slug": "saglik", "ad": "Sağlık"}, {"slug": "kimyager", "ad": "Kimyager"}, {"slug": "veteriner", "ad": "Veteriner"}, {"slug": "muhendis", "ad": "Mühendis"}];
const s = new Set<string>();
for (const g of GECISLER) for (const b of SEED_BRANCHES) for (const q of butunSorular(g.k, b.slug, b.ad)) s.add(q.soru.replace(/ \([^)]*\)$/, ''));
fs.writeFileSync('scratchpad/mulakat-ses/sorular.json', JSON.stringify([...s], null, 1));
console.log(SEED_BRANCHES.length, s.size, [...s].join('').length);
