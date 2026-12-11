# summaries

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Resolved scenes or long histories need compact context. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Summarize committed events, decisions, state changes and open threads.
2. Attach event references and scope.
3. Retain uncertainty.
4. Regenerate on invalidation.
5. Never treat summary as authority.

## Example
A travel summary retains the broken compass and unpaid favor with event IDs.

## Failure mode
Compressing an unresolved accusation into an established confession. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Every material summary claim traces to an event; open questions remain open.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
