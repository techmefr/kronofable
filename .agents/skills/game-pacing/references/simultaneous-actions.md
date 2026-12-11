# simultaneous actions

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Multiple participants act within one window. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Freeze a state version and eligible actors.
2. Collect one intent per participant under policy.
3. Resolve dependencies and conflicts deterministically.
4. Commit ordered consequences once.
5. Expose resulting state.

## Example
Two players brace a door while another crosses.

## Failure mode
Resolving the first received message against a different state than the rest. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Identical intent sets produce equivalent ordering; no duplicate resource use.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
