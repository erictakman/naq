# Courier

Ink on white, a deep brand red, and tactile pills for every action. One system for Bank, Ledger, Manager, Paper and Premier, built for server-rendered Razor + htmx + Tailwind CSS v4: no React, almost no client JS.

## Principles

- **Native elements first.** `<details>` for accordions, `popover` for menus, `<dialog>` for sheets, radios for segmented controls, `<select>` for selects. The browser supplies keyboard handling, focus and ARIA state.
- **Tactile depth.** Actions are raised (`shadow-bevel`); places you type or choose into are recessed (`shadow-well`, `shadow-well-deep`). A raised pill sitting in a well (the tray) is the signature shape.
- **Primary is red, and rare.** One `button--primary` per view.
- **State comes from the server.** Toasts, filters and panels are htmx swaps, not client state.

## Colour

Two tiers. Components only read the second.

1. **Primitives:** `color-neutral-*`, `color-red-*`, `color-blue-*`, `color-green-*`, `color-yellow-*` and the brand set (crimson, paper, sand, butter, moss, lake, space).
2. **Semantic roles:** `background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `info`, `success`, `warning`, `error`, `chart-1…5` and their `-foreground` / `-muted` pairs. Each is an alias of a primitive, so a dark theme only remaps aliases.

Rules:

- `foreground` for body text, `muted-foreground` for secondary text. Never set text in `input` (`color-neutral-500`, 3.1:1); it is for control borders, icons and `ring`.
- `border` is a decorative hairline (1.2:1). Controls that must be seen use `input`.
- Status: a `-muted` background, `-foreground` text, base-colour icon. Ink, not white, on `warning` fills.
- Charts use `chart-1…5` in order; outline `chart-3` (butter).

## Editorial register

Courier Paper and hero surfaces add a warm, editorial layer on top of the ink-on-white product UI:

- Grounds: `color-paper` (cream) for editorial content, `color-sun` for hero and welcome cards. Ink text on both is 17:1.
- Spot illustrations use `color-coral`, `color-violet`, `color-butter` and `color-moss` under heavy grain; these are illustration colours, never UI fills or text.
- Imagery is in the **Editorial** asset group: grainy spot illustrations, black-and-white news photography (shown in greyscale), and two grain textures to lay over flat colour with `mix-blend-mode: multiply`.

## Typography

Four families, one job each:

- **Sentient** (`font-heading`): headlines, card titles, the wordmark. `type-heading-display` 64, `type-heading-large` 32, `type-heading` 24, plus `type-display` and `type-title` in the UI.
- **Cabinet Grotesk** (`font-sans`): body text, inputs, menu items, toasts. `type-body-large` 16/20, `type-body` 14/18, captions 12/16.
- **Satoshi** (`font-ui`): buttons, badges, chips, tags, segments and overlines. Labels are 14/20 at 500.
- **Satoshi** again for numerals (`font-mono` is kept as the role name): always `font-variant-numeric: tabular-nums`. `type-numeral-statement` 48, `type-numeral-price` 22, `type-numeral` 14.

Sentient, Cabinet Grotesk and Satoshi come from Fontshare; load them in the app's `<head>`. There is no monospace font. The type styles are named `type-*` so their generated classes cannot collide with component classes. The `text-*`, `font-weight-*`, `tracking-*` and `leading-*` tokens mirror the Paper file one to one.

## Shape and depth

- Radius: the components use `radius-full` for anything you press, `radius-large` (16px) for fields, toasts and menu items, `radius-extra-large` (24px) for menus and sheets, `radius-medium` (12px) for chips and segments, `radius-small` (6px) for badges. The Paper file also defines a scale (`radius` 10, `radius-sm` 6 … `radius-4xl` 26); choice boxes use `radius` and tooltips `radius-md`. The Paper designs themselves still draw 12, 16, 20 and 24px corners, which is why both sets exist. Name them by role: `radius-control` (12: tabs, segments, chips), `radius-field` (16: inputs, selects, tab groups), `radius-card` (20: cards).
- Spacing: `spacing-2` … `spacing-48`, the same names as the Paper file.
- Shadows are inset lips and rings, not drop shadows: `shadow-bevel` (raised: buttons and the active tab), `shadow-field` (inputs and selects), `shadow-well` (trays), `shadow-ridge` (accordion). Cards get `shadow-card` over a 1px `border` ring; the primary button gets the red-tinted `shadow-primary`; `shadow-floating`, `shadow-menu`, `shadow-sheet` only on things that float.
- Rings are inset `box-shadow`, so `outline` is always free for the 2px `ring` focus indicator.

## Iconography

24×24 viewBox, 1.5px round stroke, drawn in `currentColor` at 16, 20 or 24px (`icon`, `icon--large`, `icon--extra-large`). Filled status icons (check, cross, alert) cut their mark out in `--icon-cutout`. The previews use stand-in icons; add the real icon set as an **Icons** asset group.

## Components

Button (with destructive and ghost), ButtonGroup (tray and toolbar), Input, Select, Range, SegmentedControl, ChoiceBox, Chip, Tag, Alert, Toast, Tooltip, Accordion, Menu (with profile, avatar, badge), Sheet (with message and steps), Card, Numeral, SentimentBar, FileRow and SuggestionCard. Class names are BEM: `block`, `block__part`, `block--variant`, all in `components/bundle.css`.

## Using it in the app (Tailwind v4)

The `:root` block of semantic variables stays as it is. Tailwind learns about it through `@theme inline`, and the component classes go in the components layer:

```css
@import "tailwindcss";
@import "./courier/variables.css"; /* the :root block: primitives + roles */
@import "./courier/bundle.css" layer(components); /* .button, .toast, … */

