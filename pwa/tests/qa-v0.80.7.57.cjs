const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../js/core-engine.js'),'utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i);return src.slice(i,j)};
const ctx=vm.createContext({state:{nodes:[],edges:[]},console});
vm.runInContext(`let probes=0;function node(id){return state.nodes.find(n=>n.id===id)}function linkActive(e){probes++;return !e.disabled} `+cut('function validIP(v){','function prefixMask(')+`;this.ip=effectiveIP;this.pool=nf57Pool;this.snap=nf57DhcpSnapshot;this.probes=()=>probes;this.router=dhcpRouter`,ctx);
const router=(id,ip,mask)=>({id,type:'router',ip,mask,dhcp:true});
const pc=id=>({id,type:'pc',ipMode:'dhcp'});
const setup=(nodes,edges)=>ctx.state={nodes,edges};
let r=router(1,'255.255.255.249','255.255.255.248'),a=pc(2),b=pc(3);
setup([r,a,b],[{a:1,b:2},{a:1,b:3}]);assert.equal(ctx.ip(a),'255.255.255.250');assert.equal(ctx.ip(b),'255.255.255.251');
for(const mask of ['255.255.255.254','255.255.255.255']){r.mask=mask;assert.equal(ctx.ip(a),null);assert.equal(ctx.pool(r),null)}
r.mask='255.255.255.252';r.ip='255.255.255.253';assert.equal(ctx.ip(a),'255.255.255.254');assert.equal(ctx.ip(b),null);
r=router(1,'192.168.10.1','255.255.255.0');a=pc(2);b=pc(3);const st={id:4,type:'server',ipMode:'static',ip:'192.168.010.100'};
setup([r,a,b,st],[{a:1,b:2},{a:1,b:3}]);assert.equal(ctx.ip(a),'192.168.10.101');assert.equal(ctx.ip(b),'192.168.10.102');
const before=ctx.probes(),snapshot=ctx.snap();for(let i=0;i<500;i++){assert.equal(ctx.ip(a),'192.168.10.101');assert.equal(ctx.ip(b),'192.168.10.102');assert.equal(ctx.router(a).id,1)}assert.equal(ctx.probes(),before);a.x=88;assert.equal(ctx.snap(),snapshot);
ctx.state.edges[0].disabled=true;assert.equal(ctx.ip(a),null);assert.equal(ctx.ip(b),'192.168.10.102');ctx.state.edges[0].disabled=false;assert.equal(ctx.ip(a),'192.168.10.101');r.dhcp=false;assert.equal(ctx.ip(a),null);r.dhcp=true;assert.equal(ctx.ip(a),'192.168.10.101');
r.ip='10.1.2.1';assert.equal(ctx.ip(a),'10.1.2.100');assert.equal(ctx.ip(b),'10.1.2.101');ctx.state=JSON.parse(JSON.stringify(ctx.state));assert.equal(ctx.ip(ctx.state.nodes[1]),'10.1.2.100');
// A newly added client in an earlier router group may not steal a valid existing lease from another group.
const r1=router(1,'10.0.0.1','255.255.255.0'),r2=router(2,'10.0.0.2','255.255.255.0'),c=pc(3),d={...pc(4),dhcpLease:'10.0.0.100'};
setup([r1,r2,c,d],[{a:1,b:3},{a:2,b:4}]);assert.equal(ctx.ip(c),'10.0.0.101');assert.equal(ctx.ip(d),'10.0.0.100');
// 80-node cyclic graph, connected-component calculation only one pass over each edge.
const ns=[router(1,'10.0.0.1','255.255.255.0'),...Array.from({length:79},(_,i)=>pc(i+2))];const es=ns.map((n,i)=>({a:n.id,b:ns[(i+1)%ns.length].id}));setup(ns,es);const count=ctx.probes();const leases=ns.slice(1).map(ctx.ip);assert.equal(new Set(leases).size,79);assert.equal(ctx.probes()-count,80);assert(leases.every(Boolean));
// Guard against malformed imported fields.
assert.equal(ctx.pool(router(1,123,{})).first,3232238081);
// Exercise actual installed fiber link function without unused ports.
const fiber=vm.createContext({registry:{switch:{ports:['SFP1']}},node:id=>({id,type:'switch'}),pairValid:()=>false,nf4031Compatible:()=>({ok:true}),nf4031Difficulty:()=> 'easy'});
vm.runInContext(cut('function linkReason(e){','function cableBudgetWarning()')+';this.active=linkActive',fiber);assert(fiber.active({a:1,b:2,medium:'fiber',portA:'SFP1',portB:'SFP1'}));assert(!fiber.active({a:1,b:2,medium:'fiber',disabled:true}));
// Actual classic import function, including preservation of high-water ID.
const classic=vm.createContext({nf26LabActive:true,nodes:[],links:[],nextId:1,selected:null,pendingPort:null,render(){},updateStats(){},log(){}});
const imp=cut(' import(raw){','\n assess(){').trim().replace(/^import\(raw\)/,'function imp(raw)').replace(/,\s*$/,'');vm.runInContext(imp+';this.imp=imp',classic);
const raw={format:'NETFORGE-LAB',version:1,nodes:[{id:1,type:'router',x:50,y:50}],links:[],nextId:20};assert.equal(classic.imp(raw),1);assert.equal(classic.nextId,20);assert.equal(classic.imp({...raw,nextId:1}),1);assert.equal(classic.nextId,2);assert.throws(()=>classic.imp({...raw,nodes:[{...raw.nodes[0],id:2147483647}]}));
console.log('PASS: IPv4 upper boundary, /31 /32, exhausted pool, canonical reservations, cache reuse and invalidation, overlapping pools, cyclic 80-node graph, fiber existing link, classic nextId preservation');
