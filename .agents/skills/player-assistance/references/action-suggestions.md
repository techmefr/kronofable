# action suggestions

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A player requests options or needs an actionable affordance. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read visible state and objective.
2. Offer two or three distinct feasible actions with tradeoffs when relevant.
3. Explicitly allow free input.
4. Do not choose on behalf of player.

## Example
Inspect the seal, seek cover or speak to the guardian.

## Failure mode
Presenting three buttons as the only legal actions. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Suggested actions are feasible and an unlisted valid action remains accepted.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
