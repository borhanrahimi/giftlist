# app/

Next.js **App Router** routes, layouts, and server-side entry points.

What goes here:
- Route segments (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`), e.g. `app/lists/[listId]/page.tsx`.
- **Server Actions** and **Route Handlers** (`app/api/**/route.ts`), e.g. the better-auth handler and the link-import endpoint.
- `globals.css` (Tailwind entry point).

Rules of thumb:
- Keep pages thin: fetch data via `lib/` and render with `components/`.
- Any data that touches claims **must** go through the server-side privacy filter in `lib/` (see [docs/SPEC.md](../docs/SPEC.md#claim-privacy-rule)). Never send claim data to the client for a list the viewer owns.

Currently contains only the "Hello Giftlist" placeholder page.
