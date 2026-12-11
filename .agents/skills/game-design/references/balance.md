# balance

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A mechanic or option appears disproportionately dominant. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Identify comparable situations and intended tradeoffs.
2. Measure participation and outcomes.
3. Distinguish strategy from exploit.
4. Propose the smallest rule adjustment.
5. Retest and preserve version history.

## Example
A support action gives allies more options but cannot repeatedly duplicate resources.

## Failure mode
Making every action produce identical results. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Tests show meaningful tradeoffs and no repeatable resource duplication.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
