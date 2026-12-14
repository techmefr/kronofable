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

## Session transitions and optional support
Present location, active goal, salient observable cue and at least one available action. Offer a concise recap on entry and closure, a persistent journal, adjustable or absent timers and optional shared responsibilities. Keep free-form input. Do not infer a diagnosis from player behavior or force a pause or role. Acceptance: a returning player can identify what to do without reading the whole transcript; declining help leaves play unchanged.

## Provenance
Original Kronofable design guidance and invented examples. Source decisions for this extension are recorded in the repository references/source-audit.md. See [origin](origin.md). No third-party prose reproduced.
