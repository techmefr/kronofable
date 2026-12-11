# votes

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A group decision requires collective selection. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define eligible voters, options or free proposals, deadline, quorum and tie policy.
2. Accept one current vote per voter.
3. Close once.
4. Record results and apply agreed outcome.

## Example
A route vote allows revision before closure and uses an announced tie rule.

## Failure mode
Counting duplicate messages as multiple votes. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Ineligible or late votes do not count; duplicate updates cannot increase vote total.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
