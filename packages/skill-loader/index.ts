import {readFile} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export async function loadSkill(root:string,family:string,references:string[]=[]){
 if(!slug.test(family)||references.some(x=>!slug.test(x)))throw new Error('Invalid skill path');
 const dir=resolve(root,family);const paths=['SKILL.md',...new Set(references.map(x=>'references/'+x+'.md'))];
 return Promise.all(paths.map(async path=>({path:relative(root,resolve(dir,path)),content:await readFile(resolve(dir,path),'utf8')})));
}
