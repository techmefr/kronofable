# ambience

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A scene could benefit from environmental sound. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read scene, tone, accessibility settings and asset rights.
2. Select an appropriate existing ambient bed.
3. Keep narration intelligible.
4. Apply user volume and mute controls.
5. Use silence if no suitable asset exists.

## Example
Soft rain accompanies an inn scene while dialogue remains clear.

## Failure mode
Starting loud battle audio over a quiet conversation or without a mute option. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Sound is optional, licensed, appropriate and does not obscure spoken content.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
