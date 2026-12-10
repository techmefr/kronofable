import type {State,Narrator} from '../../packages/contracts/index.ts';
export const initial:State={campaignId:'local-demo',version:0,mode:'solo',scene:'mountain-pass',entities:{guardian:{id:'guardian',label:'Ancient guardian',conditions:[],defeated:false}},facts:{objective:'Find a safe passage through the mountain'}};
export const scriptedNarrator:Narrator={async propose(state,action){
 const t=action.text.toLowerCase();
 if(state.entities.guardian.defeated)return {narration:'The mountain is quiet. Your passage is safe.',changes:[]};
 if(/observe|look|inspect/.test(t))return {narration:'In an amber reflection, your silhouette moves closer. The surface blinks. A cracked stone seal lies beneath the guardian’s claw.',changes:[{kind:'fact',key:'seal-discovered',value:'true'}]};
 if(/seal|negotiate|speak/.test(t)&&state.facts['seal-discovered']==='true')return {narration:'You appeal to the guardian and restore its seal. The immense creature bows and clears the passage.',changes:[{kind:'defeat',entityId:'guardian'},{kind:'fact',key:'objective',value:'Passage secured'},{kind:'scene',value:'safe-passage'}]};
 if(/dodge|hide/.test(t))return {narration:'You find cover behind a ridge. The guardian watches without approaching.',changes:[{kind:'fact',key:'position',value:'cover'}]};
 return {narration:'The guardian stirs. You can observe the surroundings, seek cover or try speaking. Other actions require a real narrator adapter.',changes:[]};
}};
