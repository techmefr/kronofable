export type Memory = {campaignId:string; text:string; visibility:'public'|'gm'|`character:${string}`; sequence:number};
export function retrieve(memories:Memory[],campaignId:string,viewer:'gm'|`character:${string}`,query:string,limit=5){
 const terms=query.toLowerCase().split(/\W+/).filter(Boolean);
 return memories.filter(m=>m.campaignId===campaignId&&(viewer==='gm'||m.visibility==='public'||m.visibility===viewer)).map(m=>({m,score:terms.filter(t=>m.text.toLowerCase().includes(t)).length})).sort((a,b)=>b.score-a.score||b.m.sequence-a.m.sequence).slice(0,Math.max(0,limit)).map(x=>structuredClone(x.m));
}
