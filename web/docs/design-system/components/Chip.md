# Chip

A non-interactive status label: icon plus word, `radius-medium`. The icon's fill also shows progress (empty, half, most, done).

```html
<span class="chip chip--success"
  ><svg class="icon icon--large">…</svg> Published</span
>
<span class="chip chip--icon-only" role="img" aria-label="Draft">…</span>
```

| Class           | Pair                                    | Contrast                       |
| --------------- | --------------------------------------- | ------------------------------ |
| `chip` (Draft)  | `muted-foreground` on a 10% tint        | 4.3:1, just under AA           |
| `chip--warning` | `warning-foreground` on `warning-muted` | 3.6:1: large or bold text only |
| `chip--info`    | `info-foreground` on `info-muted`       | 4.6:1                          |
| `chip--success` | `success-foreground` on `success-muted` | 4.6:1                          |
| `chip--error`   | `error-foreground` on `error-muted`     | 7.2:1                          |

Kept as designed and flagged. Darkening `color-yellow-700` and `color-blue-700` one step fixes every chip, button and alert at once.

Filled status icons draw their check or cross in `--icon-cutout`. Set it to the chip's background so the mark reads as a hole.
