const $=id=>document.getElementById(id);
let game=null,submitting=false,pending=null;
const labels={'mountain-pass':'Le col de la montagne','safe-passage':'Le passage libéré'};
function render(next){
 game=next;
 const en=game.language==='en';document.documentElement.lang=en?'en':'fr';
 if(en){document.title='Kronofable | The Sleeping Mountain';document.querySelector('h1').textContent='The Sleeping Mountain';document.querySelector('label').textContent='What do you do?';$('send').textContent='Act';$('hint').textContent='Hint';}
 $('mode').textContent=game.mode==='ai'?(en?'AI mode · external provider':'Mode IA · fournisseur externe'):(en?'Offline scripted demo':'Démonstration scénarisée hors ligne');
 const s=game.state,place=en?s.scene:(labels[s.scene]??s.scene);
 $('scene').textContent=place;$('location').textContent=place;$('objective').textContent=s.facts.objective??'';$('goal').textContent=s.facts.objective??'—';
 $('encounter').textContent=s.entities.guardian?.defeated?(en?'Resolved':'Résolue'):(s.entities.guardian?.label??'—');$('turns').textContent=String(s.version);
 $('facts').replaceChildren();for(const [k,v] of Object.entries(s.facts)){if(k==='objective')continue;const li=document.createElement('li');li.textContent=k==='seal-discovered'&&v==='true'?(en?'Cracked seal discovered':'Sceau fissuré découvert'):k+': '+v;$('facts').append(li);}
 $('budget').textContent=game.remainingCalls===null?'':(en?'Provider attempts remaining: ':'Tentatives IA restantes : ')+game.remainingCalls;
 const transcript=$('transcript');transcript.replaceChildren();if(!game.events.length){const p=document.createElement('p');p.textContent=en?'You reach a mountain pass. Something seems to be watching.':'Vous arrivez devant un col de montagne. Une présence semble vous observer.';transcript.append(p);}
 for(const e of game.events){const p=document.createElement('p');p.textContent=e.narration;transcript.append(p);}
 transcript.scrollTop=transcript.scrollHeight;
 $('send').disabled=submitting||game.remainingCalls===0;
}
async function refresh(){const r=await fetch('/api/game',{cache:'no-store'});if(!r.ok)throw Error('LOAD_FAILED');render(await r.json());}
$('hint').addEventListener('click',()=>{if(!game)return;const found=game.state.facts['seal-discovered']==='true';$('status').textContent=game.language==='en'?(found?'Try interacting with the discovered seal.':'Observe the surroundings or ask the guardian what it wants.'):(found?'Essayez d’interagir avec le sceau découvert.':'Observez les environs ou demandez au gardien ce qu’il veut.');});
$('action-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!game||submitting)return;const text=$('action').value.trim();if(!text)return;
 if(!pending||pending.text!==text)pending={id:crypto.randomUUID(),text,expectedVersion:game.state.version};
 submitting=true;$('send').disabled=true;$('status').textContent=game.language==='en'?'Resolving…':'Résolution…';
 try{
  const r=await fetch('/api/action',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(pending)});const result=await r.json();
  if(!r.ok){if(result.error==='STALE'){pending=null;await refresh();}throw Error(result.error);}
  pending=null;$('action').value='';$('status').textContent='';render(result.game);
 }catch(e){const code=e.message;try{await refresh();}catch{}$('status').textContent=(game?.language==='en'?'Action not confirmed. Retry if needed: ':'Action non confirmée. Réessayez si nécessaire : ')+code;}
 finally{submitting=false;$('send').disabled=!game||game.remainingCalls===0;$('action').focus();}
});
refresh().catch(()=>{$('status').textContent='Impossible de charger la partie.';$('send').disabled=true;});
