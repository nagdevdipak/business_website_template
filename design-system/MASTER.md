# Design System — Business Ecosystem Website

> Generated with `ui-ux-pro-max` skill guidance and aligned with the organization's deep navy & golden DD brand identity.

## Style Direction
- **Pattern:** Hero-Centric Corporate Ecosystem + Swiss Minimalism
- **Mood:** Trustworthy, structured, authoritative, executive, accessible
- **Surfaces:** Clean light canvas (`#f8fafc` / `#ffffff`) paired with deep navy bands (`#0b162c` / `#10213f`)

## Color Tokens
| Token | Value | Usage |
|---|---|---|
| `--color-navy-950` | `#0b162c` | Primary dark sections, header CTA, footer background |
| `--color-navy-900` | `#10213f` | Elevated dark cards and active states |
| `--color-navy-800` | `#1a335e` | Hover states on dark controls, dark borders |
| `--color-accent-600` | `#b45309` | Accessible light-surface amber/gold eyebrow & links |
| `--color-accent-500` | `#d97706` | Primary warm accent |
| `--color-gold-400` | `#d4af37` | Metallic brand highlight complementing `logo.png` |
| `--color-gold-300` | `#f1c967` | Subtle dark-surface gold highlights |

## Typography
- **Display / Headings (`--font-display`):** `Poppins`, system sans-serif fallback (weights 500, 600, 700)
- **Body (`--font-sans`):** `Open Sans`, system sans-serif fallback (weights 400, 500, 600, 700)

## Interaction & Accessibility Checklist
- SVG icons only (no emoji icons)
- `cursor-pointer` on all interactive buttons and links
- Subtle transitions (200ms) with full `prefers-reduced-motion: reduce` support
- Visible keyboard focus rings (`focus-visible:outline-2`)
- Minimum 4.5:1 contrast for body copy on light and dark surfaces
- Responsive layouts verified across 375px, 768px, 1024px, and 1440px
