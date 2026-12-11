# knowledge boundaries

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Facts are retrieved for a particular character or audience. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Filter campaign and visibility before ranking.
2. Include only known or observed facts.
3. Distinguish truth from belief.
4. Avoid leaking through summaries, hints or metadata.
5. Record source.

## Example
A suspect knows their own alibi but not another suspect's secret confession.

## Failure mode
Returning an inaccessible secret because it is semantically similar to the query. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Cross-character and cross-campaign fixtures return no restricted fact or revealing metadata.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
