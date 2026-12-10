export class Round {
 private votes=new Map<string,string>(); private closed=false; private eligible:Set<string>;
 readonly deadline:number;
 constructor(participants:string[],deadline:number){this.deadline=deadline;this.eligible=new Set(participants);if(!this.eligible.size||!Number.isFinite(deadline))throw new Error('Invalid round');}
 submit(player:string,action:string,now:number){if(this.closed||!Number.isFinite(now)||now>=this.deadline)throw new Error('Round closed');if(!this.eligible.has(player)||!action.trim())throw new Error('Invalid action');this.votes.set(player,action);}
 ready(now:number){return this.votes.size===this.eligible.size||now>=this.deadline;}
 resolve(now:number){if(this.closed||!this.ready(now))throw new Error('Round not resolvable');this.closed=true;return [...this.eligible].map(player=>({player,action:this.votes.get(player)??null}));}
}
