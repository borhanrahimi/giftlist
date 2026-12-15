# Decision Log

A short record of design choices: what we decided, and why. Add new entries at the bottom. Never edit an old decision; if it changes, add a new entry that supersedes it.

Template:

```
## NNN: Title
- **Date:** YYYY-MM-DD
- **Status:** accepted | superseded by NNN
- **Context:** what problem or question came up
- **Decision:** what we chose
- **Why:** the reasoning and alternatives considered
```

---

## 001: Tech stack
- **Date:** 2026-12-15
- **Status:** accepted
- **Context:** Solo project that should be quick to build, cheap to host, and easy to deploy.
- **Decision:** Next.js (App Router) + TypeScript, Tailwind, Drizzle ORM, Neon Postgres, better-auth, Vercel.
- **Why:** One codebase for UI and server logic (server actions); Neon and Vercel have generous free tiers and preview branches; Drizzle is typed and close to SQL; better-auth is self-hosted with no per-user cost.

## 002: Claim privacy is enforced on the server
- **Date:** 2026-12-15
- **Status:** accepted
- **Context:** The list owner must never see claims. Hiding them in the UI would still leak them through network responses.
- **Decision:** Claim, group gift and pledge data is excluded at query time when the viewer owns the list. All claim reads go through `lib/claims.ts`. Covered by server-level tests.
- **Why:** This is the core promise of the product. Defense in the UI alone is trivially bypassed with dev tools.

## 003: Money stored as integer cents plus currency code
- **Date:** 2026-12-15
- **Status:** accepted
- **Context:** Prices come from imported links, and group gift pledges are summed.
- **Decision:** `*_cents` integer columns plus a `currency` char(3).
- **Why:** Avoids floating-point rounding errors; currency is kept for display even though we don't convert between currencies.
