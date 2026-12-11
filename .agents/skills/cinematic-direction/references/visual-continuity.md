# visual continuity

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
New scene imagery follows established visual state. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read location, positions, appearance, time and damage.
2. Select consistent references.
3. Compare proposed composition.
4. Reject contradictions or choose text fallback.

## Example
A torn cloak remains torn in the next scene unless repaired.

## Failure mode
Regenerating an intact cloak and treating the picture as a canonical repair. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Visual assets cannot overwrite state; changes have a corresponding event.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
