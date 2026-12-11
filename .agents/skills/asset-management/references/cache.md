# cache

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An asset may be reused across requests. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Build identity from asset version, style, relevant generation parameters and rights scope.
2. Isolate private assets.
3. Validate cache hit against current scene.
4. Invalidate revoked or obsolete entries.

## Example
Reuse the same approved guardian portrait within its authorized campaign.

## Failure mode
Returning a private portrait from a different group because prompt text matches. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Equivalent authorized requests hit cache; revoked and cross-scope entries never return.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
