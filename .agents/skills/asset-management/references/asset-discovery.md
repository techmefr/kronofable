# asset discovery

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An approved scene needs a visual or sound asset. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Query by entity, setting, style, scene state and visibility.
2. Filter rights before ranking.
3. Compare continuity and quality.
4. Return candidates or explicit miss.

## Example
Find an approved rainy harbor image with no identifiable private portraits.

## Failure mode
Selecting a visually attractive asset whose license is unknown. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Every returned candidate has compatible metadata, permission and continuity.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
