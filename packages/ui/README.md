# `@mai-agent/ui`

Shared React component and styling package for Mai web apps. Put reusable components, hooks, UI utilities, icons, and global design styles here. Apps should compose these exports instead of copying shared UI code.

## Public imports

```tsx
import { Button } from "@mai-agent/ui/components/button"
import { cn, cva, type VariantProps } from "@mai-agent/ui/lib/utils"
import { ArrowRight } from "@mai-agent/ui/lib/icons"
import "@mai-agent/ui/globals.css"
```

The package `exports` map is the supported cross-workspace API. Add an export there when another workspace needs a new public path.

## Styles and Tailwind

- `src/styles/globals.css` is the shared Tailwind CSS v4 entry point. Apps import it instead of creating a second Tailwind theme.
- `src/styles/tokens.css` is generated from `@mai-agent/design-tokens`; edit token source values in that package and run `bun run tokens:css` from the repo root.
- `postcss.config.mjs` owns the Tailwind PostCSS plugin configuration. Apps can reuse it through the `@mai-agent/ui/postcss.config` export.
- The shared stylesheet scans both UI source and `apps/**/*.{ts,tsx}` so Tailwind utilities written by apps are included in the CSS output.

## Dependency ownership

- Put dependencies here when shared components or exports import them, including Base UI, `class-variance-authority`, and `lucide-react`.
- Apps consume shared dependencies through `@mai-agent/ui` exports. Do not add a direct app dependency just to import a dependency that this package already exposes.
- Keep Tailwind, its PostCSS plugin, Storybook, and UI development tooling in `devDependencies`; they build and preview this package rather than run as component imports in the browser.
- A library used only by one app belongs in that app's manifest. Promote it here only when shared UI code also needs it or the UI package intentionally exposes it.

## Work locally

```sh
bun --filter @mai-agent/ui storybook
bun --filter @mai-agent/ui typecheck
bun --filter @mai-agent/ui lint
```
