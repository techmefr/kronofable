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

## Public audit extension
Contextual traits: cite the established trait, explain its relevance to the declared action, and change an available approach or consequence only when the fiction supports it. A trait is not an automatic bonus or permission to override an absolute rule. Acceptance: a trusted courier can request access from a familiar contact but cannot automatically bypass an unrelated locked gate.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.

Public mechanism audit: repository references/public-source-audit.md; original adaptation, no external text imported. Behavioral evaluation pending.
