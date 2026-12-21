# SentimentBar

The analyst split between sell, hold and buy, drawn as three pills in a recessed track with a legend.

## Anatomy

```html
<div class="sentiment">
  <div
    class="sentiment__track"
    role="img"
    aria-label="Sell 12%, hold 30%, buy 58%"
  >
    <span
      class="sentiment__segment sentiment__segment--sell"
      style="--value: 8"
    ></span>
    <span
      class="sentiment__segment sentiment__segment--hold"
      style="--value: 20"
    ></span>
    <span
      class="sentiment__segment sentiment__segment--buy"
      style="--value: 38"
    ></span>
  </div>
  <ul class="sentiment__legend">
    …
  </ul>
</div>
```

- The consumer passes each count as `--value`; flex-grow does the proportions.
- The track is `muted` with `shadow-well`; segments use `error`, `warning`, `success`.

## Rules

- Always show the legend or the `aria-label`: red and green alone are not enough.
