# living locations

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Players enter or revisit a place whose state may evolve. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read location history, function, occupants, access and relevant elapsed events.
2. Apply credible changes.
3. Preserve unaffected features.
4. Expose observable evidence.
5. Offer current affordances.

## Example
A previously flooded workshop has dried after a recorded repair but its damaged tools remain.

## Failure mode
Resetting the workshop to its original scene description on each visit. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Revisits reflect committed changes and unchanged constraints; no unexplained reset.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
