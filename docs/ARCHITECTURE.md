# Architecture decisions

- Frontend: Next.js App Router + React + TypeScript.
- API target: NestJS on Node.js.
- Primary persistence: PostgreSQL; Redis is optional and introduced only for concrete cache, queue or realtime needs.
- Realtime target: WebSockets, enabled only for authenticated and authorized use cases.
- Motion: CSS-first; GSAP/ScrollTrigger and Three.js are optional enhancements, never required for core navigation.
- Shared contracts live in `packages/shared`.
- Secrets are environment-only. Admin access must be role-based and audited.
- The current repository is a foundation, not a completed implementation. API, database migrations, auth, integrations and test suites remain future work.
