/* Separate CollectDB factual catalog; no writes to user data. */
const DGExpanded=(()=>{
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 function build(data){
  if(data.schema!==1||!Array.isArray(data.rows))throw Error('Formato de catálogo incompatible');
  const rows=[],seen=new Set(),names=new Map();
  for(const r of data.rows){if(!Array.isArray(r)||r.length!==9||!r.every(v=>typeof v==='string')||!r[0]||!r[1]||seen.has(r[0]))continue;const name=norm(r[1]);if(!name)continue;seen.add(r[0]);const entry={r,name,search:norm(r.slice(1,8).join(' '))};rows.push(entry);if(!names.has(name))names.set(name,[]);names.get(name).push(entry);}
  return {rows,names};
 }
 function manual(index,text,limit=15){const q=norm(text);if(q.length<2)return [];const words=q.split(' ');const result=[];for(const e of index.rows){if(words.every(w=>e.search.includes(w))){const score=e.name===q?4:(' '+e.name+' ').includes(' '+q+' ')?3:words.every(w=>e.name.includes(w))?2:1;result.push({e,score});}}return result.sort((a,b)=>b.score-a.score).slice(0,limit).map(x=>x.e.r);}
 function ocr(index,text,limit=12){
  const hits=new Set();for(const raw of String(text||'').slice(0,12000).split(/\n+/).slice(0,80)){const words=norm(raw).split(' ').slice(0,35);for(let i=0;i<words.length;i++){for(let n=1;n<=Math.min(14,words.length-i);n++){const q=words.slice(i,i+n).join(' ');if(q.length>=5&&!['hot wheels','mattel','made in','mainline','normal','unknown'].includes(q)&&index.names.has(q))hits.add(q);}}}
  const names=[...hits].filter(a=>![...hits].some(b=>a!==b&&(' '+b+' ').includes(' '+a+' '))).sort((a,b)=>b.length-a.length);
  // Interleave variants so one common name cannot hide other candidates.
  const result=[];for(let i=0;i<limit&&result.length<limit;i++)for(const name of names){const e=index.names.get(name)[i];if(e)result.push(e.r);if(result.length>=limit)break;}
  return result;
 }
 const colors=[['red','Rojo'],['blue','Azul'],['black','Negro'],['white','Blanco'],['green','Verde'],['yellow','Amarillo'],['orange','Naranja'],['silver','Plateado'],['gold','Dorado'],['gray','Gris'],['purple','Morado'],['pink','Rosa'],['brown','Marrón'],['aqua','Aguamarina'],['beige','Beige']];
 const colorMap=new Map([...colors,['grey','Gris']]);
 function translateVariant(v){return String(v||'').replace(/\b(red|blue|black|white|green|yellow|orange|silver|gold|gray|grey|purple|pink|brown|aqua|beige)\b/gi,x=>colorMap.get(x.toLowerCase())||x);}
 function simpleColor(v){const m=String(v||'').trim().match(/^(?:[a-z]\d+:\s*)?([a-z]+)(?:\s+-\s+(.+))?$/i);if(!m)return '';const c=colorMap.get(m[1].toLowerCase());if(!c)return '';const other=norm(m[2]).split(' ').map(w=>colorMap.get(w)).filter(Boolean);return other.some(x=>x!==c)?'':c;}
 function browse(index,f={}){const q=norm(f.text),words=q.split(' ').filter(Boolean),compact=q.replace(/ /g,'');const result=[];for(const e of index.rows){const r=e.r,ser=norm(r[3]),variant=norm(r[6]);if(f.year&&r[7]!==f.year||f.series&&r[3]!==f.series||f.color&&!variant.split(' ').some(w=>w===f.color||(f.color==='gray'&&w==='grey')))continue;const special=ser+' '+variant;const sth=/super treasure hunt|treasure hunt super/.test(special),th=/treasure hunt/.test(special)&&!sth;if(f.rare==='th'&&!th||f.rare==='sth'&&!sth)continue;const nameCompact=e.name.replace(/ /g,'');const search=e.search+' '+norm(translateVariant(r[6]));if(q&&!words.every(w=>search.includes(w))&&!nameCompact.includes(compact))continue;const score=!q?0:e.name===q||nameCompact===compact?5:(' '+e.name+' ').includes(' '+q+' ')?4:words.every(w=>e.name.includes(w))?3:nameCompact.includes(compact)?2:1;result.push({r,score,name:e.name});}const cmp=(a,b)=>a.r[1].localeCompare(b.r[1],'es')||a.r[7].localeCompare(b.r[7])||a.r[0].localeCompare(b.r[0]);const yearCmp=(a,b,reverse)=>!a.r[7]?(!b.r[7]?0:1):!b.r[7]?-1:reverse?b.r[7].localeCompare(a.r[7]):a.r[7].localeCompare(b.r[7]);result.sort((a,b)=>f.sort==='az'?cmp(a,b):f.sort==='new'?yearCmp(a,b,true)||cmp(a,b):f.sort==='old'?yearCmp(a,b,false)||cmp(a,b):b.score-a.score||cmp(a,b));if(!f.group)return result.map(e=>e.r);const groups=new Map();for(const e of result){if(!groups.has(e.name))groups.set(e.name,{name:e.r[1],rows:[]});groups.get(e.name).rows.push(e.r);}return [...groups.values()];}
 return {norm,build,manual,ocr,browse,colors,translateVariant,simpleColor};
})();
if(typeof module!=='undefined')module.exports=DGExpanded;
