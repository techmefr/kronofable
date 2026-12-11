# rules

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An author defines or changes a resolution contract. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. State inputs, authority, preconditions, outcome types and invariants.
2. Distinguish deterministic checks from GM judgment.
3. Version the rule.
4. Provide positive and negative fixtures.

## Example
A timeout means pass unless an agreed defensive fallback applies.

## Failure mode
Leaving timeout behavior to whatever the model chooses. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Equivalent inputs resolve consistently and unknown rule versions fail safely.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
