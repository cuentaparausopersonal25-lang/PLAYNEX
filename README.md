# PLAYNEX

**Your Gaming Universe.** A modular gaming command center, built as a real product rather than a static mockup.

> Current status: early development (v0.1.0). Not production-ready and not publicly launched as a service.

## Product scope
The roadmap includes HOME, DISCOVER, PLAY, LIBRARY, RANK, QUESTS, TOURNAMENTS, SOCIAL, PROFILE, INVENTORY, PREMIUM, SETTINGS, PLAYNEX LIVE and a private administration area. The target catalogue is exactly 50 PC games and 50 console games, each with an official destination verified before publication.

## Architecture
- `apps/web`: Next.js, React and TypeScript.
- `apps/api`: NestJS API foundation.
- `packages/shared`: shared types and contracts.
- `database`: PostgreSQL schema and migrations.
- `docs`: architecture, roadmap and decisions.

## Run locally
Requirements: Node.js 20+ and pnpm 9+.

```bash
corepack enable
pnpm install
pnpm dev:web
```

Open http://localhost:3000.

## Environment
Copy `.env.example` to `.env` when configuring local services. Never commit credentials, tokens, private keys or production secrets.

## Development principles
- Build in independently testable modules.
- Do not fabricate catalogue entries, user metrics, integrations or test results.
- Add authentication, moderation, privacy controls and admin permissions before enabling community features.
- Keep expensive 3D effects optional and provide reduced-motion fallbacks.
- Do not deploy a public production service without explicit release approval.
