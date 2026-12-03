const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||__dirname);
const read=f=>fs.readFileSync(path.join(root,f));
const sw=read('sw.js').toString(),meta=JSON.parse(read('version.json'));
const match=sw.match(/const ASSET_HASHES = (\{[^\n]+\});/);
assert(match,'missing integrity manifest');
const hashes=JSON.parse(match[1]);
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
assert.equal(sw.match(/const RELEASE = '([^']+)'/)?.[1],meta.version,'worker release mismatch');
assert(sw.includes(`"${sha(match[1]).slice(0,16)}"`),'manifest cache identifier mismatch');
for(const [name,digest] of Object.entries(hashes)){
 assert(/^\.\/[A-Za-z0-9_./-]+$/.test(name)&&!name.split('/').includes('..'),'invalid manifest path');
 assert.match(digest,/^[0-9a-f]{64}$/);assert.equal(sha(read(name.slice(2))),digest,`hash mismatch ${name}`);
}
for(const name of ['index.html','js/core-engine.js'])assert.equal(read(name).toString().match(/window\.NETFORGE_RELEASE\s*=\s*Object\.freeze\(\{\s*version:\s*["']([^"']+)["']/)?.[1],meta.version,`${name} version mismatch`);
for(const m of read('index.html').toString().matchAll(/(?:src|href)="(\.\/(?:js|css)\/[^"?]+)\?v=([^"&]+)"/g)){
 assert.equal(m[2],meta.version,`asset version mismatch ${m[1]}`);assert(hashes[m[1]],`uncached module ${m[1]}`);
}
if(hashes['./qa-proof.html']){
 const proof=read('qa-proof.html').toString(), embedded=proof.match(/const EXPECTED=(\{[^\n]+\});/);
 assert(embedded,'missing proof hashes');
 for(const [file,digest] of Object.entries(JSON.parse(embedded[1])))assert.equal(hashes['./'+file],digest,`proof digest mismatch ${file}`);
}
console.log(`PASS: ${meta.version}, ${Object.keys(hashes).length} exact release assets at ${root}`);
