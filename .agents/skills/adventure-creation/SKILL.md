---
name: adventure-creation
description: "The author requests a chapter, variant or publication check. Playable situation, alternatives, assumptions and acceptance criteria."
metadata:
  version: "0.3.0"
---
# adventure-creation

## When
The author requests a chapter, variant or publication check.

**Skip when**: A player is currently acting; use game-master.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| branching paths | The current task explicitly requires branching paths | [branching-paths.md](references/branching-paths.md) |
| brief | The current task explicitly requires brief | [brief.md](references/brief.md) |
| chapters | The current task explicitly requires chapters | [chapters.md](references/chapters.md) |
| playtesting | The current task explicitly requires playtesting | [playtesting.md](references/playtesting.md) |
| publication | The current task explicitly requires publication | [publication.md](references/publication.md) |
| variants | The current task explicitly requires variants | [variants.md](references/variants.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Playable situation, alternatives, assumptions and acceptance criteria.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
