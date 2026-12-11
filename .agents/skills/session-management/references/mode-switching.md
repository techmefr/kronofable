# mode switching

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A campaign changes between solo, party, live or asynchronous play. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Require a safe checkpoint or explicit migration of pending intents.
2. Confirm participants and consent.
3. Preserve canonical state and permissions.
4. Recalculate deadlines only under an announced policy.
5. Record mode change and resume view.

## Example
A live group ends at a camp and continues asynchronously the next day.

## Failure mode
Dropping pending votes or granting an AI control of an absent player automatically. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
State and event sequence remain intact; pending decisions are preserved or explicitly closed.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
