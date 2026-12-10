---
name: world-simulation
description: "World agendas or locations react to elapsed in-world events. Bounded event proposals with causal triggers and consequences."
metadata:
  version: "0.3.0"
---
# world-simulation

## When
World agendas or locations react to elapsed in-world events.

**Skip when**: No relevant trigger occurred; do not simulate for its own sake.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| autonomous agendas | The current task explicitly requires autonomous agendas | [autonomous-agendas.md](references/autonomous-agendas.md) |
| decorum | The current task explicitly requires decorum | [decorum.md](references/decorum.md) |
| factions | The current task explicitly requires factions | [factions.md](references/factions.md) |
| living locations | The current task explicitly requires living locations | [living-locations.md](references/living-locations.md) |
| offscreen events | The current task explicitly requires offscreen events | [offscreen-events.md](references/offscreen-events.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Bounded event proposals with causal triggers and consequences.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
