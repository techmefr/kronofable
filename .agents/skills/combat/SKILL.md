---
name: combat
description: "An encounter has consequential opposed actions. Validated-intent proposal with conditions and objective outcome."
metadata:
  version: "0.3.0"
---
# combat

## When
An encounter has consequential opposed actions.

**Skip when**: Dialogue or exploration has no active confrontation.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| boss phases | The current task explicitly requires boss phases | [boss-phases.md](references/boss-phases.md) |
| combos | The current task explicitly requires combos | [combos.md](references/combos.md) |
| crowds | The current task explicitly requires crowds | [crowds.md](references/crowds.md) |
| enemy states | The current task explicitly requires enemy states | [enemy-states.md](references/enemy-states.md) |
| epic actions | The current task explicitly requires epic actions | [epic-actions.md](references/epic-actions.md) |
| fair resolution | The current task explicitly requires fair resolution | [fair-resolution.md](references/fair-resolution.md) |
| narrative damage | The current task explicitly requires narrative damage | [narrative-damage.md](references/narrative-damage.md) |
| objectives | The current task explicitly requires objectives | [objectives.md](references/objectives.md) |
| retreat | The current task explicitly requires retreat | [retreat.md](references/retreat.md) |
| squads | The current task explicitly requires squads | [squads.md](references/squads.md) |
| telegraphs | The current task explicitly requires telegraphs | [telegraphs.md](references/telegraphs.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Validated-intent proposal with conditions and objective outcome.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
