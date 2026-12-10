---
name: ai-companions
description: "A companion has an opportunity to support or respond. One bounded companion intent, or abstain."
metadata:
  version: "0.3.0"
---
# ai-companions

## When
A companion has an opportunity to support or respond.

**Skip when**: A human has not consented to delegating their own decision.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| autonomy | The current task explicitly requires autonomy | [autonomy.md](references/autonomy.md) |
| cooperation | The current task explicitly requires cooperation | [cooperation.md](references/cooperation.md) |
| limited knowledge | The current task explicitly requires limited knowledge | [limited-knowledge.md](references/limited-knowledge.md) |
| personality | The current task explicitly requires personality | [personality.md](references/personality.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
One bounded companion intent, or abstain.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
