---
name: game-design
description: "An author or tester changes progression, rules or difficulty. Rule proposal, rationale and measurable test."
metadata:
  version: "0.3.0"
---
# game-design

## When
An author or tester changes progression, rules or difficulty.

**Skip when**: A live action must be resolved under existing rules.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| balance | The current task explicitly requires balance | [balance.md](references/balance.md) |
| difficulty | The current task explicitly requires difficulty | [difficulty.md](references/difficulty.md) |
| progression | The current task explicitly requires progression | [progression.md](references/progression.md) |
| rewards | The current task explicitly requires rewards | [rewards.md](references/rewards.md) |
| rules | The current task explicitly requires rules | [rules.md](references/rules.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Rule proposal, rationale and measurable test.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
