# DESIGN_SYSTEM.md — WebCraft Academy

## 1. Design Philosophy
Editorial precision meets developer-grade studio clarity. Modeled on the restraint and usability of **Linear**, **Stripe Docs**, **Vercel**, **GitHub**, and **Notion**.
- High signal-to-noise ratio: fine 1px hairline borders, crisp monospace technical readouts, clear typographic hierarchy, compact yet breathable spacing.
- **Strictly Prohibited**: generic purple-blue hero gradients, excessive glassmorphism blobs, emoji UI icons (use Lucide vector icons consistently), fake student statistics/testimonials, clutter.

## 2. Color Tokens

### Light Theme (Archival Studio Paper — Default)
| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | `#FAF9F6` | Primary page canvas (warm off-white, zero glare) |
| `--bg-surface` | `#FFFFFF` | Cards, panels, drawers |
| `--bg-subtle` | `#F3F2EE` | Secondary panels, sidebars, table headers |
| `--bg-code` | `#F6F5F0` | Inline code chips & light code surface |
| `--border-subtle` | `#E4E2DC` | Hairline dividers and container borders |
| `--border-strong` | `#CFCBC2` | Focused inputs, active dividers |
| `--text-primary` | `#141413` | Primary editorial ink (>= 15:1 on canvas) |
| `--text-secondary` | `#57554F` | Metadata, descriptions (>= 6.5:1 on canvas) |
| `--text-muted` | `#78756E` | Placeholders, subtle captions |
| `--accent-primary` | `#2451E6` | Primary actions, active links, cobalt focus |
| `--accent-hover` | `#1D42C2` | Hover state for primary interactive elements |
| `--accent-soft` | `#EBF0FE` | Subtle highlight fills and active nav pills |

### Dark Theme (Deep Graphite)
| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | `#0E0F12` | Primary dark workspace background |
| `--bg-surface` | `#15171C` | Elevated panels & cards |
| `--bg-subtle` | `#1C1F26` | Sidebars, input backgrounds, table stripes |
| `--bg-code` | `#111318` | Dark code editor & snippet frame |
| `--border-subtle` | `#252830` | Hairline structural borders |
| `--border-strong` | `#353A46` | Active control outlines |
| `--text-primary` | `#F3F4F6` | Crisp primary copy |
| `--text-secondary` | `#A1A6B3` | Secondary descriptions & labels |
| `--text-muted` | `#737988` | Subtitles & hints |
| `--accent-primary` | `#5B82FF` | High-contrast cobalt accent on dark surfaces |
| `--accent-hover` | `#7899FF` | Hover state |
| `--accent-soft` | `#1B2542` | Subtle active pill background |

### Semantic & Subject Tokens (Restrained, High Contrast)
- **Track / Subject Accents**: HTML `#C84B31` | CSS `#0F766E` | JS `#B45309` | Browser/Full-Stack `#4338CA` | Security `#B91C1C` | Exams `#6D28D9`
- **Status Tokens**: Success `#15803D` / `#22C55E` | Warning `#B45309` / `#F59E0B` | Danger `#B91C1C` / `#EF4444` | Info `#1D4ED8` / `#60A5FA`

## 3. Typography Scale
- **UI Sans**: `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif`
- **Editorial Serif Accent** *(optional pullquotes/chapter titles)*: `'Newsreader', Georgia, serif`
- **Code Monospace**: `'JetBrains Mono', ui-monospace, 'Cascadia Code', monospace`
- **Modular Type Scale** (`rem` based so user font scaling respects 200%/400% zoom):
  - `display`: `clamp(1.85rem, 1.4rem + 1.5vw, 2.5rem)` (`font-weight: 700`, `-0.025em`)
  - `h1`: `1.625rem` (`26px`, `-0.02em`)
  - `h2`: `1.25rem` (`20px`, `-0.015em`)
  - `h3`: `1.0625rem` (`17px`, `-0.01em`)
  - `body`: `0.9375rem` (`15px`, line-height `1.65`)
  - `small`: `0.8125rem` (`13px`)
  - `xs / label`: `0.75rem` (`12px`, letter-spacing `+0.03em`)

## 4. Spacing, Radii, Elevation & Motion
- **Spacing Scale** (`4px` grid): `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`
- **Radii**: Controls `6px`, Cards/Panels `10px`, Modals `12px`, Pills `9999px` (avoid overly bubbly rounded corners).
- **Elevation**: Prefer crisp `1px solid var(--border-subtle)` borders; reserve soft shadow `0 4px 16px rgb(0 0 0 / 0.06)` for popovers, modals, and command palettes.
- **Focus Ring**: Mandatory `2px solid var(--accent-primary)` with `2px` offset on `:focus-visible` across every interactive control.
- **Motion**: Crisp `150ms cubic-bezier(0.2, 0.8, 0.2, 1)` transitions; disabled globally under `@media (prefers-reduced-motion: reduce)` and user preference toggle.

## 5. Responsive Breakpoints & Interaction States
- Breakpoints checked at QA: `320px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`.
- Touch targets >= `44px × 44px` on touch/mobile viewports; persistent bottom/compact tabs for the 3-pane Lesson Workspace on `< 1024px`.
- Every async view implements **Default, Hover, Focus, Active, Disabled, Loading (skeleton), Empty, Success, and Error** states.
