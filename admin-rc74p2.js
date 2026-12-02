/* Only the owner can change membership; Supabase RPC enforces all authorization. */
(()=>{
 const profile=$('profile-dialog'); if(!profile)return;
 const panel=el('section',null,'reference-panel');panel.id='dg74p2-admin';
 const status=el('p','Consulta tus permisos de IA.','plus-note');status.setAttribute('role','status');
 const identity=el('p','');identity.style.overflowWrap='anywhere';
 const admin=el('div');admin.hidden=true;
 const list=el('div');const label=el('label','ID de usuario autorizado (UUID)');const input=document.createElement('input');input.type='text';input.maxLength=36;input.autocomplete='off';input.placeholder='xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';label.append(input);
 const button=(text,fn,cls='full')=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b;};
 const ctx=()=>({id:user?.id,epoch});const same=s=>!!s.id&&user?.id===s.id&&epoch===s.epoch&&profile.open;
 let pending=false;
 async function change(id,allow){const s=ctx();if(pending||!same(s))return;if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)){status.textContent='ID inválido.';return;}if(!await dgConfirm(allow?'Autorizar esta cuenta a usar la IA de tu PC. No compartirá tu colección.':'Revocar acceso y cancelar solicitudes activas de esta cuenta.',{title:'Permisos de IA',accept:allow?'Autorizar':'Revocar',danger:!allow})||!same(s))return;pending=true;try{const {error}=await db.rpc('dg74p2_member',{p_user:id,p_allow:allow});if(!same(s))return;if(error){status.textContent='No se pudo cambiar el permiso. Verifica el ID y tu autorización.';return;}input.value='';await reload();}finally{pending=false;}}
 async function reload(){const s=ctx();if(!same(s))return;admin.hidden=true;list.replaceChildren();identity.textContent='Tu ID de usuario: '+s.id;try{const {data,error}=await db.rpc('dg74p2_status');if(!same(s))return;if(error)throw Error();status.textContent=data.admin?'Administrador · autoriza únicamente cuentas de confianza.':data.allowed?'Tu cuenta tiene acceso a la IA compartida.':'Tu cuenta no tiene acceso. Comparte solo tu ID con el administrador.';if(!data.admin)return;const m=await db.rpc('dg74p2_members_list');if(!same(s))return;if(m.error)throw Error();admin.hidden=false;for(const member of m.data||[]){const card=el('div',null,'reference-panel');const id=el('p',member.id);id.style.overflowWrap='anywhere';card.append(id,button('Revocar acceso',()=>change(member.id,false)));list.append(card);}if(!list.children.length)list.append(el('p','No hay otras cuentas autorizadas.','plus-note'));}catch(e){if(same(s))status.textContent='No se pudo consultar permisos. Comprueba la migración RC7.4 P2.';}}
 admin.append(el('h4','Administración de IA compartida'),el('p','Sin máximo fijo de cuentas autorizadas. Una solicitud activa por usuario; sin cupo por hora ni por día. Autoriza solo a quienes deban usar la IA.','plus-note'),label,button('Autorizar cuenta',()=>change(input.value.trim(),true),'primary full'),list);
 panel.append(el('h3','Acceso a IA remota'),identity,button('Consultar permisos de IA',reload),status,admin);$('logout').before(panel);
 profile.addEventListener('close',()=>{admin.hidden=true;identity.textContent='';list.replaceChildren();input.value='';status.textContent='Consulta tus permisos de IA.';});
 $('profile').addEventListener('click',()=>{if(profile.open)reload();else setTimeout(reload,0);});
})();
