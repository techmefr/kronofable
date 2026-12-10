# Local API

Single-user HTTP service bound to 127.0.0.1 only. Fixed static asset routes, strict Host/Origin checks for writes, bounded request body, public-only game state and JSON errors. One process and one save file only; not a public API, not an authentication boundary. Never expose it via port forwarding, shared hosting or a reverse proxy without implementing authentication and production security.
