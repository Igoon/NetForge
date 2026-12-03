const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const core=read('js/core-engine.js');
// Exercise actual early rejection branch, without DOM rendering.
const a=core.indexOf('function cableBudgetWarning()'),b=core.indexOf('function add(type,p)',a);assert(a>=0&&b>a);
let calls=[],shown=false;const toast={classList:{add:x=>{shown=x==='show'},remove:()=>{}}};
const ctx={NF4072_CABLE_COST:10,budgetNow:()=>-50,emergencyShort:()=> 'Dana darurat sudah habis (−$50).',canAfford:()=>false,msg:x=>calls.push(x),window:{netforgeIgaSay:x=>calls.push(x)},document:{getElementById:()=>toast},clearTimeout:()=>{},setTimeout:()=>1};
assert.equal(vm.runInNewContext(core.slice(a,b)+';connect({id:1},{id:2})',ctx),false);assert(shown);assert.match(toast.textContent,/\$10.*-50/);assert.equal(calls.length,2);
// v0.80.12: direct port engine now ACCEPTS Wi-Fi. It passes the medium gate and
// stops at the workspace-mode guard when not in mixed mode (proves wifi no longer rejected).
const c=core.indexOf('function nf4044ConnectPorts('),d=core.indexOf('function nf4046LinkDetails(',c);
const wres=vm.runInNewContext(core.slice(c,d)+";nf4044ConnectPorts(1,'RADIO',2,'RADIO','wifi')",{mode:'free'});
assert.equal(wres.ok,false);assert(/workspace jaringan/i.test(wres.reason));
// Actual automatic media resolution independent of the previous tool.
const e=core.indexOf('function media(a,b){const chosen='),f=core.indexOf('function compatibility(',e);assert(e>=0&&f>e);
const mediaCtx={ $:()=>({value:'auto'}),kind:x=>x.kind};
assert.equal(vm.runInNewContext(core.slice(e,f)+";media({kind:'copper'},{kind:'copper'})",mediaCtx),'ethernet');
assert.equal(vm.runInNewContext(core.slice(e,f)+";media({kind:'fiber'},{kind:'fiber'})",mediaCtx),'fiber');
// Badge release/asset consistency, not a browser cache simulation.
const release=JSON.parse(read('version.json')).version;assert.match(release,/^\d+(?:\.\d+){2,3}$/);const badge=`icons/badge-qa-v${release}.svg`;assert(read(badge).includes('v'+release));assert(read('sw.js').includes(badge));assert(read('js/alive-fun.js').includes(badge));
console.log('PASS: visible budget rejection branch, Wi-Fi accepted by port API, automatic media resolution, badge asset consistency');
