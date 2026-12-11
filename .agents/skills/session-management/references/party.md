# party

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Players share a physical screen and use individual devices. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Separate public presentation from per-player views.
2. Establish pairing and identity.
3. Send actions from personal controls.
4. Synchronize the shared phase.
5. Avoid displaying private choices on the shared screen.

## Example
A secret ballot is submitted from phones while the television displays only the deadline.

## Failure mode
Showing an individual's hidden choice on the television before resolution. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Shared display contains public data only; individual actions are attributed to the correct participant.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
