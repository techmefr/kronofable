---
name: session-management
description: "A session starts, resumes, changes mode or handles absence. Lifecycle proposal and pending-action policy."
metadata:
  version: "0.3.0"
---
# session-management

## When
A session starts, resumes, changes mode or handles absence.

**Skip when**: The current action does not change session lifecycle.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| async | The current task explicitly requires async | [async.md](references/async.md) |
| live | The current task explicitly requires live | [live.md](references/live.md) |
| mode switching | The current task explicitly requires mode switching | [mode-switching.md](references/mode-switching.md) |
| party | The current task explicitly requires party | [party.md](references/party.md) |
| resume | The current task explicitly requires resume | [resume.md](references/resume.md) |
| solo | The current task explicitly requires solo | [solo.md](references/solo.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Lifecycle proposal and pending-action policy.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
