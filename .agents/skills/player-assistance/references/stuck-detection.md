# stuck detection

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A player explicitly asks for help or repeatedly cannot progress. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Distinguish intentional deliberation from blocked play.
2. Use observable signals rather than inferred diagnoses.
3. Offer optional recap or hint.
4. Respect decline.
5. Avoid repeated interruptions.

## Example
After repeated requests about where to go, offer the known routes.

## Failure mode
Labeling a silent player as having a disorder. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Help is offered without diagnosis or coercion; declining does not trigger repeated prompts.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
