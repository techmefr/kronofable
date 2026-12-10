---
name: sound-direction
description: "An approved scene calls for audio or silence. Licensed cue plan and text fallback."
metadata:
  version: "0.3.0"
---
# sound-direction

## When
An approved scene calls for audio or silence.

**Skip when**: Audio is disabled or adds nothing useful.

## Steps
Read only the references matching the actual task. The linked reference owns the detailed procedure. Do not load provenance for routine execution.

| Technique | Applies when | Reference |
|---|---|---|
| ambience | The current task explicitly requires ambience | [ambience.md](references/ambience.md) |
| silence | The current task explicitly requires silence | [silence.md](references/silence.md) |
| sound cues | The current task explicitly requires sound cues | [sound-cues.md](references/sound-cues.md) |
| voice | The current task explicitly requires voice | [voice.md](references/voice.md) |

1. Identify the specific trigger and choose the smallest relevant reference set.
2. Read authorized state and evidence; apply the selected procedures.
3. Check the result against the reference constraints and explicit acceptance conditions. Return uncertainty or missing input, not fabricated proof.
4. Return the checkpoint and stop; the engine or independent reviewer owns subsequent validation.

## Output / checkpoint
Licensed cue plan and text fallback.

## Guardrails
- Do not override canonical state, player agency, visibility, permissions or budget.
- Keep reports concise; preserve evidence and uncertainty. Do not mistake authored guidance for tested behavior.
- If a reference is not relevant, skip it. If necessary evidence is absent, mark the result incomplete.
- Do not claim execution or final acceptance from a proposal.

## Origin
[Provenance and maturity](references/origin.md). Written, not proven on real play.
