# perspective

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Presentation may use a character viewpoint or audience-only view. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define viewpoint owner and allowed information.
2. Separate audience disclosure from character knowledge.
3. Label transitions.
4. Avoid granting mechanical access to audience-only facts.

## Example
A permitted cutaway shows a messenger leaving, but characters must still discover the message.

## Failure mode
Adding a cutaway secret to every character's quest journal. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Audience-only facts never become character knowledge without an in-world source.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
