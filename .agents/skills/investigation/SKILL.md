---
name: investigation
description: "Players pursue evidence, interrogate or draw a conclusion. Evidence-based response without exposing undiscovered facts."
metadata:
  version: "0.3.0"
---
# investigation

## When
Players pursue evidence, interrogate or draw a conclusion.

**Skip when**: The scene has no investigative question.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| alibis | The current task explicitly requires alibis | [alibis.md](references/alibis.md) |
| clues | The current task explicitly requires clues | [clues.md](references/clues.md) |
| deductions | The current task explicitly requires deductions | [deductions.md](references/deductions.md) |
| revelations | The current task explicitly requires revelations | [revelations.md](references/revelations.md) |
| suspects | The current task explicitly requires suspects | [suspects.md](references/suspects.md) |
| timeline | The current task explicitly requires timeline | [timeline.md](references/timeline.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Evidence-based response without exposing undiscovered facts.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
