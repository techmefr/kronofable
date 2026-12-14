# solo

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
One human plays with optional AI companions. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Set one human decision owner.
2. Resolve actions without unnecessary group waits.
3. Offer companion assistance only under agreed scope.
4. Maintain persistent state.
5. Provide pause and resume without artificial deadlines.

## Example
A solo detective can request a companion's opinion but chooses the next suspect.

## Failure mode
Requiring a multiplayer vote before every action. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
A valid solo action resolves without quorum; companions do not override the human.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Public audit extension
Uncertainty prompts: distinguish facts already committed (retrieve them), facts knowable by current observation (reveal them), and genuinely unresolved outcomes (use a bounded neutral prompt only when needed). Record any resulting event once and allow the player to choose their response. Acceptance: a known bridge does not disappear on a new oracle result; an undecided encounter may vary without contradicting canon.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.

Public mechanism audit: repository references/public-source-audit.md; original adaptation, no external text imported. Behavioral evaluation pending.
