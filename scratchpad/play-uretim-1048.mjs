// 1.0.48 (75) üretim kanalı, aşamalı. Parametresiz: yalnız okur. --gonder: incelemeye yollar.
import { api } from './play-api.mjs';
const ORAN = 0.2, DUZELT = [];
const NOT = `Uygulamanın simgesi ve açılış ekranı yenilendi.
Kart ve soru içerikleri güncellendi, yeni sorular eklendi.
Çeşitli iyileştirmeler ve hata düzeltmeleri.`;
const J = { 'Content-Type': 'application/json' };
const e = (await api('/edits', { method: 'POST' })).body.id; if (!e) throw new Error('edit yok');
const u = (await api(`/edits/${e}/tracks/production`)).body; console.log('üretim', JSON.stringify(u.releases?.map((r) => [r.name, r.versionCodes, r.status, r.userFraction])));
const l = (await api(`/edits/${e}/listings/tr-TR`)).body;
console.log('açıklamada internet geçen satırlar:', l.fullDescription?.split('\n').filter((x) => /internet|çevrim|offline|indir/i.test(x)), '| kısa:', l.shortDescription);
if (!process.argv.includes('--gonder')) { await api(`/edits/${e}`, { method: 'DELETE' }); process.exit(0); }
const eski = u.releases.find((r) => r.status === 'completed');
const t = await api(`/edits/${e}/tracks/production`, { method: 'PUT', headers: J, body: JSON.stringify({ track: 'production', releases: [eski, { name: '1.0.48', versionCodes: ['75'], status: 'inProgress', userFraction: ORAN, releaseNotes: [{ language: 'tr-TR', text: NOT }] }] }) });
console.log('kanal', t.status, t.status === 200 ? '' : JSON.stringify(t.body).slice(0, 500)); if (t.status !== 200) process.exit(1);
const c = await api(`/edits/${e}:commit`, { method: 'POST' }); console.log('gönderim', c.status, JSON.stringify(c.body).slice(0, 300));
