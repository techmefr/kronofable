# Local prototype

Requires Node 22.16+. Run npm run validate, npm test and npm start. Open http://127.0.0.1:4173. No dependencies or API keys required in scripted mode. French default; observe the guardian and repair the seal to complete the demonstration. The local save file persists events across restart. Use a new save path to start another game; do not delete existing progress unless intended.

## Optional AI mode
Copy .env.example to .env and configure KRONOFABLE_MODE=ai, KRONOFABLE_PROVIDER_URL (full JSON chat-completions endpoint), KRONOFABLE_MODEL and optionally KRONOFABLE_API_KEY. Only select a provider you trust with public game data. The endpoint must support JSON response format and max_tokens. KRONOFABLE_MAX_CALLS defaults to 20, persists across restart and counts failed attempts conservatively. This is a call-count cap, not a currency guarantee; provider pricing and actual usage reconciliation remain pending. A real credentialed smoke test has not been performed. The game uses a separate save per mode and language. The CLI remains scripted.

## Limits
Loopback only, one user, one server process, public-only discovery adventure. Local atomic file persistence is not PostgreSQL or multi-process durability. No public deployment, authentication, payment, Discord, online multiplayer, image generation or studio. Model proposals are shape-checked and engine-validated, not independently proven to be narratively correct. Tests use mock providers. Do not claim real-play maturity.
