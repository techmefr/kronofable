# variants

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An adventure needs replayability. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define variable facts and their dependencies before play.
2. Ensure clues remain consistent with each variant.
3. Select and pin one variant per campaign.
4. Keep variants secret as appropriate.
5. Test each ending independently.

## Example
Two suspects have different motives in different preselected versions.

## Failure mode
Changing the culprit halfway through because players guessed correctly. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Variant remains stable across replay; clue chains are valid for every supported variant.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
