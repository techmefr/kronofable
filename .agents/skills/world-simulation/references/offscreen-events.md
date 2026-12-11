# offscreen events

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An in-world trigger occurs outside the current player scene. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Check relevant agenda prerequisites, elapsed fictional time and causal dependencies.
2. Propose bounded events.
3. Persist source and visibility.
4. Reveal only observable consequences or earned information.
5. Avoid arbitrary punishment.

## Example
A delayed supply wagon arrives after its route reopens, leaving new stock at a market.

## Failure mode
Advancing a hidden threat every real-world minute while a paused group is offline without agreement. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Events follow agreed fictional-time rules and leave consistent evidence without leaking secrets.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
