/* Premium: presentation layer, existing form and data operations remain intact. */
(()=>{
 const editor=$('editor'), form=$('vehicle-form'), smart=form.querySelector('.smart-panel');
 const labels=['Fotografía','Identificación','Confirmación']; let current=0;
 const stepper=el('div',null,'premium-steps');stepper.setAttribute('aria-label','Etapas de registro');
 const stages=labels.map((name,i)=>{const s=el('section',null,'premium-stage');s.dataset.step=i;s.setAttribute('aria-label',name);return s;});
 const steps=labels.map((name,i)=>{const b=button(`${i+1} · ${name}`,()=>go(i),'premium-step');b.type='button';stepper.append(b);return b;});
 const heading=form.firstElementChild;heading.after(stepper);
 const remaining=[...form.children].filter(n=>n!==heading&&n!==stepper&&n!==smart&&n.id!=='edit-status');
 for(const s of stages)form.insertBefore(s,$('edit-status'));
 const analysis=el('section',null,'reference-panel premium-analysis');stages[1].append(analysis);analysis.append(el('h3','Identifica tu miniatura'),el('p','Revisa las evidencias. Para leer letras pequeñas, añade una foto cercana y sin reflejos.','plus-note'));
 for(const id of ['plus-options','smart-run','smart-status','smart-loading','plus-evidence','smart-candidate-panel','ocr-edit-box'])analysis.append($(id));
 // Existing text-reading control stays available on the analysis step.
 analysis.insertBefore($('ocr'),$('ocr-edit-box'));$('ocr').textContent='Leer texto de la foto principal';
 const status=el('p',null,'premium-feedback');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const reviewHint=el('p','Comprueba el modelo, la edición y el precio antes de guardar.','plus-note');
 stages[0].append(smart);stages[2].append(reviewHint,...remaining);
 const nav=el('div',null,'premium-stage-nav'); const prev=button('Atrás',()=>go(current-1)),next=button('Continuar',()=>go(current+1),'primary'),manual=button('Registrar manualmente',()=>go(2),'plain');
 for(const b of [prev,next,manual])b.type='button';const save=$('save');nav.append(prev,next,save,manual);form.append(nav);form.insertBefore(status,$('edit-status'));
 const editFeedback=$('edit-status');nav.before(editFeedback);save.textContent='Guardar vehículo';
 function go(i,scroll=true){current=Math.max(0,Math.min(2,i));stages.forEach((s,j)=>s.hidden=j!==current);steps.forEach((b,j)=>{b.setAttribute('aria-current',j===current?'step':'false');});nav.dataset.step=String(current);prev.hidden=current===0;next.hidden=current===2;save.hidden=current!==2;manual.hidden=current!==0;next.textContent=current===0?'Continuar a identificación':'Revisar datos';status.hidden=current===1;sync();if(scroll){editor.scrollTop=0;form.scrollTop=0;requestAnimationFrame(()=>{editor.scrollTop=0;form.scrollTop=0;steps[current].focus({preventScroll:true});});}}
 function sync(){const t=$('smart-status').textContent;status.textContent=t;status.hidden=current===1||!t;}
 new MutationObserver(sync).observe($('smart-status'),{childList:true,subtree:true,characterData:true});
 const oldOpen=openEditor;openEditor=function(...args){oldOpen(...args);if(editor.open)go(args[0]?2:0);};
 form.addEventListener('invalid',e=>{if(current!==2)go(2,false);if($('editor-advanced').contains(e.target))$('editor-advanced').open=true;},true);
 form.addEventListener('keydown',e=>{if(current!==2&&e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='file'){e.preventDefault();}},true);
 form.addEventListener('submit',e=>{if(current!==2){e.preventDefault();e.stopImmediatePropagation();go(2);}},true);
 go(0,false);
 // The raw OCR textarea is now on the identification step, rather than buried in edition details.
 $('ocr-edit-box').querySelector('textarea').setAttribute('placeholder','Texto leído; puedes corregirlo antes de buscar.');
 // Statistics: quantities, spending and acquisition months, not a transaction history.
 const oldStats=showStats;$('nav-stats').onclick=()=>{oldStats();if(!$('statistics').open)return;const root=$('stats-breakdown');
 const units=vehicles.reduce((a,v)=>a+Number(v.quantity??1),0);
 function chart(title,key,amount,format){const group=new Map();for(const v of vehicles){const k=key(v);group.set(k,(group.get(k)||0)+amount(v));}const section=el('section',null,'premium-chart');section.append(el('h3',title));const sorted=[...group].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));const total=sorted.reduce((a,b)=>a+b[1],0);if(!sorted.length)section.append(el('p','Sin registros.'));for(const [name,n] of sorted){const row=el('div',null,'bar-row'),line=el('div',null,'bar-label'),track=el('div',null,'bar-track'),bar=el('div');line.append(el('span',name),el('strong',format(n)));bar.style.width=(total?100*n/total:0)+'%';track.append(bar);row.append(line,track);section.append(row);}root.append(section);}
 // Group existing charts visually without altering their values.
 let section;for(const n of [...root.children]){if(n.tagName==='H3'){section=el('section',null,'premium-chart');root.insertBefore(section,n);}if(section)section.append(n);}
 chart('Por color',v=>v.color||'Sin especificar',v=>Number(v.quantity??1),n=>`${n} · ${units?Math.round(n/units*100):0}%`);
 chart('Por estado',v=>v.condition||'Sin especificar',v=>Number(v.quantity??1),String);
 chart('Inversión por marca',v=>v.brand||'Sin especificar',v=>Number(v.quantity??1)*Number(v.price??0),money);
 chart('Inversión por mes de adquisición',v=>/^\d{4}-\d{2}/.test(v.acquisition_date||'')?v.acquisition_date.slice(0,7):'Sin fecha',v=>Number(v.quantity??1)*Number(v.price??0),money);
 root.append(el('p','Estadísticas calculadas a partir de los registros actuales, no de un historial de transacciones.','plus-note'));};
 // Detail: summary chips and inline private gallery navigation, no new network paths.
 const oldDetail=openDetail;openDetail=function(v){oldDetail(v);if(!$('detail-dialog').open)return;const root=$('detail-content'),summary=el('div',null,'premium-detail-summary');for(const [label,value] of [['Edición',v.series||'Sin especificar'],['Inversión',money(Number(v.price??0)*Number(v.quantity??1))],['Unidades',v.quantity??1]]){const item=el('div');item.append(el('small',label),el('strong',value));summary.append(item);}root.prepend(summary);const image=root.querySelector('.detail-image');if(image){image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label','Abrir galería de fotografías');const open=()=>{$('detail-dialog').close();openViewer(v);};image.onclick=open;image.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};}const dl=root.querySelector('dl');if(dl){const details=el('details',null,'premium-detail-info');details.open=true;details.append(el('summary','Datos de la miniatura'));dl.before(details);details.append(dl);} };
 // Scanner status and camera guidance.
 const hint=el('p','Usa luz uniforme. Encuadra el vehículo o acerca la cámara al nombre y código del empaque.','premium-scan-hint');$('scan-help').after(hint);$('scan-status').setAttribute('aria-live','polite');$('scan-status').setAttribute('role','status');
 for(const id of ['auth-message','edit-status','cloud-status','match'])if($(id))$(id).setAttribute('aria-live','polite');
})();
