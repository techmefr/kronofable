# Agent governance

Adapted from the project owner's [Mentis methodology](https://github.com/techmefr/mentis/blob/main/doc/HOW-WE-WRITE-OUR-AGENTS.md). No runtime dependency on Mentis.

1. Run the entire pipeline on real play before freezing module boundaries.
2. Extract mechanisms, rewrite internally, record adoption or rejection in CATALOG.md.
3. Keep the framework publishable; no credentials, player data or private research.

Every agent has ROLE, MEMORY, LOOP, TOOLS & SCOPE, GUARDRAILS, FRESH-CONTEXT REVIEW, TRACE. Guardrails ALWAYS / ASK / NEVER. Every loop has an exit condition. Producers never judge their own completion. Missing evidence is NEEDS_WORK. Reports are terse; player-facing narration is not forced into report style.

Gameplay differs from software review: narrative memory is necessary for production; cold evaluation must receive an independent immutable evidence packet. A deterministic engine validates every state change; expensive model judges are sampled or used for critical evaluation, not automatically for every turn. A judge cannot write state or call producer tools. A provider adapter must create a new conversation and cannot claim isolation if it reuses history.

Capability manifest is separate from prose. Enforcement exists only for calls made through the broker, not arbitrary external agent runners. Do not assume Claude-specific frontmatter is portable. No role is proven until real play and cited evidence exist. Source audit and model calibration remain pending.
