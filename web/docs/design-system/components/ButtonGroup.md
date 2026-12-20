# ButtonGroup

Two compositions of `.button`: a **tray** (a recessed well holding one raised button) and a **button group** (a joined toolbar).

## Tray

```html
<div class="tray">
  <span class="tray__label"><svg class="icon">…</svg></span>
  <button class="button button--selected">Tools</button>
</div>
```

The well is `shadow-well` on `muted`, the button `shadow-bevel`. Use `aria-pressed="true"` (or `button--selected`) for the lifted `shadow-bevel-selected` state on a toggle.

## Button group

```html
<div class="button-group" role="toolbar" aria-label="Article actions">
  <button class="button">Summarize …</button>
  <button class="button" aria-label="Annotate">…</button>
  <button class="button">Edit …</button>
</div>
```

The first and last children get `radius-medium` outer corners automatically. Icon-only segments need `aria-label`. Arrow-key movement between segments (the APG toolbar pattern) needs a few lines of JS; plain Tab order is acceptable for five items or fewer.

The source's 1px gradient frame is left out: gradients are not tokens.
