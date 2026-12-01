/* RC2: OCR matching. Model identities are not verified editions. No network. */
const DGText=(()=>{
 const words=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
 const compact=s=>words(s).join('');
 const aliases=s=>compact(s).replace(/bnr34/g,'r34').replace(/bcnr33/g,'r33').replace(/bnr32/g,'r32').replace(/chevrolet/g,'chevy');
 const key=r=>aliases(r.brand)+'|'+aliases(r.model);
 function edit(a,b){let row=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]!==b[j-1]));row=next;}return row[b.length];}
 function index(rows){const m=new Map();for(const r of rows){const k=key(r);if(!m.has(k))m.set(k,r);}return [...m.values()];}
 // A single near-exact full label is usable only when brand and model independently agree.
 // Short tokens and numbers must be exact; never turn F40 into F50 or GT3 into GT2.
 function tokenNear(a,b){if(a===b)return true;if(/\d/.test(a+b)||Math.min(a.length,b.length)<5)return false;return edit(a,b)<= (Math.max(a.length,b.length)>=10?2:1);}
 function anchored(part,brand,model){if(!brand.length||!model.length||part.length!==brand.length+model.length)return false;const expected=[...brand,...model];if(!expected.every((w,i)=>tokenNear(part[i],w)))return false;const a=part.join(''),b=expected.join('');if(b.length<11||1-edit(a,b)/Math.max(a.length,b.length)<.86)return false;return model.some((w,i)=>w===part[i+brand.length]&&(/\d/.test(w)||w.length>=4))||model.join('').length>=7;}
 const suffix=/^(?:rs|r|s|gt|gtr|gt3|gt2|svj|sto|lp|turbo|performante|trofeo|nismo|carrera|roadster|coupe|avant|superleggera|competizione|competicion|challenge|\d{2,})$/i;
 function rank(text,rows){
  const lines=[...new Set(String(text||'').slice(0,10000).split(/\n+/).map(s=>words(s).join(' ')))].map(words).filter(x=>x.length&&x.length<=20).slice(0,80);
  const models=index(rows).map(r=>({r,brand:aliases(r.brand),model:aliases(r.model),bw:words(r.brand),mw:words(r.model)})).filter(x=>x.model);
  const aggregate=new Map();
  for(const line of lines){const matches=[];const whole=aliases(line.join(' '));const maxN=Math.min(line.length,Math.max(1,...models.map(x=>x.bw.length+x.mw.length))+2);const windows=[];for(let i=0;i<line.length;i++)for(let n=1;n<=Math.min(line.length-i,maxN);n++)windows.push({i,n,tokens:line.slice(i,i+n),part:aliases(line.slice(i,i+n).join(' ')),suffix:suffix.test(line[i+n]||'')});
   for(const x of models){const {r,brand,model,bw,mw}=x,full=brand+model,brandPresent=brand.length>=3&&whole.includes(brand);let best=null;const set=(score,kind,w,anchor=false)=>{if(!best||score>best.score||(score===best.score&&anchor&&!best.anchored))best={r,score,kind,anchored:anchor,i:w.i,n:w.n,brand,model};};
    for(const w of windows){if(w.suffix||w.n>Math.max(bw.length+mw.length,mw.length)+2)continue;const p=w.part;if(p===full){set(1,'full',w);continue;}
     if(p===model&&(model.length>=7||brandPresent||brand==='hotwheels'&&model.length>=5)){set(brandPresent?.97:.93,'model',w);continue;}
     if(anchored(w.tokens,bw,mw)){set(.96,'fuzzy',w,true);continue;}
     if(full.length>=11&&p.length>=9&&((full.match(/\d+/g)||[]).join('|')===(p.match(/\d+/g)||[]).join('|')||!(/\d/.test(full)))&&Math.abs(p.length-full.length)<=Math.max(2,Math.floor(full.length*.22))){const d=edit(p,full),q=1-d/Math.max(p.length,full.length);if(q>=.76)set(Math.min(.89,q),'fuzzy',w);}
    }if(best)matches.push(best);
   }
   // If a longer variant is read in the same span, do not suggest its shorter base name as exact.
   for(const a of matches){if(matches.some(b=>b!==a&&b.brand===a.brand&&b.model.startsWith(a.model)&&b.model.length>a.model.length&&(b.kind==='full'||b.kind==='model'||b.anchored)&&b.i<=a.i&&b.i+b.n>=a.i+a.n))continue;
    const k=key(a.r),old=aggregate.get(k);if(!old)aggregate.set(k,{...a,hits:1});else{const hits=old.hits+1;if(a.score>old.score)aggregate.set(k,{...a,hits});else old.hits=hits;}
   }
  }
  return [...aggregate.values()].sort((a,b)=>b.score-a.score||b.hits-a.hits||b.r.model.length-a.r.model.length);
 }
 function choose(ranked){const a=ranked[0],b=ranked[1];if(!a)return null;if(b&&a.score-b.score<.045&&!(a.kind==='full'&&b.kind!=='full'&&!b.anchored))return null;if(a.kind==='full'||a.kind==='model'||a.anchored)return a;if(a.kind==='fuzzy'&&a.score>=.82&&a.hits>=2&&(!b||a.score-b.score>=.075))return a;return null;}
 return {words,compact,aliases,key,rank,choose,edit,index};
})();
if(typeof module!=='undefined')module.exports=DGText;
