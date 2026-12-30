# Landing app

The public facing landing site. This workspace owns page composition and app-specific behavior; reusable visual components and design-system code belong in `@mai-agent/ui`.

## Run and build

From the repository root:

```sh
bun run dev
bun --filter landing build
bun --filter landing lint
```

The root `dev` script is intentionally filtered to this app. The app uses Vite, React, and TypeScript.

## Dependency ownership

- Keep app runtime dependencies here when landing code imports them directly, such as `react` and `react-dom`.
- Use `@mai-agent/ui` for shared components, styles, utilities, and icons. Do not add a second copy of a dependency already exposed by that package.
- Keep Vite, its React plugin, TypeScript, and type packages in `devDependencies`; they are app build tools, not browser runtime dependencies.
- Tailwind CSS is configured and imported through `@mai-agent/ui`: `src/main.tsx` imports `@mai-agent/ui/globals.css`, and the local PostCSS config reuses `@mai-agent/ui/postcss.config`. Put shared theme tokens and Tailwind setup in `packages/ui`; use Tailwind classes in this app's TSX files.
- Use `cn`, `cva`, and `VariantProps` from `@mai-agent/ui/lib/utils`, and icons from `@mai-agent/ui/lib/icons`.

Add a dependency to this workspace only when landing source imports it directly and it is not already part of the shared UI API. Add a reusable UI dependency to `packages/ui` instead.
