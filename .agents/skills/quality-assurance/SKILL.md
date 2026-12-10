---
name: quality-assurance
description: "A claim must be evaluated or an invariant regression tested. Criterion-level evidence and PASS/NEEDS_WORK or test fixture."
metadata:
  version: "0.3.0"
---
# quality-assurance

## When
A claim must be evaluated or an invariant regression tested.

**Skip when**: The task is producing the artifact, not independently assessing it.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| agency | The current task explicitly requires agency | [agency.md](references/agency.md) |
| cost | The current task explicitly requires cost | [cost.md](references/cost.md) |
| latency | The current task explicitly requires latency | [latency.md](references/latency.md) |
| memory evals | The current task explicitly requires memory evals | [memory-evals.md](references/memory-evals.md) |
| secret leakage | The current task explicitly requires secret leakage | [secret-leakage.md](references/secret-leakage.md) |
| simulation | The current task explicitly requires simulation | [simulation.md](references/simulation.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Criterion-level evidence and PASS/NEEDS_WORK or test fixture.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
