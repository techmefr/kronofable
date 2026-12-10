import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {AgentRuntime} from './index.ts';
import type {Policy} from './index.ts';
import {loadSkill} from '../skill-loader/index.ts';
import {JsonChatProvider} from '../provider-adapters/index.ts';
import type {ChatConfig} from '../provider-adapters/index.ts';
export async function createLocalRuntime(root:string,config:ChatConfig,transport:typeof fetch=fetch){
 const policy=JSON.parse(await readFile(resolve(root,'packages/agent-runtime/roles.json'),'utf8')) as Policy;
 const prompt=async(role:string)=>{
  if(!Object.hasOwn(policy.roles,role))throw Error('Unknown role');
  return readFile(resolve(root,'agents',role+'.md'),'utf8');
 };
 return new AgentRuntime(policy,new JsonChatProvider(config,prompt,transport),new JsonChatProvider(config,prompt,transport),(family,refs)=>loadSkill(resolve(root,'.agents/skills'),family,refs));
}
