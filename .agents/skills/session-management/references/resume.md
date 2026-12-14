# resume

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A player or server restarts a campaign. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Load the committed snapshot or replay authoritative events.
2. Restore pending phase, deadlines and eligible participants.
3. Apply expired fallbacks once.
4. Deliver a current recap.
5. Reject stale or duplicate submissions.

## Example
A player returns after a gate was opened and sees it open without replaying the opening action.

## Failure mode
Re-running the last successful action as part of restoration. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Restored state equals committed state; no extra event or charge is produced by resume.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Public audit extension
Preference continuity: offer a recap and the option to revise pacing, boundaries or accessibility preferences after a break; do not infer diagnoses or expose one player's private preferences to others. Acceptance: declining the recap or changing a timer preference causes no fictional punishment.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.

Public mechanism audit: repository references/public-source-audit.md; original adaptation, no external text imported. Behavioral evaluation pending.
