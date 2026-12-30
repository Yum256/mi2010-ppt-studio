# Design System Master — MI2010 PPT Studio

Grounded in `ui-ux-pro-max` local datasets (`colors.csv` #7 Analytics Navy + #82 Science Blue/Emerald, `typography.csv` #21 Vietnamese-friendly) and crafted as the scientific sibling to `ET2100 DSA Studio`.

## Visual Direction
- **Style:** Swiss Technical Studio + Soft UI Evolution + Crisp Offline Mathematical Typesetting (`.frac`, `.mtx`, `.sys`, `.boxed-ans`, `tabular-nums`).
- **Iconography:** Unified 20×20 outline SVG icon set (`stroke-width: 1.85`, round caps/joins). Zero structural emojis (`no-emoji-icons`).
- **Typography:**
  - UI & Vietnamese Prose: `Inter` (`ital,wght@0,400..800;1,400..700`, full Vietnamese), base `15px`, line-height `1.62`, reading measure `max-width: 74ch`.
  - Numbers, Tables, Matrices & Keycaps: `Roboto Mono` (`font-variant-numeric: tabular-nums`).

## Semantic Color Tokens (WCAG AA/AAA Verified)
| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F4F7FB` | `#080E1A` | App canvas |
| `--surface` | `#FFFFFF` | `#0F172A` | Primary elevated cards |
| `--surface-2` | `#EFF4FA` | `#172236` | Recessed containers / inputs |
| `--text` | `#0F172A` | `#F1F5F9` | Headings & body |
| `--primary` | `#1D4ED8` | `#60A5FA` | Brand Prussian Cobalt accent |
| `--primary-solid` | `#1D4ED8` | `#2563EB` | Primary CTA fill |
| `--emerald` | `#047857` | `#34D399` | Verified solutions / Mastery / Secondary |
| `--warn` | `#B45309` | `#FBBF24` | Exam traps / Bookmarks / Sample highlights |
| `--danger` | `#B91C1C` | `#F87171` | Wrong answer / Destructive reset |

## Modern Web Standards
- `<meta name="color-scheme" content="light dark">` + tiny inline FOUC-prevention script + `data-theme` synced toggle (per **Modern Web Guidance** `dark-mode-toggle`).
- Accessible scrollable table regions (`tabindex="0" role="region" aria-label="..."`) with sticky headers.
- Component-specific `color-scheme: light` on `.svg-box` diagram cards so crisp diagrams stay legible in both Light and Dark mode.
- Full `:focus-visible`, skip link, keyboard navigation (`A–D` / `1–4`, `←`/`→`, `Esc`), and `prefers-reduced-motion` support.
