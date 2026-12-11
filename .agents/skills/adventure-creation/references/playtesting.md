# playtesting

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An adventure draft is ready for validation. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Pin version and test criteria.
2. Run novice, unexpected-action and inactive-player cases.
3. Collect event traces and timing.
4. Conduct real human play.
5. Distinguish defects from preference feedback.
6. Retest changed cases.

## Example
A tester climbs through a window instead of accepting the planned invitation.

## Failure mode
Marking an adventure proven after reading its outline. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Each claimed criterion has a versioned trace; human-play evidence is separate from simulated runs.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
