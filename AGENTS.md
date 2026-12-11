Execution Plan (ordered)
Phase 1 — Project Setup & Data Migration
1. Extract zip assets — Copy all images, PDFs, MP3s from public/widestway.zip into public/ directories (public/assets/, public/books/, public/audio/)
2. Create data layer — Port constants/index.js into organized files under lib/ (e.g., lib/schools.ts, lib/books.ts, lib/audio.ts, lib/navigation.ts)
3. Update metadata — Change title to "Widestway | Islamic Knowledge & Education" and set proper OG metadata in root layout
4. Configure next.config.ts — Enable image remote patterns if needed, configure static file serving
Phase 2 — Layout & Shared Components
5. Root layout — Refine the existing layout with a clean minimal design system (color palette, spacing, typography using Geist)
6. Navbar — Port with clean minimal styling, sticky transparent-to-solid, mobile drawer, active link highlighting using usePathname()
7. Footer — Minimal footer with copyright, quick links, social icons
8. Global CSS — Clean up globals.css, remove defaults, add Tailwind v4 @theme tokens for brand colors
Phase 3 — Pages (in order)
 9. Homepage — Hero with next/image slideshow + Daily Hint card + Welcome section + Category cards + Video embed section
10. About — Clean two-column layout with stats grid
11. Schools — Card grid with dedicated route /schools/[id] instead of modal (better UX, SEO, shareable URLs)
12. Orphanage — Standalone page with donation info prominently displayed
13. Library — Book grid with next/image covers, download links
14. Media — Redesigned audio player with playlist, spinning CD animation, prev/next controls
15. Contact — Map + contact details + functional form (server action or API route)
Phase 4 — Polish & Performance
16. Loading states — Add loading.tsx for each route
17. Error boundaries — Add error.tsx layouts
18. Not found — Custom 404 page
19. SEO — Sitemap, robots.txt, per-page metadata
20. Dark mode — Toggle using Tailwind v4 prefers-color-scheme + class strategy
21. Animations — Subtle scroll-triggered fade-in animations (CSS only — no extra deps)
22. Lint & build — Run npm run lint and npm run build to verify everything works
Deferred (Phase 5+)
- Blog with MDX
- PWA support
- Search
- Donation gateway integration
- Analytics

<!-- INSFORGE:START -->
## InsForge backend

This project uses [InsForge](https://insforge.dev): an all-in-one, open-source Postgres-based backend (BaaS) that gives this app a database, authentication, file storage, edge functions, realtime, an AI model gateway, and payments through one platform.

- **Project:** **WidestWay** (API base `https://bhtf6rvk.eu-central.insforge.app`)
- **Skills:** these InsForge skills are installed for supported coding agents. Reach for them before implementing any InsForge feature instead of guessing the API:
  - `insforge`: app code with the `@insforge/sdk` client (database CRUD, auth, storage, edge functions, realtime, AI, email, and Stripe payments).
  - `insforge-cli`: backend and infrastructure via the `insforge` CLI (projects, SQL, migrations, RLS policies, storage buckets, functions, secrets, payment setup, schedules, deploys).
  - `insforge-debug`: diagnosing failures (SDK/HTTP errors, RLS denials, auth and OAuth issues) and running security or performance audits.
  - `insforge-integrations`: wiring external auth providers (Clerk, Auth0, WorkOS, Better Auth, etc.) for JWT-based RLS, or the OKX x402 payment facilitator.
  - `find-skills`: discovering additional skills on demand.
- **Credentials:** app code reads keys from `.env.local`; the CLI reads `.insforge/project.json`. Never hardcode or commit keys.

Key patterns:

- Database inserts take an array: `insert([{ ... }])`.
- Reference users with `auth.users(id)`; use `auth.uid()` in RLS policies.
- For storage uploads, persist both the returned `url` and `key`.
<!-- INSFORGE:END -->
