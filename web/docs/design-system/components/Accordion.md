# Accordion

Questions that expand in place. Built on `<details>`/`<summary>`: open and close, keyboard support and the screen-reader expanded state are all native, with zero JS.

```html
<div class="accordion">
  <details class="accordion__item" name="faq">
    <summary class="accordion__trigger">
      <svg class="icon icon--large" aria-hidden="true">…</svg>
      Is Courier secure?
      <svg class="accordion__marker icon" aria-hidden="true"><!-- plus --></svg>
    </summary>
    <div class="accordion__panel">…</div>
  </details>
</div>
```

## How it works

- **One open at a time:** a shared `name` on each `<details>` makes the browser close the others, the same rule radio buttons follow. Leave `name` off to let several open.
- **Plus becomes close:** `[open] .accordion__marker { rotate: 45deg }`.
- **Height animation:** `::details-content` plus `interpolate-size: allow-keywords` lets CSS transition to `auto`. Browsers without it just snap open.
- **Lazy answers:** `hx-get="/faq/3" hx-trigger="toggle once" hx-target="find .accordion__panel"` on the `<details>` loads the body the first time it opens.

Answers use `type-fine-print` (11px). Keep them short; longer content belongs on a page.
