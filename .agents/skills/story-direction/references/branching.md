# branching

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A consequential decision creates alternative narrative directions. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Identify distinct world-state consequences rather than cosmetic options.
2. Define reachable next situations.
3. Preserve facts and relationships from the selected branch.
4. Allow unexpected feasible routes.
5. Converge only causally.

## Example
Helping a merchant earns transport while refusing leaves a debt unresolved.

## Failure mode
Resetting all branch outcomes before the next scene. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
At least one material consequence differs between branches and survives later scenes.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
