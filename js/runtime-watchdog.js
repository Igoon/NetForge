/* NET FORGE v0.80.8.8 — read-only runtime diagnostics. */
(function(root){'use strict';
const CAP=999999, LIMIT=100, PERIOD=5000, LEDGER='netforge.reward.ledger.v1';
function createMonitor({now=Date.now,readLedger,readGraph}){
 let previous=null,events=0,duplicates=0,last=now(),alerts=[],snapshot=null;
 function event(type){events=Math.min(Number.MAX_SAFE_INTEGER,events+1);if(type==='duplicate-reward')duplicates=Math.min(Number.MAX_SAFE_INTEGER,duplicates+1);}
 function sample(){const at=now(),elapsed=Math.max(1,at-last),rate=events*1000/elapsed;last=at;events=0;const issues=[];const issue=(code,message)=>issues.push({code,message});let l=null,g=null;
 try{l=readLedger()}catch{issue('ledger-read','Ledger tidak dapat dibaca.');}
 try{g=readGraph()}catch{issue('graph-read','Graf tidak dapat dibaca.');}
 let invalid=0,unexpected=null,walletDrift=null,budgetDrift=null,graphOK=null;
 if(l){for(const k of ['lifetime','wallet','stars'])if(!Number.isSafeInteger(l[k])||l[k]<0||l[k]>CAP)invalid++;
 const claims=Array.isArray(l.claims)?l.claims:null,journal=Array.isArray(l.journal)?l.journal:null;
 if(!claims||!journal||claims.length>50000||journal.length>256||l.schema!==1){issue('ledger-shape','Struktur ledger tidak valid.');previous=null;}
 else {if(new Set(claims).size!==claims.length)issue('duplicate-claims','ID klaim ganda tersimpan.');if(claims.some(id=>typeof id!=='string'||!id||id.length>160))issue('claim-invalid','ID klaim tidak valid.');
 if(!invalid&&previous){const old=previous;const oldIds=new Set(old.claims);const fresh=claims.filter(id=>!oldIds.has(id));const freshSet=new Set(fresh);const entries=journal.filter(e=>e&&e.type==='reward'&&freshSet.has(e.id));const claimSet=new Set(claims);const complete=old.claims.every(id=>claimSet.has(id))&&entries.length===fresh.length&&new Set(entries.map(e=>e.id)).size===fresh.length&&entries.every(e=>Number.isSafeInteger(e.xp)&&e.xp>=0&&Number.isSafeInteger(e.stars)&&e.stars>=0);
 if(complete){
 const owned=Array.isArray(l.owned)?l.owned:null;
 if(owned&&old.owned){
 const before=new Set(old.owned),after=new Set(owned),purchases=owned.filter(id=>!before.has(id));
 const costs={cable_default:0,acc_none:0,cable_matrix:50,cable_cyber:100,cable_lava:150,acc_glasses:75,acc_crown:200};
 const purchaseIds=new Set(purchases.map(id=>'purchase:'+id));
 const purchaseEntries=journal.filter(e=>e&&e.type==='purchase'&&purchaseIds.has(e.id));
 const validPurchases=old.owned.every(id=>after.has(id))&&after.size===owned.length&&purchaseEntries.length===purchases.length&&new Set(purchaseEntries.map(e=>e.id)).size===purchases.length&&purchaseEntries.every(e=>Object.hasOwn(costs,e.id.slice(9))&&e.xp===-costs[e.id.slice(9)]);
 if(validPurchases){let expected=old.wallet;for(const e of journal){if(e&&e.type==='reward'&&freshSet.has(e.id))expected=Math.min(CAP,expected+e.xp);else if(e&&e.type==='purchase'&&purchaseIds.has(e.id))expected+=e.xp;}walletDrift=l.wallet-expected;if(walletDrift!==0)issue('wallet-drift','Perubahan saldo kosmetik tidak cocok dengan jurnal: '+walletDrift);}
 else issue('wallet-gap','Riwayat kepemilikan atau pembelian tidak lengkap; rekonsiliasi saldo tidak tersedia.');
 }
 unexpected=l.lifetime-old.lifetime-entries.reduce((n,e)=>n+e.xp,0);if(unexpected!==0)issue('xp-drift','Perubahan Lifetime XP tidak cocok dengan jurnal reward: '+unexpected);const starDiff=l.stars-old.stars-entries.reduce((n,e)=>n+e.stars,0);if(starDiff!==0)issue('star-drift','Perubahan bintang tidak cocok dengan jurnal: '+starDiff);}
 else issue('ledger-gap','Riwayat klaim berubah atau jurnal tidak lengkap; rekonsiliasi tidak tersedia.');}
 previous=!invalid?{lifetime:l.lifetime,stars:l.stars,wallet:l.wallet,owned:Array.isArray(l.owned)?l.owned.slice():null,claims:claims.slice()}:null;}
 }else previous=null;
 if(g){const {nodes,edges,spent,nextId,budget,start,cableCost,costs}=g;graphOK=Array.isArray(nodes)&&Array.isArray(edges)&&nodes.length<=80&&edges.length<=150;
 if(graphOK){const ids=new Set(),uids=new Set(),ports=new Set();let sum=0,max=0;
 for(const n of nodes){if(!n||!Number.isSafeInteger(n.id)||n.id<1||ids.has(n.id)||!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Object.prototype.hasOwnProperty.call(costs||{},n.type)||!Number.isFinite(costs[n.type])){graphOK=false;continue;}ids.add(n.id);max=Math.max(max,n.id);sum+=costs[n.type];}
 for(const e of edges){if(!e||!ids.has(e.a)||!ids.has(e.b)||e.a===e.b||typeof e.uid!=='string'||!e.uid||uids.has(e.uid)){graphOK=false;continue;}uids.add(e.uid);if(e.medium!=='wifi'){for(const p of [e.a+':'+e.portA,e.b+':'+e.portB]){if(ports.has(p))graphOK=false;ports.add(p);}}}
 if(!Number.isSafeInteger(nextId)||nextId<=max||!Number.isSafeInteger(spent)||spent<0)graphOK=false;
 if([budget,start,cableCost,spent,sum].every(Number.isFinite)){budgetDrift=budget-(start-sum-edges.length*cableCost-spent);if(budgetDrift!==0)issue('budget-drift','Budget engine tidak cocok dengan biaya graf: '+budgetDrift);if(budget< -50)issue('budget-floor','Budget berada di bawah batas dana darurat.');}else invalid++;
 }if(!graphOK)issue('graph-invalid','Integritas struktur graf tidak valid.');}
 if(invalid)issue('invalid-number','Nilai numerik tidak valid: '+invalid);
 if(rate>LIMIT&&elapsed>=1000)issue('event-rate','Lonjakan event terpantau: '+rate.toFixed(1)+'/detik (ambang sementara).');
 for(const i of issues){const old=alerts.find(a=>a.code===i.code);if(old){old.count=Math.min(Number.MAX_SAFE_INTEGER,old.count+1);old.at=at;old.message=i.message;}else{alerts.push({...i,at,count:1});if(alerts.length>32)alerts.shift();}}
 snapshot={at,eventRate:Math.round(rate*10)/10,duplicateAttempts:duplicates,invalidNumbers:invalid,unexpectedXP:unexpected,walletDrift,budgetDrift,graphOK,ledgerAvailable:!!l,graphAvailable:!!g,issues,alerts:alerts.map(a=>({...a}))};return snapshot;
 }
 return {event,sample,snapshot:()=>snapshot};
}
function createLifecycle(now=Date.now){
 const history=[],errors=[];let errorCount=0,samples=0;
 function record(type,detail=null){history.push({at:now(),type,detail});if(history.length>64)history.shift();}
 function error(type){errorCount=Math.min(Number.MAX_SAFE_INTEGER,errorCount+1);errors.push({at:now(),type});if(errors.length>32)errors.shift();}
 return {record,error,sampled:()=>{samples++;},report:()=>({samples,errorCount,history:history.map(e=>({...e})),errors:errors.map(e=>({...e}))})};
}
async function inspectCache({keys,open,scope,version}){
 const prefix='netforge-pwa-scope:'+encodeURIComponent(scope)+':v'+version+'-';
 const names=(await keys()).filter(k=>k.startsWith(prefix));
 if(names.length!==1)return {status:'unknown',reason:'Expected exactly one release cache',candidates:names.length};
 const cache=await open(names[0]); // existing cache only; no put/delete/fetch
 
 // Worker source is not guaranteed to be cached. Use cached asset inventory instead.
 const requests=await cache.keys();const paths=requests.map(r=>new URL(r.url).href).filter(u=>u.startsWith(scope));
 return {status:'inventory-only',cache:names[0],entries:paths.length,hasIndex:paths.includes(new URL('index.html',scope).href),hasCore:paths.includes(new URL('js/core-engine.js',scope).href),offlineProven:false};
}
if(typeof module==='object'&&module.exports){module.exports={createMonitor,createLifecycle,inspectCache};return;}
if(root.NetForgeRuntimeWatchdog)return;
const monitor=createMonitor({readLedger:()=>{const raw=root.localStorage.getItem(LEDGER);return raw===null?null:JSON.parse(raw)},readGraph:()=>root.NetForgeUniversalInventory?.diagnosticSnapshot?.()||null});
const doc=root.document;const lifecycle=createLifecycle();let offline=null;let timer=null,panel=null,output=null;
function render(s){if(!output||panel.hidden)return;output.textContent=JSON.stringify(s,null,2);}
function sample(){const s=monitor.sample();lifecycle.sampled();const result={...s,build:root.NetForgeCoreBuild||null,lifecycle:lifecycle.report(),resources:{watchdogTimers:timer===null?0:1,trackedEventTypes:eventTypes.length,coverage:"watchdog only; global timers/listeners not measured"},visibility:doc.visibilityState,onlineHint:root.navigator.onLine,workspace:root.NetForgeLab?.active?.()?root.NetForgeLab.mode():"mission",tabGuard:root.NetForgeTabGuard?.report?.()||null,offline};render(result);return result;}
function sync(){lifecycle.record("visibility",doc.visibilityState);if(timer!==null){root.clearInterval(timer);timer=null;}if(!doc.hidden){timer=root.setInterval(sample,PERIOD);sample();}}
const eventTypes=['netforge:unified-graph-changed','netforge:xp-changed','netforge:guided-progress','netforge:network-test','netforge:office-resolved','netforge:unified-mission-opened'];
for(const type of eventTypes)root.addEventListener(type,()=>monitor.event(type));
root.addEventListener('error',e=>{if(e instanceof root.ErrorEvent)lifecycle.error('script-error');},true);
root.addEventListener('unhandledrejection',()=>lifecycle.error('unhandled-rejection'));
for(const type of ['online','offline','pageshow','pagehide'])root.addEventListener(type,()=>lifecycle.record(type));
root.addEventListener('netforge:unified-mission-opened',()=>lifecycle.record('mission-opened'));
root.NetForgeRuntimeWatchdog=Object.freeze({record:monitor.event,sample,snapshot:monitor.snapshot});
function init(){const button=doc.createElement('button');button.type='button';button.textContent='Runtime QA';button.title='Diagnostik runtime (read-only)';button.style.cssText='position:fixed;right:12px;bottom:12px;z-index:10000;padding:8px;background:#142c40;color:white;border:1px solid #7193aa;border-radius:6px';
 panel=doc.createElement('section');panel.hidden=true;panel.setAttribute('aria-label','Runtime Watchdog');panel.style.cssText='position:fixed;right:12px;bottom:52px;z-index:10000;width:min(480px,90vw);max-height:75vh;overflow:auto;background:#10263b;color:white;padding:12px;border:1px solid #7193aa;border-radius:8px';
 const title=doc.createElement('h3');title.textContent='Runtime Watchdog · QA 8.8';const note=doc.createElement('p');note.textContent='Diagnostik lokal, bukan sertifikasi. null = belum terukur. Ambang event sementara: 100/detik.';output=doc.createElement('pre');output.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px';const close=doc.createElement('button');close.textContent='Tutup';close.type='button';close.onclick=()=>{panel.hidden=true;button.focus()};const check=doc.createElement('button');check.textContent='Periksa cache lokal';check.onclick=async()=>{check.disabled=true;try{const reg=await root.navigator.serviceWorker?.getRegistration();offline=reg&&root.caches?await inspectCache({keys:()=>root.caches.keys(),open:k=>root.caches.open(k),scope:reg.scope,version:root.NETFORGE_RELEASE.version}):{status:'unavailable'};}catch{offline={status:'unavailable'};}finally{check.disabled=false;sample();}};
 const copy=doc.createElement('button');copy.textContent='Salin JSON';copy.onclick=async()=>{const value=JSON.stringify(sample(),null,2);try{await root.navigator.clipboard.writeText(value);copy.textContent='Disalin';}catch{copy.textContent='Salin dari panel secara manual';}};
 panel.append(title,note,close,check,copy,output);button.onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden)sample()};doc.body.append(button,panel);doc.addEventListener('visibilitychange',sync);root.addEventListener('pagehide',()=>{if(timer!==null)root.clearInterval(timer);timer=null});root.addEventListener('pageshow',sync);sync();}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='undefined'?globalThis:window);
