---
name: multiplayer
description: "Multiple participants need coordination, votes or spotlight. Eligible intents, conflict policy and coordinated outcome proposal."
metadata:
  version: "0.3.0"
---
# multiplayer

## When
Multiple participants need coordination, votes or spotlight.

**Skip when**: A solo action has no group implications.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| absences | The current task explicitly requires absences | [absences.md](references/absences.md) |
| conflicts | The current task explicitly requires conflicts | [conflicts.md](references/conflicts.md) |
| cooperation | The current task explicitly requires cooperation | [cooperation.md](references/cooperation.md) |
| spotlight | The current task explicitly requires spotlight | [spotlight.md](references/spotlight.md) |
| votes | The current task explicitly requires votes | [votes.md](references/votes.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Eligible intents, conflict policy and coordinated outcome proposal.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
