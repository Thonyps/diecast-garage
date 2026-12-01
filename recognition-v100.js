/* v1.0 Recognition Engine. All photos processed locally; only existing private-photo downloads. */
const DG_MODEL_ROWS=Object.entries(DG_MODEL_VOCABULARY).flatMap(([brand,models])=>[...new Set(models.split('|'))].map(model=>({id:'model:'+DGText.key({brand,model}),brand,model,referenceOnly:true,modelOnly:true,source_note:'Vocabulario de nombres; no confirma que exista esta edición de Hot Wheels.'})));
const dgModelIndex=DGText.index([...SEED_CATALOG,...DG_MODEL_ROWS]);
const dgOriginalRows=intelRows;
intelRows=()=>{const rows=dgOriginalRows(),keys=new Set(rows.map(DGText.key));return [...rows,...DG_MODEL_ROWS.filter(r=>!keys.has(DGText.key(r)))];};
const dgOriginalCatalog=catalogSearch;
catalogSearch=function(text,ocr=false){const base=dgOriginalCatalog(text,ocr);if(ocr)return base;const q=DGText.compact(text);if(q.length<2)return base;const seen=new Set(base.map(DGText.key));return [...base,...dgModelIndex.filter(r=>!seen.has(DGText.key(r))&&DGText.compact(fullName(r)).includes(q)).slice(0,30-base.length)];};
const dgOldRank=intelRank;
intelRank=function(text,rows,visual=[]){
 const old=dgOldRank(text,rows.filter(r=>!r.modelOnly),visual);
 const ranked=DGText.rank(text,rows),choice=DGText.choose(ranked);
 const strongKeys=new Set(ranked.filter(x=>(x.kind==='full'&&x.score===1)||x.anchored).map(x=>DGText.key(x.r)));
 // Keep conflicting exact labels visible, rather than resolving using a visual guess.
 const textKey=choice&&DGText.key(choice.r);
 const picks=new Map(ranked.slice(0,5).map(x=>[DGText.key(x.r),x]));
 const entries=[];
 for(const r of rows){const k=DGText.key(r),t=picks.get(k),o=old.find(x=>x.v.id===r.id),name=!!t&&(k===textKey||strongKeys.has(k));
  if(!t&&!o)continue;if(!t&&o&&!o.exactCode&&!o.separatedCode&&!(o.score>=.75)&&!(o.seriesMatch&&o.pos))continue;
  const evidence=(o?.evidence||[]).filter(s=>s!=='Nombre leído');
  if(t)evidence.unshift(t.kind==='fuzzy'?'Nombre aproximado por OCR (revisar)':'Nombre leído en el empaque');
  const score=(o?.exactCode?1000:o?.separatedCode?400:0)+(name?150:0)+(t?t.score*65:0)+(o?.seriesMatch?25:0)+(o?.pos?15:0)+(o?.score>=.75?o.score*40:0);
  entries.push({...o,v:r,score:o?.score??null,rank:score,evidence,name,textMatch:t,modelChoice:!!textKey&&k===textKey});
 }
 return entries.sort((a,b)=>b.rank-a.rank);
};
const dgOldProposal=intelProposal;
intelProposal=function(ranked){
 const codes=ranked.filter(x=>x.exactCode),named=ranked.filter(x=>x.name),keys=new Set(named.map(x=>DGText.key(x.v)));
 if(codes.length){if(keys.size&&[...keys].some(k=>!codes.some(x=>DGText.key(x.v)===k)))return {data:{},note:'El código y el nombre discrepan. Comprueba el empaque antes de elegir.'};return dgOldProposal(ranked);}
 if(keys.size>1)return {data:{},note:'Se leyeron nombres incompatibles; no se rellenaron datos automáticos.'};
 if(keys.size===1){const best=named.find(x=>x.modelChoice)||named[0],r=best.v;return {data:{brand:r.brand,model:r.model},note:(best.textMatch?.kind==='fuzzy'?'Nombre aproximado recuperado del OCR. ':'Nombre reconocido por texto. ')+'Confirma marca y modelo. La edición, color y código se verifican aparte.'};}
 if(ranked.some(x=>x.textMatch))return {data:{},note:'Hay posibles nombres por OCR, pero no son suficientemente claros. Selecciona el correcto o acerca la cámara al nombre.'};
 return dgOldProposal(ranked);
};
// Render known model first, not every edition; label model-only rows and never apply unverified edition details.
const dgOldCards=intelCards;
intelCards=function(ranked,root,editor){const models=new Set();const list=[];for(const x of ranked){const k=DGText.key(x.v);if(x.v.modelOnly){if(models.has(k)||ranked.some(y=>!y.v.modelOnly&&DGText.key(y.v)===k))continue;models.add(k);}list.push(x);}dgOldCards(list,root,editor);for(const c of root.querySelectorAll('.intel-card')){const heading=c.querySelector('h3');if(!heading)continue;const model=list.find(x=>fullName(x.v)===heading.textContent);if(model?.v.modelOnly)c.querySelector('button')?.replaceChildren(document.createTextNode(editor?'Usar solo el modelo':'Registrar modelo'));}};
// OCR: multiple narrow regions of the lower label, black text on white, padded and enlarged.
// Same worker across passes. Keep raw OCR editable, never replace it with dictionary guesses.
function dgCanvas(im,bounds,style='gray',cap=1500){
 const [l,t,r,b]=bounds,w=Math.max(1,Math.round(im.naturalWidth*(r-l))),h=Math.max(1,Math.round(im.naturalHeight*(b-t)));
 const scale=Math.min(4,cap/Math.max(w,h)),dw=Math.max(1,Math.round(w*scale)),dh=Math.max(1,Math.round(h*scale)),pad=24;
 const c=document.createElement('canvas');c.width=dw+2*pad;c.height=dh+2*pad;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.imageSmoothingQuality='high';ctx.drawImage(im,Math.round(l*im.naturalWidth),Math.round(t*im.naturalHeight),w,h,pad,pad,dw,dh);
 if(style==='color')return c;const d=ctx.getImageData(pad,pad,dw,dh),a=d.data,hist=new Uint32Array(256);for(let i=0;i<a.length;i+=4){const v=Math.round(.299*a[i]+.587*a[i+1]+.114*a[i+2]);a[i]=a[i+1]=a[i+2]=v;hist[v]++;}let lo=0,hi=255,n=dw*dh,acc=0;while(lo<255&&(acc+=hist[lo])<n*.015)lo++;acc=0;while(hi>0&&(acc+=hist[hi])<n*.015)hi--;const span=Math.max(25,hi-lo);let dark=0;for(let i=0;i<a.length;i+=4){const v=Math.max(0,Math.min(255,Math.round((a[i]-lo)*255/span)));a[i]=a[i+1]=a[i+2]=v;if(v<120)dark++;}const invert=dark>n*.64;for(let i=0;i<a.length;i+=4){let v=invert?255-a[i]:a[i];if(style==='binary')v=v<135?0:255;a[i]=a[i+1]=a[i+2]=v;}ctx.putImageData(d,pad,pad);return c;
}
const DG_OCR_LABELS=[[[.22,.915,.86,.975],'7','gray'],[[.31,.92,.84,.965],'7','gray']];
const DG_OCR_ZONES=[
 [[.20,.90,.80,.95],'7','gray'],[[.29,.905,.70,.938],'7','binary'],[[.24,.899,.75,.945],'7','gray'],[[.12,.86,.88,.94],'11','gray'],[[.12,.79,.88,.88],'11','gray'],[[.12,.70,.88,.80],'11','gray'],[[.10,.90,.90,.99],'6','gray'],[[.08,.55,.92,.72],'11','gray'],[[0,0,1,1],'11','gray'],[[.02,.01,.98,.30],'11','gray']
];
let dgOCRQueue=Promise.resolve();
async function dgRunOCR(f,progress,mode,active=()=>true){
 plusValid(f);const url=URL.createObjectURL(f);let worker;try{const im=new Image();im.src=url;await im.decode();if(!active())return '';const T=await getOCR();if(!active())return '';let step=0;const portrait=im.naturalHeight>=im.naturalWidth*1.05;
 const specific={bottom:[0,.68,1,1],top:[0,0,1,.5],lowerhalf:[0,.5,1,1],center:[.12,.12,.88,.88],labelstrip:[0,.88,1,1],right:[.65,0,1,1]};
 let zones=Array.isArray(mode)?[[mode,'7','gray'],[mode,'7','binary'],[mode,'11','gray']]:mode==='auto'?(portrait?[...DG_OCR_LABELS,...DG_OCR_ZONES]:[...DG_OCR_LABELS, ...DG_OCR_ZONES.slice(0,4),[[0,.8,1,1],'7','gray'],[[0,.65,1,1],'11','gray'],[[0,0,1,1],'11','gray'],[[0,0,1,1],'7','binary']]):[[specific[mode]||[0,0,1,1],'11','gray'],[specific[mode]||[0,0,1,1],'7','binary']];
 progress('Preparando OCR de etiquetas…');worker=await T.createWorker('eng',1,{logger:m=>{if(m.status==='recognizing text'&&active())progress(`OCR · zona ${step+1}/${zones.length} · ${Math.round(m.progress*100)}%`);}});
 const texts=[];for(step=0;step<zones.length;step++){if(!active())return '';const [bounds,psm,style]=zones[step],c=dgCanvas(im,bounds,style);try{await worker.setParameters({tessedit_pageseg_mode:psm,user_defined_dpi:'300',preserve_interword_spaces:'0'});const {data}=await worker.recognize(c);if(data?.text?.trim())texts.push(data.text.trim());}finally{c.width=c.height=1;}}
 return [...new Set(texts.flatMap(x=>x.split(/\n+/)).map(x=>x.trim()).filter(x=>/[a-z0-9]{2}/i.test(x)))].join('\n');
 }finally{URL.revokeObjectURL(url);if(worker)await worker.terminate();}
}
readOCR=function(f,progress=()=>{},mode='auto',active=()=>true){const run=dgOCRQueue.catch(()=>{}).then(()=>active()?dgRunOCR(f,progress,mode,active):'');dgOCRQueue=run.catch(()=>{});return run;};
// Move raw OCR out of the main scan flow; available by expanding details.
for(const [id,title] of [['scan-text-box','Texto OCR · revisar o corregir'],['ocr-edit-box','Texto OCR · revisar o corregir']]){const node=$(id);const details=el('details',null,'dg-raw-ocr');details.append(el('summary',title));node.before(details);details.append(node);const sync=()=>{details.hidden=node.hidden;if(node.hidden)details.open=false;};new MutationObserver(sync).observe(node,{attributes:true,attributeFilter:['hidden']});sync();}
// Keep the previous package scan handler for manual and barcode modes. Add cancellation checks to package OCR.
const dgScanOld=$('scan-run').onclick;
$('scan-run').onclick=async()=>{if(scanMode!=='package')return dgScanOld();if(scanBusy||!collectionReady)return;const f=scanFile;if(!f){msg('scan-status','Selecciona una fotografía.');return;}const job=++scanJob,token=epoch,active=()=>job===scanJob&&token===epoch&&$('scanner').open&&scanFile===f,update=t=>{if(active())msg('scan-status',t);};setScanBusy(true);$('scan-results').replaceChildren();$('scan-text-box').hidden=true;let text='',visual=[],detail=[];try{try{text=await readOCR(f,update,$('scan-crop').value,active);}catch{detail.push('OCR no disponible.');}if(!active())return;$('scan-text').value=text;$('scan-text-box').hidden=false;try{const r=await visualMatches(f,update,active,$('scan-crop').value==='labelstrip'?'auto':$('scan-crop').value);if(r){visual=r.matches;detail.push(`Comparadas ${r.checked}/${r.total} fotos privadas.`);}}catch{detail.push('Comparación visual no disponible.');}if(active())intelScanResults(text,visual,detail.join(' '));}finally{if(job===scanJob||!$('scanner').open)setScanBusy(false);}};
// Show exact edition candidate as a choice, never infer release year from a photo match alone.
const dgOrigPlusResult=plusResult;
plusResult=function(text,visual,groups=[],detail=[]){dgOrigPlusResult(text,visual,groups,detail);if(!$('editor').open)return;const match=DGText.choose(DGText.rank(text,intelRows()));if(match&&match.kind==='fuzzy')$('plus-evidence').append(el('p','Coincidencia de texto aproximada. La corrección se compara con nombres conocidos; no es una lectura literal.'));};
const dgRenderCatalog=renderCatalog;
renderCatalog=function(){dgRenderCatalog();$('catalog-status').textContent+=' · '+dgModelIndex.length+' nombres en el índice OCR (no son ediciones verificadas).';};
$('catalog-query').oninput=renderCatalog;
// If the user presses the old OCR-only button, route it through the current evidence pipeline.
$('ocr').onclick=async()=>{if(smartBusy||!editorFile)return;await smartAnalyze();};
// Label crop suggestion for scanner: use tight bottom label strips automatically.
const dgHint=$('scan-help');const dgTip=el('p','Con empaque: fotografía la tarjeta completa, recta y con el nombre visible. Si falla, acerca la cámara solo a las letras del modelo. Sin empaque: la comparación visual requiere fotos privadas de referencia.','plus-note');dgHint.after(dgTip);

// Reuse the improved preprocessing for manual and support-photo crops.
plusOCR=function(f,bounds,update,active){return readOCR(f,update,bounds,active);};
