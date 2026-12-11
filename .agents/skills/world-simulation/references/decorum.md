# decorum

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A scene includes incidental background activity. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Describe groups, ambient movement and functional context.
2. Track only actors or resources relevant to player decisions.
3. Promote an entity when interaction matters.
4. Preserve consistency after promotion.

## Example
Workers carry crates in the harbor; one becomes a named witness when questioned.

## Failure mode
Creating a full autonomous agent and turn loop for every background worker. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Background population does not cause per-actor simulation; promoted identities persist.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
