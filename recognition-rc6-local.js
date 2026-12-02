/* RC6.7: additive, local reference facts; existing catalog and private references are preserved. */
(()=>{
 if(typeof SEED_CATALOG==='undefined'||!Array.isArray(SEED_CATALOG))return;
 const rows=[
 [
  "JHW25",
  "Nissan",
  "300ZX Twin Turbo",
  2026,
  "Boulevard",
  "141",
  "Plateado",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW30",
  "BMW",
  "01 M3 GTR",
  2026,
  "Boulevard",
  "142",
  "Plateado",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW17",
  "Pontiac",
  "2002 Firebird",
  2026,
  "Boulevard",
  "143",
  "Naranja",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW18",
  "Toyota",
  "1993 4Runner",
  2026,
  "Boulevard",
  "144",
  "Rojo",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW27",
  "Dodge",
  "78 Li’l Red Express Pickup",
  2026,
  "Boulevard",
  "145",
  "Blanco",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW19",
  "Toyota",
  "GR Yaris",
  2026,
  "Boulevard",
  "146",
  "Blanco",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW28",
  "Ford",
  "69 Torino Talladega",
  2026,
  "Boulevard",
  "147",
  "Azul",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW33",
  "Lamborghini",
  "Gallardo LP 570-4 Superleggera",
  2026,
  "Boulevard",
  "148",
  "Verde",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW40",
  "Ford",
  "67 Custom Mustang",
  2026,
  "Boulevard",
  "149",
  "Rojo",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW41",
  "Nissan",
  "Skyline GT-R (R32) Pandem",
  2026,
  "Boulevard",
  "150",
  "Negro",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW20",
  "Toyota",
  "2015 Alphard",
  2026,
  "Boulevard",
  "151",
  "Negro",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW21",
  "Koenigsegg",
  "CC850",
  2026,
  "Boulevard",
  "152",
  "Gris",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW32",
  "Datsun",
  "King Cab Baja Custom",
  2026,
  "Boulevard",
  "153",
  "Negro",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW29",
  "Jeep",
  "1967 Jeepster Commando",
  2026,
  "Boulevard",
  "154",
  "Naranja",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW34",
  "Toyota",
  "GR Supra",
  2026,
  "Boulevard",
  "155",
  "Azul",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW22",
  "Ferrari",
  "Enzo",
  2026,
  "Boulevard",
  "156",
  "Rojo",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW35",
  "Chevrolet",
  "66 Super Nova",
  2026,
  "Boulevard",
  "157",
  "Amarillo",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW36",
  "Aston Martin",
  "DBS",
  2026,
  "Boulevard",
  "158",
  "Verde oscuro",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW37",
  "Mercedes-Benz",
  "89 560 SEC AMG",
  2026,
  "Boulevard",
  "159",
  "Blanco",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW38",
  "Chevrolet",
  "71 El Camino",
  2026,
  "Boulevard",
  "160",
  "Plateado",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW23",
  "Chevrolet",
  "1995 Tahoe",
  2026,
  "Boulevard",
  "161",
  "Azul",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW24",
  "Lamborghini",
  "2023 Revuelto",
  2026,
  "Boulevard",
  "162",
  "Naranja",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JBL27",
  "BMW",
  "M3 GT2",
  2026,
  "Boulevard",
  "164",
  "Negro",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "JHW31",
  "Datsun",
  "240Z",
  2026,
  "Boulevard",
  "165",
  "Naranja",
  "https://catalog.hwcollectorsnews.com/seriesdefinitions/details/2258"
 ],
 [
  "HYW59",
  "Ferrari",
  "F40 Competizione",
  2025,
  "HW Exotics",
  "4/5",
  "Rojo",
  "https://www.wheelwonderland.com/es/series/hw-exotics-2025/"
 ],
 [
  "JBB92",
  "Ferrari",
  "F40 Competizione",
  2025,
  "HW Exotics",
  "4/5",
  "Amarillo",
  "https://www.hwcgarage.com/en/vehicle/ferrari-f40-competizione-2025-jaune-jbb92"
 ],
 [
  "JJJ31",
  "Ferrari",
  "F40 Competizione",
  2026,
  "Ferrari",
  "3/5",
  "Negro",
  "https://warmwheels.com/hw/ferrari-f40-competizione/nero-ds-2026-pr5"
 ],
 [
  "M4720",
  "Ferrari",
  "F40",
  2007,
  "Ferrari Racer",
  null,
  "Rojo",
  "https://catalog.hwcollectorsnews.com/Castings/Details/195b1830-421c-4947-96c2-9b94a2f45062"
 ],
 [
  "M3682",
  "Ferrari",
  "F40",
  2007,
  "Ferrari Racer",
  null,
  "Blanco",
  "https://catalog.hwcollectorsnews.com/Castings/Details/195b1830-421c-4947-96c2-9b94a2f45062"
 ],
 [
  "W4647",
  "Ferrari",
  "F40",
  2012,
  "Boulevard",
  null,
  "Rojo",
  "https://catalog.hwcollectorsnews.com/Castings/Details/195b1830-421c-4947-96c2-9b94a2f45062"
 ],
 [
  "JJY72",
  "Ferrari",
  "F40",
  2026,
  "RLC",
  null,
  "Rojo",
  "https://catalog.hwcollectorsnews.com/Castings/Details/195b1830-421c-4947-96c2-9b94a2f45062"
 ],
 [
  "FYD74",
  "Lamborghini",
  "Aventador J",
  2019,
  "HW Exotics",
  "8/10",
  "Naranja",
  "https://www.hwcgarage.com/en/vehicle/lamborghini-aventador-j-2019-orange-fyd74"
 ],
 [
  "FYG07",
  "Lamborghini",
  "Aventador J",
  2019,
  "HW Exotics",
  "8/10",
  "Naranja",
  "https://www.hwtreasure.com/2019-super/lamborghini-aventador-j/"
 ],
 [
  "JCL23",
  "Lamborghini",
  "Aventador J",
  2025,
  "Mystery Models Series 3",
  "1",
  "Naranja",
  "https://www.wheelwonderland.com/es/series/mystery-models-series-3-2025/"
 ]
];
 const seen=new Set(SEED_CATALOG.map(r=>String(r.product_code||'').trim().toUpperCase()));
 for(const [product_code,brand,model,release_year,series,collection_number,color,source] of rows){
   if(seen.has(product_code))continue;
   SEED_CATALOG.push({id:'seed:'+product_code,product_code,brand,model,release_year,series,collection_number,color,source,referenceOnly:true});
   seen.add(product_code);
 }
})();
/* RC6.6 combined fallback and exploratory catalog clues: optional local Ollama recognition, independent of existing OCR. */
(()=>{
'use strict';
const local=location.protocol==='http:'&&location.hostname==='127.0.0.1';
const editor=$('editor'), anchor=$('smart-run');
if(!editor||!anchor)return;
const panel=el('section',null,'reference-panel');panel.id='rc6-local';if(!local){panel.hidden=true;panel.style.display='none';}
const status=el('p',local?'Selecciona una foto y ejecuta el análisis habitual o el avanzado.':'IA avanzada disponible solo en Chrome de la PC, desde http://127.0.0.1:5500. El escáner habitual sigue disponible.','plus-note');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
const run=el('button','Analizar con Qwen 4B (local)','primary full');run.type='button';run.disabled=!local;
const cancel=el('button','Cancelar espera','full');cancel.type='button';cancel.hidden=true;
const result=el('div');
const resolution=el('select');resolution.id='rc6-resolution';
for(const [n,t] of [[320,'320 px · prueba rápida'],[384,'384 px · equilibrado'],[640,'640 px · referencia RC6.1']]){const o=el('option',t);o.value=String(n);resolution.append(o);}resolution.value='320';
const resLabel=el('label','Resolución máxima para IA');resLabel.append(resolution);
const modelSelect=el('select');modelSelect.id='rc65-model';
for(const [v,t] of [['qwen3-vl:4b-instruct','Qwen 4B · referencia'],['qwen3-vl:2b-instruct','Qwen 2B · prueba de velocidad']]){const o=el('option',t);o.value=v;modelSelect.append(o);}modelSelect.value='qwen3-vl:4b-instruct';
const modelLabel=el('label','Modelo de IA local');modelLabel.append(modelSelect);
const reuse=el('button','Reutilizar último análisis de esta foto','full');reuse.type='button';reuse.hidden=true;
const memoryCache=new Map(); // Only this editor session; no persistent storage.
function cacheKey(model,res){return model+'|'+res;}
function refreshControls(){run.textContent='Analizar con Qwen '+(modelSelect.value.includes(':2b')?'2B':'4B')+' (local)';reuse.hidden=!local||!!request||!memoryCache.has(cacheKey(modelSelect.value,resolution.value));}
modelSelect.onchange=resolution.onchange=refreshControls;

panel.append(el('h3','RC7.2 Preview · IA avanzada experimental'),el('p','Opcional. Puede tardar varios minutos. El modelo permanece en RAM hasta 2 minutos después del análisis. Envía únicamente la foto elegida a Ollama de esta PC; no envía credenciales ni consulta servicios externos. No confirma una edición. La resolución pequeña puede perder detalles. La clasificación de Qwen no es definitiva.','plus-note'),modelLabel,resLabel,run,reuse,cancel,status,result);anchor.after(panel);
let request=null, snapshot=null;
function valid(s){return !!s&&editor.open&&collectionReady&&epoch===s.epoch&&editorFile===s.file&&smartJob===s.job&&$('smart-mode').value===s.mode;}
function invalidate(){if(request){request.abort();request=null;}snapshot=null;memoryCache.clear();result.replaceChildren();cancel.hidden=true;run.disabled=!local;resolution.disabled=false;modelSelect.disabled=false;refreshControls();status.textContent=local?'Selecciona una foto y ejecuta el análisis habitual o el avanzado.':'IA avanzada disponible solo en la PC local.';}
const oldOpen=openEditor;openEditor=function(...args){invalidate();oldOpen(...args);};
const oldReset=smartReset;smartReset=function(...args){invalidate();return oldReset(...args);};
editor.addEventListener('close',()=>{if(!editor.open)invalidate();});
cancel.onclick=()=>{invalidate();status.textContent='Espera cancelada. Ollama podría seguir procesando brevemente; puedes detenerlo desde PowerShell.';};
function clean(v){if(typeof v!=='string')return '';v=v.trim();if(!v||v.length>100||/^(unknown|desconocido|uncertain|n\/a|none|null|not sure|unsure|not applicable|\?)$/i.test(v)||/[\x00-\x1f]/.test(v))return '';return v;}
const colors={'red':'Rojo','yellow':'Amarillo','orange':'Naranja','blue':'Azul','green':'Verde','black':'Negro','white':'Blanco','gray':'Gris','grey':'Gris','silver':'Plateado','purple':'Morado','pink':'Rosa','brown':'Marrón','gold':'Dorado','beige':'Beige'};
const keys=['brand','model','variant','color','decoration'];
const schema={type:'object',properties:{object_type:{type:'string',enum:['diecast_car','not_car','unknown']},...Object.fromEntries(keys.map(k=>[k,{type:'string'}]))},required:['object_type',...keys],additionalProperties:false};
const prompt='Identify the miniature car. JSON: object_type (diecast_car, not_car, unknown), brand, model, variant (automotive trim), color (English), decoration (visible text). Unknown for uncertain fields. Do not infer edition, code or year. For non-cars use Unknown for car fields.';
function timings(o){const labels=[['total_duration','Total Ollama'],['load_duration','Carga'],['prompt_eval_duration','Evaluación de entrada'],['eval_duration','Generación']];return labels.filter(([k])=>typeof o[k]==='number'&&Number.isFinite(o[k])&&o[k]>=0).map(([k,l])=>l+': '+(o[k]/1e9).toFixed(1)+' s').join(' · ');}

async function photo64(file,maxSide){if(file.size>15*1024*1024)throw Error('La foto supera 15 MB.');const url=URL.createObjectURL(file);let canvas;try{const img=new Image();img.src=url;await img.decode();const w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)throw Error('Imagen no válida.');const scale=Math.min(1,maxSide/Math.max(w,h));canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);return {data:canvas.toDataURL('image/jpeg',.85).split(',')[1],width:canvas.width,height:canvas.height};}finally{URL.revokeObjectURL(url);if(canvas)canvas.width=canvas.height=1;}}
// Candidates are not identification: require make + meaningful model token.
function words62(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(?:bnr|bcnr)(3[234])\b/g,'r$1').match(/[a-z0-9]+/g)||[];}
function phrase62(hay,needle){return needle.length>0&&(' '+hay.join(' ')+' ').includes(' '+needle.join(' ')+' ');}
function candidates62(d,rows){
 const modelWords=words62(d.model), rawMake=words62(d.brand), decoration=words62(d.decoration), color=words62(d.color);
 const uniqueMakes=[...new Map(rows.filter(r=>r.brand).map(r=>[words62(r.brand).join(' '),r.brand])).values()];
 const toyMake=['hot wheels','mattel','matchbox','maisto','bburago','majorette','tomica','mini gt'].includes(rawMake.join(' '));
 const nonAuto=['forza','forza motorsport','xbox','fast furious','fast and furious','unknown','desconocido'];
 const rawKnown=nonAuto.includes(rawMake.join(' '))?undefined:uniqueMakes.find(b=>words62(b).join(' ')===rawMake.join(' '));
 const inferred=uniqueMakes.filter(b=>!['hot wheels','mattel','matchbox','maisto','bburago','majorette','tomica','mini gt'].includes(words62(b).join(' '))&&phrase62(modelWords,words62(b)));
 // An explicit unique automotive make in the model can recover a missing or unrecognized brand.
 // Never silently choose between conflicting catalog automotive makes.
 const conflict=!!rawKnown&&!toyMake&&inferred.some(b=>words62(b).join(' ')!==rawMake.join(' '));
 const corrected=!conflict&&inferred.length===1&&(!rawKnown||toyMake)&&words62(inferred[0]).join(' ')!==rawMake.join(' ');
 const blocked=!corrected&&(nonAuto.includes(rawMake.join(' '))||(toyMake&&!rawKnown)||conflict||inferred.length>1);
 const make=blocked?'':corrected?inferred[0]:rawKnown||clean(d.brand);
 const mt=words62(make);const family=modelWords.filter(w=>!mt.includes(w)&&!/^(?:19|20)\d{2}$/.test(w))[0];
 const gen=modelWords.find(w=>/^r3[2345]$/.test(w));
 const supported=!!family&&family.length>=2&&!['car','auto','unknown','toy','model','gt','type'].includes(family);
 const found=[];
 if(supported&&mt.length){for(const r of rows){if(words62(r.brand).join(' ')!==mt.join(' '))continue;const rt=words62(r.model);if(!rt.includes(family))continue;if(gen&&!rt.includes(gen))continue;
 const series=words62(r.series), strongDecoration=series.filter(w=>w.length>=4&&!['series','motor','2023','2024','2025','2026'].includes(w));
 const decorHits=strongDecoration.filter(w=>decoration.includes(w));const paint=color.length&&words62(r.color).join(' ')===color.join(' ');
 const exact=rt.filter(w=>!mt.includes(w)&&!/^(?:19|20)\d{2}$/.test(w)).join(' ')===modelWords.filter(w=>!mt.includes(w)&&!/^(?:19|20)\d{2}$/.test(w)).join(' ');
 const clues=['marca y familia',...(exact?['nombre de modelo coincidente']:[]),...(gen?['generación']:[]),...(decorHits.length?['texto de decoración']:[]),...(paint?['color']:[])];found.push({r,clues,rank:2+Number(!!gen)+decorHits.length*3+Number(!!paint)+Number(exact)*2});
 }}
 return {make,toyMake,corrected,blocked,conflict,found:found.sort((a,b)=>b.rank-a.rank).slice(0,6)};
}
// Independent identity suggestions: do not turn decoration into a model.
const nonIdentity66=['forza','forza motorsport','xbox','hot wheels','mattel','matchbox','maisto','bburago','majorette','tomica','mini gt','fast furious','fast and furious','car','diecast car','toy','auto','miniatura','logo','text','visible text','unknown','desconocido'];
function usable66(v){const w=words62(clean(v)).join(' ');return !!w&&!nonIdentity66.includes(w);}
function model66(v,make){let m=clean(v);if(!usable66(m))return '';const words=words62(m),brand=words62(make);if(brand.length&&words.length>=brand.length&&brand.every((w,i)=>words[i]===w)){
 if(words.length===brand.length)return '';
 // Preserve punctuation in the remainder; strip only a literal brand prefix.
 const prefix=m.slice(0,make.length);if(words62(prefix).join(' ')===brand.join(' '))m=m.slice(make.length).trim().replace(/^[-:–]+\s*/,'');
}return usable66(m)?m:'';}
function fallback66(d,lookup,paint){const brand=usable66(lookup.make)?lookup.make:'';const model=model66(d.model,brand);return {brand,model,color:paint};}
function clueCandidates66(d,rows,paint){const decor=words62(d.decoration);if(!paint||!decor.length)return [];
 const generic=new Set(['series','motor','motorsport','racing','race','car','cars','logo','text','visible','black','white','red','yellow','orange','blue','green','silver','stripes','wheels','edition','collectors','collection','factory','fresh','fast','furious','hot','wheels','premium','2023','2024','2025','2026']);
 const seen=new Set(),out=[];for(const r of rows){if(!r.brand||!r.model||words62(r.color).join(' ')!==words62(paint).join(' '))continue;
 const hit=words62(r.series).filter(w=>w.length>=4&&!generic.has(w)&&decor.includes(w));if(!hit.length)continue;
 const key=[r.brand,r.model,r.series,r.color].map(v=>words62(v).join(' ')).join('|');if(seen.has(key))continue;seen.add(key);out.push({r,hit});}
 return out.sort((a,b)=>b.hit.length-a.hit.length).slice(0,6);}
