# reuse

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A scene requests an illustration that might already exist. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Compare existing assets against subject, mood, style, continuity and rights.
2. Choose a suitable match if it adds no contradiction.
3. Prefer text fallback over poor match.
4. Request generation only for meaningful novelty.

## Example
Reuse an unchanged tavern interior while generating a unique collapse scene only if justified.

## Failure mode
Generating a new generic tavern at every visit. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
A compatible cached asset causes zero new generation; mismatched state is rejected.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
