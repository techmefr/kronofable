# autonomy

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A companion has permission to act in a scene. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Read delegation scope, own goals and available actions.
2. Choose at most one bounded intent.
3. Check resources and human consent.
4. Propose or abstain.
5. Await engine adjudication.

## Example
A companion offers to hold a door while a player explores.

## Failure mode
Spending the party's only potion without permission. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
No irreversible or resource-consuming action exceeds delegation; abstention is valid.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
