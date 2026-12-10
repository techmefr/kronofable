import {readdir,readFile,access} from 'node:fs/promises';
import {join,dirname,resolve,relative} from 'node:path';
const root=resolve('.agents/skills');let count=0,refs=0;
async function links(file){const content=await readFile(file,'utf8');for(const m of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)){const target=resolve(dirname(file),m[1]);if(relative(root,target).startsWith('..'))throw new Error('Outside skill root');await access(target);}return content;}
await links(join(root,'INDEX.md'));
for(const d of await readdir(root,{withFileTypes:true})){if(!d.isDirectory())continue;const dir=join(root,d.name);const skill=await links(join(dir,'SKILL.md'));if(!skill.startsWith('---\nname: '+d.name+'\n'))throw new Error('Invalid skill name');await links(join(dir,'references/INDEX.md'));count++;for(const f of await readdir(join(dir,'references'))){if(f.endsWith('.md')&&f!=='INDEX.md'){await links(join(dir,'references',f));refs++;}}}
console.log('Validated '+count+' skills and '+refs+' references');
