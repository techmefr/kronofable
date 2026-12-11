# quest journal

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An objective, clue or unresolved question changes. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read committed events and audience scope.
2. Update objective, discoveries and open questions separately.
3. Mark completed items.
4. Retain relevant source IDs.
5. Never insert GM secrets.

## Example
The journal records a cracked seal and an unresolved question about its purpose.

## Failure mode
Listing a hidden culprit in a shared journal. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Every entry is authorized and traces to a committed discovery or objective.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
