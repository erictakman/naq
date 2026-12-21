# Range

A native `<input type="range">` laid invisibly over a styled track. Label and value read inside the track; the filled part is `muted` and the handle is a 4px `input` bar.

```html
<div class="range" style="--value: 60">
  <span class="range__label">Cost</span>
  <output class="range__value" for="cost">240</output>
  <input
    class="range__input"
    id="cost"
    name="cost"
    type="range"
    min="0"
    max="400"
    step="10"
    value="240"
    aria-label="Cost"
    oninput="…sets --value and the output…"
  />
</div>
```

## Why there is one line of JS

CSS cannot read an input's current value, so the fill (`--value`, a percentage) and the `<output>` text need a one-line `oninput`. Render the initial `--value` on the server so it is right before any script runs. Keyboard and screen readers use the native input underneath, so accessibility is untouched.

The source's dotted step ticks are left out.
