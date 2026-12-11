# squads

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Several minor opponents share a coherent role. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Represent group position, capability, objective and morale.
2. Resolve changes to the group rather than per-member bookkeeping.
3. Split only when individual action matters.
4. Preserve credible remaining membership.

## Example
Three guards form one blocking group; a bribe splits off a named guard.

## Failure mode
Maintaining a hidden turn and health bar for every guard despite aggregate modeling. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
One aggregate action per relevant group; splitting preserves identity and avoids duplicate actors.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
