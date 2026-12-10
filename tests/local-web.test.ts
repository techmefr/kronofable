import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {once} from 'node:events';
import {LocalStore} from '../packages/memory/local-store.ts';
import {LocalGame} from '../packages/engine/local-game.ts';
import {initialFr,scriptedNarratorFr} from '../adventures/discovery/french.ts';
import {createLocalServer} from '../apps/api/server.ts';
test('local HTTP game saves and resumes a completed encounter',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'kronofable-'));
 const store=new LocalStore(join(dir,'save.json'));
 const game=new LocalGame(initialFr,store,await store.load(initialFr,'scripted','fr'),()=>scriptedNarratorFr,20);
 const server=createLocalServer(game,resolve('apps/web'));server.listen(0,'127.0.0.1');await once(server,'listening');
 try{
  const addr=server.address();if(!addr||typeof addr==='string')throw Error('No address');
  const origin='http://127.0.0.1:'+addr.port;
  const post=(payload:unknown,host=origin)=>fetch(origin+'/api/action',{method:'POST',headers:{'content-type':'application/json',origin:host},body:JSON.stringify(payload)});
  assert.equal((await fetch(origin+'/')).status,200);
  assert.equal((await post({id:'a',text:'observer',expectedVersion:0},'https://evil.invalid')).status,403);
  const a=await post({id:'a',text:'observer',expectedVersion:0});assert.equal(a.status,200);assert.equal((await a.json()).game.state.version,1);
  const b=await post({id:'b',text:'réparer le sceau',expectedVersion:1});assert.equal(b.status,200);assert.equal((await b.json()).game.state.entities.guardian.defeated,true);
  assert.equal((await post({id:'b',text:'réparer le sceau',expectedVersion:1})).status,200);
  assert.equal((await post({id:'c',text:'observer',expectedVersion:0})).status,409);
  const loaded=await store.load(initialFr,'scripted','fr');assert.equal(loaded.events.length,2);
  assert.equal(new LocalGame(initialFr,store,loaded,()=>scriptedNarratorFr,20).view().state.entities.guardian.defeated,true);
 }finally{server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));await rm(dir,{recursive:true,force:true});}
});
test('failed AI call consumes durable attempt, not a game event',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'kronofable-'));try{
  const store=new LocalStore(join(dir,'save.json'));let calls=0;
  const game=new LocalGame(initialFr,store,await store.load(initialFr,'ai','fr'),()=>({async propose(){calls++;throw Error('Provider failed');}}),1);
  await assert.rejects(game.submit({id:'a',text:'observer',expectedVersion:0}),/Provider failed/);
  const saved=await store.load(initialFr,'ai','fr');assert.equal(saved.attempts,1);assert.equal(saved.events.length,0);
  await assert.rejects(game.submit({id:'b',text:'observer',expectedVersion:0}),/CALL_LIMIT/);assert.equal(calls,1);
 }finally{await rm(dir,{recursive:true,force:true});}
});
