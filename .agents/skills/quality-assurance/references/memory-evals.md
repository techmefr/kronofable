# memory evals

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A memory mechanism claims to preserve continuity or enforce scope. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Pin a campaign fixture with temporal changes and conflicting beliefs.
2. Replay and retrieve as distinct viewers.
3. Check exact fact identities, source and visibility.
4. Compare answers before and after restart.
5. Inspect failures independently.

## Example
A bridge is destroyed in session one; after restart a returning character knows its condition only if informed.

## Failure mode
Judging memory solely by a fluent recap. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Current facts survive replay, obsolete facts remain historical, and unauthorized viewers receive no restricted facts.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
