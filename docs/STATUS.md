# PLAYNEX — implementation status

**Version:** 0.2.0 · **Stage:** foundation / active development

## Implemented in the repository
- Public GitHub monorepo.
- Next.js + React + TypeScript web application.
- Responsive gaming command-center interface.
- Sidebar navigation for the first 12 product modules.
- Five session-only visual themes and toggleable dashboard widgets.
- Dedicated module landing views with explicit development states.
- NestJS API foundation with health and catalogue status endpoints.
- Shared TypeScript contracts for platforms, modules and verified game entries.
- GitHub Actions workflow for typechecking and builds.

## Not implemented yet
- PostgreSQL database, migrations, backups or Redis.
- Authentication, sessions, account recovery or role-based admin.
- Verified PC and console game catalogue (target: exactly 50 + 50).
- External launcher integrations.
- Real rankings, quests, tournaments, chat, friends or inventory.
- Payments, subscriptions or premium entitlements.
- PLAYNEX LIVE streaming infrastructure.
- Moderation queues, reporting workflows and operational monitoring.
- Production deployment and release approval.

## Verification policy
A feature is considered implemented only after code exists and its relevant checks pass. The CI workflow is committed but its result must be read from GitHub Actions after it runs. No production deployment is authorized by this status document.
