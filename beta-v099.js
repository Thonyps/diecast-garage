/* Beta: separate recovery request, visible feedback, platform-specific installation. */
(()=>{
 const dialog=$('recovery-request-dialog'),form=$('recovery-request-form'),email=$('recovery-email'),send=$('recovery-send');
 let requestSeq=0;
 $('forgot').onclick=()=>{requestSeq++;form.reset();email.value=$('email').value.trim();msg('recovery-request-status','');send.disabled=false;dialog.showModal();email.focus();};
 dialog.addEventListener('close',()=>{requestSeq++;form.reset();});
 form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity()||send.disabled)return;const seq=++requestSeq;send.disabled=true;msg('recovery-request-status','Solicitando enlace…');try{
  if(location.protocol==='file:')throw Error('Abre desde Live Server o HTTPS.');
  const {error}=await db.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:authRedirect()});if(error)throw error;
  if(seq===requestSeq)msg('recovery-request-status','Si la cuenta puede recibir correos, recibirás un enlace. Revisa también spam.');
 }catch(e){if(seq===requestSeq)msg('recovery-request-status','No se pudo solicitar el enlace. Revisa tu conexión o inténtalo más tarde.');}finally{if(seq===requestSeq)send.disabled=false;}};
 const update=$('cloud-update');update.onclick=async()=>{if(update.disabled)return;update.disabled=true;const report=t=>{msg('cloud-update-status',t);cloudStatus(t);};report('Comprobando archivos…');try{
  if(!('serviceWorker'in navigator))throw Error('Servicio PWA no disponible.');const reg=await navigator.serviceWorker.getRegistration();if(!reg)throw Error('Servicio no registrado. Abre desde HTTPS o localhost.');await reg.update();report(reg.installing||reg.waiting?'Nueva versión en preparación. Termina de editar antes de recargar.':'Comprobación completada. Puedes recargar cuando termines de editar.');
 }catch(e){report('No se pudo comprobar: '+e.message);}finally{update.disabled=false;}};
 const hash=new URLSearchParams(location.hash.slice(1)),query=new URLSearchParams(location.search);
 const errorCode=hash.get('error_code')||query.get('error_code');
 if(errorCode||hash.has('error')||query.has('error')){window.addEventListener('DOMContentLoaded',()=>{msg('auth-message','El enlace no es válido o ya expiró. Solicita uno nuevo desde la aplicación.');});}
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(ios)$('install-app').onclick=()=>msg('install-message','Abre en Safari, pulsa Compartir y luego Añadir a pantalla de inicio. Si aparece Abrir como app web, actívalo.');
})();
