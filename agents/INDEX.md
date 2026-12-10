# Agent catalog

All roles are written, not proven. The [method](../docs/agent-method.md) governs each. The engine is authoritative; role names are not permissions.

- [game-master](game-master.md): Translate a player's declared intent into a bounded outcome proposal; never commit game state or adjudicate its own quality gate.
- [story-director](story-director.md): Propose the next meaningful narrative situation, not the outcome of a player's action.
- [cinematic-director](cinematic-director.md): Select presentation beats for an already adjudicated event; never change its outcome.
- [narrator](narrator.md): Render an approved event into player-facing prose; never arbitrate or add canonical facts.
- [actor](actor.md): Propose speech and behavior for one NPC within its knowledge and motivation.
- [archivist](archivist.md): Extract durable memory candidates from committed events; never rewrite source events.
- [combat-director](combat-director.md): Propose encounter resolution from player intentions and rules, without mandatory enemy HP.
- [sound-director](sound-director.md): Choose licensed audio cues supporting an approved scene.
- [art-director](art-director.md): Define visual requirements and check continuity of a proposed scene illustration.
- [asset-curator](asset-curator.md): Select an existing asset or recommend a bounded generation request.
- [player-companion](player-companion.md): Propose one optional companion action without taking over human decisions.
- [adventure-creator](adventure-creator.md): Draft playable adventure situations and their validation criteria, not execute a campaign.
- [world-builder](world-builder.md): Propose coherent setting facts and systems for author approval.
- [guardian](guardian.md): Review a proposed outcome for continuity, permissions and rule violations; never repair it.
- [evaluator](evaluator.md): Issue an independent evidence-based PASS or NEEDS_WORK verdict against explicit acceptance criteria; no fixes.
- [budget-controller](budget-controller.md): Recommend resource allocation; the deterministic ledger alone authorizes paid work.
