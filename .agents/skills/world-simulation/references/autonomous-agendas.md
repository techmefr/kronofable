# autonomous agendas

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
An NPC or faction has an ongoing objective. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define goal, prerequisites, resources, next plausible step and in-world trigger.
2. Evaluate only relevant changes or scheduled milestones.
3. Cancel or adapt steps after intervention.
4. Record observable traces.

## Example
A courier cannot depart after the group closes the only available route.

## Failure mode
Executing an agenda's next step regardless of its failed prerequisite. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Blocking a prerequisite changes or postpones the agenda; no unnecessary continuous model calls.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
