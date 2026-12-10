---
name: asset-management
description: "A scene needs art/audio, or an asset budget or rights decision. Asset ID or bounded request, rights and cost evidence."
metadata:
  version: "0.3.0"
---
# asset-management

## When
A scene needs art/audio, or an asset budget or rights decision.

**Skip when**: A suitable approved asset already exists and no new decision is needed.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| anticipatory generation | The current task explicitly requires anticipatory generation | [anticipatory-generation.md](references/anticipatory-generation.md) |
| asset discovery | The current task explicitly requires asset discovery | [asset-discovery.md](references/asset-discovery.md) |
| cache | The current task explicitly requires cache | [cache.md](references/cache.md) |
| generation budget | The current task explicitly requires generation budget | [generation-budget.md](references/generation-budget.md) |
| licensing | The current task explicitly requires licensing | [licensing.md](references/licensing.md) |
| reuse | The current task explicitly requires reuse | [reuse.md](references/reuse.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Asset ID or bounded request, rights and cost evidence.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
