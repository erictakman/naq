# Courier design system (copy for agents)

A local copy of the **Courier** design system, kept in step with the Paper file
`naq`. Paper is the visual source of truth; this folder is the written contract
that is cheap to read without opening Paper.

| File              | What it is                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `README.md`       | The brand book: colour roles, the four font roles, shape and depth, accessibility notes. |
| `tokens.json`     | Every token with its value and a usage note.                                             |
| `components/*.md` | One guideline per component: anatomy, variants, rules.                                   |
| `reference.css`   | The components as plain BEM CSS. **Reference only**: it is not imported by the app.      |

## How it maps to this codebase

- Tokens live in `src/index.css`. Names follow shadcn/coss (`--primary`,
  `--muted-foreground`, `--info-muted`, …), the same names as `tokens.json`,
  so a value changes in one place.
- Fonts: `font-heading` (Sentient), `font-sans` (Cabinet Grotesk), `font-ui`
  (Satoshi, for buttons, badges, chips, tabs, toggles), `font-mono`
  (also Satoshi: there is no monospace font; always add `tabular-nums` for
  figures).
- Shadows in `src/index.css`: `shadow-card` (cards and panels, over a 1px
  `border`), `shadow-field` (inputs, selects, textareas), `shadow-primary`
  (the primary button), `shadow-bevel` (raised buttons and the active tab),
  plus `shadow-well`, `shadow-floating`, `shadow-menu`.
- Radii by role: `rounded-control` (12px: tabs, segments, chips),
  `rounded-field` (16px: inputs, selects, tab groups), `rounded-card`
  (20px: cards). Buttons are `rounded-full`. Other corners use the
  `--radius` scale (`rounded-sm` … `rounded-4xl`).
- The reference look is the Paper "Event Planner" node (Dec 2026): a 20px
  card with `shadow-card`, a sunken muted search field, a muted tab group
  with a white bevelled active tab, a red pill primary button, and status
  chips on `*-muted` surfaces.
- Components are the React components in `src/components/ui` and
  `src/components/blocks`. To match a guideline, change their Tailwind classes
  or cva variants (`*-variants.ts`); translate `reference.css` rules into
  utilities rather than importing it.
- Known differences, on purpose: `--warning-foreground` is darker than Paper's
  `yellow-700` so warning text passes AA.

When the design changes in Paper, the design system is resynced first, then
this folder is replaced with a fresh copy.
