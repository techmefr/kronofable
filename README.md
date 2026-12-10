# Kronofable

Open-source RPG and cinematic storytelling platform (license pending). Solo, party, remote and asynchronous play are planned.

## Local prototype v0.2
Requires Node 22.16+. No dependencies to install.

    npm run validate
    npm test
    npm start

Open http://127.0.0.1:4173. The local French-first web game runs offline by default. Optional AI mode loads the GM contract and selected skills, calls a configured JSON provider and validates proposals. See [prototype scope and configuration](docs/prototype.md). Real-provider compatibility and human play tests are pending. Do not expose this service publicly.

## Documentation
- [Vision](docs/vision.md)
- [French presentation](docs/product-fr.md)
- [Architecture](docs/architecture.md)
- [Gameplay](docs/gameplay.md)
- [Business model](docs/business-model.md)
- [Art direction](docs/art-direction.md)
- [Roadmap](ROADMAP.md)
- [Skills](.agents/skills/INDEX.md)
- [Agents](agents/INDEX.md)
- [Agent method](docs/agent-method.md)
- [Catalog](CATALOG.md)
- [Constitution](.specify/memory/constitution.md)

21 skill families and 122 technique references are authored. Their real-play maturity remains unproven. No third-party PDF is distributed.
