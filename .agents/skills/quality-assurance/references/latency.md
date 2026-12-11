# latency

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A game interaction must meet a responsiveness target. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Define start and end timestamps and clock source.
2. Separate queue, retrieval, model, validation, persistence and delivery time.
3. Measure representative workloads by mode.
4. Report distribution and sample size.
5. Distinguish perceived feedback from completion.

## Example
A server acknowledges an action immediately, then delivers the resolved result after generation.

## Failure mode
Reporting only the fastest cached action as typical response time. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Report p50 and p95 with sample count, workload and time boundaries; failures and timeouts are not silently excluded.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
