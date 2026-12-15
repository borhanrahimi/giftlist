# Roadmap

Legend: ✅ done · 🚧 in progress · ⏳ not started

Every phase must end with something that is **usable** (you can click through it), **tested** (automated tests for what it added) and **documented** (README, SPEC and DECISIONS updated). A phase isn't done until all three are true.

Each task below has a matching GitHub issue labeled with its phase (`phase-1` … `phase-6`).

---

## Phase 0: Project skeleton ✅

- [x] Git repo, `.gitignore`, MIT license, `.env.example`
- [x] Minimal Next.js + TypeScript + Tailwind app ("Hello Giftlist")
- [x] Folder structure with READMEs
- [x] Docs: README, ROADMAP, SPEC, DATA_MODEL, DECISIONS

## Phase 1: Setup, database schema & auth ⏳

**Goal:** a person can sign up, sign in and sign out, backed by a real database.

- [ ] Add tooling: ESLint, Prettier, Vitest; CI workflow (typecheck, lint, test)
- [ ] Create a Neon project with dev and prod branches; wire up `DATABASE_URL`
- [ ] Install Drizzle and drizzle-kit, add `db/index.ts` and `drizzle.config.ts`
- [ ] Write `db/schema.ts` from [DATA_MODEL.md](DATA_MODEL.md) and generate the first migration
- [ ] Set up better-auth (email + password; optional magic link) with the Drizzle adapter
- [ ] Sign-up, sign-in and sign-out pages, plus protected-route middleware
- [ ] Seed script with a fake family
- [ ] Tests: auth happy path and protected-route redirect
- [ ] Docs: update README setup steps (env vars, migrations)

**Usable outcome:** sign up and land on an empty "My lists" page.

## Phase 2: Lists & items with link import ⏳

**Goal:** a person can build their own wishlist.

- [ ] Create, rename and delete lists (title, occasion, optional event date)
- [ ] Add, edit and delete items manually (title, URL, image, price, notes, priority, quantity)
- [ ] Link import: paste a URL and auto-fill title, image and price (Open Graph, JSON-LD `Product`, meta tags)
- [ ] Link import safety: timeout, size limit, SSRF protection (block private IPs), graceful fallback to manual entry
- [ ] Reorder items and mark priority
- [ ] Tests: parser unit tests against saved HTML fixtures; list and item CRUD
- [ ] Docs: SPEC screens updated; decisions logged (e.g. how prices and currency are stored)

**Usable outcome:** make a real birthday list by pasting links.

## Phase 3: Family groups & invite links ⏳

**Goal:** relatives can see each other's lists.

- [ ] Create a family group; the creator becomes admin
- [ ] Generate invite links (random token, expiry, revocable, optional max uses)
- [ ] Join flow: open link → sign in or sign up → join group
- [ ] Share lists with a group; members can browse each other's lists
- [ ] Manage members (leave group, admin removes member)
- [ ] Permission checks in `lib/permissions.ts` for every list and item read and write
- [ ] Tests: invite expiry, revoked link, non-member access denied
- [ ] Docs: sharing model explained in SPEC

**Usable outcome:** invite a relative who can then view your list.

## Phase 4: Claiming & group gifts ⏳

**Goal:** nobody buys the same gift twice, and the surprise is kept.

- [ ] Claim an item: "I'll get this" (reserved) → "Bought" (purchased); unclaim
- [ ] Respect quantity (e.g. 3 of the same item can be claimed separately)
- [ ] **Privacy rule:** the owner never receives claim data. Enforced in `lib/claims.ts` and every query that returns items (see [SPEC.md](SPEC.md#claim-privacy-rule))
- [ ] Group gifts: start a group gift on an item, others pledge an amount, and a progress bar shows pledged vs. price
- [ ] Group gift privacy follows the same rule (owner sees nothing)
- [ ] Handle item edits and deletes that affect claimers (notify claimer, soft-delete)
- [ ] Tests: **owner cannot see claims via page, server action or API** (unit + e2e); concurrent-claim race
- [ ] Docs: DECISIONS entry for how privacy is enforced

**Usable outcome:** a family coordinates gifts for a real occasion.

## Phase 5: Polish, mobile & dark mode ⏳

**Goal:** it feels good to use on a phone.

- [ ] Responsive layouts for every screen, tested at 375px
- [ ] Dark mode (follows system setting, with a manual toggle)
- [ ] Empty states, loading skeletons, error pages, toasts
- [ ] Accessibility pass (keyboard navigation, focus states, contrast, labels)
- [ ] Optimistic updates for claiming and adding items
- [ ] Optional: PWA manifest and icons
- [ ] Docs: screenshots placeholder section in README

**Usable outcome:** comfortable to use one-handed on a phone, in light or dark mode.

## Phase 6: Tests, screenshots & deploy ⏳

**Goal:** production-ready and presentable.

- [ ] Fill unit-test gaps (target: all of `lib/` covered)
- [ ] Playwright suite for the core journeys: sign up → list → import → invite → claim → owner can't see
- [ ] Run Playwright in CI against a preview deployment
- [ ] Deploy to Vercel with a Neon production branch and env vars configured
- [ ] Add screenshots and a short demo GIF to README
- [ ] Final docs pass: README status updated, ROADMAP all ✅

**Usable outcome:** a live URL you can send to family.
