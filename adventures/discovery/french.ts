import type {Narrator,State} from '../../packages/contracts/index.ts';
import {initial} from './index.ts';
export const initialFr:State={...structuredClone(initial),facts:{objective:'Trouver un passage sûr à travers la montagne'},entities:{guardian:{id:'guardian',label:'Gardien antique',conditions:[],defeated:false}}};
export const scriptedNarratorFr:Narrator={async propose(state,action){
 const t=action.text.toLowerCase();
 if(state.entities.guardian.defeated)return {narration:'La montagne est silencieuse. Le passage est libre.',changes:[]};
 if(/observe|regard|inspect|examine|look/.test(t))return {narration:'Dans un reflet ambré, votre silhouette grandit. La surface cligne. Sous la griffe du gardien, un sceau de pierre est fissuré.',changes:[{kind:'fact',key:'seal-discovered',value:'true'}]};
 if(/sceau|seal|négoci|negoci|parle|répar|repar/.test(t)&&state.facts['seal-discovered']==='true')return {narration:'Vous restaurez le sceau. La créature incline son immense tête, puis libère le passage.',changes:[{kind:'defeat',entityId:'guardian'},{kind:'fact',key:'objective',value:'Passage sécurisé'},{kind:'scene',value:'safe-passage'}]};
 if(/esquiv|cach|abri|dodge|hide/.test(t))return {narration:'Vous trouvez un abri derrière une crête rocheuse. Le gardien vous observe sans avancer.',changes:[{kind:'fact',key:'position',value:'cover'}]};
 return {narration:'Le gardien remue. Vous pouvez observer, vous mettre à couvert ou lui parler. Ce mode hors ligne utilise un scénario limité.',changes:[]};
}};
