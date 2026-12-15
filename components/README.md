# components/

Reusable React components, styled with Tailwind.

Planned layout:
- `components/ui/`: generic primitives (Button, Input, Card, Dialog, Avatar).
- `components/lists/`, `components/items/`, `components/claims/`, `components/groups/`: feature components.

Rules of thumb:
- Default to Server Components. Add `"use client"` only where interactivity is needed.
- Components receive already-filtered data. They never decide whether claim info is visible (that's the server's job).

Empty until Phase 2.
