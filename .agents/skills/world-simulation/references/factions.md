# factions

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A collective actor responds to a meaningful event. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read faction goal, resources, relationships and known information.
2. Identify affected interests.
3. Propose one credible response.
4. Update commitments and conflicts through events.
5. Avoid simulating unaffected factions.

## Example
A guild withdraws support after its supplies are confiscated.

## Failure mode
Giving every faction immediate omniscient knowledge of a secret action. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Only affected and informed factions respond; resource and relationship changes persist.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Economy and dependency
Represent influence as descriptive standing plus evidence, supply dependencies and commitments, not a universal numeric ranking. When a trade route closes, identify which services depend on it and which alternatives exist; update only affected factions. Distinguish public reputation from internal resources. Example: a paper cooperative loses access to pulp but negotiates a substitute with a reed grower. Acceptance: a blocked supply affects relevant goods, not unrelated factions; a successful negotiation can resolve the dependency.

## Provenance
Original Kronofable design guidance and invented examples. Source decisions for this extension are recorded in the repository references/source-audit.md. See [origin](origin.md). No third-party prose reproduced.
