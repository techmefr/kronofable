import type { State, Action, Proposal, GameEvent, Change, Narrator } from '../contracts/index.ts';
const own = (o:object,k:string) => Object.hasOwn(o,k);
function safeKey(k:string){ return typeof k==='string' && k.length>0 && k.length<=128 && !['__proto__','constructor','prototype'].includes(k); }
export function apply(state:State,change:Change):State {
 const s=structuredClone(state);
 if(!change || typeof change!=='object') throw new Error('Invalid change');
 switch(change.kind){
 case 'condition': case 'defeat': {
  if(!safeKey(change.entityId)||!own(s.entities,change.entityId))throw new Error('Unknown entity');
  const e=s.entities[change.entityId];
  if(change.kind==='defeat')e.defeated=true;
  else {if(typeof change.value!=='string'||!change.value.trim()||change.value.length>200)throw new Error('Invalid condition'); if(!e.conditions.includes(change.value))e.conditions.push(change.value);}
  break;
 }
 case 'fact': if(!safeKey(change.key)||typeof change.value!=='string'||change.value.length>2000)throw new Error('Invalid fact'); s.facts[change.key]=change.value;break;
 case 'scene': if(typeof change.value!=='string'||!change.value.trim()||change.value.length>200)throw new Error('Invalid scene');s.scene=change.value;break;
 case 'mode': if(!['solo','party','live','async'].includes(change.value))throw new Error('Invalid mode');s.mode=change.value;break;
 default: throw new Error('Unknown change');
 }
 return s;
}
export function replay(initial:State,events:GameEvent[]):State{
 let state=structuredClone(initial);const ids=new Set<string>();
 for(const e of events){if(e.version!==state.version+1||ids.has(e.actionId))throw new Error('Invalid event sequence'); for(const c of e.changes)state=apply(state,c);state.version=e.version;ids.add(e.actionId);}
 return state;
}
export class Session {
 private state:State; private history:GameEvent[]; private busy=false; private readonly narrator:Narrator;
 constructor(initial:State,narrator:Narrator,events:GameEvent[]=[]){this.narrator=narrator;this.history=structuredClone(events);this.state=replay(initial,this.history);}
 snapshot(){return structuredClone(this.state);}
 events(){return structuredClone(this.history);}
 async submit(action:Action):Promise<GameEvent>{
  if(!safeKey(action.id)||!safeKey(action.actorId)||typeof action.text!=='string'||!action.text.trim()||action.text.length>4000)throw new Error('Invalid action');
  const previous=this.history.find(e=>e.actionId===action.id);
  if(previous){if(previous.actorId!==action.actorId)throw new Error('Action ID collision');return structuredClone(previous);}
  if(this.busy)throw new Error('Session busy'); if(action.expectedVersion!==this.state.version)throw new Error('Stale action');
  this.busy=true;
  try{
   const proposal:Proposal=await this.narrator.propose(this.snapshot(),structuredClone(action));
   if(!proposal||typeof proposal.narration!=='string'||!proposal.narration.trim()||proposal.narration.length>10000||!Array.isArray(proposal.changes)||proposal.changes.length>20)throw new Error('Invalid proposal');
   let next=this.snapshot();for(const change of proposal.changes)next=apply(next,change);
   const event:GameEvent={actionId:action.id,actorId:action.actorId,version:next.version+1,narration:proposal.narration,changes:structuredClone(proposal.changes)};
   next.version=event.version;this.state=next;this.history.push(event);return structuredClone(event);
  }finally{this.busy=false;}
 }
}
