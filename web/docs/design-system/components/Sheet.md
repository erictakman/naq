# Sheet

A panel that slides in from the left edge: `muted` surface, `radius-extra-large` on the open side, `shadow-sheet`. The preview shows an assistant panel with a `message` and `steps`.

## A modal `<dialog>`

```html
<button
  class="button button--raised"
  commandfor="assistant"
  command="show-modal"
>
  Assistant
</button>

<dialog id="assistant" class="sheet" aria-labelledby="assistant-title">
  <header class="sheet__header">
    <div class="sheet__heading">
      …
      <h2 class="sheet__title" id="assistant-title">In Bloom</h2>
    </div>
    <button
      class="sheet__close"
      commandfor="assistant"
      command="close"
      aria-label="Close panel"
    >
      …
    </button>
  </header>
  <div class="sheet__body" hx-get="/assistant" hx-trigger="load">…</div>
</dialog>
```

`<dialog>` opened as modal gives you the focus trap, the `::backdrop`, Esc to close and inert page content. Invoker commands (`commandfor` / `command`) open and close it with no JS; where they are unsupported, `onclick="assistant.showModal()"` is the one-line fallback.

For a non-blocking panel, use `popover` instead of `<dialog>`: same styling, no backdrop, the page stays interactive.

## Parts

- `message`: a card bubble for a user prompt.
- `steps` / `steps__item`: an `<ol>` of progress lines with a `border` connector between items. Stream new items in with `hx-swap="beforeend"`.

The source's 134px card strip along the left edge is not covered; it reads as a separate navigation rail.
