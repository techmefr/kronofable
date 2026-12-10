---
name: player-assistance
description: "Players request help or repeatedly cannot identify an actionable path. Optional clue, recap or feasible action suggestions."
metadata:
  version: "0.3.0"
---
# player-assistance

## When
Players request help or repeatedly cannot identify an actionable path.

**Skip when**: Players are intentionally exploring, discussing or rejecting help.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| action suggestions | The current task explicitly requires action suggestions | [action-suggestions.md](references/action-suggestions.md) |
| progressive hints | The current task explicitly requires progressive hints | [progressive-hints.md](references/progressive-hints.md) |
| quest journal | The current task explicitly requires quest journal | [quest-journal.md](references/quest-journal.md) |
| recaps | The current task explicitly requires recaps | [recaps.md](references/recaps.md) |
| stuck detection | The current task explicitly requires stuck detection | [stuck-detection.md](references/stuck-detection.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Optional clue, recap or feasible action suggestions.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