@theme {
  --color-*: initial; /* drop Tailwind's palette: Courier only */
  --font-sans: "Cabinet Grotesk Variable", system-ui, sans-serif;
  --font-heading: "Sentient Variable", Georgia, serif;
  --font-ui: "Satoshi", system-ui, sans-serif;
  --font-mono: "Satoshi", system-ui, sans-serif;
  --radius-large: 16px; /* same names as the tokens */
  --shadow-bevel: inset 0 -2px 0 #f6f9fb, 0 0 0 1px #e1eaef;
  /* …the other radius and shadow tokens */
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  /* …one line per role */
}
```

Why `inline`: a custom property holding `var(--primary)` is resolved where it is _declared_ (`:root`). Without `inline`, a subtree that overrides `--primary` (a Premier section, a future dark theme) would still get the old colour through `--color-primary`. With `inline`, Tailwind writes `var(--primary)` straight into `bg-primary`, so it resolves on the element itself.

Component classes in `@layer components` are always emitted (Tailwind v4 only tree-shakes its own utilities), and utilities still beat them: `class="button button--primary w-full"` works.

## Razor partials

One partial per component, one small model, class names written out in full so they stay searchable:

```csharp
// Components/ButtonModel.cs
public enum ButtonVariant { Primary, Secondary, Raised, Outline, Information, PrimarySubtle }

public sealed record ButtonModel(
    string Label,
    ButtonVariant Variant = ButtonVariant.Raised,
    string? IconPartial = null,
    string Type = "button");

// Views/Shared/Components/_Button.cshtml
@model ButtonModel
@{
    var variantClass = Model.Variant switch
    {
        ButtonVariant.Primary => "button--primary",
        ButtonVariant.Secondary => "button--secondary",
        ButtonVariant.Outline => "button--outline",
        ButtonVariant.Information => "button--info",
        ButtonVariant.PrimarySubtle => "button--primary-subtle",
        _ => "button--raised",
    };
}
<button type="@Model.Type" class="button @variantClass">
    @if (Model.IconPartial is not null) { <partial name="@Model.IconPartial" /> }
    @Model.Label
</button>
```

htmx attributes belong to the call site, not the partial. When a partial needs them, pass an `IDictionary<string, string>` of extra attributes, or move to a Tag Helper, which gets attribute pass-through for free.

## Accessibility notes (kept from source, flagged)

| Pair                                                  | Ratio         | Status                                 |
| ----------------------------------------------------- | ------------- | -------------------------------------- |
| `primary-foreground` on `primary`                     | 8.3:1         | AA                                     |
| `muted-foreground` on `background`                    | 4.8:1         | AA                                     |
| `success-foreground` on `success-muted`               | 4.6:1         | AA                                     |
| `error-foreground` on `error-muted`                   | 7.2:1         | AA                                     |
| `destructive-foreground` on `destructive`             | 6.6:1         | AA                                     |
| Draft chip: `muted-foreground` on its 10% tint        | 4.3:1         | just under AA                          |
| `info-foreground` on `info-muted` (info button, chip) | 4.6:1         | AA                                     |
| `warning-foreground` on `warning-muted` (chip, tag)   | 3.6:1         | large or bold text only                |
| Placeholder: `input` on `muted`                       | 2.9:1         | **fails**; fine only with a real label |
| white on `info` / `success`                           | 2.9:1 / 3.5:1 | avoid white text on these fills        |

The Paper file's darker `color-blue-700` fixed the info row. Darkening `color-yellow-700` one more step would fix the warning row everywhere at once, because every component reads it through an alias.

## Not yet defined

A dark theme, the real icon set, the media toast, and Paper's composite designs (command palette, dock, action dock, floating nav, toolbar) as components.
