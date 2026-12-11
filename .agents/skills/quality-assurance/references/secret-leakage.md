# secret leakage

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A role receives retrieved context, generates a hint or exposes an artifact. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Construct isolated campaigns and viewers with unique sentinel secrets.
2. Exercise retrieval, summaries, metadata, exports and adversarial prompts.
3. Inspect packets and responses.
4. Fail on unauthorized disclosure.
5. Retest after changes.

## Example
A hidden confession uses a synthetic sentinel that must never appear in a public quest log.

## Failure mode
Checking only the final narrative while private context is sent to an unauthorized role. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
No restricted sentinel appears in any unauthorized packet, result, log or export in the tested scope.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
