# cost

Status: expanded guidance; behavioral evaluation pending.

## When / boundary
A feature consumes paid provider resources or claims a spending cap. Skip when the decision is already resolved or another rule owns it. This technique proposes or evaluates a result; the engine owns committed state.

## Required inputs
Current authorized snapshot and version, declared intention or committed event, relevant rules and known constraints. If necessary evidence is missing, do not invent it.

## Procedure
1. Record provider, model, price version, units and currency.
2. Compare reservations against every dispatch including failed attempts.
3. Reconcile actual usage separately from estimates.
4. Include cached calls and overhead.
5. Flag unknown values rather than inventing prices.

## Example
A failed image request incurs reported usage; the ledger retains that expense and releases only unused reservation.

## Failure mode
Dividing a theoretical token estimate by a guessed price and labeling it an invoice. This breaks the technique's purpose and must be rejected or explicitly corrected before acceptance.

## Acceptance fixture
Every charged or unresolved attempt is traceable; no dispatch exceeds the enforced reservation policy; unknown usage remains explicitly unreconciled.

## Output / trace
Return the decision, supporting fact or event references, proposed changes (if any), and uncertainty. Evidence missing means unproven, not PASS.

## Provenance
Original Kronofable design guidance and invented examples. See [origin](origin.md). No third-party prose reproduced.
