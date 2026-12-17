// 1.0.48 (75) üretimde %20'den %100'e (17 Ara, başkan "herkese aç"). Parametresiz: yalnız okur. --gonder: uygular.
import { api } from './play-api.mjs';
const J = { 'Content-Type': 'application/json' };
const e = (await api('/edits', { method: 'POST' })).body.id; if (!e) throw new Error('edit yok');
const u = (await api(`/edits/${e}/tracks/production`)).body;
console.log('şimdi', JSON.stringify(u.releases?.map((r) => [r.name, r.versionCodes, r.status, r.userFraction])));
if (!process.argv.includes('--gonder')) { await api(`/edits/${e}`, { method: 'DELETE' }); process.exit(0); }
const y = u.releases.find((r) => r.name === '1.0.48'); if (!y) throw new Error('1.0.48 yok');
const yeni = { ...y, status: 'completed' }; delete yeni.userFraction;
const t = await api(`/edits/${e}/tracks/production`, { method: 'PUT', headers: J, body: JSON.stringify({ track: 'production', releases: [yeni] }) });
console.log('kanal', t.status, t.status === 200 ? '' : JSON.stringify(t.body).slice(0, 500)); if (t.status !== 200) process.exit(1);
const c = await api(`/edits/${e}:commit`, { method: 'POST' }); console.log('gönderim', c.status, JSON.stringify(c.body).slice(0, 300));
