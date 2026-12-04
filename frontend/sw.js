/* NET FORGE v0.80.8.4 — Verified release snapshots; verification transport hotfix HF1 */
const RELEASE = '0.80.8.5';
const ASSET_HASHES = {"./js/runtime-watchdog.js":"0abadaa412eb3c231212e28dabb84c37ae26e6a0baa7b45b41d5c3c7b0ccac52","./index.html":"f7f1b0a0545af949e4f2b1c298b3d84f09c157f3c94b1d8fc39da5fb25f681ec","./manifest.webmanifest":"1c33e580a4fe7098f97e620022ad67e42c8b6905b54d6a6e131406a3380eb10e","./icons/icon-192.png":"a2e60f6868d4bfa65b5cbb391015246ab11caa39d6ddd18ac595c05d0ea16b99","./icons/icon-512.png":"a5e6e2470a7031dc9f6d94ef9863e9c8ea8c43a58a2a1e4b85a7a440748e5398","./recovery.html":"85fed6e389fa9d9df7146ad147b686c6535dac0c495368bb219d6196db4086cb","./version.json":"5b994affb3038452a4adc4fa0e3e2124007384fd65e3a7c9a3d141d0873ed3fa","./css/core-theme.css":"4d6ebacc2e0fd4133e78397527075e6b027f8cc5bebfdd9264bcfc1ab9f01a58","./css/ui-polish-shell.css":"a660a2067cd176443aa01621844e7e3e23e95d6cfb7172d446dbaddbc0c3031b","./css/visual-fx.css":"ebb99435828a866bcd50256aa61b9a03db0e398bffeb735721161c8ae8198e2c","./css/mission-designer.css":"9b3dfbbfff411cfb362afc6e1b724c534861814281d2e8a30be03f84624b2033","./css/net-tools.css":"9161d2bfb5ff9035ea81f12c68961bdce7524892450c32a32178f3f60b9f8931","./css/tactical-hud.css":"8635cf59197d3e2385b4e61a7397639c207593902efbbcb877fa136eae959b50","./css/ui-shell-clean.css":"2ec94dc2a2bcfb365174c8983ba70d7677656a905f8667c4de7b94c1882298ab","./css/device-inspector.css":"c23444bb9438a40b49a8effdaa467ca0e35b727bfbcc6c3c9e8342d217dcb50f","./css/live-lab-inspector.css":"6ac4f22204aa25149ffa0b03f117356adaa328bef85dc551f478f006e286dc1a","./css/cable-telemetry-led.css":"0b32a5c30b1c7406ff4351270006b8910b38273b6577353a10703068b905e983","./css/smart-fault-diagnostics.css":"7dbfe250d3d4673948969cc7f967afff16bfdca51416c4f046db2a48202703d9","./css/campaign-levels.css":"047034ca0deb3dcdab189c7622103fc885102b052c7d609acbc33a70dd9bfba5","./css/theme-blocky-arcade.css":"d4a0d77d9111f54564caadb5191476ddc862e888432c8a8ab9a04c2675c1eacd","./js/core-engine.js":"74511cc677a20dafba8fee5daa1a8a9d09df650596e92cc100057add8e8f6d16","./js/alive-fun.js":"98129a257b40916993e9f2c5480fb12c48a1e873d5f90cc3de25d7fd636b8050","./js/ui-shell.js":"5593146063caccdc6193202b30f549ace769b4954bbd6107c6023156fe5173fc","./js/gameplay-expansion.js":"32d245d722e1192bd2dc23117b88d391df7d001c783686e57d655a25c32881b0","./js/visual-fx.js":"33a6b73cbf1bb2e41d6f6680e44e148a18ce55f831804f49630fd02ac2a84c3c","./js/mission-designer.js":"cab94bfd8ca1f77150f586809ba8f0ca58723b7f68432383bcd043935e56fe4d","./js/lofi-bgm.js":"6a420fb90cd678706dd2161c3283f0846870df47aeebd077ea48326703cbe169","./js/net-tools.js":"25caf6e8953d09a13c393b28c4fabed5a637763dd6d8d38968d6d95509a97fe6","./js/tactical-hud.js":"e7600c6420620052465c0c1a605da87c322e5f84f28c4a403015341be7ce6254","./js/daily-challenge.js":"00686c1b95fec0798475411e2840a3ac681cc42bf841868c255b2627ec17b4b7","./js/device-inspector.js":"2ff9d316a56c1c263f48f0181d160a6561e7b9656e8106de3c797e8eec105c76","./js/live-lab-inspector.js":"1143aa1b26f8cf98725d304ec304ee811cae93c5640edc54208669dfc3c74f91","./js/cable-telemetry-led.js":"94fa7c4b3b0ae26ac802833a11ddd8c4bc3ad00e2c7c79b64be1a2cf418636c8","./js/smart-fault-diagnostics.js":"5ac67edfe3f2a178edffa073aa70c0d58c87a416b16a0af987642ae1c1d475c3","./js/campaign-levels.js":"f2ae344fa51effd186bc057783f1aaa623affb91eee546a27a7f57f8da8f3ac6","./icons/iga-talk.svg":"2d29e4fb370e949281dae98fc1d52b20b24743d45d4603df476172ab4cb696ae","./icons/iga-celebrate.svg":"f8d28008f2c9168c9fa29385708a6828adf71936865516ecc1713ebf04025dd9","./icons/iga-panic.svg":"23596f9fbfbdaed60e9d9b1c5baed1dbce2e2893d009e7e40209145bd43c170f","./icons/iga-think.svg":"e9837b36d41a69b497a87ad6d0927ed1b7230a0300bd33832cc6387135801b3a","./icons/iga-fail.svg":"9cd917a5739b6ecca1ba0ef6db2ce624538f798d1dca2d94915e5ef2ed01172d","./icons/badge-qa-v0.80.8.5.svg":"1020c8a45ab9babe847dae05cf6d656926fefa35527461339a283b6bd016c842","./icons/iga-blocky.svg":"b6728635e3bf014b26a5a86697bbbd764485ab2c863ce0b7e33f4796e82a8525","./icons/blocky/ap.svg":"d6c0246ec91f101853feda45f4e5741738d76ca83f68a49b20f1b516d9c21f88","./icons/blocky/camera.svg":"0fc97405b394f2841897825a2a5f6dd195f3758434878b51eea1761a72c0f1a2","./icons/blocky/firewall.svg":"68c9aa9725ba803b3682181f132bb273159958687a9c6734757f84db3f836599","./icons/blocky/iot.svg":"00c766dc5b8b3ff3c02ee649239ed0439e13f112ecaadeee19cf4094bee2cb92","./icons/blocky/laptop.svg":"07d1c9ac800b1cc919b8c34b5731d7669530bf2e05b548b54c03cfd0c0125edf","./icons/blocky/modem.svg":"5a7ab3b96d955f2598bf4064771cc3ed04cd5615d86f39fbb5181207686f0e88","./icons/blocky/nvr.svg":"fdebe6ed4eeb3547dc92eea8d12cbfd71c7fc828cc8a070e324cc9e142f637ee","./icons/blocky/pc.svg":"5865c15a93caddc8114b09e16e901ba07d703db20e9dd272462feed82f0dbd87","./icons/blocky/phone.svg":"3266217c505b85c86ddb536d1cafaab75f67b46a85f86d48966142100f0964bc","./icons/blocky/printer.svg":"f2e0a32127ffd8e94f82ce3ff3f8a0288441627986dfbb3d98dcdc229cb33a05","./icons/blocky/router.svg":"81609c769c4b90fbe8ef5a7647252c9dbfa5752d4b535669ae0f9d72cf641c9c","./icons/blocky/server.svg":"1e543978b170d7796ccad9da6b941762839845ec5dc802b997cbc68c706d014a","./icons/blocky/switch.svg":"9f0f006b134c3f5b750e0b82ed96116eff9281d0294d8ad26ce0d52be1706a2f","./icons/blocky/tablet.svg":"a5d69a694dde0665157db9b1c7e05709ef1f6c6ce9302f90454c34c73a4e478a","./icons/blocky/tv.svg":"b1e3686e3f56a07bbf79ca1eb078d6974afb0e317a36b13740878136b7362758","./LICENSE":"cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30","./NOTICE":"247e2a54e5f8d71034aeb475d9ea5df29d655e67d0e220d2cdb54c6562a3a003","./js/persistence-trace.js":"fbe64420cec49a3768d3ddcef9a746c16adf1519fc0aa127a69d31480552fe49","./qa-proof.html":"f7a5fc44980cdf3f4f5bea3985d0d50bfdda3962c0550ec8cb563714f5a6890c"};
const SCOPE = self.registration.scope;
const PREFIX = 'netforge-pwa-scope:' + encodeURIComponent(SCOPE) + ':';
const CACHE = PREFIX + 'v' + RELEASE + '-' + "6e6dfb06151f4daa";
const ASSETS = Object.keys(ASSET_HASHES);
const absolute = name => new URL(name,SCOPE).href;
const hex = bytes => Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
async function verifiedFetch(name){
 const controller = new AbortController();const timer=setTimeout(()=>controller.abort(),30000);
 try {
  const response=await fetch(absolute(name),{cache:'no-store',signal:controller.signal,redirect:'error'});
  if(!response.ok)throw Error('HTTP '+response.status+' '+name);
  const bytes=await response.clone().arrayBuffer();
  if(hex(await crypto.subtle.digest('SHA-256',bytes))!==ASSET_HASHES[name])throw Error('SHA-256 mismatch: '+name);
  return response;
 } finally {clearTimeout(timer)}
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  // Verify all assets before writing a single cache entry. Fail closed on partial deployment.
  const verified=[];
  for(let i=0;i<ASSETS.length;i+=6){const batch=ASSETS.slice(i,i+6);verified.push(...await Promise.all(batch.map(async name=>[name,await verifiedFetch(name)])))}
  const existed=(await caches.keys()).includes(CACHE);
  const cache=await caches.open(CACHE);
  try{for(const [name,response] of verified)await cache.put(absolute(name),response)}
  catch(error){if(!existed)await caches.delete(CACHE);throw error}
  // Do not skipWaiting: existing players explicitly approve activation or close old tabs.
 })());
});
self.addEventListener('message',event=>{
 if(event.data?.type==='GET_VERSION')event.ports?.[0]?.postMessage({version:RELEASE,cache:CACHE,revision:"NF8083-SW-HF1"});
 else if(event.data?.type==='SKIP_WAITING'&&event.data.version===RELEASE)event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  // Retain one previous scoped snapshot for old tabs; never delete caches belonging to another scope.
  const previous=(await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE);
  for(const key of previous.slice(0,-1))await caches.delete(key);
  await self.clients.claim();
 })());
});
async function boundedNetwork(request){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try{return await fetch(request,{cache:'no-store',signal:controller.signal})}finally{clearTimeout(timer)}
}
const offline = message => new Response(message,{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
async function pinned(name,version){
 const key=absolute(name);
 if(version&&version!==RELEASE){
  if(!/^\d{1,9}(?:\.\d{1,9}){2,3}$/.test(version))return offline('Invalid asset version');
  const previous=(await caches.keys()).filter(k=>k.startsWith(PREFIX+'v'+version+'-'));
  for(const k of previous.reverse()){const hit=await (await caches.open(k)).match(key);if(hit)return hit;}
  return offline('Asset release unavailable; reload NET FORGE');
 }
 const cache=await caches.open(CACHE),hit=await cache.match(key);
 if(hit)return hit;
 try{const fresh=await verifiedFetch(name);await cache.put(key,fresh.clone());return fresh}catch{return offline('Verified asset unavailable: '+name)}
}
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
 const scopePath=new URL(SCOPE).pathname,relative=url.pathname.slice(scopePath.length),name='./'+relative;
 if(relative.startsWith('api/')||relative.startsWith('backend/'))return;
 // Metadata and explicit verification requests must never be satisfied by stale cache.
 // Explicit QA requests use the browser network path, not respondWith or CacheStorage.
 if(url.searchParams.has('verify')&&(ASSET_HASHES[name]||relative==='sw.js'))return;
 if(relative==='version.json'||relative==='sw.js'||(relative==='index.html'&&url.searchParams.has('recover'))){
  event.respondWith(boundedNetwork(request).catch(()=>offline('Offline - internet required')));return;
 }
 // Recovery must remain usable offline, but online recovery always checks the latest server.
 if(relative==='recovery.html'){
  event.respondWith(boundedNetwork(request).then(r=>r.ok?r:pinned(name)).catch(()=>pinned(name)));return;
 }
 if(request.mode==='navigate'&&(relative===''||relative==='index.html')){
  event.respondWith(pinned('./index.html'));return;
 }
 if(ASSET_HASHES[name]){event.respondWith(pinned(name,url.searchParams.get('v')));return;}
 // Unknown resources: do not cache, do not rewrite navigation into the game shell.
});
