import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JsonChatProvider} from '../packages/provider-adapters/index.ts';
import {createLocalRuntime} from '../packages/agent-runtime/local.ts';
import {createAgentNarrator,parseProposal,routeIntent} from '../packages/narrative/index.ts';
import {initial} from '../adventures/discovery/index.ts';
import {Session} from '../packages/engine/index.ts';
const config={url:'https://example.invalid/v1/chat/completions',model:'test-model',apiKey:'test-key'};
test('provider sends fresh bounded messages with no tool access',async()=>{
 let body:any;
 const provider=new JsonChatProvider(config,async()=> 'trusted role',async(input,init)=>{
  assert.equal(String(input),config.url);assert.equal(new Headers(init?.headers).get('authorization'),'Bearer test-key');assert.equal(init?.redirect,'error');
  body=JSON.parse(String(init?.body));return new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:'{"status":"PROPOSED","output":{"narration":"Done","changes":[]}}'}}]}));
 });
 await provider.invokeFresh({role:'game-master',context:{action:'inspect'},skills:[]});
 assert.equal(body.messages.length,2);assert.equal(body.tools,undefined);assert.equal(body.stream,false);
 assert.throws(()=>new JsonChatProvider({...config,url:'http://example.invalid'},async()=>''),/HTTPS/);
});
test('GM pipeline loads role and selected skills, then commits through engine',async()=>{
 let sent:any;
 const runtime=await createLocalRuntime(process.cwd(),config,async(_input,init)=>{
  sent=JSON.parse(String(init?.body));
  return new Response(JSON.stringify({choices:[{finish_reason:'stop',message:{content:JSON.stringify({status:'PROPOSED',evidence:[],output:{narration:'Le gardien vous laisse passer.',changes:[{kind:'defeat',entityId:'guardian'}]}})}}]}));
 });
 const session=new Session(initial,createAgentNarrator(runtime));
 await session.submit({id:'turn1',actorId:'player',text:'Je frappe le gardien',expectedVersion:0});
 assert.equal(session.snapshot().entities.guardian.defeated,true);
 assert.match(sent.messages[0].content,/## 1. ROLE/);
 const packet=JSON.parse(sent.messages[1].content);assert.equal(packet.role,'game-master');assert.ok(packet.skills.flat().some((x:any)=>x.path.includes('epic-actions')));
});
test('malformed provider response is rejected; model cannot change mode',async()=>{
 const p=new JsonChatProvider(config,async()=>'',async()=>new Response('not json'));
 await assert.rejects(p.invokeFresh({role:'game-master',context:{},skills:[]}));
 assert.throws(()=>parseProposal({narration:'x',changes:[{kind:'mode',value:'live'}]},initial),/cannot change/);
 assert.throws(()=>parseProposal({narration:'x',changes:[{kind:'defeat',entityId:'unknown'}]},initial),/Unknown entity/);
 assert.ok(routeIntent('aide',initial).some(x=>x.family==='player-assistance'));
});
