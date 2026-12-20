# Toast

A short, frosted notice (`muted` at 90% with an 8px backdrop blur, `shadow-floating`, an `info-muted` hairline). Optional status icon, one action, a close button.

## Server-driven, no client state

The page renders one empty region; any htmx response can append a toast to it out-of-band:

```html
<!-- layout, once -->
<div id="toast-region" class="toast-region" aria-live="polite"></div>

<!-- inside any htmx response -->
<div hx-swap-oob="beforeend:#toast-region">
  <div class="toast" role="status">…</div>
</div>
```

The region is `aria-live` so screen readers announce what lands in it. Use `role="alert"` only for warnings and errors.

## Dismissal

`<button class="toast__close" aria-label="Dismiss" onclick="this.closest('.toast').remove()">` is the whole client side. For auto-dismiss, render `hx-get="/empty" hx-trigger="load delay:6s" hx-swap="delete"` on the toast, or fade it with a CSS animation. Never auto-dismiss errors.

## Variants

- `toast--detailed`: title plus `toast__description`, actions stacked on the right.
- Status colour sits on a wrapper: `toast__status--success | warning | error | info`.

Not covered from the source: the media thumbnail and the "Estimate: 30 seconds" tab behind the toast.
