# geography

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A setting requires meaningful spatial relationships. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define locations, routes, barriers, travel assumptions and dependencies.
2. Distinguish established measurements from estimates.
3. Check routes against scene actions and time.
4. Record changes through events.

## Example
A flooded ford redirects travelers toward a longer mountain path.

## Failure mode
Moving a town closer whenever the plot requires a convenient arrival. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Travel and route consequences remain consistent with the versioned geography.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
