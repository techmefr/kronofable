# combos

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Two or more declared intents can interact in one resolution window. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Freeze eligible intents and resource ownership.
2. Identify dependencies.
3. Resolve enabling actions before dependent ones when rules permit.
4. If the enabler fails, apply a predeclared fallback.
5. Attribute consequences to each contributor.

## Example
A scout exposes a hinge while a smith wedges the gate open; the group escapes.

## Failure mode
Charging both characters for the same rope or narrating the second action before the first succeeds. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
A shared resource is consumed at most once; a failed setup does not automatically grant its dependent effect.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
