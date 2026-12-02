const fs = require('fs'), vm = require('vm'), assert = require('assert/strict'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const checks = [];

// 1) compile every JS module + service worker
const jsFiles = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js'));
for (const f of jsFiles) cp.execFileSync(process.execPath, ['--check', path.join(ROOT, 'js', f)], { stdio: 'pipe' });
cp.execFileSync(process.execPath, ['--check', path.join(ROOT, 'sw.js')], { stdio: 'pipe' });
checks.push('compile js+sw (' + jsFiles.length + ')');

// 2) version consistency across the 6 sources + badge in all layers
const ver = JSON.parse(read('version.json')).version;
assert.equal(ver, '0.80.7', 'version.json must be 0.80.7');
const sw = read('sw.js');
assert(sw.includes("const RELEASE = '0.80.7'"), 'sw RELEASE 0.80.7');
const ix = read('index.html');
assert(ix.includes('version:"0.80.7"'), 'index release meta 0.80.7');
const vs = [...ix.matchAll(/\?v=(\d+\.\d+\.\d+)/g)].map(m => m[1]);
assert.equal(vs.length, 28, '28 ?v= asset tags');
assert.equal(new Set(vs).size, 1, 'single ?v= value');
assert.equal(vs[0], '0.80.7');
for (const d of ['', 'pwa/', 'frontend/']) assert(fs.existsSync(path.join(ROOT, d, 'icons/badge-qa-v0.80.7.svg')), 'badge ' + d);
checks.push('version 0.80.7 consistent + badges');

// 3) three deploy layers identical
for (const f of ['index.html', 'sw.js', 'version.json', 'js/core-engine.js', 'manifest.webmanifest']) {
  const a = read(f), b = read('pwa/' + f), c = read('frontend/' + f);
  assert(a === b && b === c, 'layer mismatch: ' + f);
}
checks.push('3 layers identical');

// 4) every precached asset exists
const m = sw.match(/const ASSETS = \[([\s\S]*?)\];/);
assert(m, 'ASSETS list present');
const list = [...m[1].matchAll(/'\.\/([^']+)'/g)].map(x => x[1].replace(/\?.*$/, ''));
const missing = list.filter(f => !fs.existsSync(path.join(ROOT, f)));
assert.equal(missing.length, 0, 'missing precache: ' + missing.join(','));
checks.push('precache assets present (' + list.length + ')');

// 5) structural contract: core features that must not disappear
const core = read('js/core-engine.js');
for (const sig of ['function connect(', 'function nf4044ConnectPorts(', 'function nf4046LinkDetails(', 'function budgetNow(', 'chaosRepair:', 'NetForgeLab={']) {
  assert(core.includes(sig), 'missing contract symbol: ' + sig);
}
checks.push('structural contract present');

// 6) behaviour: cabling compatibility (ethernet ok, fiber needs SFP)
function grab(sig) {
  const i = core.indexOf(sig); if (i < 0) return '';
  let d = 0, j = i, st = false;
  for (; j < core.length; j++) { const c = core[j]; if (c === '{') { d++; st = true } else if (c === '}') { d--; if (st && d === 0) { j++; break } } }
  return core.slice(i, j);
}
const compat = grab('function nf4031Compatible('), port = grab('function nf4031Port(');
assert(compat && port, 'compat functions present');
const ctx = { registry: { router: { ports: ['LAN1'], wifi: true }, pc: { ports: ['ETH0'] } } };
vm.runInNewContext(port + compat + ';this.compat=nf4031Compatible;', ctx);
assert.equal(ctx.compat({ type: 'router' }, 'LAN1', { type: 'pc' }, 'ETH0', 'ethernet').ok, true, 'ethernet must be compatible');
assert.equal(ctx.compat({ type: 'router' }, 'LAN1', { type: 'pc' }, 'ETH0', 'fiber').ok, false, 'fiber must be incompatible without SFP');
checks.push('behaviour: ethernet ok, fiber incompatible');

console.log('BASELINE PASS (' + checks.length + '): ' + checks.join('; '));
