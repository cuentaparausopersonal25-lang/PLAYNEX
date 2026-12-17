# PLAYNEX security baseline

## Rules
- Never commit API keys, database passwords, JWT secrets, OAuth secrets or private certificates.
- Keep local environment files out of Git; use deployment secret stores for hosted environments.
- Validate and normalize API input at the server boundary.
- Use secure, HttpOnly, SameSite cookies for browser sessions when authentication exists.
- Apply CSRF protection where cookie-authenticated state changes require it.
- Hash passwords with a modern password-hashing algorithm; never log plaintext passwords.
- Enforce authorization on the server for every private/admin operation.
- Rate-limit login, messaging, search and other abuse-prone endpoints.
- Escape untrusted content and apply a restrictive Content Security Policy.
- Minimize collected personal data and document retention/deletion behavior.
- Keep audit records for privileged actions without storing secrets.
- Add reporting, blocking, moderation and escalation before opening community features.

## Release gates
- Dependency and secret scanning.
- Automated tests plus manual security review.
- Backup and restore exercise for persistent data.
- Privacy, terms and support documentation.
- Explicit approval before production release.
