# Tooltip

A short ink hint for an icon or a terse control; never for anything the user must read to proceed.

## Anatomy

```html
<button class="button button--raised" popovertarget="hint">Estimate</button>
<div id="hint" class="tooltip" popover="hint" role="tooltip">
  Recommendations are based on historical research
</div>
```

- `secondary` ground, `secondary-foreground` text (18:1), Cabinet Grotesk 12/16, `radius-md`, `shadow-menu`.
- Max 240px wide; one sentence.

## Rules

- The consumer positions it (CSS anchor positioning or the popover API); the class only paints it.
- The trigger keeps an accessible name of its own; the tooltip adds `aria-describedby`, not the name.
