# conflicts

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Player intentions are incompatible. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Identify conflicting effects and shared rules.
2. Clarify only necessary ambiguity.
3. Apply agreed consent or priority policy.
4. Offer alternative intents.
5. Record outcome without coercion.

## Example
Two players disagree about opening a gate; resolve by agreed vote.

## Failure mode
Automatically forcing player-versus-player combat. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
The conflict follows the agreed policy and both intentions remain represented.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
