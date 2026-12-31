# `@mai-agent/design-tokens`

Platform-neutral design values for Mai interfaces. The TypeScript object in `src/index.ts` is the source of truth for colors, spacing, and radii. Keep framework-specific CSS and component behavior out of this package.

## Consumers

- `packages/ui` consumes the token values and generates its Tailwind CSS token adapter at `packages/ui/src/styles/tokens.css`.
- Apps should consume shared design styles through `@mai-agent/ui/globals.css`; they should not duplicate these token values or create a second Tailwind token layer.
- Future platform packages can consume the TypeScript token object directly.

## Generate CSS

After changing token values, run from the repository root:

```sh
bun run tokens:css
```

The generated CSS is owned by this generator. Do not edit `packages/ui/src/styles/tokens.css` by hand.

## Dependency ownership

This package currently has no runtime dependencies. Keep it independent of React, Tailwind, and UI libraries so other platforms can use its values.
