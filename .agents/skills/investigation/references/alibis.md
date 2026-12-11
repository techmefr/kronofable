# alibis

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A claim about presence at a time is examined. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Record claimant, interval, place and corroborating source.
2. Distinguish claim from verified fact.
3. Compare travel feasibility and timeline.
4. Preserve uncertainty.
5. Disclose evidence only when discovered.

## Example
A witness claims to be at the bakery, but the receipt only verifies one moment.

## Failure mode
Treating an unverified statement as proof of innocence. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Claim and evidence remain separate; contradictions identify precise interval and source.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
