export class Budget {
 private pending=new Map<string,{micros:number;images:number}>();
 private used=0;private images=0;
 readonly limitMicros:number; readonly imageLimit:number;
 constructor(limitMicros:number,imageLimit=30){this.limitMicros=limitMicros;this.imageLimit=imageLimit;if(!Number.isSafeInteger(limitMicros)||limitMicros<0||!Number.isSafeInteger(imageLimit)||imageLimit<0)throw new Error('Invalid limits');}
 reserve(id:string,micros:number,images=0){
  if(!id||this.pending.has(id)||!Number.isSafeInteger(micros)||micros<0||!Number.isSafeInteger(images)||images<0)throw new Error('Invalid reservation');
  const p=[...this.pending.values()];if(this.used+p.reduce((s,x)=>s+x.micros,0)+micros>this.limitMicros||this.images+p.reduce((s,x)=>s+x.images,0)+images>this.imageLimit)throw new Error('Budget exceeded');
  this.pending.set(id,{micros,images});
 }
 settle(id:string,actualMicros:number,actualImages=0){
  const r=this.pending.get(id);if(!r||!Number.isSafeInteger(actualMicros)||actualMicros<0||actualMicros>r.micros||!Number.isSafeInteger(actualImages)||actualImages<0||actualImages>r.images)throw new Error('Invalid settlement');
  this.pending.delete(id);this.used+=actualMicros;this.images+=actualImages;
 }
 cancel(id:string){if(!this.pending.delete(id))throw new Error('Unknown reservation');}
 snapshot(){return {usedMicros:this.used,images:this.images,reservedMicros:[...this.pending.values()].reduce((s,x)=>s+x.micros,0)};}
}
