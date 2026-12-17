# Initial data model plan

This is a design contract, not an active database schema. PostgreSQL is not connected yet.

## Core entities
- **User**: id, handle, identity reference, password hash or external identity reference, createdAt, status.
- **Profile**: userId, displayName, avatar reference, bio, visibility settings.
- **Game**: id, canonical title, officialUrl, officialSource, verifiedAt, publication state.
- **GamePlatform**: gameId, platform (PC or console), platform-specific official destination.
- **Genre / GameGenre**: normalized genres and their game relationships.
- **LibraryEntry**: userId, gameId, status, addedAt, optional note.
- **Friendship**: requesterId, recipientId, status, timestamps.
- **Quest / QuestProgress**: definition, eligibility, user progress, completion and reward audit.
- **Tournament / Registration / Match**: rules, organizer, schedule, bracket and result provenance.
- **Report / ModerationAction**: reporter, target, category, evidence reference, status, moderator and audit data.
- **Subscription / Entitlement**: provider references, plan, lifecycle status and verified entitlement.

## Invariants
- Use opaque IDs and database constraints for uniqueness and referential integrity.
- Store UTC timestamps.
- Never infer game ownership from a library entry.
- Never grant paid entitlements from a client-side claim.
- Keep moderation and admin actions auditable.
- Define deletion, export and retention behavior before collecting personal data.
- Use migrations; do not mutate production schema manually.
