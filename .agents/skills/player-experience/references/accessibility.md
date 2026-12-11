# accessibility

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A presentation or interaction may create an access barrier. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read explicit preferences.
2. Offer adjustable timing, readable summaries, keyboard access and text equivalents.
3. Preserve challenge goals while changing interaction demands.
4. Test with affected users.

## Example
Extend a reaction window and provide a textual sound cue.

## Failure mode
Inferring a disability from slow responses. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
An equivalent untimed or text route exists where feasible; no diagnosis is inferred.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
