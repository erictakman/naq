# Input

Text entry in a sunken field: `muted` fill, `shadow-field` (thin top recess plus a faint ring), `radius-field` (16px), 10/16 padding, Cabinet Grotesk 14/20. Leading icons are 14px in `muted-foreground`. A `field` wraps the input and an optional trailing button or icon.

## Anatomy

```html
<div class="field">
  <label class="visually-hidden" for="search">Search</label>
  <input
    class="input"
    id="search"
    type="search"
    name="query"
    placeholder="Search"
    hx-get="/search"
    hx-trigger="input changed delay:300ms, search"
    hx-target="#results"
  />
  <button class="field__button" aria-label="Search options">…</button>
</div>

<div class="field field--icon-end">
  <input class="input" name="tag" placeholder="Add tag" />
  <span class="field__icon">…</span>
</div>
```

## Rules

- Always a `<label>`; `visually-hidden` when the design has none. A placeholder is not a label.
- **Placeholder contrast is 2.9:1** (`input` on `muted`), kept from the source. Placeholders are exempt from AA only when a real label exists; use `muted-foreground` if you want it to pass.
- Live search: `hx-trigger="input changed delay:300ms"` debounces on the server round-trip, no JS.
- `field--icon-end` reserves 48px at the end for a decorative icon; make it a `field__button` if it does something.
