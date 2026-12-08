# Wildscape.ai

A dark-studio generative media interface. Generate cinematic video and stills
from a prompt, pay as you go, and keep every frame.

This is an npm-workspace monorepo. `apps/lab` is the Next.js App Router
frontend; its pages read the engine on the server. `apps/engine` is the
modular-monolith backend.

Start with [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the repository shape and
rules, [`ROADMAP.md`](./ROADMAP.md) for remaining work,
[`architecture.excalidraw`](./architecture.excalidraw) for the product design,
and [`AGENTS.md`](./AGENTS.md) for agent workflow.

## Run

```bash
npm install
npm run dev          # studio at http://localhost:3000
npm run dev:engine   # engine API at http://localhost:4000
npm run dev:worker   # generation worker (required for jobs to finish)
npm run build
npm run start -- -p 3131
```

Copy each app's `.env.example` to its local env file and fill in what you need.
The demo UI browses without configuration; sign-in needs the engine and its
Supabase project. Supabase lives only in the engine: the browser never sees its
URL or key. Generations are processed by the worker, so keep `dev:worker`
running alongside the API or jobs stay queued.

### Database

The engine owns the schema. Migrations live in
`apps/engine/src/infra/supabase/migrations` and run against
`DATABASE_URL` from `apps/engine/.env`.

```bash
npm run db:migrate    # apply pending migrations
```

Applied files are recorded in `public.schema_migrations`, so `db:migrate` is
safe to re-run. Migrations are forward-only: add a new file rather than editing
one that has already been applied.

Scripts run from the repo root and delegate to the workspace. `typecheck` and
`lint` cover both apps; unit tests, coverage and e2e run in `apps/lab`.

## Structure

`apps/lab` is the Next.js app; `apps/engine` is the modular-monolith backend.
The lab reaches the engine through its server-side BFF and imports no Supabase
package.

Folder layout, component contract, shared UI and tests live in
[`ARCHITECTURE.md`](./ARCHITECTURE.md); the design board is
[`architecture.excalidraw`](./architecture.excalidraw).

## Brand

The product is **Wildscape.ai**. The lockup, the nav mark and the app icons
(`favicon.ico`, `icon-192.png`, `apple-icon.png`) are in
`apps/lab/public/brand`, declared through `metadata.icons` in
`apps/lab/src/app/layout.tsx`; `/favicon.ico` is rewritten there. The brand
colour is cyan (`--brand` in `apps/lab/src/app/globals.css`); anything filled
with it carries the dark `--brand-foreground` text.
