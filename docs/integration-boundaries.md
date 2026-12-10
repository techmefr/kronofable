# Integration boundaries

Decision: keep backend and AI adapters separate. The owner's [NexDK README](https://github.com/techmefr/nexdk) describes a driver-based REST/GraphQL/WebSocket resource grammar, Standard Schema and an unpublished npm package. It does not establish an LLM provider contract. No NexDK dependency is pinned or installed at this stage. The web/API boundary can later expose typed resources through a NexDK driver; do not block the first local game loop on that integration.

The model boundary uses an injected stateless JSON provider and scoped role packets. The persistence boundary uses versioned event history. Local demo remains available without credentials. A production adapter must implement authenticated authorization, verified pricing, provider usage reconciliation and context isolation. An independent cold judge requires actual evidence; a model's self-report is not a release gate.
