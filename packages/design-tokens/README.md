# `@mai-agent/design-tokens`

Platform-neutral design values shared by web and future React Native components.

The TypeScript export is the source of truth:

```ts
import { tokens } from "@mai-agent/design-tokens"

const cardStyle = {
  backgroundColor: tokens.color.light.card,
  borderRadius: tokens.radius.lg,
  padding: tokens.spacing.unit * 4,
}
```

Web consumes a generated CSS adapter at `packages/ui/src/styles/tokens.css`.
Regenerate it after changing token values with:

```bash
bun run tokens:css
```
