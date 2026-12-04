/* NET FORGE v0.80.8.8 — bounded diagnostic trace. No gameplay writes. */
(function(root){
 'use strict';
 const BUILD='NF8088-HF1-CHAOS-20261204', KEY='netforge.qa.persistence.trace.v1', MAX=48;
 if(root.NetForgePersistenceTrace?.build===BUILD)return;
 const keys=['netforge.lab.topology.free.v1.pre-normalization','netforge.lab.topology.guided.v1.pre-normalization','netforge.lab.topology.challenge.v1.pre-normalization','netforge.lab.topology.free.v1','netforge.lab.topology.guided.v1','netforge.lab.topology.challenge.v1','netforge.lab.classic.free.v1','netforge.lab.classic.guided.v1','netforge.lab.classic.challenge.v1','netforge.lab.autosave.v031','netforge.lab.previous.v0365','netforge.lab.v026','netforge.guided.topology.v1','netforge.lab.cleared.v1','netforge.lab.mission-snapshot.v1'];
 let trace=[],storageAvailable=true;
 try{const prior=JSON.parse(root.sessionStorage.getItem(KEY)||'[]');if(Array.isArray(prior))trace=prior.slice(-MAX);}catch{storageAvailable=false;}
 // Non-cryptographic fingerprint for identifying changes in graph serialization, not an integrity hash.
 function fingerprint(value){try{let h=2166136261;const s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16).padStart(8,'0');}catch{return null}}
 function graph(g){return g&&Array.isArray(g.nodes)?{nodes:g.nodes.length,links:Array.isArray(g.edges)?g.edges.length:Array.isArray(g.links)?g.links.length:null,spent:g.spent??null,nextId:g.nextId??null,fp:fingerprint({nodes:g.nodes,links:g.edges||g.links,spent:g.spent,nextId:g.nextId})}:null}
 function stored(k){try{const raw=root.localStorage.getItem(k);if(raw===null)return null;const r=JSON.parse(raw);if(k.endsWith('cleared.v1'))return {flag:raw.slice(0,150)};return {savedAt:r.savedAt||null,mode:r.mode||null,unified:graph(r.unified),classic:graph(r.classic),payload:graph(r.payload||r),fp:fingerprint(r)};}catch(e){return{error:String(e.message||e).slice(0,150)}}}
 function snapshots(){return Object.fromEntries(keys.map(k=>[k,stored(k)]));}
 function state(){try{const lab=root.NetForgeLab,api=root.NetForgeUniversalInventory,mode=lab?.mode?.()||null,engine=api?.getMode?.()||null,active=!!lab?.active?.();let live=null;if(active){live=engine==='mixed'?graph(api.exportGraph()):graph(JSON.parse(lab.export()));}const canonical=active?stored('netforge.lab.topology.'+mode+'.v1'):null;return {active,mode,engine,profile:api?.getProfile?.()||null,suppressed:!!root.__nf88SuppressSave,live,canonical};}catch(e){return{error:String(e.message||e).slice(0,150)}}}
 function record(event,detail){try{
   // Avoid autosave polling generating diagnostics or storage writes when nothing changed.
   if(event==='save:attempt'||event==='save:unchanged')return;
   const s=state(), entry={event,detail:detail?String(detail).slice(0,150):null,state:s};
   if(event==='boot:before-engine')entry.storage=snapshots();
   const signature=JSON.stringify(entry),last=trace[trace.length-1];
   if(last){const {at,...prev}=last;if(JSON.stringify(prev)===signature)return;}
   trace.push({...entry,at:new Date().toISOString()});if(trace.length>MAX)trace.shift();
   if(storageAvailable)try{root.sessionStorage.setItem(KEY,JSON.stringify(trace));}catch{storageAvailable=false;}
 }catch{}}
 function report(){let probe=null;try{probe=root.NetForgeLabPersistenceQA?.()||null;}catch(e){probe={error:String(e)}}return{build:BUILD,coreBuild:root.NetForgeCoreBuild||null,aliveBuild:root.NetForgeAliveBuild||null,version:root.NETFORGE_RELEASE?.version||null,controller:root.navigator?.serviceWorker?.controller?.scriptURL||null,traceAcrossReload:storageAvailable,probe,storage:snapshots(),trace:JSON.parse(JSON.stringify(trace))};}
 root.NetForgePersistenceTrace=Object.freeze({build:BUILD,record,report});record('boot:before-engine');
 function init(){const d=root.document;if(!d||d.getElementById('nf8083PersistenceQA'))return;record('boot:dom-ready');
   const b=d.createElement('button');b.id='nf8083PersistenceQA';b.type='button';b.textContent='🔎 QA Persistensi · 8.7';b.style.cssText='position:fixed;right:12px;bottom:52px;z-index:10001;background:#15364a;color:#fff;padding:8px;border:1px solid #8eb9cb;border-radius:6px;font:12px system-ui';
   const panel=d.createElement('section');panel.hidden=true;panel.setAttribute('aria-label','QA Persistensi');panel.style.cssText='position:fixed;right:12px;bottom:90px;width:min(680px,calc(100vw - 24px));max-height:75vh;overflow:auto;background:#0e2232;color:#eef6ff;border:1px solid #8eb9cb;padding:12px;border-radius:8px;z-index:10002;font:13px system-ui';
   const title=d.createElement('strong');title.textContent='QA Persistensi — '+BUILD;const status=d.createElement('p');status.setAttribute('role','status');
   const output=d.createElement('textarea');output.readOnly=true;output.rows=16;output.style.cssText='width:100%;box-sizing:border-box;font:11px monospace;background:#071521;color:#eef6ff';
   const refresh=()=>{const r=report();output.value=JSON.stringify(r,null,2);status.textContent='Core: '+(r.coreBuild||'TIDAK TERDETEKSI')+' | Alive: '+(r.aliveBuild||'TIDAK TERDETEKSI')+' | Snapshot: '+(r.probe?.matches===true?'COCOK':r.probe?.matches===false?'BERBEDA':'N/A / BELUM TERSEDIA');};
   const button=(text,fn)=>{const e=d.createElement('button');e.type='button';e.textContent=text;e.onclick=fn;return e;};
   const link=d.createElement('a');link.href='./qa-proof.html?verify='+BUILD;link.target='_blank';link.rel='noopener';link.textContent='Verifikasi paket server';link.style.color='#9de2ff';
   panel.append(title,status,button('Segarkan',refresh),button('Salin laporan',async()=>{refresh();try{await root.navigator.clipboard.writeText(output.value);status.textContent='Laporan disalin.';}catch{output.focus();output.select();status.textContent='Teks dipilih; salin secara manual.';}}),button('Tutup',()=>{panel.hidden=true;}),d.createElement('br'),link,output);b.onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden)refresh();};d.body.append(b,panel);
 }
 if(root.document?.readyState==='loading')root.document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window);
