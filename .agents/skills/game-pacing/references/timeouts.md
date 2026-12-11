# timeouts

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An action window expires. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read server deadline and agreed fallback.
2. Reject late inputs.
3. Apply pass or pre-agreed defense exactly once.
4. Record absence and resolution.
5. Resume next phase without punitive invention.

## Example
An inactive participant passes while others resolve their actions.

## Failure mode
Inventing a dangerous action for an absent participant. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
At deadline the fallback occurs once; late retries do not duplicate consequences.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
