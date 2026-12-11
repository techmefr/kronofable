# branching paths

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An author designs alternate routes toward a goal. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Map entry conditions and distinct consequences.
2. Provide multiple ways to obtain essential information.
3. Verify each route can reach a meaningful ending.
4. Preserve differences at convergence.

## Example
A ferry route costs money while a forest route earns an ally.

## Failure mode
Different buttons lead to identical consequences. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Enumerate routes and show at least one distinct persistent consequence per meaningful branch.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
