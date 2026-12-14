# Behavioral evaluation coverage

Evidence levels: E0 authored guidance, E1 deterministic fixture or mock, E2 credentialed live model with independently inspected trace, E3 observed human play. E1 is not proof of model quality. No role is Proven based on these tests.

## Executable coverage
- tests/behavioral-evals.test.ts: eight deterministic fixtures covering agency, decisive non-HP resolution, proposal boundaries, retrieval visibility, event order, assistance routing, absence handling and reservation limits.
- tests/last-bell.test.ts: nine scenario fixtures covering three independent clue routes, peaceful, evacuation, costly and withdrawal outcomes, repeat safety, unearned resolution and ordinary kindness.
- Existing provider/agent-runtime tests check packet construction and fail-closed review behavior.

## Remaining evaluations
The 122 acceptance descriptions are not all executable. Each family needs representative positive, negative and adversarial inputs, explicit expected outcomes and evidence links. The 16 role prompts require real-provider runs and a separate reviewer. Run live evaluations only with approved endpoint and explicit budget; do not send private source documents.

For a real playtest record version, mode, consent, scenario, elapsed time, actions, event IDs, observed problems and costs. Preserve anonymous evidence only. A model's own PASS is not a completion gate. No paid call or human play is claimed here.
