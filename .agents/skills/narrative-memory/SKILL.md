---
name: narrative-memory
description: "Relevant facts must be retrieved, extracted or reconciled. Scoped facts with provenance, visibility and uncertainty."
metadata:
  version: "0.3.0"
---
# narrative-memory

## When
Relevant facts must be retrieved, extracted or reconciled.

**Skip when**: The current validated snapshot already contains all needed facts.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| canonical state | The current task explicitly requires canonical state | [canonical-state.md](references/canonical-state.md) |
| contradiction detection | The current task explicitly requires contradiction detection | [contradiction-detection.md](references/contradiction-detection.md) |
| event log | The current task explicitly requires event log | [event-log.md](references/event-log.md) |
| knowledge boundaries | The current task explicitly requires knowledge boundaries | [knowledge-boundaries.md](references/knowledge-boundaries.md) |
| retrieval | The current task explicitly requires retrieval | [retrieval.md](references/retrieval.md) |
| summaries | The current task explicitly requires summaries | [summaries.md](references/summaries.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Scoped facts with provenance, visibility and uncertainty.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
