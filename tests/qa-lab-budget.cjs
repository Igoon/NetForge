// Bug: Guided Lab "Ulang latihan" shows budget \$1000 instead of \$1500 (EASY label applied to Lab).
// FAILS on baseline v0.80.7; PASSES after fix (active Lab => base 1500).
const fs = require('fs'), vm = require('vm'), assert = require('assert/strict'), path = require('path');
const core = fs.readFileSync(path.join(__dirname, '..', 'js', 'core-engine.js'), 'utf8');

function grab(sig) {
  const i = core.indexOf(sig); if (i < 0) return '';
  let d = 0, j = i, st = false;
  for (; j < core.length; j++) { const c = core[j]; if (c === '{') { d++; st = true } else if (c === '}') { d--; if (st && d === 0) { j++; break } } }
  return core.slice(i, j);
}
const fn = grab('function nf4072BudgetStart(');
assert(fn, 'nf4072BudgetStart present');

function mk(profile, labActive, label) {
  const ctx = {
    String, Number,
    NF4072_BUDGET_START: 1500,
    window: { NetForgeUniversalInventory: { getProfile: () => profile }, NetForgeLab: { active: () => labActive } },
    document: { getElementById: () => (label === undefined ? null : { textContent: label }) }
  };
  vm.runInNewContext(fn + ';this.f=nf4072BudgetStart;', ctx);
  return ctx.f();
}

// Active Lab on a mission profile with EASY label must be 1500 (regression: was 1000).
assert.equal(mk('basics', true, 'EASY'), 1500, 'active Lab must use base budget 1500 (not EASY 1000)');
// Contract preserved: mission (Lab inactive) EASY stays 1000.
assert.equal(mk('basics', false, 'EASY'), 1000, 'non-Lab EASY unchanged');
// Contract preserved: free profile is 1500.
assert.equal(mk('free', false, 'EASY'), 1500, 'free profile unchanged');

console.log('PASS: active Lab budget=1500; non-Lab EASY=1000; free=1500');
