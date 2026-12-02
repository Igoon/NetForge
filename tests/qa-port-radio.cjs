// Regression: wifi devices must always expose a RADIO port in updatePorts().
// FAILS on baseline v0.80.7 (RADIO absent / row removed); PASSES after fix.
const fs = require('fs'), vm = require('vm'), assert = require('assert/strict'), path = require('path');
const core = fs.readFileSync(path.join(__dirname, '..', 'js', 'core-engine.js'), 'utf8');

function grab(sig) {
  const i = core.indexOf(sig); if (i < 0) return '';
  let d = 0, j = i, st = false;
  for (; j < core.length; j++) { const c = core[j]; if (c === '{') { d++; st = true } else if (c === '}') { d--; if (st && d === 0) { j++; break } } }
  return core.slice(i, j);
}

function mkEl() {
  return {
    dataset: {}, children: [], _tags: [], className: '', textContent: '', title: '', removed: false,
    querySelector() { return null; },
    appendChild(c) { this.children.push(c); return c; },
    replaceChildren() { this.children = []; this._tags = []; },
    append(...cs) { cs.forEach(c => { this.children.push(c); if (c && typeof c.textContent === 'string') this._tags.push(c.textContent); }); },
    remove() { this.removed = true; },
    setAttribute(k, v) { this[k] = v; }
  };
}
const els = { 1: mkEl(), 2: mkEl(), 3: mkEl() };
Object.entries(els).forEach(([id, el]) => { el.dataset.node = id; });

const canvas = { querySelectorAll: () => [els[1], els[2], els[3]] };
const state = { nodes: [{ id: 1, type: 'tablet' }, { id: 2, type: 'ap' }, { id: 3, type: 'router' }], edges: [] };
const catalog = [
  { id: 'tablet', ports: [], wifi: true },
  { id: 'ap', ports: ['ETH0'], wifi: true },
  { id: 'router', ports: ['LAN1'], wifi: true },
];

const ctx = {
  Math, String, Array, Set, Number,
  document: { createElement: () => mkEl() },
  $: id => (id === 'nf400Canvas' ? canvas : null),
  api: () => ({ getState: () => state, catalog }),
};
vm.runInNewContext(grab('function portKind(') + '\n' + grab('function updatePorts(') + '\n;this.updatePorts=updatePorts;', ctx);
ctx.updatePorts();

const tags = id => els[id].children[0] ? els[id].children[0]._tags.slice() : [];
assert.deepEqual(tags(1), ['RADIO'], 'tablet must show RADIO');
assert.deepEqual(tags(2), ['ETH0', 'RADIO'], 'AP must show ETH0 + RADIO');
assert.deepEqual(tags(3), ['LAN1', 'RADIO'], 'router must show RADIO');
console.log('PASS: wifi devices expose RADIO (tablet [' + tags(1) + '], ap [' + tags(2) + '], router [' + tags(3) + '])');
