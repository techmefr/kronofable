import {readFile,writeFile,rename,unlink,mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {randomUUID} from 'node:crypto';
import type {GameEvent,State} from '../contracts/index.ts';
import {replay} from '../engine/index.ts';
export type LocalMode='scripted'|'ai';
export type LocalSave={schema:1;mode:LocalMode;language:'fr'|'en';attempts:number;events:GameEvent[]};
export class LocalStore{
 readonly path:string;
 constructor(path:string){this.path=path;}
 async load(initial:State,mode:LocalMode,language:'fr'|'en'):Promise<LocalSave>{
  let raw:string;
  try{raw=await readFile(this.path,'utf8');}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return {schema:1,mode,language,attempts:0,events:[]};throw e;}
  const save=JSON.parse(raw) as LocalSave;
  if(!save||save.schema!==1||save.mode!==mode||save.language!==language||!Number.isSafeInteger(save.attempts)||save.attempts<0||!Array.isArray(save.events))throw Error('Save incompatible or malformed');
  for(const event of save.events){if(!event||typeof event.actionId!=='string'||typeof event.actorId!=='string'||typeof event.narration!=='string'||!Array.isArray(event.changes))throw Error('Malformed event');}
  replay(initial,save.events);return structuredClone(save);
 }
 async write(save:LocalSave):Promise<void>{
  await mkdir(dirname(this.path),{recursive:true,mode:0o700});
  const tmp=this.path+'.'+randomUUID()+'.tmp';
  try{await writeFile(tmp,JSON.stringify(save,null,2)+'\n',{mode:0o600,flag:'wx'});await rename(tmp,this.path);}
  finally{await unlink(tmp).catch(()=>{});}
 }
}
