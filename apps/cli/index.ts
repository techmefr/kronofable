import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
import {readFile,writeFile,rename} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {Session} from '../../packages/engine/index.ts';
import {initial,scriptedNarrator} from '../../adventures/discovery/index.ts';
import type {GameEvent} from '../../packages/contracts/index.ts';
const path='.kronofable-save.json';let events:GameEvent[]=[];
try{events=JSON.parse(await readFile(path,'utf8'));}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}
const session=new Session(initial,scriptedNarrator,events);
const rl=createInterface({input:stdin,output:stdout});
console.log('Kronofable — scripted offline prototype (no AI calls). Type quit to exit.');
console.log(session.snapshot().facts.objective);
try{while(true){const text=await rl.question('> ');if(text.trim()==='quit')break;if(!text.trim())continue;const e=await session.submit({id:randomUUID(),actorId:'player',text,expectedVersion:session.snapshot().version});const tmp=path+'.tmp';await writeFile(tmp,JSON.stringify(session.events(),null,2),{mode:0o600});await rename(tmp,path);console.log(e.narration);if(session.snapshot().entities.guardian.defeated)break;}}finally{rl.close();}
