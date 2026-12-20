# foundation-ui

Shared React + CSS design system, multi-theme token layer, and Vite-native **Ladle** component catalog for `Platform-all-the-things` frontend applications. Owned by `platform-foundation` (profile `foundation`).

## Themes

Themes are decoupled from customer or tenant names and switched at runtime through `data-theme`:

| Theme | Visual character | Runtime attribute |
| --- | --- | --- |
| `canopy` *(default)* | Fresh botanical workspace with deep forest-teal brand accents and crisp sage-tinted canvas | `data-theme="canopy"` |
| `coral` | Warm living-reef workspace with coral-terracotta brand accents and sunlit ivory canvas | `data-theme="coral"` |

Semantic safety colors (approve, reject, warning, info) remain WCAG-AA contrasted and visually distinct across every theme so brand palettes never obscure approval or destructive actions.

## Components

- `AppHeader` — brand mark, title, subtitle, and left/right toolbar slots
- `Button` — `primary`, `secondary`, `ghost`, `approve`, `reject` variants (`sm`, `md`, `lg`)
- `Badge` — semantic pills (`neutral`, `brand`, `info`, `success`, `warning`, `danger`)
- `Callout` — accessible status and alert banners
- `Dialog` — modal confirmation dialog (`aria-modal`, Escape and backdrop dismiss)
- `FactGrid` — responsive key-value metadata cards with tabular monospace support
- `StateBox` — consistent `loading`, `empty`, and `error` states
- `AuditTimeline` — chronological audit trail list

## Develop locally (Ladle)

Requires Node.js 22.

```bash
npm ci
npm run ladle        # starts interactive Ladle catalog on http://localhost:61000
npm run ladle:build  # builds static Ladle site in dist-ladle/
npm test             # runs Vitest unit and axe-core accessibility tests
npm run typecheck    # runs TypeScript strict checks
npm run build        # emits ESM bundle, .d.ts declarations, and theme CSS into dist/
```

The Ladle preview bar includes a live **Canopy / Coral** theme switcher alongside Ladle's built-in accessibility (`a11y`) inspector.

## Consuming in an application

Import the stylesheet and primitives, then apply the runtime theme from `/config.json` (so the same immutable container image serves any client theme via Helm values without rebuilding):

```tsx
import "@platform-all-the-things/foundation-ui/styles.css";
import { applyTheme, Button, Badge } from "@platform-all-the-things/foundation-ui";

// Driven by runtime /config.json (e.g. { "theme": "coral" })
applyTheme(config.theme);
```

## Checks

CI runs TypeScript type checking, Vitest unit and `axe-core` accessibility tests across all themes, the Vite library build, the static Ladle catalog build, `actionlint`, and the `governance-org` forbidden-terms, secret, and licence scans.
