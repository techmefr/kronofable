# async

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Participants contribute at different times. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Persist a phase ID, eligible participants, deadline, time zone display and fallback.
2. Accept idempotent submissions without forcing simultaneous presence.
3. Resolve on quorum or deadline.
4. Notify only relevant changes.
5. Provide a scoped recap on return.

## Example
A group has until an announced evening deadline to select a route.

## Failure mode
Resetting the deadline when someone opens the chat or spamming every member for every message. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Late actions follow the published policy, decisions resolve once, and returning participants receive the current state.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
