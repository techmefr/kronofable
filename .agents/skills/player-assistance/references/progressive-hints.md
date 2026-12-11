# progressive hints

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A player asks for help with a challenge. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Start with known objective and relevant observation.
2. Escalate to a concrete next step only if useful or requested.
3. Avoid secret disclosure beyond earned knowledge.
4. Keep help free and optional.

## Example
Recall a discovered seal before suggesting examining its crack.

## Failure mode
Revealing the entire mystery on the first hint request. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
First hint uses known facts; deeper hints follow explicit request or agreed accessibility preference.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
