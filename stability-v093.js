/* Stability: only memory cache for time-limited photo URLs; no private CacheStorage. */
const signedPhotoCache=new Map();
function privatePhotoUrl(path){
 const owner=user?.id,token=epoch;
 if(!owner||typeof path!=='string'||!path.startsWith(owner+'/'))return Promise.resolve({data:null});
 const found=signedPhotoCache.get(path);if(found&&found.until>Date.now())return found.promise;
 const promise=db.storage.from('vehicle-photos').createSignedUrl(path,300).then(result=>{
  if(token!==epoch||owner!==user?.id)return {data:null};
  if(result.error||!result.data)signedPhotoCache.delete(path);return result;
 }).catch(()=>{signedPhotoCache.delete(path);return {data:null};});
 signedPhotoCache.set(path,{promise,until:Date.now()+240000});
 if(signedPhotoCache.size>160)signedPhotoCache.delete(signedPhotoCache.keys().next().value);
 return promise;
}
function formatGarageDate(value){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value||'');return m?`${m[3]}/${m[2]}/${m[1]}`:value;}
(()=>{
 const originalSession=session;session=function(...args){signedPhotoCache.clear();return originalSession(...args);};
 const viewer=$('viewer'),image=$('viewer-image');let start=null;
 image.addEventListener('touchstart',e=>{if(e.touches.length===1)start=[e.touches[0].clientX,e.touches[0].clientY];else start=null;},{passive:true});
 image.addEventListener('touchcancel',()=>{start=null;});
 image.addEventListener('touchend',e=>{if(!start||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)$(dx<0?'viewer-next':'viewer-prev').click();},{passive:true});
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();$(e.key==='ArrowLeft'?'viewer-prev':'viewer-next').click();}});
 // Use a single auth event listener for cross-tab account changes; recovery handled by app.js.
 db.auth.onAuthStateChange((event,s)=>{if(event==='SIGNED_IN'&&s?.user)setTimeout(()=>{if(!recovering&&user&&user.id!==s.user.id)session(s);},0);});
 for(const id of ['email','password','new-password','repeat-password']){const input=$(id);if(input)input.setAttribute('autocapitalize','none');}
 // Do not automatically reload: user may have an unsaved form open.
 $('cloud-update').onclick=async()=>{const b=$('cloud-update');b.disabled=true;try{if(!('serviceWorker'in navigator))throw Error('Servicio PWA no disponible.');const reg=await navigator.serviceWorker.getRegistration();if(!reg)throw Error('Servicio no registrado. Abre desde HTTPS o localhost.');await reg.update();cloudStatus(reg.installing||reg.waiting?'Nueva versión en preparación. Termina de editar y recarga.':'Comprobación del servicio completada. Recarga para obtener los archivos del servidor.');}catch(e){cloudStatus('No se pudo comprobar: '+e.message);}finally{b.disabled=false;}};
})();
