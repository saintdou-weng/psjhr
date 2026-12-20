/* PSJHR's app preferences are per device. No automatic permission request. */
(() => {
 'use strict';
 const w=window,d=document,KEY='psjhr_app_silent_v1',scope=new URL('/psjhr/',location.origin).href;
 if(w.top!==w.self)return;
 const get=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
 const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
 const supported=()=>w.isSecureContext&&'serviceWorker' in navigator&&'Notification' in w;
 const active=()=>w.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let promptEvent=null,worker,installed=false,notifyBusy=false,installBusy=false,status='',last=0;
 function t(z,e,k) {const lang=d.documentElement.lang||'';return /^en/i.test(lang)?e:/^km/i.test(lang)?k:z}
 const silent=()=>supported()&&Notification.permission==='granted'&&get(KEY)==='on';
 const panel=()=>d.getElementById('psjhr-app-settings');
 const statusText=v=>{status=v;paint()};
 async function registration(){
   if(!w.isSecureContext||!('serviceWorker' in navigator))throw Error('SERVICE_WORKER_UNAVAILABLE');
   if(!worker)worker=(async()=>{
     const current=await navigator.serviceWorker.getRegistration(scope);
     if(current?.scope===scope&&[current.active,current.waiting,current.installing].some(x=>x&&!x.scriptURL.startsWith(scope+'app-worker.js')))throw Error('WORKER_SCOPE_IN_USE');
     const reg=await navigator.serviceWorker.register(scope+'app-worker.js?v=20261220.1',{scope});
     if(reg.active)return reg;
     const pending=reg.installing||reg.waiting;
     if(!pending)throw Error('WORKER_UNAVAILABLE');
     await new Promise((resolve,reject)=>{
       const timer=setTimeout(()=>{pending.removeEventListener('statechange',check);reject(Error('WORKER_TIMEOUT'))},8000);
       function check(){if(pending.state==='activated'||pending.state==='redundant'){clearTimeout(timer);pending.removeEventListener('statechange',check);if(pending.state==='activated')resolve();else reject(Error('WORKER_REDUNDANT'))}}
       pending.addEventListener('statechange',check);check();
     });
     return reg;
   })().catch(err=>{worker=null;throw err});
   return worker;
 }
 function paint() {
   const el=panel();if(!el)return;
   const a=el.querySelector('[data-app-install]'),n=el.querySelector('[data-app-notify]'),b=el.querySelector('[data-app-test]');
   a.disabled=active()||installed||installBusy;
   a.textContent=active()||installed?t('已安裝 PSJHR','PSJHR installed','បានដំឡើង PSJHR'):t('安裝 PSJHR App','Install PSJHR App','ដំឡើង PSJHR');
   n.disabled=notifyBusy||!supported();b.disabled=notifyBusy||!silent();
   n.setAttribute('aria-pressed',String(silent()));
   n.textContent=silent()?t('關閉靜音通知','Turn silent notifications off','បិទការជូនដំណឹងស្ងាត់'):t('啟用靜音通知','Turn silent notifications on','បើកការជូនដំណឹងស្ងាត់');
   el.querySelector('[data-app-status]').textContent=status||(!supported()?t('請用支援的瀏覽器，或從已安裝的 App 開啟。','Use a supported browser or the installed app.','ប្រើកម្មវិធីរុករកដែលគាំទ្រ ឬបើកកម្មវិធីដែលបានដំឡើង។'):'');
 }
 w.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;paint()});
 w.addEventListener('appinstalled',()=>{promptEvent=null;installed=true;statusText(t('已安裝，可從主畫面或應用程式清單開啟。','Installed. Open it from Home or your apps list.','បានដំឡើង។ បើកពីអេក្រង់ដើម ឬបញ្ជីកម្មវិធី។'))});
 async function install(){
   if(installBusy||active()||installed)return;
   const p=promptEvent;
   if(!p){const help=panel()?.querySelector('details');if(help)help.open=true;statusText(t('瀏覽器沒提供直接安裝，請用下方的裝置安裝步驟。','A direct prompt is not available. Use the steps below.','មិនមានប្រអប់ដំឡើងដោយផ្ទាល់។ សូមធ្វើតាមជំហានខាងក្រោម។'));return}
   promptEvent=null;installBusy=true;paint();
   try{await p.prompt();const result=await p.userChoice;if(result?.outcome==='accepted'){installed=true;statusText(t('已接受安裝。','Installation accepted.','បានយល់ព្រមដំឡើង។'))}else statusText(t('已取消安裝，可重新開啟此頁再試。','Installation cancelled. Reopen the page to try again.','បានបោះបង់ការដំឡើង។'))}
   catch(_){const help=panel()?.querySelector('details');if(help)help.open=true;statusText(t('請依下方步驟從瀏覽器安裝。','Follow the browser steps below.','សូមធ្វើតាមជំហានខាងក្រោម។'))}
   finally{installBusy=false;paint()}
 }
 async function toggle(){
   if(notifyBusy||!supported())return;
   if(silent()){put(KEY,'off');try{const r=await registration();for(const n of await r.getNotifications()){if(n.tag.startsWith('psjhr-silent-'))n.close()}}catch(_){}statusText(t('已關閉 PSJHR 靜音通知。','PSJHR silent notifications are off.','បានបិទការជូនដំណឹងស្ងាត់។'));return}
   notifyBusy=true;paint();
   try{
     const perm=Notification.permission==='default'?await Notification.requestPermission():Notification.permission;
     if(perm!=='granted'){put(KEY,'off');statusText(perm==='denied'?t('通知被封鎖。可到瀏覽器的網站設定允許，再回來開啟。','Notifications are blocked. Allow them in this site’s browser settings.','ការជូនដំណឹងត្រូវបានរារាំង។ អនុញ្ញាតក្នុងការកំណត់គេហទំព័រ។'):t('尚未允許通知。','Notification permission not granted.','មិនទាន់អនុញ្ញាតការជូនដំណឹង។'));return}
     await registration();put(KEY,'on');statusText(t('已啟用這台裝置的靜音通知。','Silent notifications enabled on this device.','បានបើកការជូនដំណឹងស្ងាត់លើឧបករណ៍នេះ។'))
   }catch(_){put(KEY,'off');statusText(t('這台裝置暫時無法啟用通知。','Notifications could not be enabled on this device.','មិនអាចបើកការជូនដំណឹងលើឧបករណ៍នេះ។'))}
   finally{notifyBusy=false;paint()}
 }
 async function show(kind){
   if(!silent())return false;
   const test=kind==='test';
   const body=test?t('這是一則靜音測試通知。','This is a silent test notification.','នេះជាការសាកល្បងការជូនដំណឹងស្ងាត់។'):
     t('資料同步完成。請開啟 PSJHR 查看。','Data sync completed. Open PSJHR to review.','បានបញ្ចប់សមកាលកម្ម។ បើក PSJHR ដើម្បីមើល។');
   const reg=await registration();
   if(!silent())return false;
   await reg.showNotification('PSJHR',{body,tag:test?'psjhr-silent-test':'psjhr-silent-sync',silent:true,renotify:false,icon:scope+'app/icons/psjhr-192.png'});
   return true;
 }
 async function test(){
   try{if(await show('test'))statusText(t('已發出靜音測試通知。','Silent test notification sent.','បានផ្ញើការជូនដំណឹងសាកល្បង។'))}
   catch(_){statusText(t('測試未送達，請檢查系統通知設定。','Test could not be sent. Check system notification settings.','សូមពិនិត្យការកំណត់ការជូនដំណឹងរបស់ប្រព័ន្ធ។'))}
 }
 w.addEventListener('psjhr:sync-updated',()=>{
   const now=Date.now();
   if(!silent()||now-Math.max(last,Number(get('psjhr_last_silent_sync')||0))<60000)return;
   last=now;put('psjhr_last_silent_sync',String(now));void show('sync').catch(()=>{});
 });
 d.addEventListener('click',e=>{
   const b=e.target.closest?.('#psjhr-app-settings button');if(!b)return;
   if(b.hasAttribute('data-app-install'))void install();
   if(b.hasAttribute('data-app-notify'))void toggle();
   if(b.hasAttribute('data-app-test'))void test();
 });
 function boot(){
   if('serviceWorker' in navigator)void registration().catch(()=>{});
   const scan=()=>{const p=panel();if(p&&!p.dataset.appBound){p.dataset.appBound='1';paint()}};
   new MutationObserver(scan).observe(d.body,{childList:true,subtree:true});
   w.addEventListener('focus',paint);scan();
 }
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
