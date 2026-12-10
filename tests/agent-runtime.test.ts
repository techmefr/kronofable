import {test} from 'node:test';
import assert from 'node:assert/strict';
import {AgentRuntime} from '../packages/agent-runtime/index.ts';
import type {Policy,Packet} from '../packages/agent-runtime/index.ts';
const policy:Policy={version:1,roles:{gm:{capabilities:['read-context','load-skill','propose'],skills:['combat'],review:'producer',maxCalls:1},judge:{capabilities:['read-evidence','read-rules','load-skill'],skills:['quality-assurance'],review:'cold',maxCalls:1}}};
function make(){const packets:Packet[]=[];const producer={async invokeFresh(p:Packet){packets.push(p);return {status:'PROPOSED',output:{}};}};
const judge={async invokeFresh(p:Packet){packets.push(p);return {status:'PASS',evidence:['event:1']};}};
return {packets,runtime:new AgentRuntime(policy,producer,judge,async(f,r)=>({f,r}))};}
test('producer loads only granted skills and cannot self-certify',async()=>{const {runtime,packets}=make();assert.equal((await runtime.run({role:'gm',context:{scene:'test'},skills:[{family:'combat',references:['epic-actions']}]})).status,'PROPOSED');assert.equal(packets.length,1);await assert.rejects(runtime.run({role:'gm',context:{},skills:[{family:'quality-assurance',references:[]}]}),/denied/);});
test('cold review rejects producer context and missing evidence',async()=>{const {runtime,packets}=make();await assert.rejects(runtime.run({role:'judge',context:{},skills:[]}),/forbidden/);assert.equal((await runtime.run({role:'judge',skills:[]})).status,'NEEDS_WORK');assert.equal(packets.length,0);});
test('unverified candidate PASS cannot pass gate',async()=>{const {runtime,packets}=make();const result=await runtime.run({role:'judge',evidence:{event:1},rules:['continuity'],skills:[]});assert.equal(result.status,'NEEDS_WORK');assert.equal(packets[0].context,undefined);});
