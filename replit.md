# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

- Do not use em dashes in site copy. The owner wants them removed as a standing rule.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

## Shared memory

For cross-session context, product decisions, open questions, and handoffs for this Permits Manager marketing website (shared with the main Permits Manager application), use the private GitHub repository `bloudon/memex` at `projects/permits-manager/`.

At the start of a substantial session on this website:

- Read `AGENTS.md`, `DASHBOARD.md`, and `context/preferences.md` from `bloudon/memex` (`main`).
- Read `projects/permits-manager/README.md` for the shared overview, `projects/permits-manager/marketing-website.md` for website-specific context, `projects/permits-manager/decisions.md`, `projects/permits-manager/open-questions.md`, and the latest relevant website handoff in `projects/permits-manager/handoffs/`.
- Keep website implementation details in `marketing-website.md` and website handoffs separate from `application.md`. Cross-check marketing claims against `application.md` and flag conflicts in `open-questions.md` rather than silently rewriting either source.

Before ending a substantial session or when asked to save/handoff:

- Save updates to `bloudon/memex` via a uniquely named branch and pull request following `AGENTS.md` and `guides/everyday-commands.md`.
- Never write secrets, API keys, passwords, tokens, raw SMTP credentials, or unnecessary private/customer records to Memex.

