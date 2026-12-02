/* RC7.3 P1: presentation only. No changes to Ollama, database or recognition models. */
function dgConfirm(message,{title='Confirmar acción',accept='Continuar',danger=false}={}){
 const d=$('dg73-confirm');if(!d||d.open)return Promise.resolve(false);
 const previous=document.activeElement;const token=epoch;const owner=user?.id;
 $('dg73-confirm-title').textContent=title;$('dg73-confirm-message').textContent=message;
 const yes=$('dg73-confirm-yes');yes.textContent=accept;yes.classList.toggle('dg73-danger',danger);
 d.returnValue='cancel';
 return new Promise(resolve=>{
  const closed=()=>{const accepted=d.returnValue==='yes'&&epoch===token&&user?.id===owner;resolve(accepted);if(previous?.isConnected&&previous.getClientRects().length)previous.focus({preventScroll:true});};
  d.addEventListener('close',closed,{once:true});
  try{d.showModal();$('dg73-confirm-no').focus();}catch(e){d.removeEventListener('close',closed);resolve(false);}
 });
}
(()=>{
 const editor=$('editor'), analysis=editor.querySelector('.premium-analysis'),photoStage=editor.querySelector('.smart-panel'),steps=[...editor.querySelectorAll('.premium-step')];
 if(!analysis||!photoStage||steps.length!==3)return;
 const local=location.protocol==='http:'&&location.hostname==='127.0.0.1';
 const qwen=$('rc6-local');const auto=$('smart-auto');
 auto.defaultChecked=false;auto.checked=false; // Explicit choice; avoids starting OCR before Qwen.
 const photoSettings=el('details',null,'advanced-filters dg73-settings');photoSettings.append(el('summary','Opciones de lectura automática'));auto.closest('label').before(photoSettings);photoSettings.append(auto.closest('label'));
 photoStage.querySelector('h3').textContent='Añade una fotografía';photoStage.querySelector('p').textContent='Elige el estado del vehículo y añade una foto. También puedes registrar sin fotografía.';
 const opts=$('smart-mode').options;opts[0].textContent='Con empaque';opts[1].textContent='Sin empaque';
 auto.closest('label').lastChild.textContent=' Ejecutar OCR y comparación al añadir una foto';
 analysis.querySelector('h3').textContent='Identificar vehículo';analysis.querySelector('p').textContent=local?'Usa Qwen para identificar el modelo y el color. Revisa las sugerencias antes de guardar.':'Puedes escribir los datos manualmente o utilizar la lectura de texto y comparación local.';
 const fallback=el('details',null,'advanced-filters dg73-fallback');fallback.id='dg73-fallback';fallback.append(el('summary','Otras herramientas · OCR y comparación'));
 // Relocate existing controls, keeping their handlers, hidden state and IDs.
 for(const id of ['plus-options','smart-run','rc68-fast','smart-status','smart-loading','plus-evidence','smart-candidate-panel','ocr','ocr-edit-box']){const n=$(id);if(n)fallback.append(n);}
 fallback.querySelector('#smart-run').textContent='Analizar con OCR y comparación';
 if(local&&qwen){analysis.append(qwen);qwen.querySelector('h3').textContent='Identificar con IA · Qwen';qwen.querySelector('p').textContent='El análisis se realiza en Ollama de esta PC y puede tardar varios minutos. Solo propone datos: verifica el modelo y la edición.';
  const settings=el('details',null,'advanced-filters dg73-settings');settings.append(el('summary','Configuración de IA'));qwen.querySelector('p').after(settings);settings.append($('rc65-model').closest('label'),$('rc6-resolution').closest('label'));
 }else{const notice=el('p','Qwen no está disponible desde esta dirección. Para usarlo, abre la aplicación en la PC mediante http://127.0.0.1:5500.','dg73-notice');analysis.append(notice);}
 const manual=button('Escribir datos manualmente',()=>steps[2].click(),'full');manual.id='dg73-manual';analysis.append(manual,fallback);
 const oldOpen=openEditor;openEditor=function(...args){oldOpen(...args);if(!editor.open)return;fallback.open=!local;photoSettings.open=false;auto.checked=false;const cfg=qwen?.querySelector('.dg73-settings');if(cfg)cfg.open=false;};
 // Surface errors and ongoing OCR if the user explicitly enables it.
 new MutationObserver(()=>{if(!editor.open)return;if(!$('smart-loading').hidden||$('smart-status').textContent)fallback.open=true;}).observe($('smart-status'),{childList:true,subtree:true,characterData:true});
 $('editor-title').setAttribute('tabindex','-1');$('close').setAttribute('aria-label','Cerrar registro');
 steps[0].textContent='1 · Foto';steps[1].textContent='2 · Identificar';steps[2].textContent='3 · Revisar';
 $('scan').querySelector('small').textContent='Comprobar';$('scan').setAttribute('aria-label','Comprobar si ya tienes un vehículo');
 // One prominent entry point plus the persistent navigation; existing add button retained for compatibility.
 $('garage').classList.add('dg73-garage');
})();
