export type Capability = 'read-context'|'read-evidence'|'read-rules'|'load-skill'|'propose';
export type RolePolicy={capabilities:Capability[];skills:string[];review:'cold'|'producer';maxCalls:number};
export type Policy={version:number;roles:Record<string,RolePolicy>};
export type Request={role:string;context?:unknown;evidence?:unknown;rules?:unknown;skills:{family:string;references:string[]}[]};
export type Trace={role:string;status:'PROPOSED'|'PASS'|'NEEDS_WORK';evidence:string[];output?:unknown};
export type Packet={role:string;context?:unknown;evidence?:unknown;rules?:unknown;skills:unknown[]};
export interface Provider { invokeFresh(packet:Readonly<Packet>):Promise<unknown> }
export type SkillReader=(family:string,references:string[])=>Promise<unknown>;
const validSlug=(s:string)=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
export class AgentRuntime {
 private readonly policy:Policy;private readonly producer:Provider;private readonly judge:Provider;private readonly reader:SkillReader;
 constructor(policy:Policy,producer:Provider,judge:Provider,reader:SkillReader){
  this.policy=structuredClone(policy);this.producer=producer;this.judge=judge;this.reader=reader;
  if(producer===judge)throw new Error('Review adapter must be distinct');
 }
 async run(req:Request):Promise<Trace>{
  const id=req.role;
  if(!validSlug(id)||!Object.hasOwn(this.policy.roles,id))throw new Error('Unknown role');
  const role=this.policy.roles[id],cold=role.review==='cold';
  if(role.maxCalls!==1)throw new Error('Unsupported invocation limit');
  if(cold&&req.context!==undefined)throw new Error('Producer context forbidden for cold review');
  if(!cold&&(req.evidence!==undefined||req.rules!==undefined))throw new Error('Review inputs forbidden for producer');
  if(cold&&(req.evidence===undefined||req.rules===undefined))return {role:id,status:'NEEDS_WORK',evidence:[]};
  if(!cold&&req.context===undefined)throw new Error('Missing context');
  if(req.skills.length>4)throw new Error('Too many skills');
  for(const s of req.skills){
   if(!role.capabilities.includes('load-skill')||!role.skills.includes(s.family)||!validSlug(s.family)||s.references.length>4||s.references.some(x=>!validSlug(x)))throw new Error('Skill denied');
  }
  const packet:Packet={role:id,skills:[]};
  if(cold){
   if(!role.capabilities.includes('read-evidence')||!role.capabilities.includes('read-rules'))throw new Error('Review capability denied');
   packet.evidence=structuredClone(req.evidence);packet.rules=structuredClone(req.rules);
  }else{
   if(!role.capabilities.includes('read-context')||!role.capabilities.includes('propose'))throw new Error('Producer capability denied');
   packet.context=structuredClone(req.context);
  }
  for(const s of req.skills)packet.skills.push(await this.reader(s.family,s.references));
  const result=await (cold?this.judge:this.producer).invokeFresh(structuredClone(packet));
  if(!result||typeof result!=='object')return {role:id,status:'NEEDS_WORK',evidence:[]};
  const r=result as {status?:string;evidence?:unknown;output?:unknown};
  const evidence=Array.isArray(r.evidence)&&r.evidence.every(x=>typeof x==='string'&&x.trim().length>0)?r.evidence as string[]:[];
  if(cold){
   // A model's PASS is a recommendation, not an accepted gate. External evidence verification remains required.
   return {role:id,status:'NEEDS_WORK',evidence,output:{candidateVerdict:r.status==='PASS'&&evidence.length?'PASS':'NEEDS_WORK',requiresIndependentEvidenceVerification:true}};
  }
  if(r.status!=='PROPOSED')return {role:id,status:'NEEDS_WORK',evidence};
  return {role:id,status:'PROPOSED',evidence,output:structuredClone(r.output)};
 }
}
