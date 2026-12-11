# boss phases

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A major opponent changes tactics after a meaningful event. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. List capabilities and dependencies.
2. Identify triggers observable in the fiction.
3. Resolve the triggering action first.
4. Remove unavailable capabilities and select a plausible remaining tactic.
5. Skip every phase made irrelevant by the outcome.

## Example
A guardian loses its binding seal and immediately stands down, skipping its planned aerial phase.

## Failure mode
Forcing the aerial phase after the guardian has surrendered. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Given a successful surrender, no further hostile phase is emitted; given a broken wing, flight is removed.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
