# Mai

Mai is an open-source, local-first personal AI assistant. The project is being developed toward an always-on assistant that can understand personal context, prepare useful work, and act within user-granted permissions.

This repository is an early foundation, not a complete always-on assistant. It currently contains a Next.js web interface scaffold and an Elysia API with Better Auth, a SQLite database, and example user endpoints. The chat UI and home page currently use local sample content; they are not connected to an AI model or agent runtime.

## Repository layout

| Path | Purpose |
| --- | --- |
| `apps/web` | Next.js App Router web application |
| `apps/api` | Elysia API, Better Auth, and SQLite persistence |
| `packages/ui` | Shared Base UI primitives, custom components, styles, and stories |
| `packages/design-tokens` | Platform-neutral design tokens with a generated CSS adapter for web |
| `.oxlintrc.json` | Shared Oxlint configuration |
| `packages/typescript-config` | Shared TypeScript configuration |
| `docs/engineering` | Workflow and readiness/completion criteria |
| `PROJECT.md` | Product direction and roadmap hypotheses |

## Requirements

- [Bun](https://bun.sh/) 1.4.5 (the version recorded in `package.json`)
- Node.js 20.9 or newer

## Run locally

Install workspace dependencies from the repository root:

```bash
bun install
```

Start the web application:

```bash
bun --filter web dev
```

Open [http://localhost:3000](http://localhost:3000).

Start the API in a separate terminal:

```bash
bun --filter api dev
```

The API listens on port `8000`. Its interactive OpenAPI documentation is available at [http://localhost:8000/openapi](http://localhost:8000/openapi). The root endpoint is `GET /`; versioned endpoints use `/api/v1`.

### API authentication setup

The API stores application and Better Auth data in `apps/api/data/mai.sqlite`. Before using authentication on a fresh setup, configure `apps/api/.env` with a secret of at least 32 characters and the local API URL:

```env
BETTER_AUTH_SECRET=<random secret with at least 32 characters>
BETTER_AUTH_URL=http://localhost:8000
```

Apply the checked-in database migrations:

```bash
bun --filter api db:migrate
```

Better Auth email/password endpoints are mounted under `/api/v1/auth/*`. The web sign-in and sign-up pages are currently UI scaffolds and are not yet wired to these API endpoints.

## Current API endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | API availability check |
| `GET` | `/api/v1` | Version information |
| `GET` | `/api/v1/users` | List example users |
| `POST` | `/api/v1/users` | Create an example user |
| `*` | `/api/v1/auth/*` | Better Auth endpoints |

The example user repository is in memory and resets when the API process restarts. Authentication data is stored in SQLite.

## Workspace commands

Run these from the repository root:

| Command | Description |
| --- | --- |
| `bun run dev` | Start workspace development tasks through Turborepo |
| `bun run build` | Build workspaces that define a build task |
| `bun run lint` | Lint workspaces that define a lint task |
| `bun run typecheck` | Type-check workspaces that define a typecheck task |
| `bun run format` | Format TypeScript and TSX files in workspaces |

The API package does not currently define lint, build, or typecheck scripts, and its `test` script is a placeholder that exits with an error. These root commands do not establish API test coverage.

## Product direction

Mai is intended to be event- and context-driven, with chat as one interface rather than the owner of agent lifecycle, memory, or scheduling. The first proposed end-to-end proof is an email intelligence loop: understand an incoming email in context, assess whether it matters, prepare a response, notify the user, and learn from feedback.

These are product goals, not claims about the current implementation. See [`PROJECT.md`](PROJECT.md) for the vision, hypotheses, and proposed roadmap. See [`AGENTS.md`](AGENTS.md) and `docs/engineering/` for repository boundaries and development workflow.
