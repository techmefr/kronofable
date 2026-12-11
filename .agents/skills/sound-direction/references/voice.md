# voice

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Narration or character dialogue may be spoken. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Choose an approved stable voice profile and language.
2. Preserve pronunciation and intelligibility.
3. Check rights and consent for any likeness.
4. Reserve generation budget if applicable.
5. Provide complete text fallback.

## Example
A fictional guide uses a consistent voice while the same dialogue appears in text.

## Failure mode
Cloning a real person's voice without authorization or changing character voices arbitrarily. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Voice identity is authorized and consistent; all meaningful spoken information is available in text.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
