# lib/

Server-side logic and shared utilities that aren't React components.

Planned contents:
- `auth.ts` / `auth-client.ts`: better-auth server config and client helpers.
- `permissions.ts`: who can see or do what (list owner vs. family member vs. outsider).
- `claims.ts`: claim queries **with the owner-privacy filter built in**. This is the only sanctioned way to read claims.
- `link-import/`: fetch a product URL and extract title, image and price (Open Graph, JSON-LD `Product`, meta tags) with timeouts and SSRF protection.
- `invites.ts`: invite token creation, validation and expiry.
- `validation.ts`: zod schemas for forms and actions.
- `utils.ts`: small helpers (formatting money, dates, `cn()`).

Rules of thumb:
- Anything here that touches the DB is server-only (`import "server-only"`).
- Business rules live here, not in pages or components, so they can be unit-tested.

Empty until Phase 1.
