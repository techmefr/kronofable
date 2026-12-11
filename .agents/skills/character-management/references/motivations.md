# motivations

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An NPC needs a decision or response. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read current desire, fear, boundary, knowledge and resources.
2. Rank plausible actions by motive and cost.
3. Avoid omniscience.
4. Express the selected intent through behavior.

## Example
A shopkeeper closes early to protect a sick relative rather than maximize profit.

## Failure mode
Forcing cooperation simply because it helps the plot. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
The action follows a stated motive and known facts; conflicting incentives are acknowledged.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
