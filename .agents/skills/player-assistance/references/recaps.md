# recaps

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A session resumes or players request a reminder. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Summarize current place, objective, recent consequential changes and immediate choices.
2. Prioritize current state over old summaries.
3. Omit secrets.
4. Keep detail expandable.

## Example
The party returns to a repaired gate and an unpaid favor.

## Failure mode
Repeating a long chronological history while omitting the current objective. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Recap includes the current objective and last meaningful change, with no restricted facts.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
