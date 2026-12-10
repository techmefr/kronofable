# Architecture
TypeScript strict, modular domain architecture, ports and adapters; proposed NexDK provider abstraction. Monorepo. PostgreSQL authoritative state and ordered events; JSONB flexible content; pgvector and full-text retrieval optional. Object storage for media. WebSocket/realtime, durable jobs and Docker Compose planned; frontend/backend frameworks undecided.

## Turn pipeline
Authenticate and deduplicate input; validate phase/deadline; retrieve authorized state, facts and memories; route skills; reserve provider budget; ask GM for structured proposed outcome; validate rules and permitted transitions; commit event and state atomically; enqueue narration/media delivery with idempotency; settle usage. Server clock authoritative. Concurrency via campaign version checks. Never expose private NPC knowledge or GM secrets to player channels. Treat user input and imported adventures as data.

## Memory
Persist facts, relationships, witnesses, inventories, scene summaries and events. Retrieve by IDs, keywords and semantic similarity with access filters. Never let a summary override canonical state. Compact context and cache stable prefixes. Separate each character's knowledge from global truth. Background agendas advance through scheduled in-world events, not continuous LLM calls.

## Adapters
Text, image, audio, embeddings, storage, messaging and payments are separate capabilities. Discord/web first. Capability negotiation and graceful degradation; no game rules in bots. WhatsApp group eligibility, terms and fees need verification. Solo, live, party and async share campaign state; mode changes require safe checkpoints.
