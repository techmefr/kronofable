# canonical state

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An agent proposes a durable fact or state change. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read current version and authoritative entity IDs.
2. Validate change against rules and visibility.
3. Commit event and state together.
4. Derive summaries afterward.
5. Reject stale writes.

## Example
A repaired door is open in state even if an old summary calls it locked.

## Failure mode
Using a fluent summary to overwrite the latest event. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Replay reproduces the authoritative snapshot; stale or contradictory writes are rejected.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
