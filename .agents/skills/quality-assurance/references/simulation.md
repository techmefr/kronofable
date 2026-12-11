# simulation

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An authored technique or scenario needs repeatable evaluation. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define pinned initial state, action sequence, provider behavior and acceptance criteria.
2. Run normal, alternative, malformed and interruption cases.
3. Record outcomes and versions.
4. Separate simulated model behavior from real-provider tests and human play.

## Example
Replay a guardian encounter using success, failed negotiation and disconnection fixtures.

## Failure mode
Counting a mocked model's compliant answer as proof that a live model will comply. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Fixtures are reproducible and labeled by evidence type; unresolved behavior remains unproven.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
