import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
const root='.agents/skills';
const headings=['When / boundary','Required inputs','Procedure','Example','Failure mode','Acceptance fixture','Output / trace','Provenance'];
let families=0,count=0;
for(const entry of await readdir(root,{withFileTypes:true})){
 if(!entry.isDirectory())continue;
 const dir=join(root,entry.name,'references');families++;
 const origin=await readFile(join(dir,'origin.md'),'utf8');
 if(!origin.includes('behavioral evaluation pending'))throw Error('Missing maturity: '+entry.name);
 for(const name of await readdir(dir)){
  if(!name.endsWith('.md')||['INDEX.md','origin.md'].includes(name))continue;
  const path=join(dir,name),doc=await readFile(path,'utf8');let previous=-1;
  for(const heading of headings){const at=doc.indexOf('## '+heading+'\n');if(at<=previous)throw Error('Missing or unordered section '+heading+' in '+path);previous=at;}
  const procedure=doc.split('## Procedure\n')[1].split('\n## ')[0];
  if(!/^1\. /m.test(procedure)||!/^2\. /m.test(procedure))throw Error('Missing ordered procedure: '+path);
  count++;
 }
}
if(families!==21||count!==122)throw Error('Unexpected catalog size: '+families+'/'+count);
console.log('Validated expanded reference structure: '+families+' families, '+count+' techniques; behavioral proof not assessed.');
