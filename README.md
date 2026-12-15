# 🎁 Giftlist

> A family wishlist where nobody buys the same gift twice, and the surprise stays a surprise.

**Status: 🚧 In development.** Only the project skeleton exists so far. See the [roadmap](docs/ROADMAP.md).

## The problem

Every birthday and holiday, families run into the same mess:

- Relatives ask "what do you want?" and get vague answers, or the same answer gets passed to three people.
- Two people buy the same gift and nobody finds out until it's unwrapped.
- Shared spreadsheets or group chats coordinate the buying, but then the person receiving the gifts can see everything, so the surprise is gone.
- An expensive item is too much for one person, and splitting it means a lot of back-and-forth messages.

## What Giftlist does (planned)

- **Wishlists with link import:** paste a product link and Giftlist fills in the title, image and price. You can edit anything or add an item by hand.
- **Family sharing:** create a family group and invite relatives with an invite link. No account juggling.
- **Claiming:** relatives mark an item as "I'll get this" or "Bought", so nobody buys the same thing twice.
- **🔒 Surprise protection:** the list owner **never** sees whether an item is claimed or who claimed it. This is enforced on the server, not just hidden in the UI.
- **Group gifts:** several relatives can chip in on one item, and everyone sees how much has been pledged and how much is left.
- **Works everywhere:** mobile-friendly layout and dark mode.

The full product spec is in [docs/SPEC.md](docs/SPEC.md).

## Tech stack

| Layer      | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | Next.js (App Router) + TypeScript        |
| Styling    | Tailwind CSS                             |
| Database   | Neon (serverless Postgres)               |
| ORM        | Drizzle ORM + drizzle-kit migrations     |
| Auth       | better-auth                              |
| Testing    | Vitest (unit) + Playwright (end-to-end)  |
| Hosting    | Vercel                                   |

Currently installed: Next.js, React, TypeScript, Tailwind. The rest arrive in their roadmap phase.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/<your-username>/giftlist.git
cd giftlist
npm install
cp .env.example .env.local   # not needed yet; required from Phase 1
npm run dev
```

Open http://localhost:3000. You should see **"Hello Giftlist"**.

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
```

GitHub issues for every roadmap task are created from `docs/ROADMAP.md` with `node scripts/create-issues.mjs` (requires `gh auth login`; add `--dry-run` to preview).

## Project structure

```
app/          Next.js routes, layouts, server actions, API routes
components/   Reusable React components
db/           Drizzle schema, client, migrations, seed
lib/          Server logic: auth, permissions, claim privacy, link import
tests/        Unit (Vitest) and end-to-end (Playwright) tests
docs/         Roadmap, spec, data model, decision log
scripts/      Repo tooling (e.g. GitHub issue generator)
```

Each folder has its own README explaining what belongs there.

## Documentation

- [Roadmap](docs/ROADMAP.md): phases and progress
- [Spec](docs/SPEC.md): user stories, screens, the claim privacy rule, out of scope
- [Data model](docs/DATA_MODEL.md): draft tables and relationships
- [Decisions](docs/DECISIONS.md): log of design choices

## License

[MIT](LICENSE)
