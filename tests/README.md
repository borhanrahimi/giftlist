# tests/

Automated tests (set up fully in Phase 6, but each phase adds tests for what it ships).

Planned layout:
- `tests/unit/`: **Vitest** tests for `lib/` logic (permissions, claim privacy filter, link-import parsers, invite tokens).
- `tests/e2e/`: **Playwright** end-to-end flows (sign up, create list, import link, invite relative, claim item, verify owner can't see claim).
- `tests/fixtures/`: saved product-page HTML for parser tests, seed helpers.

Must-have test: **the list owner can never see claims**, checked at the API/server level, not just the UI.

Empty until Phase 1.
