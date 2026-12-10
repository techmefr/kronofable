import {readFile,readdir,access} from 'node:fs/promises';
const policy=JSON.parse(await readFile('packages/agent-runtime/roles.json','utf8'));
const headings=['ROLE','MEMORY','LOOP','TOOLS & SCOPE','GUARDRAILS','FRESH-CONTEXT REVIEW','TRACE'];
const actual=(await readdir('agents')).filter(x=>x.endsWith('.md')&&x!=='INDEX.md').map(x=>x.slice(0,-3)).sort();
if(JSON.stringify(actual)!==JSON.stringify(Object.keys(policy.roles).sort()))throw Error('Role manifest mismatch');
for(const role of actual){
 const doc=await readFile('agents/'+role+'.md','utf8');
 if(!doc.startsWith('---\nname: '+role+'\n'))throw Error('Invalid frontmatter '+role);
 let previous=-1;
 headings.forEach((h,i)=>{const at=doc.indexOf('## '+(i+1)+'. '+h+'\n');if(at<=previous)throw Error('Missing or unordered heading '+role+' '+h);previous=at;});
 for(const guard of ['ALWAYS','ASK','NEVER'])if(!doc.includes('**'+guard+'**:'))throw Error('Missing guardrail '+role);
 const p=policy.roles[role];if(p.maxCalls!==1)throw Error('Invalid call bound');
 if(p.review==='cold'&&(p.capabilities.includes('propose')||p.capabilities.includes('read-context')))throw Error('Cold role has producer capability');
 for(const s of p.skills){await access('.agents/skills/'+s+'/SKILL.md');await access('.agents/skills/'+s+'/references/origin.md');}
}
console.log('Validated '+actual.length+' role contracts and skill permissions');
