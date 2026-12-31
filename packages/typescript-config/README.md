# `@mai-agent/typescript-config`

Shared TypeScript compiler presets for workspace packages. This package contains configuration files only and has no runtime code or runtime dependencies.

## Presets

- `base.json`: strict shared compiler defaults.
- `react-library.json`: base defaults plus the React JSX transform; currently used by `packages/ui`.
- `nextjs.json`: Next.js App Router compatible settings for the web app.

Reference a preset from a workspace `tsconfig.json` with `extends`, and list `@mai-agent/typescript-config` as a `workspace:*` dev dependency in that workspace. Choose a preset that matches the actual compiler and framework; do not apply the Next.js preset to a Vite app.

`apps/landing` currently keeps Vite's generated project references and compiler options locally and does not consume this package. If its options are later consolidated into a shared preset, update the workspace dependency and `tsconfig` together.
