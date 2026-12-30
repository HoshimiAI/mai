# Mai public site

This workspace owns Mai's public documentation and showcase website. It is separate from the local-first agent runtime and does not participate in the user's local setup.

## Stack and source layout

- Next.js App Router renders public routes and metadata.
- Next uses webpack for development and production builds so it can consume the shared Tailwind/PostCSS pipeline in this workspace.
- `app/` contains route pages and the root document layout.
- `components/landing/` composes the public home page sections.
- `components/site/` contains the shared site header and footer.
- `lib/site-config.ts` owns the public site identity and external links.
- Shared styling and UI primitives come from `@mai-agent/ui`.

Set `SITE_URL` to the deployed HTTP(S) origin to enable absolute canonical and Open Graph URLs. It must not include a path, credentials, query, or fragment.

## Commands

From the repository root:

```sh
bun run dev:landing
bun --filter landing build
bun --filter landing start
bun --filter landing lint
bun --filter landing typecheck
```

Add documentation and showcase content as App Router pages under `app/`. Keep route-specific metadata with the page and shared metadata defaults in `app/layout.tsx`.
