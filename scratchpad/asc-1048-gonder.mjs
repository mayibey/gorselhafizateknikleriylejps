// 1.0.48 (78): sürüm, derleme, açıklama, not, inceleme notu, aşamalı yayın. --gonder: incelemeye yollar.
import { api, APPID } from './asc.mjs';
const NOT = `Uygulamanın simgesi ve açılış ekranı yenilendi.
Kart ve soru içerikleri güncellendi, yeni sorular eklendi.
Çeşitli iyileştirmeler ve hata düzeltmeleri.`;
const ESKI = '- İndir, çevrimdışı çalış — ilerlemen hesabına yedeklenir, cihaz değiştirsen kaybolmaz';
const YENI = '- İlerlemen hesabına yedeklenir, cihaz değiştirsen kaybolmaz';
const INCELEME = `

VERSION 1.0.48 - STAGED FEATURES
This version contains a new visual design and a spoken interview practice section. Both are still in a limited trial and are enabled from our server only for a few of our own team accounts. They are not enabled for the public or for the demo account, so the store description does not advertise them.
The microphone and speech recognition permissions are used only in the interview practice section: the user records a spoken answer to a practice question. Before any recording is sent for evaluation, the app asks for consent and says that the recording is processed by Google's AI service. Recordings are not stored on our servers. Our privacy policy describes this. We can enable the section for the demo account on request.
The app requires an internet connection.`;
const k = (r, ad) => { if (r.status >= 300) { console.log('HATA', ad, r.status, JSON.stringify(r.body).slice(0, 600)); process.exit(1); } console.log('tamam:', ad); return r; };
const J = (data) => ({ body: JSON.stringify({ data }) });
const b = (await api(`builds?filter[app]=${APPID}&filter[version]=78&filter[preReleaseVersion.version]=1.0.48`)).body.data[0];
if (b?.attributes.processingState !== 'VALID') { console.log('78 hazır değil', b?.attributes.processingState); process.exit(2); }
console.log('şifreleme beyanı', b.attributes.usesNonExemptEncryption);
let v = (await api(`apps/${APPID}/appStoreVersions?filter[versionString]=1.0.48`)).body.data[0];
if (!v) v = k(await api('appStoreVersions', { method: 'POST', ...J({ type: 'appStoreVersions', attributes: { platform: 'IOS', versionString: '1.0.48', releaseType: 'AFTER_APPROVAL' }, relationships: { app: { data: { type: 'apps', id: APPID } } } }) }), 'sürüm').body.data;
k(await api(`appStoreVersions/${v.id}/relationships/build`, { method: 'PATCH', ...J({ type: 'builds', id: b.id }) }), 'derleme 78');
for (const l of (await api(`appStoreVersions/${v.id}/appStoreVersionLocalizations`)).body.data) {
  const d = l.attributes.description.replace(ESKI, YENI); if (/çevrimdışı/i.test(d)) { console.log('çevrimdışı sözü kaldı'); process.exit(1); }
  k(await api(`appStoreVersionLocalizations/${l.id}`, { method: 'PATCH', ...J({ type: 'appStoreVersionLocalizations', id: l.id, attributes: { whatsNew: NOT, description: d } }) }), 'metin ' + l.attributes.locale);
}
const r = (await api(`appStoreVersions/${v.id}/appStoreReviewDetail`)).body?.data;
if (r) { const n = (r.attributes.notes ?? '').split('\n\nVERSION 1.0.48')[0].replace('running this exact build', 'running the app'); console.log('eski inceleme notu:', n); console.log('demo hesap var:', !!r.attributes.demoAccountName, r.attributes.demoAccountRequired);
  k(await api(`appStoreReviewDetails/${r.id}`, { method: 'PATCH', ...J({ type: 'appStoreReviewDetails', id: r.id, attributes: { notes: (n + INCELEME).slice(0, 4000) } }) }), 'inceleme notu'); } else { console.log('inceleme bilgisi yok'); process.exit(1); }
const a = await api('appStoreVersionPhasedReleases', { method: 'POST', ...J({ type: 'appStoreVersionPhasedReleases', attributes: { phasedReleaseState: 'INACTIVE' }, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: v.id } } } }) });
console.log('aşamalı yayın', a.status);
if (!process.argv.includes('--gonder')) process.exit(0);
const s = k(await api('reviewSubmissions', { method: 'POST', ...J({ type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: { data: { type: 'apps', id: APPID } } } }) }), 'başvuru').body.data.id;
k(await api('reviewSubmissionItems', { method: 'POST', ...J({ type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: s } }, appStoreVersion: { data: { type: 'appStoreVersions', id: v.id } } } }) }), 'başvuruya sürüm');
console.log('DURUM', k(await api(`reviewSubmissions/${s}`, { method: 'PATCH', ...J({ type: 'reviewSubmissions', id: s, attributes: { submitted: true } }) }), 'gönderim').body.data.attributes.state);
