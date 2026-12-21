# SegmentedControl

Pick one of a few filters. Built on radio inputs, so selection, arrow keys and form posting are native. The selected look comes from `:has(:checked)`, with no JS.

Look: a `muted` group with a 1px `border` ring, 4px padding and `radius-field`; options are 32px tall, 12px inline padding, `radius-control`, Satoshi 500 14/20 in `muted-foreground`. The selected option is `card` with `shadow-bevel` and `foreground` text. Tabs (`role="tablist"`) use the same look.

```html
<fieldset
  class="segmented-control"
  hx-get="/orders"
  hx-trigger="change"
  hx-target="#order-list"
  hx-include="this"
>
  <legend class="visually-hidden">Status</legend>
  <label class="segmented-control__option">
    <input type="radio" name="status" value="all" checked /> All
  </label>
  …
</fieldset>
```

htmx listens for the bubbling `change` event on the fieldset and sends `?status=…`. Push the filter into the URL with `hx-push-url="true"` so it survives reloads.

Use it for 2–5 options. Use tabs (`role="tablist"`) when each option swaps a whole panel rather than filtering a list.
