// Android: uygulama DİK açılır. Yatay kullanım açıksa kilidi uygulama içinden kaldırırız
// (src/lib/yatay.ts). app.json "default" olmak zorunda: iPhone yatayı ancak öyle kabul ediyor.
const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function withDikAcilis(config) {
  return withAndroidManifest(config, (cfg) => {
    for (const a of cfg.modResults.manifest.application?.[0]?.activity ?? []) {
      if (a.$['android:name'] === '.MainActivity') a.$['android:screenOrientation'] = 'portrait';
    }
    return cfg;
  });
};