function choose62(k,label,v,s){const b=el('button','Aplicar '+label.toLowerCase()+': '+v,'full');b.type='button';b.onclick=()=>{if(!valid(s)||smartBusy||request){status.textContent='La foto o el análisis cambió. Vuelve a analizar.';return;}const f=field(k);if(!confirm('¿Confirmas '+label.toLowerCase()+' «'+v+'»'+(f.value&&f.value!==v?' y reemplazar «'+f.value+'»':'')+'?'))return;f.value=v;delete smartFilled[k];if(k==='color')$('editor-advanced').open=true;if(field('model').value.trim())matches();if(!$('quick-review').hidden){quickSummary();$('quick-confirm').checked=false;}status.textContent='Dato elegido manualmente. Revisa todos los campos antes de guardar.';};return b;}
// One explicit confirmation; verify actual form fields after writing.
function apply64(data,s,feedback){
 if(!valid(s)||smartBusy||request){feedback.textContent='La foto cambió o hay un análisis activo. No se aplicó nada.';return false;}
 const labels={brand:'Marca',model:'Modelo',color:'Color',series:'Serie',release_year:'Año',collection_number:'Número',product_code:'Código'};
 const entries=Object.entries(data).filter(([k,v])=>Object.hasOwn(labels,k)&&v!=null&&String(v).trim()).map(([k,v])=>[k,String(v).trim()]);
 if(!entries.length||entries.some(([k])=>!field(k)))return false;
 const changes=entries.map(([k,v])=>labels[k]+': '+v+(field(k).value&&field(k).value!==v?' (sustituye «'+field(k).value+'»)':''));
 if(!confirm('¿Aplicar los datos sugeridos? Revisa la edición antes de guardar.\n\n'+changes.join('\n')))return false;
 for(const [k,v] of entries){field(k).value=v;delete smartFilled[k];}
 if(entries.some(([k])=>!['brand','model'].includes(k)))$('editor-advanced').open=true;
 if(field('model').value.trim())matches();
 if(!$('quick-review').hidden){quickSummary();$('quick-confirm').checked=false;}
 const ok=entries.every(([k,v])=>field(k).value===v);
 feedback.textContent=(ok?'Aplicado al formulario: ':'Revisa los campos; alguno no coincide: ')+entries.map(([k])=>labels[k]+': '+field(k).value).join(' · ');
 status.textContent=ok?'Datos aplicados. Pulsa Revisar datos y comprueba el modelo.':'No todos los datos coinciden. Revisa el formulario.';
 return ok;
}
function candidateCard64(r,clues,s){
 const item=el('div',null,'reference-panel');item.append(el('h4',[r.brand,r.model].filter(Boolean).join(' ')),el('p',[r.series,r.color,r.release_year,r.collection_number,r.product_code].filter(Boolean).join(' · ')),el('p','Coincidencias: '+clues.join(', '),'plus-note'));
 if(typeof r.source==='string'&&/^https:\/\//i.test(r.source)){const a=el('a','Consultar fuente');a.href=r.source;a.target='_blank';a.rel='noopener noreferrer';item.append(a);}
 const edition=el('input');edition.type='checkbox';const label=el('label');label.append(edition,document.createTextNode(' Incluir serie, año, numeración y código (solo si verificaste esta edición)'));item.append(label);
 const feedback=el('p');feedback.setAttribute('role','status');const b=el('button','Aplicar datos del catálogo: '+r.model,'primary full');b.type='button';b.onclick=()=>{const data={brand:r.brand,model:r.model,color:r.color};if(edition.checked)Object.assign(data,{series:r.series,release_year:r.release_year,collection_number:r.collection_number,product_code:r.product_code});apply64(data,s,feedback);};item.append(b,feedback);return item;
}
function show(d,s){if(!d||!['diecast_car','not_car','unknown'].includes(d.object_type))throw Error('La IA devolvió un formato inesperado.');if(d.object_type!=='diecast_car'){
  result.append(el('p',d.object_type==='not_car'?'Qwen indica que no es una miniatura de automóvil. Puede equivocarse.':'Qwen no pudo confirmar el tipo de objeto.'));
  if(!clean(d.brand)||!clean(d.model)){result.append(el('p','No hay marca y modelo suficientes para sugerir un vehículo. Usa el escáner habitual o revisa la foto.'));return;}
  result.append(el('p','La clasificación contradice los datos sugeridos. Comprueba la imagen antes de aplicar cualquier campo.','plus-note'));
}
const colorKey=clean(d.color).toLowerCase();const paint=Object.hasOwn(colors,colorKey)?colors[colorKey]:'';
const rows=typeof allReferences==='function'?allReferences():[];
const lookup=candidates62({...d,color:paint},rows);
const values=fallback66(d,lookup,paint);const trim=clean(d.variant),decoration=clean(d.decoration);result.append(el('p','Sugerencias de Qwen, no datos verificados. Revisa la foto y las evidencias del escáner habitual antes de aplicar.'));
if(lookup.corrected)result.append(el('p','Marca recuperada del nombre del vehículo y el catálogo: '+lookup.make+' (Qwen indicó '+(clean(d.brand)||'desconocida')+'). Confírmala.'));
if(lookup.blocked)result.append(el('p','La marca es ambigua o parece decoración. No se ofrece aplicar esa marca; revisa el nombre y el catálogo.','plus-note'));
if(lookup.toyMake&&!lookup.corrected)result.append(el('p','La marca puede corresponder al fabricante de la miniatura. Confirma manualmente.'));
const cat=el('section',null,'reference-panel');cat.append(el('h3','Resultado combinado · catálogo'),el('p','Compara las coincidencias. Las fichas iniciales son referencias Hot Wheels; una foto no confirma el fabricante de la miniatura ni la edición. Aplica los datos en una sola confirmación; la edición es opcional y requiere verificación.','plus-note'));
if(!lookup.found.length)cat.append(el('p','Sin candidatos por familia en el catálogo disponible. No implica que el vehículo no exista.'));
for(const {r,clues} of lookup.found)cat.append(candidateCard64(r,clues,s));result.append(cat);
if(!lookup.found.length&&d.object_type==='diecast_car'&&values.brand&&values.model&&!lookup.blocked){
 const combined=el('section',null,'reference-panel');combined.append(el('h3','Identificación sugerida por Qwen · sin ficha del catálogo'),el('p',[values.brand,values.model,values.color].filter(Boolean).join(' · ')),el('p','Solo identificación visual orientativa. No confirma fabricante de miniatura, serie, año ni código.','plus-note'));
 const feedback=el('p');feedback.setAttribute('role','status');const b=el('button','Aplicar marca, modelo y color sugeridos','primary full');b.type='button';b.onclick=()=>apply64(values,s,feedback);combined.append(b,feedback);result.append(combined);
}
if(!lookup.found.length&&d.object_type==='diecast_car'){
 const weak=clueCandidates66(d,rows,paint);if(weak.length){const section=el('section',null,'reference-panel');section.append(el('h3','Pistas por decoración y color · coincidencia débil'),el('p','Solo para explorar: no se confirmó marca ni modelo mediante estas pistas. No se aplican campos desde aquí.','plus-note'));
 for(const {r,hit} of weak){const item=el('div',null,'reference-panel');item.append(el('h4',[r.brand,r.model].join(' ')),el('p',[r.series,r.color,r.release_year,r.collection_number,r.product_code].filter(Boolean).join(' · ')),el('p','Pistas: '+hit.join(', ')+' y color.','plus-note'));if(typeof r.source==='string'&&/^https:\/\//i.test(r.source)){const a=el('a','Consultar fuente');a.href=r.source;a.target='_blank';a.rel='noopener noreferrer';item.append(a);}section.append(item);}result.append(section);}
}
result.append(el('p','El aviso del escáner habitual que aparece más abajo corresponde a otro análisis; no invalida estas sugerencias de Qwen.','plus-note'));
const rawChoices=el('details');rawChoices.append(el('summary','Alternativas de Qwen (pueden ser incorrectas)'));
for(const [k,label] of [['brand','Marca'],['model','Familia/modelo'],['color','Color']]){const v=values[k];rawChoices.append(el('p',label+': '+(v||'Desconocido')));if(v&&!(k==='brand'&&lookup.blocked))rawChoices.append(choose62(k,label,v,s));}
rawChoices.append(el('p','Variante automotriz sugerida (no se aplica): '+(trim||'Desconocida')),el('p','Decoración sugerida (no se aplica): '+(decoration||'Desconocida')));if(!lookup.found.length)rawChoices.open=true;result.append(rawChoices);
}
function renderPreview(image){const preview=el('details');preview.append(el('summary','Ver foto exacta enviada a Qwen'));const thumb=el('img');thumb.src='data:image/jpeg;base64,'+image.data;thumb.alt='Fotografía preparada para el análisis local';thumb.style.maxWidth='100%';thumb.style.maxHeight='240px';thumb.style.objectFit='contain';preview.append(thumb);result.append(preview);}
function renderAnswer(outer,image,s){const raw=el('details');raw.append(el('summary','Ver respuesta original de Qwen'));const rawText=el('pre',outer.response.slice(0,3000));rawText.style.whiteSpace='pre-wrap';rawText.style.overflowWrap='anywhere';raw.append(rawText);result.append(raw);show(JSON.parse(outer.response),s);const diagnostic=timings(outer);if(diagnostic)result.append(el('p',diagnostic,'plus-note'));result.append(el('p','Imagen enviada: '+image.width+' × '+image.height+' px'+(Number.isFinite(outer.prompt_eval_count)?' · tokens de entrada: '+outer.prompt_eval_count:'')+(Number.isFinite(outer.eval_count)?' · tokens generados: '+outer.eval_count:''),'plus-note'));}
reuse.onclick=()=>{if(!local||request||smartBusy||!editor.open||!editorFile)return;const saved=memoryCache.get(cacheKey(modelSelect.value,resolution.value));if(!saved||saved.file!==editorFile||saved.mode!==$('smart-mode').value){reuse.hidden=true;status.textContent='La foto cambió. Ejecuta un análisis nuevo.';return;}const s={file:editorFile,epoch,job:smartJob,mode:$('smart-mode').value,res:Number(resolution.value),model:modelSelect.value};if(!valid(s))return;result.replaceChildren();try{renderPreview(saved.image);renderAnswer(saved.outer,saved.image,s);status.textContent='Resultado reutilizado de esta sesión; no se llamó a Ollama. Los tiempos de abajo corresponden al análisis original.';}catch(e){status.textContent='No se pudo reutilizar el resultado: '+String(e.message||e);}};
run.onclick=async()=>{if(!local||request)return;if(!editorFile||!editor.open){status.textContent='Selecciona una foto principal primero.';return;}if(smartBusy){status.textContent='El escáner habitual sigue trabajando. Ejecuta un análisis a la vez.';return;}result.replaceChildren();const s={file:editorFile,epoch,job:smartJob,mode:$('smart-mode').value,res:Number(resolution.value),model:modelSelect.value};snapshot=s;const ctl=new AbortController();request=ctl;run.disabled=true;resolution.disabled=true;modelSelect.disabled=true;reuse.hidden=true;cancel.hidden=false;const start=performance.now();let timedOut=false,sent=false;const timer=setTimeout(()=>{timedOut=true;ctl.abort();},300000);const ticker=setInterval(()=>{if(request===ctl&&sent)status.textContent='Esperando respuesta de Ollama… '+Math.floor((performance.now()-start)/1000)+' s. No cierres el formulario si quieres usar la respuesta.';},1000);status.textContent='Preparando foto…';try{const image=await photo64(s.file,s.res);if(request!==ctl||!valid(s))return;renderPreview(image);status.textContent='Foto preparada. Enviando a Ollama local…';sent=true;const resp=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',redirect:'error',cache:'no-store',signal:ctl.signal,body:JSON.stringify({model:s.model,prompt,images:[image.data],format:schema,stream:false,keep_alive:'2m',options:{temperature:0,num_ctx:4096,num_predict:128}})});if(!resp.ok)throw Error('Ollama respondió HTTP '+resp.status+'. Comprueba que el modelo esté instalado.');const outer=await resp.json();if(request!==ctl||!valid(s))return;if(outer.done_reason==='length')throw Error('Respuesta incompleta. Reintenta.');if(outer.done!==true||typeof outer.response!=='string')throw Error('Respuesta incompleta de Ollama.');renderAnswer(outer,image,s);if(memoryCache.size>=6)memoryCache.delete(memoryCache.keys().next().value);memoryCache.set(cacheKey(s.model,s.res),{outer,image,file:s.file,mode:s.mode});status.textContent='Análisis terminado en '+Math.round((performance.now()-start)/1000)+' s. Revisa las sugerencias.';}catch(e){if(request!==ctl||!valid(s))return;status.textContent=timedOut?'Se agotaron los 300 s de espera. Usa el escáner habitual o reintenta.':e instanceof TypeError?'No se pudo conectar a Ollama local. Comprueba que esté abierto y que usas 127.0.0.1. No cambies permisos de red.':String(e.message||'Error de análisis');}finally{clearTimeout(timer);clearInterval(ticker);if(request===ctl){request=null;cancel.hidden=true;run.disabled=!local;resolution.disabled=false;modelSelect.disabled=false;refreshControls();if(!valid(s)){memoryCache.clear();refreshControls();result.replaceChildren();status.textContent='La foto o el análisis cambió. Vuelve a analizar.';}}}};
// RC6.8: catalogue suggestions directly after the existing fast scanner.
// No automatic Ollama request, no edition autofill, no new storage.
const fastBox=el('section',null,'reference-panel');fastBox.id='rc68-fast';fastBox.hidden=true;anchor.after(fastBox);
const reviewBox=el('section',null,'reference-panel');reviewBox.id='rc68-review';reviewBox.hidden=true;$('quick-review').after(reviewBox);
function clear68(){for(const box of [fastBox,reviewBox]){box.hidden=true;box.replaceChildren();}}
function fastCandidates68(identity,rows){
 const code=codeKey(identity.product_code),make=norm(identity.brand),model=refModelKey(identity);
 if(!code&&(!make||!model))return [];
 const seen=new Set(),out=[];
 for(const r of rows){const k=codeKey(r.product_code);if(!k||r.modelOnly||seen.has(k))continue;
  const rm=refModelKey(r);
  if(code? k!==code : norm(r.brand)!==make||!(rm===model||(model.length>=5&&rm.includes(model))))continue;
  seen.add(k);out.push(r);if(out.length===6)break;
 }return out;
}
function draw68(text,s){
 clear68();if(!valid(s)||editing)return;
 // Only trust fields actually suggested by this analysis, not old manual input.
 const identity={};for(const k of ['brand','model','product_code'])if(smartFilled[k]&&field(k).value===smartFilled[k])identity[k]=smartFilled[k];
 const query=identity.product_code||[identity.brand,identity.model].filter(Boolean).join(' ');
 const rows=query?fastCandidates68(identity,catalogSearch(query)):[];
 for(const box of [fastBox,reviewBox]){
  if(!rows.length&&box===reviewBox)continue;
  box.hidden=false;box.append(el('h3','RC7.2 Preview · Escáner rápido + catálogo'));
  if(!rows.length){box.append(el('p',identity.brand&&identity.model?'Modelo sugerido; no se encontraron fichas compatibles. Puedes revisar los campos sin usar Qwen.':'No se obtuvo una identificación básica suficiente. Prueba otra foto, escribe el modelo o utiliza la IA avanzada si está disponible.','plus-note'));continue;}
  box.append(el('p','Candidatos del catálogo a partir del escáner habitual. No se ejecutó Qwen para esta búsqueda. El modelo sugerido no confirma la edición, el color ni el fabricante de la miniatura.','plus-note'));
  for(const r of rows){const card=el('div',null,'reference-panel');card.append(el('h4',fullName(r)),el('p',[r.series,r.color,r.release_year,r.collection_number,r.product_code].filter(Boolean).join(' · ')));
   if(typeof r.source==='string'&&/^https:\/\//i.test(r.source)){const link=el('a','Consultar fuente');link.href=r.source;link.target='_blank';link.rel='noopener noreferrer';card.append(link);}
   const check=el('input');check.type='checkbox';const label=el('label');label.append(check,document.createTextNode(' Verifiqué la edición, incluido el color y el código. Incluir sus datos.'));card.append(label);
   const feedback=el('p');feedback.setAttribute('role','status');const b=el('button','Aplicar referencia: '+r.model,'primary full');b.type='button';b.onclick=()=>{
    if(!card.isConnected||!valid(s)||smartBusy||request){feedback.textContent='El análisis cambió o sigue activo. Revisa las sugerencias actuales.';return;}
    const data={brand:r.brand,model:r.model};if(check.checked)Object.assign(data,{color:r.color,series:r.series,release_year:r.release_year,collection_number:r.collection_number,product_code:r.product_code});
    if(apply64(data,s,feedback)){msg('smart-status','Referencia elegida. Revisa los datos y confirma el borrador antes de guardar.');}
   };card.append(b,feedback);box.append(card);
  }
 }
}
const oldPlus68=plusResult;plusResult=function(...args){oldPlus68(...args);if(!editor.open||!editorFile||!collectionReady)return;try{draw68(args[0],{file:editorFile,epoch,job:smartJob,mode:$('smart-mode').value});}catch(e){clear68();console.warn('RC6.8: búsqueda rápida no disponible',e);}};
const oldReset68=smartReset;smartReset=function(...args){clear68();return oldReset68(...args);};
const oldAnalyze68=smartAnalyze;smartAnalyze=async function(...args){if(request){msg('smart-status','La IA avanzada está trabajando. Cancela su espera o termina ese análisis antes de iniciar otro.');return;}if(!smartBusy)clear68();return oldAnalyze68(...args);};
anchor.onclick=smartAnalyze;

})();
