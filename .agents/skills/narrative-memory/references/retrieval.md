# retrieval

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A turn requires facts beyond current scene state. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Determine relevant entity IDs and query terms.
2. Filter authorized scope first.
3. Combine exact lookup, lexical and optional semantic ranking.
4. Prioritize recent authoritative facts.
5. Bound context and cite sources.

## Example
A player revisits a bakery; retrieve its current owner and last visit rather than every city event.

## Failure mode
Ranking all campaigns together before access filtering. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Relevant exact entity fact is returned; unauthorized items are absent regardless of score.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
