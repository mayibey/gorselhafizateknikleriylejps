/** expo-sqlite yerine Node'un kendi SQLite'ı: telefondaki database.native.ts AYNEN çalışır.
 *  Dosya adı başına tek bellek veritabanı: modül yeniden yüklenince veri durur (uygulama güncellemesi gibi). */
const { DatabaseSync } = require('node:sqlite');
const duz = (p) => (p.length === 1 && Array.isArray(p[0]) ? p[0] : p);
const acik = (globalThis.__sqliteTaklit ??= new Map());
exports.openDatabaseAsync = async (ad) => {
  if (!acik.has(ad)) acik.set(ad, new DatabaseSync(':memory:'));
  const d = acik.get(ad);
  return {
    execAsync: async (s) => void d.exec(s),
    runAsync: async (s, ...p) => { const r = d.prepare(s).run(...duz(p)); return { changes: r.changes, lastInsertRowId: Number(r.lastInsertRowid) }; },
    getAllAsync: async (s, ...p) => d.prepare(s).all(...duz(p)),
    getFirstAsync: async (s, ...p) => d.prepare(s).get(...duz(p)) ?? null,
    withTransactionAsync: async (f) => { d.exec('BEGIN'); try { await f(); d.exec('COMMIT'); } catch (e) { d.exec('ROLLBACK'); throw e; } },
  };
};
