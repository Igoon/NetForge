// Bug: device "Nama" shows legacy 'PC-01' / bare 'Desktop PC' instead of numbered display label.
// Option A: never store an auto name; field shows numbered label; custom edits stored.
// FAILS on baseline v0.80.7; PASSES after fix.
const fs = require('fs'), vm = require('vm'), assert = require('assert/strict'), path = require('path');
const core = fs.readFileSync(path.join(__dirname, '..', 'js', 'core-engine.js'), 'utf8');

// 1) behaviour: numbered per-type label (shared display contract)
function grab(sig) {
  const i = core.indexOf(sig); if (i < 0) return '';
  let d = 0, j = i, st = false;
  for (; j < core.length; j++) { const c = core[j]; if (c === '{') { d++; st = true } else if (c === '}') { d--; if (st && d === 0) { j++; break } } }
  return core.slice(i, j);
}
const lbl = grab('function nf78UnifiedLabel(');
assert(lbl, 'nf78UnifiedLabel present');
const ctx = { state: { nodes: [{ id: 1, type: 'pc' }, { id: 2, type: 'pc' }] } };
vm.runInNewContext(lbl + ';this.L=nf78UnifiedLabel;', ctx);
assert.equal(ctx.L({ name: 'Desktop PC' }, { id: 1, type: 'pc' }), 'Desktop PC 1');
assert.equal(ctx.L({ name: 'Desktop PC' }, { id: 2, type: 'pc' }), 'Desktop PC 2');

// 2) structural: add() must NOT store the type name as the device name
assert(core.includes("name:'',ip:'',wifiSSID"), "add() must set name:'' (not name:d.name)");

// 3) structural: template cfg must not store legacy 'Router-01'/'PC-01'
assert(core.includes("const cfg=(type,name,ip)=>({name:'',mode:'static'"), "template cfg must use name:''");

// 4) structural: Name field shows numbered label when no custom name; custom edits stored verbatim
assert(core.includes('nameInput.value=(n.name&&n.name!==(d&&d.name)&&n.name!==n.type)?n.name:(function(){try{return nf78UnifiedLabel(d,n)}'), 'Name field resolves numbered label, ignoring descriptor/type placeholders');
assert(!core.includes('n.name=nameInput.value.trim()||d.name'), 'on-change must not force the type name');

console.log('PASS: device name numbered (add/template/field) + custom name honored');
