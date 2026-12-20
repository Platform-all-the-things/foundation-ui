# foundation-ui

Shared React + CSS design system, Oil & Gas multi-theme token layer, and Vite-native **Ladle** component catalog for `Platform-all-the-things` frontend applications. Owned by `platform-foundation` (profile `foundation`).

## Themes

Themes are switched at runtime via `data-theme` so downstream apps ship one immutable container image across operators and tenants:

| Theme | Visual character | Runtime attribute |
| --- | --- | --- |
| `bpAlike` *(default)* | Energy emerald primary, solar gold accent bar, cool technical surfaces, crisp operational geometry | `data-theme="bpAlike"` |
| `shellAlike` | Signal crimson primary, golden pecten accent bar, warm mineral surfaces, bold industrial poise | `data-theme="shellAlike"` |

Density modes (`comfortable` and `compact`) are supported via `data-density` for control-room and trading-desk tables. Semantic safety colors (approve, reject, warning, info) remain WCAG-AA contrasted and visually distinct from brand colors in every theme.

## Components

- `AppHeader` — signature brand accent rail, mark, title, subtitle, and toolbar slots
- `Tabs` — segmented pill and underline tabs with tabular counters
- `DataTable` — high-density operational table with keyboard row selection and right-aligned tabular figures
- `FactGrid` — KPI and operational metadata cards with optional status badges
- `Button` — `primary`, `secondary`, `ghost`, `approve`, `reject` variants with `loading` state
- `Badge` — semantic status pills with optional leading status dot
- `Callout` — structured feedback banners with semantic left rail and automatic ARIA roles
- `Dialog` — modal confirmation dialog (`aria-modal`, Escape and backdrop dismiss)
- `StateBox` — consistent `loading`, `empty`, and `error` states
- `AuditTimeline` — vertical chronological governance trail with color-coded event nodes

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

The Ladle workbench bar provides live **bpAlike / shellAlike** theme switching and **Comfortable / Compact** density controls alongside Ladle's built-in `a11y` inspector.

## Consuming in an application

Import the stylesheet and primitives, then apply runtime theme and density from `/config.json`:

```tsx
import "@platform-all-the-things/foundation-ui/styles.css";
import { applyTheme, applyDensity, Button, DataTable } from "@platform-all-the-things/foundation-ui";

// Driven by runtime /config.json (e.g. { "theme": "shellAlike" })
applyTheme(config.theme);
applyDensity("compact");
```

## Checks

CI runs TypeScript type checking, Vitest unit and `axe-core` accessibility tests across both themes, the Vite library build, the static Ladle catalog build, `actionlint`, and the `governance-org` forbidden-terms, secret, and licence scans.
