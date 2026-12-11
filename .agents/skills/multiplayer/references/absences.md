# absences

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A participant disconnects or misses a window. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read agreed absence policy.
2. Preserve identity and resources.
3. Apply minimal fallback.
4. Avoid irreversible discretionary choices.
5. Summarize on return.
6. Allow safe rejoin.

## Example
An absent player remains in cover while the group votes on a route.

## Failure mode
Selling the absent player's equipment to fund a plan. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
No unapproved irreversible action is attributed to the absent player.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
