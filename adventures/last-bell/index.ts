import type {State,Narrator,Change,Proposal} from '../../packages/contracts/index.ts';
export const initialLastBell:State={campaignId:'last-bell-v1',version:0,mode:'solo',scene:'square',entities:{keeper:{id:'keeper',label:'Alma, gardienne de la cloche',conditions:[],defeated:false},merchant:{id:'merchant',label:'Néran, marchand de grains',conditions:[],defeated:false}},facts:{objective:'Protéger Brumel avant la montée des eaux',water:'0'}};
const locations:Record<string,string>={square:'Place des lanternes',bakery:'Boulangerie',mill:'Moulin',tower:'Tour de la cloche',riverbank:'Berge'};
const descriptions:Record<string,string>={square:'Les lanternes de papier se balancent. Les habitants attendent un signal qui ne vient pas. Une boulangère distribue les derniers pains.',bakery:'Une chaleur douce et une odeur de farine. Ise, la boulangère, garde un registre de livraisons près du comptoir.',mill:'Des sacs de grain entourent une roue immobile. Néran surveille les réserves. Une caisse à outils repose près du mécanisme.',tower:'Un battant de bronze reste immobile. Alma examine une corde détendue, les mains couvertes de poussière.',riverbank:'Des roseaux plient sous le courant. Un canal latéral longe le moulin. Des pierres plates permettent de rejoindre les maisons.'};
const f=(key:string,value='true'):Change=>({kind:'fact',key,value});
const normalized=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/[.!?]+$/,'');
const yes=(s:Readonly<State>,k:string)=>s.facts[k]==='true';
const knows=(s:Readonly<State>)=>['clue-note','clue-mill','clue-bank'].some(k=>yes(s,k));
export function options(s:Readonly<State>):string[]{
 if(s.facts.ending)return [];
 const common=['aller place','aller boulangerie','aller moulin','aller tour','aller berge','abandonner'];
 const specific:Record<string,string[]>={square:['parler habitants','organiser evacuation','rassembler habitants'],bakery:['parler ise','lire registre','aider boulangerie'],mill:['inspecter moulin','prendre outils','parler neran','negocier passage','ouvrir canal','forcer canal'],tower:['inspecter cloche','parler alma','reparer cloche'],riverbank:['inspecter berge','baliser chemin','ouvrir canal','forcer canal']};
 return [...(specific[s.scene]??[]),...common];
}
function outcome(s:Readonly<State>,kind:string,text:string,changes:Change[]):Proposal{
 const ending=kind==='restored'?'Brumel est sauvée et ses services sont préservés.':kind==='evacuated'?'Les habitants sont à l’abri; le moulin et la cloche restent à réparer.':kind==='costly'?'Brumel est protégée, mais le moulin devra être reconstruit.':'Vous quittez Brumel; le danger reste entier.';
 return {narration:text+'\n\n'+ending+'\nFIN — '+(kind==='restored'?'Les lanternes retrouvées':kind==='evacuated'?'Un refuge pour demain':kind==='costly'?'Le prix du courant':'La route continue'),changes:[...changes,f('ending',kind),f('objective',ending)]};
}
export const lastBellNarrator:Narrator={async propose(s,a){
 if(s.facts.ending)return {narration:'Cette histoire est terminée.',changes:[]};
 const t=normalized(a.text);
 const move:Record<string,string>={'aller place':'square','aller boulangerie':'bakery','aller moulin':'mill','aller tour':'tower','aller berge':'riverbank'};
 if(Object.hasOwn(move,t))return {narration:locations[move[t]]+' — '+descriptions[move[t]],changes:s.scene===move[t]?[]:[{kind:'scene',value:move[t]}]};
 if(t==='abandonner')return outcome(s,'withdrawn','Vous prenez la route haute. Les habitants continuent de chercher une solution.',[]);
 let key='',message='',changes:Change[]=[];let advances=true;
 if(s.scene==='square'&&t==='parler habitants'){key='neighbors';message='Les habitants vous indiquent deux besoins : un signal fiable et un passage hors de la zone basse. Ils attendent votre proposition.';advances=false;}
 else if(s.scene==='square'&&t==='rassembler habitants'){key='gathered';message='Vous réunissez les familles près de la place haute. Les voisins s’entraident pour porter les paniers.';}
 else if(s.scene==='square'&&t==='organiser evacuation'){
  if(!yes(s,'gathered')||!yes(s,'safe-route'))return {narration:'Il faut réunir les habitants et repérer un itinéraire sûr depuis la berge. Vous pouvez encore explorer.',changes:[]};
  return outcome(s,'evacuated','Les lanternes deviennent des repères. Les familles suivent votre chemin jusqu’à la colline.',[f('residents-safe')]);
 }
 else if(s.scene==='bakery'&&t==='parler ise'){key='ise-met';message='Ise vous offre une tasse chaude. Elle a vu des livraisons inhabituelles au moulin et vous invite à lire son registre.';advances=false;}
 else if(s.scene==='bakery'&&t==='lire registre'){key='clue-note';message='Le registre montre que des sacs ont été déposés près du canal de décharge. Cette obstruction peut expliquer la montée des eaux.';}
 else if(s.scene==='bakery'&&t==='aider boulangerie'){key='ise-trust';message='Vous mettez les pains à l’abri. Ise promet de nourrir les familles si elles doivent quitter leurs maisons.';changes.push(f('refuge-food'));advances=false;}
 else if(s.scene==='mill'&&t==='inspecter moulin'){key='clue-mill';message='Les marques humides et les sacs déplacés montrent que le canal de décharge a été bouché.';}
 else if(s.scene==='mill'&&t==='prendre outils'){key='tools';message='Vous empruntez une pince et une corde, avec l’accord du marchand.';advances=false;}
 else if(s.scene==='mill'&&t==='parler neran'){key='merchant-met';message='Néran redoute de perdre le grain réservé à l’hiver. Il accepte de discuter d’une solution qui protège ses stocks.';advances=false;}
 else if(s.scene==='mill'&&t==='negocier passage'){
  if(!knows(s))return {narration:'Néran demande pourquoi vous voulez déplacer les sacs. Cherchez une preuve de l’obstruction.',changes:[]};
  key='merchant-help';message='Vous proposez de déplacer les réserves sur la terrasse sèche. Néran accepte et appelle deux voisins.';changes.push(f('grain-protected'));
 }
 else if(['mill','riverbank'].includes(s.scene)&&t==='ouvrir canal'){
  if(!knows(s)||!yes(s,'merchant-help'))return {narration:'Le passage est bloqué par des réserves. Identifiez l’obstruction et obtenez de l’aide, ou choisissez une autre solution.',changes:[]};
  key='channel-open';message='Les sacs sont déplacés. L’eau reprend le canal latéral et la pression baisse.';advances=false;
 }
 else if(['mill','riverbank'].includes(s.scene)&&t==='forcer canal'){
  if(!knows(s))return {narration:'Vous devez d’abord localiser l’obstruction avant de tenter une ouverture d’urgence.',changes:[]};
  if(yes(s,'channel-open'))return {narration:'Le canal est déjà ouvert. Il n’est pas nécessaire de détériorer le moulin.',changes:[]};
  key='channel-open';message='Vous libérez le passage en sacrifiant le mécanisme de la roue. Le courant baisse, mais le moulin est endommagé.';changes.push(f('mill-damaged'));advances=false;
 }
 else if(s.scene==='tower'&&t==='inspecter cloche'){key='bell-inspected';message='La corde a glissé de son attache. Le bronze est intact : une réparation suffit.';advances=false;}
 else if(s.scene==='tower'&&t==='parler alma'){key='keeper-help';message='Alma vous confie qu’elle n’arrive plus à atteindre l’attache seule. Elle vous montre comment sécuriser la corde.';advances=false;}
 else if(s.scene==='tower'&&t==='reparer cloche'){
  if(!yes(s,'bell-inspected')||!(yes(s,'tools')||yes(s,'keeper-help')))return {narration:'Examinez l’attache et trouvez des outils ou demandez l’aide d’Alma.',changes:[]};
  if(!yes(s,'channel-open')&&Number(s.facts.water)>=5)return {narration:'L’eau menace désormais la base de la tour. Libérez le canal avant de poursuivre, ou organisez l’évacuation.',changes:[]};
  key='bell-fixed';message='La corde se tend. Un son grave traverse le village, et les lanternes répondent au loin.';advances=false;
 }
 else if(s.scene==='riverbank'&&t==='inspecter berge'){key='clue-bank';message='Le courant bute sur une masse de sacs dans le canal latéral. Une ouverture contrôlée pourrait soulager le village.';}
 else if(s.scene==='riverbank'&&t==='baliser chemin'){key='safe-route';message='Vous placez des lanternes le long des pierres hautes. Un chemin d’évacuation est prêt.';}
 else return {narration:'Cette action n’est pas reconnue par le scénario hors ligne. Vous restez libre de choisir une autre piste. Tapez aide pour afficher les actions disponibles.',changes:[]};
 if(yes(s,key))return {narration:'Cette action est déjà accomplie; ses conséquences sont conservées.',changes:[]};
 changes.push(f(key));
 let water=Number(s.facts.water);
 if(advances&&!yes(s,'channel-open')){water=Math.min(6,water+1);changes.push(f('water',String(water)));if(water===3)message+=' L’eau atteint les premières marches.';if(water===5)message+=' Une cloche d’alerte manuelle retentit : la zone basse devient dangereuse.';}
 const open=key==='channel-open'||yes(s,'channel-open'),fixed=key==='bell-fixed'||yes(s,'bell-fixed');
 if(open&&fixed){const damaged=yes(s,'mill-damaged')||changes.some(c=>c.kind==='fact'&&c.key==='mill-damaged');return outcome(s,damaged?'costly':'restored',message+' Les voisins rejoignent la place en sécurité.',[...changes,f('residents-safe')]);}
 return {narration:message,changes};
}};
