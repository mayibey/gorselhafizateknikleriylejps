// SALT OKUR: App Store son sürüm/derleme ve açıklama metni.
import fs from 'node:fs'; import { api, APPID } from './asc.mjs';
const v=(await api(`apps/${APPID}/appStoreVersions?limit=3&include=build`)).body;
for(const x of v.data) console.log(x.attributes.versionString,x.attributes.appStoreState,(v.included||[]).find(b=>b.id===x.relationships.build?.data?.id)?.attributes?.version);
const b=(await api(`builds?filter[app]=${APPID}&sort=-uploadedDate&limit=3&fields[builds]=version,processingState`)).body.data; console.log(b.map(x=>x.attributes));
const l=(await api(`appStoreVersions/${v.data[0].id}/appStoreVersionLocalizations`)).body.data;
for(const x of l){console.log(x.attributes.locale); fs.writeFileSync(`_asc-aciklama-${x.attributes.locale}.txt`,x.attributes.description); console.log(x.attributes.description);console.log('NOT:',x.attributes.whatsNew,'TANITIM:',x.attributes.promotionalText)}
