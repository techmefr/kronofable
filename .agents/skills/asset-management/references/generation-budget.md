# generation budget

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A paid media generation or retry is proposed. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Count preparations, speculative calls and retries.
2. Reserve maximum cost before dispatch.
3. Enforce image count independently.
4. Reconcile actual usage and preserve conclusion reserve.
5. Degrade gracefully if denied.

## Example
With 29 of 30 image attempts used, reserve one final eligible generation only.

## Failure mode
Retrying failures without recording usage or permitting an over-cap call. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
No dispatch occurs without reservation; retries and failures are accounted for; exhausted quota preserves text play.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
