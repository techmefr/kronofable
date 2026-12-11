# contradiction detection

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A candidate fact conflicts with stored evidence. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Find exact entity and temporal scope.
2. Distinguish changed facts from contradictions.
3. Locate supporting event IDs.
4. Reject unsupported replacement or propose explicit reconciliation.
5. Retain uncertainty.

## Example
A witness claims the door was closed at noon, but it opened at dusk; both can coexist.

## Failure mode
Deleting an earlier fact without checking time or source. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Contradiction reports identify both claims and sources; legitimate temporal changes remain valid.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
