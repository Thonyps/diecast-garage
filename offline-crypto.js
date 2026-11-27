/* Local encrypted snapshot, never stores auth tokens. */
const DGOffline = (()=>{
 const storageKey='diecast:offline:v1:'+location.pathname.replace(/[^/]*$/,'');
 const encode=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s);};
 const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 async function key(pass,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
 async function seal(value,pass){if(pass.length<12)throw Error('Usa una frase de al menos 12 caracteres.');const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt),new TextEncoder().encode(JSON.stringify(value)));return {version:1,salt:encode(salt),iv:encode(iv),cipher:encode(new Uint8Array(data))};}
 async function open(box,pass){if(box?.version!==1)throw Error('Copia incompatible.');const salt=decode(box.salt),iv=decode(box.iv);if(salt.length!==16||iv.length!==12)throw Error('Copia dañada.');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},await key(pass,salt),decode(box.cipher))));}
 function read(){return JSON.parse(localStorage.getItem(storageKey)||'null');}
 function clear(){localStorage.removeItem(storageKey);}
 function save(box){localStorage.setItem(storageKey,JSON.stringify(box));}
 return {read,clear,save,seal,open,storageKey};
})();
