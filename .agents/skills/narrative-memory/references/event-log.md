# event log

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A validated action changes campaign state. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Assign campaign, sequence, action ID, actor, visibility and causal references.
2. Append atomically with state.
3. Reject duplicate IDs or stale version.
4. Replay in order.

## Example
A lost key is recorded once when the action is retried after reconnect.

## Failure mode
Appending the same purchase twice because delivery was retried. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Identical retries yield one event; replay matches snapshot; out-of-order versions fail.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
