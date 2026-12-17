// 17 Ara: 1.0.48 App Store aşamalı yayınını tamamla (herkese). Parametresiz okur, --uygula PATCH atar.
import { api } from './asc.mjs';
const vs = await api(`apps/6787908212/appStoreVersions?filter[versionString]=1.0.48&filter[platform]=IOS`);
const v = vs.body.data[0]; console.log('sürüm', v.id, v.attributes.appStoreState);
const p = await api(`appStoreVersions/${v.id}/appStoreVersionPhasedRelease`); const pr = p.body?.data;
console.log('aşamalı', JSON.stringify(pr?.attributes));
if (process.argv.includes('--uygula') && pr) {
  const r = await api(`appStoreVersionPhasedReleases/${pr.id}`, { method: 'PATCH', body: JSON.stringify({ data: { type: 'appStoreVersionPhasedReleases', id: pr.id, attributes: { phasedReleaseState: 'COMPLETE' } } }) });
  console.log('PATCH', r.status, JSON.stringify(r.body?.data?.attributes ?? r.body?.errors?.[0]));
}
