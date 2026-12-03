// Bug: Chaos loses priority in Iga bubble/panel to office incidents (Si Oyen/Overheat),
// and cross-workspace Chaos from classic Lab (free) shows no banner/message.
// FAILS on v0.80.7.24; PASSES after fix.
const fs = require('fs'), assert = require('assert/strict'), path = require('path');
const core = fs.readFileSync(path.join(__dirname, '..', 'js', 'core-engine.js'), 'utf8');
const alive = fs.readFileSync(path.join(__dirname, '..', 'js', 'alive-fun.js'), 'utf8');
const game = fs.readFileSync(path.join(__dirname, '..', 'js', 'gameplay-expansion.js'), 'utf8');

assert(alive.includes("if(!window.NetForgeUniversalInventory?.chaosActive?.())igaReact('AWAS! Si Oyen"), 'Si Oyen bubble guarded by chaos');
assert(alive.includes("if (er && !window.NetForgeUniversalInventory?.chaosActive?.()) { er.hidden=false; er.innerHTML = '<div class=\"eventbox\"><b>🐱 Si Oyen"), 'Si Oyen panel guarded');

assert(game.includes("if (!restoring) ALIVE()?.SFX?.errorBonk?.();\n    if(!window.NetForgeUniversalInventory?.chaosActive?.())ALIVE()?.igaReact?.(.") ||
       /if\(!window\.NetForgeUniversalInventory\?\.chaosActive\?\.\(\)\)ALIVE\(\)\?\.igaReact\?\.\(/.test(game), 'Overheat bubble guarded');
assert(game.includes("if (er && !window.NetForgeUniversalInventory?.chaosActive?.()) { er.hidden = false; er.innerHTML = isOverheat"), 'Overheat panel guarded');

assert(core.includes("const labPrefix='netforge.lab.topology.';"), 'other-chaos scans lab topology keys');
assert(core.includes('Insiden Chaos ada di workspace lain'), 'cross-workspace bubble message');


assert(core.includes('right.textContent=(other&&other.length)?'), 'chaos panel shows cross-workspace message');
assert(core.includes("includes('workspace lain'))"), 'setMode does not overwrite cross-workspace message');

assert(alive.includes("if(!window.NetForgeUniversalInventory?.chaosActive?.())igaReact('Haha berhasil!"), 'Si Oyen success does not overwrite Chaos');
assert(/chaosActive\?\.\(\)\)ALIVE\(\)\?\.igaReact\?\.\(/.test(game), 'Overheat/streaming success guarded by Chaos');
assert(core.includes('setTimeout(_apply,1000)'), 'cross-workspace message re-asserted after workspace switch');
const vj=fs.readFileSync(path.join(__dirname,'..','version.json'),'utf8');
assert(/Chaos/.test(vj), 'version.json notes/changes mention Chaos');

assert(alive.includes("catch(_e){}try{window.NetForgeChaosStatus?.refresh?.();}") || alive.includes("celebrate', true);try{window.NetForgeChaosStatus?.refresh?.();}"), 'refresh after office resolve');
assert(/if\(paid\)\{addReward\(25, 0\);window\.NetForgeOfficeReward\.notify\(rewardId\);\}try\{window\.NetForgeChaosStatus\?\.refresh\?\.\(\);\}/.test(game), 'refresh after overheat resolve regardless of reward eligibility');
console.log('PASS: Chaos prioritized over office incidents + cross-workspace message');
