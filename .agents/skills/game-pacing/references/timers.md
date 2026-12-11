# timers

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A timed choice or reaction window opens. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Select configurable duration by phase and mode.
2. Communicate server deadline and fallback.
3. Offer accessibility adjustment before activation.
4. Resolve early when all eligible actors finish.
5. Persist deadline and closure.

## Example
A reaction window closes early after every eligible player submits.

## Failure mode
Restarting a timer on reconnect without explicit policy. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
The authoritative deadline survives reconnect and is not extended silently.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
