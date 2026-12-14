import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import {randomUUID} from 'node:crypto';
import {Session} from '../../packages/engine/index.ts';
import {LocalStore} from '../../packages/memory/local-store.ts';
import {initialLastBell,lastBellNarrator,options} from '../../adventures/last-bell/index.ts';
const store=new LocalStore(process.env.KRONOFABLE_ADVENTURE_SAVE??'.kronofable-last-bell.json');
const save=await store.load(initialLastBell,'scripted','fr');
const session=new Session(initialLastBell,lastBellNarrator,save.events);
const rl=createInterface({input:stdin,output:stdout});
console.log('KRONOFABLE — La dernière cloche de Brumel');
if(!save.events.length)console.log('La cloche du soir ne sonne plus. L’eau monte près du marché aux lanternes. Que faites-vous ?');
else console.log('Reprise : '+session.snapshot().facts.objective);
try{while(!session.snapshot().facts.ending){const text=(await rl.question('> ')).trim();if(text==='quitter')break;if(!text)continue;if(text==='aide'){console.log(options(session.snapshot()).join(' · '));continue;}if(text==='journal'){console.log(session.snapshot().facts.objective+' | '+session.snapshot().scene);console.log(Object.entries(session.snapshot().facts).filter(([k,v])=>k!=='objective'&&v==='true').map(([k])=>k).join(', '));continue;}const e=await session.submit({id:randomUUID(),actorId:'player',text,expectedVersion:session.snapshot().version});await store.write({...save,events:session.events()});console.log(e.narration);}}finally{rl.close();}
