# live

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
Remote participants share a synchronous session. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Establish authoritative phase and server clock.
2. Authenticate participants before accepting actions.
3. Broadcast public updates and private views separately.
4. Handle reconnect with snapshot and missing events.
5. Fall back to text when voice fails.

## Example
A disconnected player reconnects to the remaining reaction window rather than receiving a new full timer.

## Failure mode
Treating each client's local clock as authoritative. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Clients converge on one version and deadline; reconnect does not duplicate actions or reveal private content.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
