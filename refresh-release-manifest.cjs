// Run after every release edit, before deploying. Rebuild hashes from root source and synchronize covered assets.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=__dirname,swPath=path.join(root,'sw.js'),read=f=>fs.readFileSync(path.join(root,f));
let sw=fs.readFileSync(swPath,'utf8');const version=JSON.parse(read('version.json')).version;
assert.match(version,/^\d{1,9}(?:\.\d{1,9}){2,3}$/);
const old=sw.match(/const ASSET_HASHES = (\{[^\n]+\});/);assert(old);
const names=Object.keys(JSON.parse(old[1])).map(n=>n.replace(/badge-qa-v\d+(?:\.\d+)+\.svg$/,'badge-qa-v'+version+'.svg'));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const hashes={};for(const name of names){assert(/^\.\/[A-Za-z0-9_./-]+$/.test(name)&&!name.split('/').includes('..'));hashes[name]=sha(read(name.slice(2)))}
const manifest=JSON.stringify(hashes);sw=sw.replace(old[0],()=>`const ASSET_HASHES = ${manifest};`).replace(/const RELEASE = '[^']+';/,`const RELEASE = '${version}';`).replace(/(const CACHE = PREFIX \+ 'v' \+ RELEASE \+ '-' \+ )"[0-9a-f]+";/,(_,prefix)=>prefix+JSON.stringify(sha(manifest).slice(0,16))+';');fs.writeFileSync(swPath,sw);
for(const d of ['frontend','pwa'])for(const name of [...names,'./sw.js']){const dest=path.join(root,d,name.slice(2));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,name.slice(2)),dest)}
console.log(`Updated ${names.length} hashes and three deployment layers for ${version}. Run verify-release-manifest.cjs for each layer.`);
