# API

The API is built with Elysia and runs on port `8000`.
Interactive OpenAPI documentation, including Better Auth endpoints, is available at `http://localhost:8000/openapi`.

## Run locally

From the repository root:

```bash
bun --filter api dev
```

## Bruno collection

Open [`bruno`](./bruno) as a collection in Bruno and select the `local` environment. It targets `http://localhost:8000` by default. Start the API before sending requests.

The collection includes a version check, list and create user requests, and an invalid email validation request for v1.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/v1` | v1 version info |
| GET | `/api/v1/users` | List users |
| POST | `/api/v1/users` | Create a user |
The example user repository is in memory and resets when the server restarts.

## Authentication

The API uses one SQLite database for Mai application data and Better Auth. Drizzle connects through Bun's built-in SQLite driver, and Better Auth's handler is available under `/api/v1/auth/*` with email/password sign-in enabled.

Apply the checked-in auth schema migrations before starting the API:

```bash
bun --filter api db:migrate
bun --filter api dev
```

The SQLite database is stored in `apps/api/data/mai.sqlite`. Add application tables through the schema entrypoint at `apps/api/src/db/schema/index.ts`. Set these values in `apps/api/.env`:

```env
BETTER_AUTH_SECRET=<random secret with at least 32 characters>
BETTER_AUTH_URL=http://localhost:8000
```

After changing the Drizzle schema, generate and apply a migration with `bun --filter api db:generate` and `bun --filter api db:migrate`.
