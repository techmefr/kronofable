import {Session,replay} from './index.ts';
import type {Action,GameEvent,Narrator,State} from '../contracts/index.ts';
import type {LocalMode,LocalSave,LocalStore} from '../memory/local-store.ts';
export class GameError extends Error{readonly code:string;constructor(code:string){super(code);this.code=code;}}
type NarratorFactory=(history:GameEvent[])=>Narrator;
export class LocalGame{
 private readonly initial:State;private readonly store:LocalStore;private readonly factory:NarratorFactory;private readonly callLimit:number;
 private save:LocalSave;private busy=false;
 constructor(initial:State,store:LocalStore,save:LocalSave,factory:NarratorFactory,callLimit:number){
  if(!Number.isSafeInteger(callLimit)||callLimit<0||callLimit>1000)throw Error('Invalid call limit');
  this.initial=structuredClone(initial);this.store=store;this.save=structuredClone(save);this.factory=factory;this.callLimit=callLimit;
 }
 view(){return {state:replay(this.initial,this.save.events),events:structuredClone(this.save.events.slice(-40)),mode:this.save.mode,language:this.save.language,attempts:this.save.attempts,remainingCalls:this.save.mode==='ai'?Math.max(0,this.callLimit-this.save.attempts):null};}
 async submit(input:{id:string;text:string;expectedVersion:number}){
  if(!input||typeof input.id!=='string'||!/^[a-zA-Z0-9-]{1,128}$/.test(input.id)||typeof input.text!=='string'||!input.text.trim()||input.text.length>4000||!Number.isSafeInteger(input.expectedVersion))throw new GameError('INVALID_ACTION');
  const previous=this.save.events.find(e=>e.actionId===input.id);
  if(previous)return {event:structuredClone(previous),game:this.view()};
  if(this.busy)throw new GameError('BUSY');
  const state=replay(this.initial,this.save.events);
  if(state.version!==input.expectedVersion)throw new GameError('STALE');
  if(this.save.mode==='ai'&&this.save.attempts>=this.callLimit)throw new GameError('CALL_LIMIT');
  this.busy=true;
  try{
   if(this.save.mode==='ai'){
    // A failed or interrupted paid request still consumes a reserved attempt.
    const reserved={...this.save,attempts:this.save.attempts+1};
    await this.store.write(reserved);this.save=reserved;
   }
   const session=new Session(this.initial,this.factory(structuredClone(this.save.events)),this.save.events);
   const action:Action={id:input.id,actorId:'player',text:input.text,expectedVersion:input.expectedVersion};
   const event=await session.submit(action);
   const next={...this.save,events:session.events()};
   await this.store.write(next);this.save=next;
   return {event,game:this.view()};
  }finally{this.busy=false;}
 }
}
